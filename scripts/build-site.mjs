#!/usr/bin/env node
/* ==========================================================================
   Görsel Dersler — tek repo derleyicisi
   Hub'ı ve courses/* altındaki tüm ders uygulamalarını `_site/` içine kurar.

   Kullanım:
     node scripts/build-site.mjs                 # hub + tüm dersler → _site/
     node scripts/build-site.mjs --hub-only      # yalnızca hub (dersleri derlemeden)
     node scripts/build-site.mjs --emit-root     # üretilen courses.generated.js'i köke de yaz
     node scripts/build-site.mjs --only=telecom,radar
     node scripts/build-site.mjs --skip-install  # node_modules mevcutsa kurulumu atla
   ========================================================================== */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const argv = process.argv.slice(2);
const has = (flag) => argv.includes(flag);
const opt = (name) => {
  const hit = argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : null;
};

const OUT_NAME = "_site";
const OUT = path.join(root, OUT_NAME);
const COURSES_DIR = path.join(root, "courses");
const HUB_REPO = "https://github.com/feaksel/gorsel-dersler";
const TRACK_IDS = new Set(["temel", "haberlesme", "algilama", "donanim", "dijital"]);
const ICON_IDS = new Set([
  "wave", "network", "radar", "connector",
  "opamp", "activity", "antenna", "bolt", "sliders", "gauge", "cpu", "fpga", "board",
  "binary", "crosshair", "radio", "orbit", "compass", "shield", "image", "badge-check", "grid", "book",
]);

const HUB_FILES = ["index.html", "styles.css", "app.js", "data.js"];
const HUB_DIRS = ["assets"];

const log = (msg) => console.log(`[build] ${msg}`);
const fail = (msg) => {
  console.error(`\n[build HATASI] ${msg}\n`);
  process.exit(1);
};

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else if (entry.isFile()) fs.copyFileSync(s, d);
  }
}

/* ---------- 1. Temiz çıktı klasörü + hub dosyaları ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const file of HUB_FILES) {
  const src = path.join(root, file);
  if (!fs.existsSync(src)) fail(`Hub dosyası eksik: ${file}`);
  fs.copyFileSync(src, path.join(OUT, file));
}
for (const dir of HUB_DIRS) {
  const src = path.join(root, dir);
  if (fs.existsSync(src)) copyDir(src, path.join(OUT, dir));
}
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
fs.writeFileSync(
  path.join(OUT, "404.html"),
  `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sayfa bulunamadı — Görsel Dersler</title><meta http-equiv="refresh" content="2;url=./"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#05070d;color:#eef2f8;font:16px/1.6 system-ui,sans-serif;text-align:center}a{color:#f6b64e}</style></head><body><div><p>Sayfa bulunamadı. Kütüphaneye dönülüyor…</p><p><a href="./">Görsel Dersler ana sayfa</a></p></div></body></html>\n`
);

/* ---------- 2. Ders klasörlerini tara ---------- */
const courseDirs = fs.existsSync(COURSES_DIR)
  ? fs
      .readdirSync(COURSES_DIR, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("_") && !d.name.startsWith("."))
      .map((d) => d.name)
      .filter((name) => fs.existsSync(path.join(COURSES_DIR, name, "package.json")))
      .sort()
  : [];

/* ---------- 3. course.json → hub ek dersleri (window.HUB_EXTRA) ---------- */
const REQUIRED = [
  "order", "title1", "title2", "name", "short", "fullTitle", "category", "track", "kicker", "desc", "blurb",
  "badge", "icon", "accent", "accent2", "features", "cardStats", "modalStats", "learn", "labs", "extras",
  "chapters", "keywords", "metrics",
];
const extras = [];
for (const slug of courseDirs) {
  const dir = path.join(COURSES_DIR, slug);
  const manifestPath = path.join(dir, "course.json");
  if (!fs.existsSync(manifestPath)) continue; // çekirdek dört ders hub/data.js içinde elle tanımlı
  let manifest;
  try {
    // PowerShell'ın UTF-8 BOM'lu yazmasına karşı BOM'u temizle
    manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8").replace(/^\uFEFF/, ""));
  } catch (err) {
    fail(`courses/${slug}/course.json geçersiz JSON: ${err.message}`);
  }
  const missing = REQUIRED.filter((k) => manifest[k] === undefined || manifest[k] === null || manifest[k] === "");
  if (missing.length) fail(`courses/${slug}/course.json eksik alanlar: ${missing.join(", ")}`);
  if (manifest.id && manifest.id !== slug) fail(`courses/${slug}/course.json id ("${manifest.id}") klasör adıyla aynı olmalı ("${slug}")`);
  if (!TRACK_IDS.has(manifest.track)) fail(`courses/${slug}/course.json track geçersiz: "${manifest.track}" (geçerli: ${[...TRACK_IDS].join(", ")})`);
  if (!ICON_IDS.has(manifest.icon)) fail(`courses/${slug}/course.json icon geçersiz: "${manifest.icon}"`);
  if (!Array.isArray(manifest.grad) || manifest.grad.length !== 2) fail(`courses/${slug}/course.json grad iki renk içermeli`);

  // Kapak görseli: hub/cover.webp (veya hub/cover.<ext>) → _site/assets/covers/<slug>.webp
  const coverSrc = path.join(dir, manifest.coverSource || "hub/cover.webp");
  if (!fs.existsSync(coverSrc)) fail(`courses/${slug} için hub kapak görseli yok: ${manifest.coverSource || "hub/cover.webp"} (1200×675 WebP önerilir)`);
  const coverExt = path.extname(coverSrc).toLowerCase();
  const coverOutName = `${slug}${coverExt === ".webp" ? ".webp" : coverExt}`;
  fs.mkdirSync(path.join(OUT, "assets", "covers"), { recursive: true });
  fs.copyFileSync(coverSrc, path.join(OUT, "assets", "covers", coverOutName));
  const metrics = manifest.metrics || {};
  const course = {
    ...manifest,
    id: slug,
    num: String(Number(manifest.order)).padStart(2, "0"),
    url: `courses/${slug}/`,
    repo: `${HUB_REPO}/tree/main/courses/${slug}`,
    cover: `assets/covers/${coverOutName}`,
    coverAlt: manifest.coverAlt || `${manifest.name} kapak görseli`,
    audio: Boolean(manifest.audio),
    metrics: {
      chapters: Number(metrics.chapters) || (Array.isArray(manifest.chapters) ? manifest.chapters.length : 0),
      scenes: Number(metrics.scenes) || 0,
      audioSec: Number(metrics.audioSec) || 0,
      labs: Number(metrics.labs) || (Array.isArray(manifest.labs) ? manifest.labs.length : 0),
      questions: Number(metrics.questions) || 0,
      terms: Number(metrics.terms) || 0,
    },
  };
  delete course.coverSource;
  extras.push(course);
}
extras.sort((a, b) => Number(a.order) - Number(b.order));
const generated = `/* Otomatik üretilir — ders klasörlerindeki course.json dosyalarından derlenir. Elle düzenlemeyin. */\nwindow.HUB_EXTRA = ${JSON.stringify(extras, null, 2)};\n`;
fs.writeFileSync(path.join(OUT, "courses.generated.js"), generated);
if (has("--emit-root")) fs.writeFileSync(path.join(root, "courses.generated.js"), generated);
log(`Hub hazır: ${extras.length} ek ders courses.generated.js içine yazıldı${has("--emit-root") ? " (kök kopya güncel)" : ""}.`);

if (has("--hub-only")) {
  log("--hub-only: dersler derlenmedi.");
  process.exit(0);
}

/* ---------- 4. Dersleri derle → _site/courses/<slug>/ ---------- */
const only = opt("only") ? new Set(opt("only").split(",").map((s) => s.trim()).filter(Boolean)) : null;
const built = [];
const started = Date.now();
for (const slug of courseDirs) {
  if (only && !only.has(slug)) continue;
  const dir = path.join(COURSES_DIR, slug);
  const pkg = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
  if (!pkg.scripts || !pkg.scripts.build) {
    log(`atlandı: courses/${slug} (build script'i yok)`);
    continue;
  }
  const t0 = Date.now();
  if (!has("--skip-install") && !fs.existsSync(path.join(dir, "node_modules"))) {
    const hasLock = fs.existsSync(path.join(dir, "package-lock.json"));
    log(`courses/${slug}: bağımlılıklar kuruluyor (${hasLock ? "npm ci" : "npm install"})…`);
    execSync(hasLock ? "npm ci --no-audit --no-fund" : "npm install --no-audit --no-fund", {
      cwd: dir,
      stdio: "inherit",
      env: { ...process.env, CI: "1" },
    });
  }
  log(`courses/${slug}: derleniyor…`);
  execSync("npm run build", { cwd: dir, stdio: "inherit", env: { ...process.env, CI: "1", NODE_ENV: "production" } });
  const dist = path.join(dir, "dist");
  if (!fs.existsSync(path.join(dist, "index.html"))) fail(`courses/${slug}: dist/index.html üretilmedi`);
  copyDir(dist, path.join(OUT, "courses", slug));
  built.push(slug);
  log(`courses/${slug}: hazır (${((Date.now() - t0) / 1000).toFixed(1)} sn)`);
}

/* ---------- 5. Özet ---------- */
function sizeOf(dir) {
  let total = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    total += e.isDirectory() ? sizeOf(p) : fs.statSync(p).size;
  }
  return total;
}
log(`Bitti: ${built.length} ders + hub → ${OUT_NAME}/ (${(sizeOf(OUT) / (1024 * 1024)).toFixed(1)} MB, ${((Date.now() - started) / 1000).toFixed(0)} sn).`);
if (!built.length) log("Uyarı: hiç ders derlenmedi (courses/* klasörlerini kontrol edin).");
