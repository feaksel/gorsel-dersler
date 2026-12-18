#!/usr/bin/env node
/* ==========================================================================
   Global GPU/TTS kilidi — aynı anda birden fazla ders ses üretmesin diye
   tüm `generate_audio.py` çağrıları bu sarmalayıcıdan geçirilir.

   Kullanım (worktree/dersteki klasörden):
     node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
     node ../../scripts/tts-lock.mjs --status
     node ../../scripts/tts-lock.mjs --force-unlock

   Kilit dosyası işletim sistemi geçici klasöründe ortaktır
   (ör. C:\Users\furka\AppData\Local\Temp\gorsel-dersler-tts.lock) ve tüm
   worktree'ler arasında paylaşılır. Kilit 4 saatten eskiyse veya sahibi
   ölmüşse otomatik devralınır.
   ========================================================================== */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const LOCK = path.join(os.tmpdir(), "gorsel-dersler-tts.lock");
const STALE_MS = 4 * 60 * 60 * 1000;
const POLL_MS = 7000;
const args = process.argv.slice(2);

function readLock() {
  try {
    return JSON.parse(fs.readFileSync(LOCK, "utf8"));
  } catch (_) {
    return null;
  }
}
function pidAlive(pid) {
  if (!pid) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err && err.code === "EPERM";
  }
}
function isStale() {
  try {
    const stat = fs.statSync(LOCK);
    const info = readLock();
    if (info && info.pid && !pidAlive(info.pid)) return "sahip süreç çalışmıyor";
    if (Date.now() - stat.mtimeMs > STALE_MS) return "kilit 4 saatten eski";
  } catch (_) {
    return null;
  }
  return null;
}
function tryAcquire(cmd) {
  try {
    const fd = fs.openSync(LOCK, "wx");
    fs.writeSync(fd, JSON.stringify({ pid: process.pid, at: new Date().toISOString(), cwd: process.cwd(), cmd }, null, 2));
    fs.closeSync(fd);
    return true;
  } catch (err) {
    if (err.code === "EEXIST") return false;
    throw err;
  }
}
function release() {
  try {
    const info = readLock();
    if (!info || info.pid === process.pid) fs.rmSync(LOCK, { force: true });
  } catch (_) {
    /* yoksay */
  }
}

if (args[0] === "--status") {
  const info = readLock();
  if (!info) console.log("TTS kilidi boş.");
  else console.log(`TTS kilidi: pid=${info.pid} (${pidAlive(info.pid) ? "çalışıyor" : "ölü"}), başlangıç=${info.at}, dizin=${info.cwd}`);
  process.exit(0);
}
if (args[0] === "--force-unlock") {
  fs.rmSync(LOCK, { force: true });
  console.log("TTS kilidi zorla kaldırıldı.");
  process.exit(0);
}

let cmdArgs = args;
if (cmdArgs[0] === "--") cmdArgs = cmdArgs.slice(1);
if (!cmdArgs.length) {
  console.error("Kullanım: node scripts/tts-lock.mjs <komut> [argümanlar...]");
  process.exit(2);
}

const cmdLabel = cmdArgs.join(" ");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let waited = 0;
while (!tryAcquire(cmdLabel)) {
  const stale = isStale();
  if (stale) {
    console.warn(`[tts-lock] bayat kilit kaldırılıyor (${stale}).`);
    fs.rmSync(LOCK, { force: true });
    continue;
  }
  const info = readLock();
  if (waited % 30000 === 0) {
    const who = info ? `pid=${info.pid}, başlangıç=${info.at}` : "bilinmiyor";
    console.log(`[tts-lock] GPU başka bir ders tarafından kullanılıyor (${who}); sıra bekleniyor… (${Math.round(waited / 1000)} sn)`);
  }
  await sleep(POLL_MS);
  waited += POLL_MS;
}

let code = 1;
const cleanup = () => release();
process.on("SIGINT", () => {
  cleanup();
  process.exit(130);
});
process.on("SIGTERM", () => {
  cleanup();
  process.exit(143);
});
process.on("exit", cleanup);
try {
  console.log(`[tts-lock] kilit alındı → ${cmdLabel}`);
  const res = spawnSync(cmdArgs[0], cmdArgs.slice(1), { stdio: "inherit", cwd: process.cwd(), env: process.env });
  if (res.error) {
    console.error(`[tts-lock] komut başlatılamadı: ${res.error.message}`);
    code = 127;
  } else {
    code = typeof res.status === "number" ? res.status : 1;
  }
} finally {
  release();
}
process.exit(code);
