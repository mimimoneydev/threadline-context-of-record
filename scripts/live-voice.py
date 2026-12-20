#!/usr/bin/env python3
"""Synthesize narration with macOS `say` and mix into one WAV at exact times.

Usage: python3 scripts/live-voice.py spec.json

spec.json:
{
  "out": "/tmp/tl-build/voice.wav",
  "total": 64.9,
  "voice": "Samantha",
  "rate": 190,
  "segments": [ { "name": "intro", "at": 0.35, "text": "..." }, ... ]
}
"""
import array
import json
import os
import subprocess
import sys
import tempfile
import wave

RATE_HZ = 44100


def main():
    spec = json.load(open(sys.argv[1]))
    voice = spec.get("voice", "Samantha")
    rate = str(spec.get("rate", 190))
    total = float(spec["total"])
    out = spec["out"]

    master = array.array("h", [0]) * int(total * RATE_HZ)
    for seg in spec["segments"]:
        tmp = tempfile.NamedTemporaryFile(suffix=".wav", delete=False).name
        subprocess.run(
            ["say", "-v", voice, "-r", rate, "-o", tmp,
             "--file-format=WAVE", "--data-format=LEI16@44100", seg["text"]],
            check=True,
        )
        w = wave.open(tmp, "rb")
        frames = w.readframes(w.getnframes())
        w.close()
        os.unlink(tmp)

        samples = array.array("h")
        samples.frombytes(frames)
        start = int(seg["at"] * RATE_HZ)
        end = start + len(samples)
        if end > len(master):
            master.extend(array.array("h", [0]) * (end - len(master)))
        master[start:end] = samples
        print(f"  voice {seg['name']:6} at {seg['at']:6.2f}s  dur {len(samples) / RATE_HZ:5.2f}s")

    w = wave.open(out, "wb")
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(RATE_HZ)
    w.writeframes(master.tobytes())
    w.close()
    print(f"wrote {out} ({len(master) / RATE_HZ:.2f}s)")


if __name__ == "__main__":
    main()
