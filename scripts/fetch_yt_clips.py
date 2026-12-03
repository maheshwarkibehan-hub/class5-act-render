"""Fetch, verify, and trim >=1080p30 H.264 B-roll clips for Class 5 Annual Function.

Every clip in `assets/yt_clips/` is:
- Downloaded via yt-dlp `bv*[height>=1080][ext=mp4]/bv*[height>=1080]`
- Verified >= 1920x1080 via ffprobe
- Audio stripped (`-an`), 1920x1080, 30fps, yuv420p, libx264 +faststart
- Sampled at start/mid/end frames into `scratch/yt_qc/` for visual watermark/caption inspection
"""

from __future__ import annotations

import concurrent.futures
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(r"f:\Annual Function\Class 5\class5-act-render")
OUT_DIR = ROOT / "assets" / "yt_clips"
RAW_DIR = Path(r"C:\Users\mahes\.gemini\antigravity\brain\18d6abb8-d8d3-46a5-a71f-70b9c54daf60\scratch\yt_raw")
QC_DIR = Path(r"C:\Users\mahes\.gemini\antigravity\brain\18d6abb8-d8d3-46a5-a71f-70b9c54daf60\scratch\yt_qc")

CLIP_SPECS = [
    # Scene 1: Intro (education, globe, smartphone scrolling)
    {"name": "students_study_01.mp4", "yt_id": "Bm1NtTAtBAA", "section": None, "trim_start": 1.0, "duration": 15.0},
    {"name": "earth_orbit_01.mp4", "yt_id": "FG0fTKAqZ5g", "section": "*10-45", "trim_start": 2.0, "duration": 25.0},
    {"name": "phone_night_01.mp4", "yt_id": "9yU08rIHZT0", "section": None, "trim_start": 1.0, "duration": 16.0},
    # Scene 2: Song 1 (warm connection, scenic golden hour, fiber lights)
    {"name": "fiber_glow_01.mp4", "yt_id": "nfisQ7w5Nto", "section": None, "trim_start": 1.0, "duration": 14.0},
    {"name": "golden_mountains_01.mp4", "yt_id": "v1pFabYPAdw", "section": None, "trim_start": 0.5, "duration": 10.0},
    {"name": "earth_night_01.mp4", "yt_id": "Pb73Yr1APSA", "section": None, "trim_start": 0.5, "duration": 15.0},
    # Scene 3: WhatsApp (earth spinning / high speed data)
    {"name": "earth_spin_01.mp4", "yt_id": "_Sl8diqCAFw", "section": None, "trim_start": 0.5, "duration": 15.0},
    {"name": "data_stream_01.mp4", "yt_id": "fqYNZlkjIoI", "section": None, "trim_start": 0.5, "duration": 10.0},
    # Scene 4: Song 2 (Love You Zindagi - joyful ocean, balloons, fireworks, sky)
    {"name": "ocean_drone_01.mp4", "yt_id": "278IRQ6HSi4", "section": None, "trim_start": 1.0, "duration": 22.0},
    {"name": "balloons_sky_01.mp4", "yt_id": "MTumktKSjn0", "section": None, "trim_start": 0.5, "duration": 14.0},
    {"name": "clouds_sky_01.mp4", "yt_id": "0_jNjpVxUt0", "section": None, "trim_start": 1.0, "duration": 20.0},
    {"name": "sea_waves_01.mp4", "yt_id": "of2iqLft2-A", "section": None, "trim_start": 1.0, "duration": 20.0},
    # Scene 5: YouTube & Snapchat (cooking, stock charts, dreamy kids, neon tunnel)
    {"name": "indian_cooking_01.mp4", "yt_id": "FeVSINPp3tU", "section": None, "trim_start": 0.5, "duration": 9.0},
    {"name": "stock_chart_01.mp4", "yt_id": "EEX0EHTTePE", "section": None, "trim_start": 0.5, "duration": 14.0},
    {"name": "neon_drive_01.mp4", "yt_id": "caiypMvxLWM", "section": None, "trim_start": 0.5, "duration": 15.0},
    # Scene 6: Song 3 (Ban Gaya Kutta - cute funny dogs + neon party tunnel)
    {"name": "cute_puppy_01.mp4", "yt_id": "bpzs_yMUz9M", "section": None, "trim_start": 0.5, "duration": 10.0},
    {"name": "dogs_playing_01.mp4", "yt_id": "9j58T842lHw", "section": None, "trim_start": 1.0, "duration": 22.0},
    {"name": "puppy_playtime_01.mp4", "yt_id": "uj6iUMwPUbE", "section": None, "trim_start": 0.5, "duration": 20.0},
    # Scene 7 & 8: Instagram + South Indian Tamil Festival Dance
    {"name": "diwali_diyas_01.mp4", "yt_id": "X2rlyNaGr0g", "section": None, "trim_start": 0.5, "duration": 14.0},
    {"name": "concert_lights_01.mp4", "yt_id": "XeaAT-wTLuM", "section": None, "trim_start": 1.0, "duration": 28.0},
    {"name": "neon_tunnel_01.mp4", "yt_id": "CS1JspTycks", "section": None, "trim_start": 1.0, "duration": 25.0},
    # Scene 9: AI Awakening (circuit board, plexus network, futuristic city)
    {"name": "circuit_board_01.mp4", "yt_id": "3CZSKst5fyE", "section": "*5-40", "trim_start": 1.0, "duration": 28.0},
    {"name": "neural_plexus_01.mp4", "yt_id": "eFMbpir3rvg", "section": None, "trim_start": 0.5, "duration": 12.0},
    {"name": "cyber_city_01.mp4", "yt_id": "Xt2eBIQGN0k", "section": None, "trim_start": 1.0, "duration": 25.0},
    # Scene 10: Finale (sunrise from space, fireworks celebration, blue network)
    {"name": "space_sunrise_01.mp4", "yt_id": "2PVtJNvNpbM", "section": "*1-35", "trim_start": 1.0, "duration": 28.0},
    {"name": "earth_daynight_01.mp4", "yt_id": "_XE_1isOEBA", "section": None, "trim_start": 0.5, "duration": 14.0},
    {"name": "fireworks_01.mp4", "yt_id": "0e2L7z5LHDY", "section": "*2-32", "trim_start": 1.0, "duration": 24.0},
    {"name": "blue_network_01.mp4", "yt_id": "5EXeTcGQnnE", "section": None, "trim_start": 0.5, "duration": 18.0},
]


def ffprobe_streams(path: Path) -> list[dict]:
    res = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,pix_fmt,duration", "-of", "json", str(path)],
        capture_output=True, text=True, check=True,
    )
    return json.loads(res.stdout).get("streams", [])


def process_clip(spec: dict) -> dict:
    name = spec["name"]
    raw_path = RAW_DIR / f"{Path(name).stem}__{spec['yt_id']}.mp4"
    out_path = OUT_DIR / name

    if not raw_path.exists():
        cmd = [
            "yt-dlp", "-4", "--no-warnings",
            "-S", "res:1080",
            "-f", "bv*[height>=1080][ext=mp4]/bv*[height>=1080]",
            "--concurrent-fragments", "4",
            "-o", str(raw_path),
        ]
        if spec["section"]:
            cmd.extend(["--download-sections", spec["section"]])
        cmd.append(f"https://www.youtube.com/watch?v={spec['yt_id']}")
        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode != 0:
            return {"name": name, "error": f"yt-dlp failed: {r.stderr[-300:]}"}

    streams = [s for s in ffprobe_streams(raw_path) if s.get("codec_type") == "video"]
    if not streams:
        return {"name": name, "error": "no video stream"}
    rw, rh = int(streams[0]["width"]), int(streams[0]["height"])
    if rw < 1920 or rh < 1080:
        return {"name": name, "error": f"raw resolution too low: {rw}x{rh}"}

    if not out_path.exists():
        vf = "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1"
        cmd = [
            "ffmpeg", "-y",
            "-ss", str(spec["trim_start"]),
            "-i", str(raw_path),
            "-t", str(spec["duration"]),
            "-an", "-vf", vf, "-r", "30",
            "-c:v", "libx264", "-preset", "fast", "-crf", "18",
            "-pix_fmt", "yuv420p", "-movflags", "+faststart",
            str(out_path),
        ]
        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode != 0:
            return {"name": name, "error": f"ffmpeg failed: {r.stderr[-300:]}"}

    ostreams = [s for s in ffprobe_streams(out_path) if s.get("codec_type") == "video"]
    v = ostreams[0]
    dur = float(v.get("duration") or spec["duration"])
    stem = Path(name).stem
    for tag, frac in [("start", 0.1), ("mid", 0.5), ("end", 0.85)]:
        ts = max(0.1, min(dur - 0.1, dur * frac))
        jpg = QC_DIR / f"{stem}_{tag}.jpg"
        if not jpg.exists():
            subprocess.run(["ffmpeg", "-y", "-ss", f"{ts:.2f}", "-i", str(out_path), "-frames:v", "1", "-q:v", "3", str(jpg)], capture_output=True)

    return {
        "name": name,
        "w": int(v["width"]),
        "h": int(v["height"]),
        "dur": round(dur, 2),
        "size_mb": round(out_path.stat().st_size / (1024 * 1024), 2),
    }


def main() -> int:
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    QC_DIR.mkdir(parents=True, exist_ok=True)

    ok, errs = [], []
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        futs = [pool.submit(process_clip, spec) for spec in CLIP_SPECS]
        for fut in concurrent.futures.as_completed(futs):
            res = fut.result()
            if "error" in res:
                errs.append(res)
                print("ERR:", json.dumps(res), flush=True)
            else:
                ok.append(res)
                print("OK :", json.dumps(res), flush=True)
    print(f"Summary: {len(ok)}/{len(CLIP_SPECS)} succeeded, {len(errs)} failed")
    return 0 if not errs else 1


if __name__ == "__main__":
    raise SystemExit(main())
