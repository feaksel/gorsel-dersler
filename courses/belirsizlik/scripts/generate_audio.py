"""Sahne seslendirmelerini ve kelime zamanlamalarını üretir.

Varsayılan motor: `yazgi` (`erkamk/yazgi-tts-1`, yerel nöral Türkçe erkek ses,
24 kHz kodek + ffmpeg yayın mastering + faster-whisper kelime hizalama).

Kullanım:
  node ../../scripts/tts-lock.mjs "C:/Users/furka/.cache/yazgi-cuda/Scripts/python.exe" scripts/generate_audio.py --force
  python scripts/generate_audio.py --dry-run
"""
import argparse
import asyncio
import json
import re
import subprocess
import sys
import tempfile
import time
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NARRATION = ROOT / "script" / "narration.json"
AUDIO_DIR = ROOT / "public" / "audio"
MANIFEST = AUDIO_DIR / "manifest.json"

DEFAULT_ENGINE = "yazgi"
DEFAULT_VOICE = "male-01"
DEFAULT_EDGE_VOICE = "tr-TR-AhmetNeural"
DEFAULT_EDGE_RATE = "-3%"
CONCURRENCY = 3

# Belirsizlik, istatistik, radar, INS ve sistem mühendisliği okunuş sözlüğü
BELIRSIZLIK_PRONUNCIATIONS = {
    # Semboller ve sigma ifadeleri
    "1σ–2σ–3σ": "bir sigma, iki sigma, üç sigma",
    "1σ": "bir sigma",
    "2σ": "iki sigma",
    "3σ": "üç sigma",
    "σ_x": "sigma iks",
    "σ_y": "sigma ye",
    "σ_r": "sigma re",
    "σ_θ": "sigma teta",
    "σ": "sigma",
    "χ²": "ki kare",
    "ρ": "ro",
    "μ": "mü",
    "τ": "tau",
    "θ": "teta",
    # Kısaltmalar (ekli olanlar önce!)
    "SNR'yi": "se ne reyi",
    "SNR'de": "se ne rede",
    "SNR'a": "se ne reye",
    "SNR'ı": "se ne resi",
    "SNR": "se ne re",
    "RSS'i": "ar es esi",
    "RSS": "ar es es",
    "2DRMS": "iki de re me se",
    "DRMS": "de re me se",
    "RMS": "ar em es",
    "CEP'nin": "ce e penin",
    "CEP": "ce e pe",
    "R95": "re doksan beş",
    "AESA'nın": "a e sanın",
    "AESA": "a e sa",
    "INS'in": "i ne senin",
    "INS": "i ne se",
    "GNSS": "ge ne se se",
    "GPS": "ce pe se",
    "FOV'u": "fe o veyi",
    "FOV": "fe o ve",
    "FOR": "fe o re",
    "LOS": "el o es",
    "TİD'in": "te i denin",
    "TİD": "te i de",
    "RNP": "re ne pe",
    "LIDAR": "laydar",
    "V&V": "doğrulama ve geçerleme",
    # Birimler ve kısaltmalar
    "mrad": "miliradyan",
    "mdeg": "miliderece",
    "MHz": "megahertz",
    "Hz": "hertz",
    "dB": "desibel",
    "g'lik": "gelik",
    # Teknik terimler ve İngilizce kökenli sözcükler
    "steady-state": "stedi steyt",
    "handover": "hendovır",
    "monopulse": "monopals",
    "glint": "gilint",
    "multipath": "maltipet",
    "clutter": "kılatır",
    "biası": "bayası",
    "biaslı": "bayaslı",
    "bias": "bayas",
    "lag": "leg",
    "Doppler": "dopler",
    "Monte Carlo": "monte karlo",
    "Wilson": "vilsın",
    "Schuler": "şuler",
    "Pareto": "pareto",
    "Kalman": "kalman",
    "Gauss'un": "gausun",
    "Gauss": "gaus",
    "Ceres'in": "seresin",
    "Ceres": "seres",
    "Carl Friedrich Gauss": "karl firidrih gaus",
    "Stanislaw Ulam": "stanislav ulam",
    "John von Neumann'ın": "con fon noymanın",
    "John von Neumann": "con fon noyman",
    "Jakobiyen": "yakobiyen",
    "x, y, z": "iks, ye, ze",
    "x ve y": "iks ve ye",
    "sigma x": "sigma iks",
    "sigma y": "sigma ye",
    "R'ye": "reye",
    "Q'yu": "kuyu",
    "Q ile R": "ku ile re",
    "N adet": "en adet",
    "karekök N": "karekök en",
    "matrisi P": "matrisi pe",
    "menzil R": "menzil re",
    "b a t kare": "be a te kare",
    "b a": "be a",
    "a tau kare": "a tau kare",
    "a t kare": "a te kare",
}

# Yayın kalitesi mastering zinciri (-16 LUFS belgesel anlatımı)
MASTER_FILTER = (
    "highpass=f=65,"
    "equalizer=f=135:t=q:w=1.2:g=1.4,"
    "equalizer=f=320:t=q:w=1.5:g=-1.2,"
    "equalizer=f=3100:t=q:w=1.2:g=1.7,"
    "treble=g=1.0:f=7500,"
    "acompressor=threshold=-20dB:ratio=2.2:attack=12:release=140:makeup=1.2,"
    "loudnorm=I=-16:TP=-1.5:LRA=11,"
    "adelay=180,apad=pad_dur=0.35,aresample=44100,asetpts=PTS-STARTPTS"
)


def ffprobe_duration(path: Path) -> float:
    try:
        out = subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(path)],
            text=True,
        ).strip()
        return float(out)
    except Exception:  # noqa: BLE001
        return 0.0


def master_wav_to_mp3(wav_path: Path, mp3_path: Path, bitrate: str = "96k") -> None:
    cmd = [
        "ffmpeg", "-y", "-v", "error",
        "-i", str(wav_path),
        "-af", MASTER_FILTER,
        "-ac", "1", "-ar", "44100",
        "-c:a", "libmp3lame", "-b:a", bitrate,
        str(mp3_path),
    ]
    subprocess.run(cmd, check=True)


def norm_word(s: str) -> str:
    s = s.replace("İ", "i").replace("I", "ı").lower()
    s = re.sub(r"[’']", "", s)
    return re.sub(r"[^a-z0-9çğıöşü]", "", s)


def alignment_coverage(narration: str, words: list[dict]) -> float:
    tokens = [norm_word(t) for t in narration.split() if norm_word(t)]
    if not tokens or not words:
        return 0.0
    wn = [norm_word(w["w"]) for w in words]
    j, matched = 0, 0
    for tok in tokens:
        horizon = min(len(wn), j + 14)
        for k in range(j, horizon):
            tw = wn[k]
            if not tw:
                continue
            if tw == tok or (len(tok) >= 4 and tw.startswith(tok)) or (len(tw) >= 4 and tok.startswith(tw)):
                matched += 1
                j = k + 1
                break
    return matched / len(tokens)


def decode_16k_mono(audio_path: Path):
    import numpy as np
    raw = subprocess.check_output(
        ["ffmpeg", "-v", "error", "-i", str(audio_path), "-ac", "1", "-ar", "16000", "-f", "f32le", "pipe:1"]
    )
    return np.frombuffer(raw, dtype=np.float32).copy()


def extract_words_whisper(whisper_model, audio_path: Path) -> list[dict]:
    audio_16k = decode_16k_mono(audio_path)
    segments, _ = whisper_model.transcribe(
        audio_16k,
        language="tr",
        beam_size=3,
        word_timestamps=True,
        vad_filter=False,
        condition_on_previous_text=False,
    )
    words = []
    for seg in segments:
        if not seg.words:
            continue
        for w in seg.words:
            txt = (w.word or "").strip()
            if not txt:
                continue
            t0 = max(0.0, round(float(w.start), 3))
            d = max(0.04, round(float(w.end) - float(w.start), 3))
            words.append({"t": t0, "d": d, "w": txt})
    return words


def run_yazgi(items, args, manifest):
    import soundfile as sf
    import torch
    from faster_whisper import WhisperModel
    from yazgi_tts import RATE, YazgiTTS
    from yazgi_tts.frontend import normalize

    if args.dry_run:
        bad = 0
        for it in items:
            normed = normalize(it["text"], BELIRSIZLIK_PRONUNCIATIONS)
            leftovers = re.findall(r"[0-9QWXqwx]|[A-ZÇĞİÖŞÜ]{2,}", normed)
            if leftovers:
                bad += 1
                print(f"[UYARI] {it['id']}: {leftovers}")
            if args.only:
                print(f"\n=== {it['id']} ({it['title']}) ===\n{normed}")
        print(f"\n[dry-run] {len(items)} sahne denetlendi, şüpheli kalıntı: {bad}")
        return

    device = "cuda" if torch.cuda.is_available() else "cpu"
    print(f"[yazgi] Yükleniyor: ses={args.voice}, cihaz={device}...", flush=True)
    t_load = time.time()
    tts = YazgiTTS(device=device, pronunciations=BELIRSIZLIK_PRONUNCIATIONS)
    if args.voice not in tts.voices:
        raise SystemExit(f"Geçersiz ses: {args.voice}. Seçenekler: {list(tts.voices)}")

    whisper_device = "cuda" if torch.cuda.is_available() else "cpu"
    whisper_compute = "float16" if whisper_device == "cuda" else "int8"
    print(f"[whisper] Yükleniyor: {args.whisper_model} ({whisper_device}/{whisper_compute})...", flush=True)
    whisper = WhisperModel(args.whisper_model, device=whisper_device, compute_type=whisper_compute)
    print(f"[hazır] Modeller {time.time() - t_load:.1f} sn'de yüklendi.", flush=True)

    manifest["engine"] = "yazgi-tts-1"
    manifest["voice"] = f"yazgi:{args.voice}"
    manifest["rate"] = "1.0x"

    done_count = 0
    t_all = time.time()
    for idx, it in enumerate(items, 1):
        sid = it["id"]
        mp3 = AUDIO_DIR / f"{sid}.mp3"
        if not args.force and sid in manifest["scenes"] and mp3.exists() and mp3.stat().st_size > 1000:
            print(f"[{idx:02d}/{len(items)}] [atla] {sid} ({manifest['scenes'][sid]['duration']:.1f} sn)", flush=True)
            continue

        base_seed = 2026 + (zlib.crc32(sid.encode("utf-8")) % 50000)
        norm_text = normalize(it["text"], BELIRSIZLIK_PRONUNCIATIONS)
        word_count = len(norm_text.split())
        best = None

        for attempt in range(1, 4):
            t0 = time.time()
            seed = base_seed + (attempt - 1) * 997
            audio = tts.say(
                it["text"],
                voice=args.voice,
                seed=seed,
                temperature=args.temperature,
                pred_temperature=args.pred_temperature,
            )
            raw_dur = len(audio) / RATE
            with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
                tmp_wav = Path(tf.name)
            with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tf2:
                tmp_mp3 = Path(tf2.name)
            try:
                sf.write(tmp_wav, audio, RATE)
                master_wav_to_mp3(tmp_wav, tmp_mp3, bitrate=args.bitrate)
                dur = ffprobe_duration(tmp_mp3) or raw_dur
                words = extract_words_whisper(whisper, tmp_mp3)
                cov = max(alignment_coverage(it["text"], words), alignment_coverage(norm_text, words))
                wps = word_count / max(1.0, dur)
                ok = cov >= 0.78 and 1.3 <= wps <= 3.8 and dur >= 8.0
                cand = (cov, dur, words, tmp_mp3.read_bytes(), time.time() - t0, wps)
                if best is None or cand[0] > best[0]:
                    best = cand
                if ok:
                    break
                print(f"  [tekrar {attempt}] {sid}: dur={dur:.1f}s, cov={cov:.2f}, wps={wps:.2f}", flush=True)
            finally:
                tmp_wav.unlink(missing_ok=True)
                tmp_mp3.unlink(missing_ok=True)

        cov, dur, words, mp3_bytes, elapsed, wps = best
        mp3.write_bytes(mp3_bytes)
        manifest["scenes"][sid] = {
            "chapter": it["chapter"],
            "title": it["title"],
            "file": f"audio/{sid}.mp3",
            "duration": round(dur, 3),
            "words": words,
        }
        manifest["scenes"] = dict(sorted(manifest["scenes"].items()))
        MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        done_count += 1
        print(
            f"[{idx:02d}/{len(items)}] [ok] {sid}: {dur:.1f} sn ({elapsed:.1f}s), "
            f"{len(words)} kelime, hizalama={cov*100:.0f}%, {len(mp3_bytes)//1024} KB",
            flush=True,
        )

    print(f"[bitti] {done_count} sahne {time.time() - t_all:.1f} sn'de üretildi.", flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", choices=["yazgi"], default=DEFAULT_ENGINE)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--only", nargs="*", default=None)
    ap.add_argument("--voice", default=DEFAULT_VOICE)
    ap.add_argument("--temperature", type=float, default=0.68)
    ap.add_argument("--pred-temperature", type=float, default=0.28)
    ap.add_argument("--bitrate", default="96k")
    ap.add_argument("--whisper-model", default="small")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    items = json.loads(NARRATION.read_text(encoding="utf-8"))
    if args.only:
        wanted = set(args.only)
        items = [x for x in items if x["id"] in wanted]

    if MANIFEST.exists() and not (args.force and not args.only):
        manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    else:
        manifest = {"scenes": {}}
    manifest.setdefault("scenes", {})

    run_yazgi(items, args, manifest)

    if not args.dry_run:
        scenes = manifest["scenes"]
        total = sum(v["duration"] for v in scenes.values())
        print(f"\n[özet] {len(scenes)} sahne, toplam {total:.1f} sn = {total/60:.1f} dk; ses: {manifest.get('voice')}")


if __name__ == "__main__":
    main()
