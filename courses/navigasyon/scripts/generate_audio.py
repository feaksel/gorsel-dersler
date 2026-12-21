"""Sahne seslendirmelerini ve kelime zamanlamalarını üretir (Sıfırdan Navigasyona).

Varsayılan motor: `yazgi` (`erkamk/yazgi-tts-1`, yerel nöral Türkçe erkek ses,
24 kHz kodek + ffmpeg yayın mastering + faster-whisper kelime hizalama).
Yedek motor: `edge` (Microsoft Edge TTS).

Kullanım:
  python scripts/generate_audio.py                         # eksik olanları üret (yazgi / male-01)
  python scripts/generate_audio.py --force                 # hepsini yeniden üret
  python scripts/generate_audio.py --only ch00-s1 ch01-s2
  python scripts/generate_audio.py --voice male-02         # alternatif derin erkek ses
  python scripts/generate_audio.py --engine edge --voice tr-TR-AhmetNeural
  python scripts/generate_audio.py --dry-run               # normalizasyon çıktısını denetle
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

# Navigasyon terimleri, standart adları, bilim insanları ve ek uyumlu okunuşlar.
# Uzun eşleşmeler yazgi_tts.frontend.before içinde önce uygulanır.
NAV_PRONUNCIATIONS = {
    # Kurumlar, standartlar ve çok kelimeli terimler
    "PPP-RTK": "pe pe pe ar te ke",
    "Gauss-Newton": "gaus nyutın",
    "Levenberg-Marquardt": "levenberg markvar",
    "WGS-84": "ve ge es seksen dört",
    "WGS 84": "ve ge es seksen dört",
    "C/A kodu": "si a kodu",
    "C/A": "si a",
    "L1/L5": "el bir el beş",
    "çift frekanslı": "çift frekanslı",
    "P eksi": "pe eksi",
    "H transpoze": "he transpoze",
    "F transpoze": "fe transpoze",
    "H'in tersi": "henin tersi",
    "H çarpı": "he çarpı",
    "P çarpı": "pe çarpı",
    "F çarpı": "fe çarpı",
    "Q ve R": "ku ve er",
    "Q ve R'nin": "ku ve erin",
    "Q'yu": "kuyu",
    "Q'yi": "kuyu",
    "Q'nun": "kunun",
    "R'yi": "eriyi",
    "R'nin": "erin",
    "R'yi olduğundan": "eriyi olduğundan",
    "K eşittir": "ke eşittir",
    "K bire": "ke bire",
    "K küçülür": "ke küçülür",
    "K büyür": "ke büyür",
    "H eşittir": "he eşittir",
    "S eşittir": "es eşittir",
    "S büyür": "es büyür",
    "S yüz": "es yüz",
    "F matrisi": "fe matrisi",
    "H matrisi": "he matrisi",
    "P eşittir": "pe eşittir",
    "I eksi": "ay eksi",
    "z ölçümünden": "ze ölçümünden",
    "z eksi": "ze eksi",
    "x eksi": "iks eksi",
    "x ve y": "iks ve ye",
    "x, y, z": "iks, ye, ze",
    "x, y, z ve": "iks, ye, ze ve",
    "X, Y, Z": "iks, ye, ze",
    "artı bir g": "artı bir ge",
    "eksi bir g": "eksi bir ge",
    "on miligal": "on miligal",
    "Z-Y-X": "ze ye iks",
    "ZYX": "ze ye iks",
    "birim küre": "birim küre",
    "gimbal lock": "gimbıl lok",
    "hard iron": "hard ayron",
    "soft iron": "soft ayron",
    "dead reckoning": "ded rekoning",
    "body eksenleri": "badi eksenleri",
    "sigma": "sigma",
    "tau": "tau",
    "psi": "psi",
    "delta": "delta",
    "mikrotesla": "mikrotesla",
    "megahertz": "megahertz",
    "gigahertz": "gigahertz",
    "nanosaniye": "nanosaniye",
    "mikroradyan": "mikroradyan",
    "miligal": "miligal",
    "santimetre": "santimetre",
    "kilometre": "kilometre",
    "mikrodenetleyicilerde": "mikrodenetleyicilerde",
    "İHA'lar": "i halar",
    "İHA'yı": "i hayı",
    "İHA'ların": "i haların",
    "İHA": "i ha",
    # Kısaltmalar
    "ECEF": "i si i ef",
    "ECI": "i si ay",
    "NED": "ned",
    "ENU": "i en yu",
    "GNSS'siz": "ge ne es esiz",
    "GNSS'in": "ge ne es esin",
    "GNSS'e": "ge ne es ese",
    "GNSS'i": "ge ne es esi",
    "GNSS": "ge ne es es",
    "GPS'in": "ge pe esin",
    "GPS'e": "ge pe ese",
    "GPS'te": "ge pe este",
    "GPS'ten": "ge pe esten",
    "GPS": "ge pe es",
    "GLONASS": "glonas",
    "BeiDou'nun": "beydovun",
    "BeiDou": "beydov",
    "Galileo": "galileo",
    "RTK'ya": "ar te keye",
    "RTK'nın": "ar te kenin",
    "RTK": "ar te ke",
    "DGPS": "de ge pe es",
    "PPP'de": "pe pe pede",
    "PPP": "pe pe pe",
    "SBAS": "esbas",
    "EGNOS": "egnos",
    "WAAS": "vas",
    "GAGAN": "gagan",
    "RTCM": "ar te se em",
    "LAMBDA": "lambda",
    "IMU'ya": "i em yuye",
    "IMU'nun": "i em yunun",
    "IMU'yu": "i em yuyu",
    "IMU": "i em yu",
    "IMU'sunda": "i em yusunda",
    "MEMS": "mems",
    "INS/GNSS": "i en es ge ne es es",
    "INS": "i en es",
    "ZUPT": "zapt",
    "EKF'nin": "i ke efin",
    "EKF'ten": "i ke eften",
    "EKF'de": "i ke efte",
    "EKF": "i ke ef",
    "UKF": "yu ke ef",
    "ESKF": "i es ke ef",
    "MEKF": "em i ke ef",
    "MAP": "map",
    "MMSE": "em em es i",
    "MLE": "em el i",
    "ARW": "a er ve",
    "HDOP": "eç dop",
    "VDOP": "ve dop",
    "PDOP": "pe dop",
    "TDOP": "te dop",
    "GDOP": "ge dop",
    "DOP": "dop",
    "UERE": "u i er i",
    "RAIM": "reym",
    "ARAIM": "a reym",
    "LiDAR": "laydar",
    "VIO": "vi ay o",
    "LIO": "li ay o",
    "PNT": "pe en te",
    "LEO": "le o",
    "MEO": "me o",
    "GEO": "ge o",
    "DCM": "de ce em",
    "L1": "el bir",
    "L2": "el iki",
    "L5": "el beş",
    "GB": "gi bi",
    "2B": "iki boyutlu",
    "3B": "üç boyutlu",
    "1B": "bir boyutlu",
    # Bilim insanları ve özel adlar
    "Rudolf Kalman'ın": "rudolf kalmanın",
    "Rudolf Kalman": "rudolf kalman",
    "Kalman'ı": "kalmanı",
    "Kalman'ın": "kalmanın",
    "Kalman filtresi": "kalman filtresi",
    "Kalman": "kalman",
    "Harrison'ın": "herisının",
    "Harrison": "herisın",
    "Sperry": "speri",
    "Apollo'nun": "apollonun",
    "Apollo": "apollo",
    "Sputnik'in": "sputnikin",
    "Sputnik": "sputnik",
    "Navstar": "navstar",
    "Trimble": "trimbl",
    "Coriolis": "koryolis",
    "Jacobian": "yakobiyen",
    "Taylor": "teylor",
    "Mahony": "mahoni",
    "Madgwick": "medcvik",
    "Unscented": "ansentıd",
    "Mahalanobis": "mahalanobis",
    "Allan": "alan",
    "Euler": "oyler",
    "Bayes": "beyz",
    "Levenberg": "levenberg",
    "Marquardt": "markvar",
    "Gauss": "gaus",
    "EKF'nin": "i ke efin",
    "Fixed": "Fiksıd",
    "fixed": "fiksıd",
    "float": "flot",
    "innovation": "inoveyşın",
    "heading": "heding",
    "Yaw": "Yav",
    "yaw": "yav",
    "K çarpı": "ke çarpı",
    "Q": "ku",
    "pitch": "piç",
    "roll": "rol",
    "biası": "biyazı",
    "bias": "biyas",
    "biaslar": "biyaslar",
    "biasları": "biyasları",
    "biasların": "biyasların",
    "biasının": "biyasının",
    "biasıyla": "biyasıyla",
    "biasına": "biyasına",
    "biasını": "biyasını",
    "biası": "biyası",
    "bias": "biyas",
    "doğrultma": "doğrultma",
}

# Yayın kalitesi mastering zinciri (sıcak, net, tutarlı -16 LUFS belgesel anlatımı)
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
    """captions.js alignTokens mantığına paralel hızlı kapsama oranı (0..1)."""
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


def extract_words_whisper(whisper_model, audio_path: Path, prompt_text: str = "") -> list[dict]:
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
            normed = normalize(it["text"], NAV_PRONUNCIATIONS)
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
    tts = YazgiTTS(device=device, pronunciations=NAV_PRONUNCIATIONS)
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
        norm_text = normalize(it["text"], NAV_PRONUNCIATIONS)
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
                # Beklenen konuşma hızı: Türkçe için ~1.4 - 3.6 kelime/sn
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
        # Sıralı manifest yaz
        manifest["scenes"] = dict(sorted(manifest["scenes"].items()))
        MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
        done_count += 1
        print(
            f"[{idx:02d}/{len(items)}] [ok] {sid}: {dur:.1f} sn ({elapsed:.1f}s), "
            f"{len(words)} kelime, hizalama={cov*100:.0f}%, {len(mp3_bytes)//1024} KB",
            flush=True,
        )

    print(f"[bitti] {done_count} sahne {time.time() - t_all:.1f} sn'de üretildi.", flush=True)


async def synth_edge_one(item, voice, rate, force, sem, manifest):
    import edge_tts

    sid = item["id"]
    mp3 = AUDIO_DIR / f"{sid}.mp3"
    if not force and sid in manifest["scenes"] and mp3.exists() and mp3.stat().st_size > 1000:
        print(f"[atla] {sid} ({manifest['scenes'][sid]['duration']:.1f} sn)", flush=True)
        return
    async with sem:
        for attempt in range(1, 5):
            try:
                tts = edge_tts.Communicate(item["text"], voice=voice, rate=rate, boundary="WordBoundary")
                words = []
                audio_bytes = 0
                with open(mp3, "wb") as f:
                    async for chunk in tts.stream():
                        t = chunk.get("type")
                        if t == "audio":
                            f.write(chunk["data"])
                            audio_bytes += len(chunk["data"])
                        elif t == "WordBoundary":
                            words.append({
                                "t": round(chunk["offset"] / 1e7, 3),
                                "d": round(chunk["duration"] / 1e7, 3),
                                "w": chunk["text"],
                            })
                if audio_bytes < 1000 or not words:
                    raise RuntimeError(f"boş çıktı (audio={audio_bytes}, words={len(words)})")
                dur = ffprobe_duration(mp3)
                if dur <= 0:
                    dur = max(w["t"] + w["d"] for w in words) + 0.15
                manifest["scenes"][sid] = {
                    "chapter": item["chapter"], "title": item["title"], "file": f"audio/{sid}.mp3",
                    "duration": round(dur, 3), "words": words,
                }
                manifest["scenes"] = dict(sorted(manifest["scenes"].items()))
                MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
                print(f"[ok] {sid}: {dur:.1f} sn, {len(words)} kelime, {mp3.stat().st_size // 1024} KB", flush=True)
                return
            except Exception as e:  # noqa: BLE001
                print(f"[yeniden dene {attempt}] {sid}: {e}", flush=True)
                await asyncio.sleep(2.0 * attempt)
        print(f"[HATA] {sid} üretilemedi", flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", choices=["yazgi", "edge"], default=DEFAULT_ENGINE)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--only", nargs="*", default=None)
    ap.add_argument("--voice", default=None)
    ap.add_argument("--rate", default=DEFAULT_EDGE_RATE)
    ap.add_argument("--temperature", type=float, default=0.68)
    ap.add_argument("--pred-temperature", type=float, default=0.28)
    ap.add_argument("--bitrate", default="96k")
    ap.add_argument("--whisper-model", default="small")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    if args.voice is None:
        args.voice = DEFAULT_VOICE if args.engine == "yazgi" else DEFAULT_EDGE_VOICE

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

    if args.engine == "yazgi":
        run_yazgi(items, args, manifest)
    else:
        manifest["engine"] = "edge-tts"
        manifest["voice"] = args.voice
        manifest["rate"] = args.rate
        if args.force and not args.only:
            manifest["scenes"] = {}
            MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False), encoding="utf-8")
        if sys.platform.startswith("win"):
            asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())

        async def _run():
            sem = asyncio.Semaphore(CONCURRENCY)
            await asyncio.gather(*(synth_edge_one(it, args.voice, args.rate, args.force, sem, manifest) for it in items))

        asyncio.run(_run())

    if not args.dry_run:
        scenes = manifest["scenes"]
        total = sum(v["duration"] for v in scenes.values())
        print(f"\n[özet] {len(scenes)} sahne, toplam {total:.1f} sn = {total/60:.1f} dk; ses: {manifest.get('voice')}")


if __name__ == "__main__":
    main()
