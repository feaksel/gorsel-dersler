"""RF dersi sahne seslendirmelerini ve kelime zamanlamalarını üretir.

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

# RF terimleri, standart adları, bilim insanları ve ek uyumlu okunuşlar.
# Uzun eşleşmeler yazgi_tts.frontend.before içinde önce uygulanır.
RF_PRONUNCIATIONS = {
    # Ders adı, grafik ve kısaltmalar
    "RF mühendisliği": "ar ef mühendisliği",
    "RF'in": "ar efin",
    "RF'e": "ar efe",
    "RF'te": "ar efte",
    "RF": "ar ef",
    "Chart'taki": "çarttaki",
    "Chart'tan": "çarttan",
    "Chart'a": "çarta",
    "Chart": "çart",
    "chart'taki": "çarttaki",
    "chart'tan": "çarttan",
    "chart'a": "çarta",
    "chart": "çart",
    "x": "iks",
    "w'nin": "dabılyunun",
    "watt": "vat",
    "w": "dabılyu",
    # S-parametreleri ve gösterim
    "S on birin": "es on birin",
    "S yirmi birin": "es yirmi birin",
    "S on bir": "es on bir",
    "S on iki": "es on iki",
    "S yirmi bir": "es yirmi bir",
    "S yirmi iki": "es yirmi iki",
    "S-parametreleri": "es parametreleri",
    "S parametreleri": "es parametreleri",
    "S matrisiyle": "es matrisiyle",
    "S matrisi": "es matrisi",
    # Kısaltmalar
    "VSWR'ye": "ve es dabılyu arye",
    "VSWR'si": "ve es dabılyu arsi",
    "VSWR'yi": "ve es dabılyu aryi",
    "VSWR'de": "ve es dabılyu arde",
    "VSWR'nin": "ve es dabılyu arnin",
    "VSWR": "ve es dabılyu ar",
    "VNA'lar": "ve en alar",
    "VNA'dan": "ve en adan",
    "VNA'nın": "ve en anın",
    "VNA": "ve en a",
    "SOLT": "solt",
    "SDR'ler": "es di arler",
    "SDR": "es di ar",
    "LNA'lar": "el en alar",
    "LNA'dan": "el en adan",
    "LNA'nın": "el en anın",
    "LNA'ya": "el en aya",
    "LNA": "el en a",
    "PA'yı": "pe ayı",
    "PA'lar": "pe alar",
    "PA": "pe a",
    "AESA'lar": "a e salar",
    "AESA": "a e sa",
    "Massive MIMO": "mesiv mimo",
    "MIMO": "mimo",
    "OFDM": "o ef de em",
    "QAM": "ku a me",
    "IIP3": "i i pe üç",
    "OIP3": "o i pe üç",
    "IP3": "i pe üç",
    "P1dB": "pe bir de be",
    "EIRP'li": "e i ar peli",
    "EIRP": "e i ar pe",
    "dBW EIRP'li": "de be ve e i ar peli",
    "dBW": "de be ve",
    "dBm'lik": "de be emlik",
    "dBm'e": "de be eme",
    "dBm": "de be em",
    "dBi": "de be i",
    "dB'ye": "de be ye",
    "dB'den": "de be den",
    "dB'lik": "de be lik",
    "dB": "de be",
    "GHz'deki": "gi ga hertsdeki",
    "GHz'de": "gi ga hertsde",
    "GHz'e": "gi ga hertse",
    "GHz": "gi ga herts",
    "MHz'lik": "me ga hertslik",
    "MHz'de": "me ga hertsde",
    "MHz'e": "me ga hertse",
    "MHz": "me ga herts",
    "kHz": "ki lo herts",
    "Hz": "herts",
    "SNR'yi": "se ne reyi",
    "SNR'ye": "se ne reye",
    "SNR'li": "se ne reli",
    "SNR'den": "se ne reden",
    "SNR": "se ne re",
    "NF'li": "en ef li",
    "NF'yi": "en efyi",
    "NF": "en ef",
    "k T B'ye": "ka te be ye",
    "k T B": "ka te be",
    "TE on'un": "te e onun",
    "TE on": "te e on",
    "WR-90": "dabılyu ar doksan",
    "RG-58": "ar ge elli sekiz",
    "FR-4": "ef er dört",
    "I/Q": "ay ku",
    "IIP3": "i i pe üç",
    "RBW": "ar be ve",
    "VBW": "ve be ve",
    "LISN": "lisın",
    "EMC": "i em si",
    "ESD": "i es di",
    "EFT": "i ef te",
    "CISPR 32": "sispır otuz iki",
    "CISPR": "sispır",
    "IEC 61000-4-2": "i e se altmış bir bin tire dört tire iki",
    "IEC 61000-4-3": "i e se altmış bir bin tire dört tire üç",
    "IEC 61000-4-4": "i e se altmış bir bin tire dört tire dört",
    "IEC": "i e se",
    "EN 55032": "e en elli beş bin otuz iki",
    "UTC": "u te ce",
    "GNSS": "ci en es es",
    "GPS": "ci pi es",
    "GSM": "ge es em",
    "RIS": "ris",
    "5G": "beş ge",
    "6G": "altı ge",
    "SAW": "sav",
    "BAW": "bav",
    "Duplexer'lar": "dublekserler",
    "duplexer'lar": "dublekserler",
    "duplexer": "dublekser",
    "L-network'tür": "el netvörktür",
    "L-network": "el netvörk",
    "network": "netvörk",
    "Dolph-Chebyshev": "dolf çebışef",
    "Chebyshev": "çebışef",
    "Butterworth": "batırvört",
    "Bessel": "besel",
    "Taylor": "teylor",
    "Wilkinson": "vilkinson",
    "Cassegrain": "kasegren",
    "Bode-Fano": "bod fano",
    "Klopfenstein": "klopfenştayn",
    "Yagi-Uda": "yagi uda",
    "Yagi": "yagi",
    "Vivaldi": "vivaldi",
    "Cohn": "kon",
    "Friis": "fris",
    "Fraunhofer": "fraunhofer",
    "Fresnel": "frenel",
    "Rayleigh": "reyley",
    "Rician": "rişyan",
    "Faraday": "faradey",
    "Phillip Smith": "filip smit",
    "Smith chart'taki": "smit çarttaki",
    "Smith chart'tan": "smit çarttan",
    "Smith chart": "smit çart",
    "Smith Chart": "smit çart",
    "Smith": "smit",
    "Veselago'nun": "veselagonun",
    "Veselago": "veselago",
    "Pendry'nin": "pendrinin",
    "Bell Laboratuvarlarında": "bel laboratuvarlarında",
    "Bell Laboratuvarları": "bel laboratuvarları",
    # Tekil harf ve kısa gösterimler
    "Z sıfır'ın": "ze sıfırın",
    "Z sıfır": "ze sıfır",
    "T sıfır": "te sıfır",
    "T e": "te e",
    "F eksi": "fe eksi",
    "F bir": "fe bir",
    "F iki": "fe iki",
    "F üç": "fe üç",
    "G'ler": "geler",
    "G bir G iki": "ge bir ge iki",
    "G bir": "ge bir",
    "G iki": "ge iki",
    "f bir ve f iki": "fe bir ve fe iki",
    "f bir": "fe bir",
    "f iki": "fe iki",
    "artı j": "artı je",
    "bir j": "bir je",
    "j'ye": "jeye",
    "j ohm": "je om",
    "j omega": "je omega",
    "j B": "je be",
    "F eşittir": "fe eşittir",
    "Q'dan": "kü dan",
    "ohm'a": "oma",
    "ohm'dan": "omdan",
    "ohm'u": "omu",
    "ohm'un": "omun",
    "Q'su": "kü su",
    "Q'lu": "kü lu",
    "Q'larıyla": "kü larıyla",
    "Q'ları": "kü ları",
    "Q eşittir": "kü eşittir",
    "Q değeri": "kü değeri",
    "Q faktörü": "kü faktörü",
    "Q arttıkça": "kü arttıkça",
    "Q elli": "kü elli",
    "Q karekök": "kü karekök",
    "Q çarpı": "kü çarpı",
    "Q bölü": "kü bölü",
    "Q": "kü",
    "ohm'dur": "omdur",
    "ohm'luk": "omluk",
    "ohm": "om",
    "Ω": "om",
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
            normed = normalize(it["text"], RF_PRONUNCIATIONS)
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
    tts = YazgiTTS(device=device, pronunciations=RF_PRONUNCIATIONS)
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
        norm_text = normalize(it["text"], RF_PRONUNCIATIONS)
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



