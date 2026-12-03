"""Verify timeline/cues.json integrity and final rendered 1080p MP4."""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(r"f:\Annual Function\Class 5\class5-act-render")
CUES_PATH = ROOT / "timeline" / "cues.json"
BRAIN_DIR = Path(r"C:\Users\mahes\.gemini\antigravity\brain\18d6abb8-d8d3-46a5-a71f-70b9c54daf60")


def validate_cues() -> int:
    with open(CUES_PATH, "r", encoding="utf-8") as f:
        cues = json.load(f)

    assert cues["fps"] == 30
    assert abs(cues["durationSec"] - 478.53) < 1e-6
    assert cues["totalFrames"] == 14356

    scenes = cues["scenes"]
    assert len(scenes) == 10
    assert abs(scenes[0]["startSec"] - 0.0) < 1e-6
    assert abs(scenes[-1]["endSec"] - cues["durationSec"]) < 1e-6

    total_shots = 0
    total_kt = 0
    for idx, sc in enumerate(scenes):
        if idx > 0:
            assert abs(sc["startSec"] - scenes[idx - 1]["endSec"]) < 1e-6, f"Gap before {sc['id']}"
        shots = sc["shots"]
        assert abs(shots[0]["startSec"] - sc["startSec"]) < 1e-6
        assert abs(shots[-1]["endSec"] - sc["endSec"]) < 1e-6
        for s_idx, sh in enumerate(shots):
            total_shots += 1
            if s_idx > 0:
                assert abs(sh["startSec"] - shots[s_idx - 1]["endSec"]) < 1e-6, f"Shot gap in {sc['id']}"
            assert sh["endSec"] > sh["startSec"]
            if sh["assetType"] == "ai_scene":
                assert (ROOT / "assets" / "scenes" / f"{sh['assetKey']}.png").exists(), sh["assetKey"]
            elif sh["assetType"] == "yt_clip":
                assert (ROOT / "assets" / "yt_clips" / f"{sh['assetKey']}.mp4").exists(), sh["assetKey"]

        kts = sc.get("kineticTexts", [])
        for k_idx, kt in enumerate(kts):
            total_kt += 1
            assert kt["startSec"] >= sc["startSec"] - 1e-6
            assert kt["endSec"] <= sc["endSec"] + 1e-6
            assert kt["endSec"] > kt["startSec"]
            if k_idx > 0:
                assert kt["startSec"] >= kts[k_idx - 1]["endSec"] - 1e-6

    print(f"CUES VALID: {len(scenes)} scenes, {total_shots} shots, {total_kt} kineticTexts, 14356 frames")
    return 0


def verify_final(mp4_path: Path) -> int:
    if not mp4_path.exists():
        print(f"MISSING: {mp4_path}")
        return 1

    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,pix_fmt,sample_rate,channels,nb_frames", "-of", "json", str(mp4_path)],
        text=True,
    )
    meta = json.loads(out)
    dur = float(meta["format"]["duration"])
    vs = [s for s in meta["streams"] if s["codec_type"] == "video"][0]
    aus = [s for s in meta["streams"] if s["codec_type"] == "audio"][0]
    print("VIDEO:", vs)
    print("AUDIO:", aus)
    print(f"DURATION: {dur:.3f}s (expected ~478.53s)")

    assert int(vs["width"]) == 1920 and int(vs["height"]) == 1080
    assert abs(dur - 478.53) <= 0.3
    assert int(aus["channels"]) == 2

    frames_dir = BRAIN_DIR / "scratch" / "final_keyframes"
    frames_dir.mkdir(parents=True, exist_ok=True)
    with open(CUES_PATH, "r", encoding="utf-8") as f:
        cues = json.load(f)

    timestamps = []
    for sc in cues["scenes"]:
        mid = round((sc["startSec"] + sc["endSec"]) / 2, 2)
        timestamps.append((mid, f"{sc['id']}_mid"))
        if sc.get("kineticTexts"):
            kt = sc["kineticTexts"][0]
            kmid = round((kt["startSec"] + kt["endSec"]) / 2, 2)
            timestamps.append((kmid, f"{sc['id']}_kt"))

    for i, (ts, label) in enumerate(timestamps, start=1):
        jpg = frames_dir / f"{i:02d}_{ts:06.2f}s_{label}.jpg"
        subprocess.run(["ffmpeg", "-y", "-ss", str(ts), "-i", str(mp4_path), "-frames:v", "1", "-q:v", "3", str(jpg)], check=True, capture_output=True)
    print(f"Extracted {len(timestamps)} keyframes to {frames_dir}")
    return 0


if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "cues"
    if mode == "cues":
        raise SystemExit(validate_cues())
    elif mode == "final":
        target = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(r"f:\Final\Class 5 - Annual Function Video.mp4")
        raise SystemExit(verify_final(target))
