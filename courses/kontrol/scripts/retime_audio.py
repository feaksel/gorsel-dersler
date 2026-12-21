"""Ses dosyalarını hafifçe yavaşlatır (ffmpeg atempo) ve manifest zamanlamalarını ölçekler.

Amaç: TTS'in doğal konuşma temposu bazı sahnelerde hedef anlatım süresinin biraz altında kalırsa
(ör. 43,5 dk), tüm anlatımı yeknesak biçimde ~46 dk hedef bandına çekmek. Zaman damgaları
doğrusal ölçeklendiği için kelime-kelime altyazı senkronu korunur (pitch değişmez).

Kullanım:
  python scripts/retime_audio.py 0.95
"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO = ROOT / "public" / "audio"
MANIFEST = AUDIO / "manifest.json"


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(path)],
        text=True,
    ).strip()
    return round(float(out), 3)


def main():
    factor = float(sys.argv[1]) if len(sys.argv) > 1 else 0.95
    if not (0.75 <= factor <= 1.05):
        raise SystemExit("factor 0.75–1.05 aralığında olmalı")
    if abs(factor - 1.0) < 1e-6:
        print("factor=1.0 → işlem yok")
        return
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    scale = 1.0 / factor
    scenes = manifest.get("scenes", {})
    total_before = total_after = 0.0
    for i, (sid, entry) in enumerate(scenes.items(), 1):
        mp3 = AUDIO / f"{sid}.mp3"
        if not mp3.exists():
            print(f"[atla] {sid}: dosya yok")
            continue
        tmp = AUDIO / f"_{sid}.tmp.mp3"
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-i", str(mp3), "-af", f"atempo={factor}",
             "-ac", "1", "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "96k", str(tmp)],
            check=True,
        )
        old_dur = float(entry.get("duration", 0))
        tmp.replace(mp3)
        new_dur = probe_duration(mp3)
        entry["duration"] = new_dur
        for w in entry.get("words", []):
            w["t"] = round(float(w["t"]) * scale, 3)
            w["d"] = round(float(w["d"]) * scale, 3)
        total_before += old_dur
        total_after += new_dur
        if i % 10 == 0 or i == len(scenes):
            print(f"[{i:02d}/{len(scenes)}] {sid}: {old_dur:.2f} → {new_dur:.2f} sn", flush=True)
    manifest["tempo"] = f"{factor:.2f}x (atempo; konuşma temposu ölçeklendi)"
    manifest["retimeScale"] = round(scale, 6)
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"[bitti] {total_before:.1f} sn → {total_after:.1f} sn ({total_after/60:.1f} dk), factor={factor}")


if __name__ == "__main__":
    main()
