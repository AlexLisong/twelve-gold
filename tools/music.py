"""music.py <out.wav> [semitones]: original 24 s score for a gold cloth showcase, transposed per sign. 120 bpm, 48 beats, D minor. Every cut in showcase.js lands on a hit here."""
import sys
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, fftconvolve, lfilter

SR, BPM, BEATS = 44100, 120, 48
BEAT = 60 / BPM
N = int(SR * BEATS * BEAT)
TR = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
rng = np.random.default_rng(7)
mix = np.zeros((N, 2))


def hz(m: float) -> float:
    return 440.0 * 2 ** ((m + TR - 69) / 12)


def tt(dur: float) -> np.ndarray:
    return np.arange(int(SR * dur)) / SR


def lp(x: np.ndarray, f: float, order: int = 2) -> np.ndarray:
    b, a = butter(order, min(f, SR * 0.45) / (SR / 2))
    return lfilter(b, a, x)


def hp(x: np.ndarray, f: float, order: int = 2) -> np.ndarray:
    b, a = butter(order, f / (SR / 2), btype="high")
    return lfilter(b, a, x)


def add(beat: float, sig: np.ndarray, gain: float = 1.0, pan: float = 0.0, bus: np.ndarray = mix) -> None:
    i = int(round(beat * BEAT * SR))
    sig = sig[: max(0, N - i)]
    bus[i : i + len(sig), 0] += sig * gain * np.sqrt((1 - pan) / 2) * 1.414
    bus[i : i + len(sig), 1] += sig * gain * np.sqrt((1 + pan) / 2) * 1.414


def saw(f: float, dur: float, voices: int = 5, spread: float = 0.012) -> np.ndarray:
    t = tt(dur)
    out = np.zeros_like(t)
    for d in np.linspace(-spread, spread, voices):
        out += 2 * ((t * f * (1 + d) + rng.random()) % 1) - 1
    return out / voices


def kick() -> np.ndarray:
    t = tt(0.4)
    ph = 2 * np.pi * np.cumsum(45 + 130 * np.exp(-t * 32)) / SR
    return np.sin(ph) * np.exp(-t * 9) + 0.25 * hp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 180)


def boom() -> np.ndarray:
    t = tt(2.6)
    ph = 2 * np.pi * np.cumsum(32 + 70 * np.exp(-t * 14)) / SR
    return np.tanh(2.2 * np.sin(ph) * np.exp(-t * 1.9)) + 0.5 * lp(rng.standard_normal(len(t)), 240) * np.exp(-t * 3)


def snare(d: float = 18) -> np.ndarray:
    t = tt(0.3)
    return hp(rng.standard_normal(len(t)), 1400) * np.exp(-t * d) * 0.8 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30) * 0.6


def hat(d: float = 70) -> np.ndarray:
    t = tt(0.12)
    return hp(rng.standard_normal(len(t)), 7500) * np.exp(-t * d)


def crash() -> np.ndarray:
    t = tt(3.0)
    return hp(rng.standard_normal(len(t)), 4500) * np.exp(-t * 1.8)


def riser(beats: float) -> np.ndarray:
    t = tt(beats * BEAT)
    u = t / t[-1]
    tone = np.sin(2 * np.pi * np.cumsum(180 * 2 ** (u * 3.2)) / SR) * 0.25
    return (hp(rng.standard_normal(len(t)), 2500) * 0.6 + tone) * u**2.2


CH = {"Dm": ([50, 53, 57, 62], 38), "Bb": ([46, 50, 53, 58], 34), "F": ([53, 57, 60, 65], 41), "C": ([48, 52, 55, 60], 36)}
BARS = ["Dm", "Bb", "F", "C", "Dm", "Bb", "Dm", "Bb"]  # bars from beat 8, 4 beats each, to beat 40
LEAD = {"Dm": (69, 74), "Bb": (77, 74), "F": (72, 69), "C": (76, 79)}
wet = np.zeros((N, 2))  # reverb send


def pad(beat: float, name: str, beats: float, gain: float, cut: float = 1700) -> None:
    dur = beats * BEAT + 0.15
    t = tt(dur)
    sig = sum(saw(hz(m), dur, 5, 0.014) for m in CH[name][0]) / 4
    env = np.minimum(1, t / 0.03) * np.minimum(1, (dur - t) / 0.12)
    duck = 1 - 0.65 * np.exp(-((t / BEAT) % 1) * BEAT * 9)
    sig = lp(sig, cut) * env * duck
    add(beat, sig, gain, -0.25)
    add(beat, np.roll(sig, 331), gain, 0.25)
    add(beat, sig, gain * 0.5, 0, wet)


def bass(beat: float, m: int, gain: float) -> None:
    t = tt(BEAT / 2)
    sig = (lp(saw(hz(m), BEAT / 2, 2, 0.004), 420) + 0.8 * np.sin(2 * np.pi * hz(m) * t)) * np.minimum(1, t / 0.004) * np.exp(-t * 5)
    add(beat, sig, gain)


def pluck(beat: float, m: int, gain: float, pan: float) -> None:
    t = tt(0.3)
    sig = lp(saw(hz(m), 0.3, 3, 0.006), 3600) * np.exp(-t * 15)
    add(beat, sig, gain, pan)
    add(beat + 0.75, sig, gain * 0.35, -pan)
    add(beat, sig, gain * 0.6, pan, wet)


def lead(beat: float, m: int, beats: float, gain: float) -> None:
    dur = beats * BEAT
    t = tt(dur)
    f = hz(m) * (1 + 0.004 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.4))
    ph = np.cumsum(f) / SR
    sig = sum(2 * ((ph * (1 + d)) % 1) - 1 for d in (-0.006, 0, 0.006)) / 3
    sig = lp(sig, 2600) * np.minimum(1, t / 0.035) * np.minimum(1, (dur - t) / 0.08)
    add(beat, sig, gain, 0.08)
    add(beat, sig, gain * 0.8, 0, wet)


# ---- intro, beats 0-8: a dark drone, single hits on each strobe cut, a riser
t = tt(8 * BEAT)
raw = saw(hz(26), 8 * BEAT, 3, 0.006) + saw(hz(38), 8 * BEAT, 3, 0.008)
u = (t / t[-1]) ** 2
drone = (lp(raw, 140) * (1 - u) + lp(raw, 640) * u) * (0.35 + 0.65 * t / t[-1])
add(0, drone, 0.5)
add(0, drone, 0.2, 0, wet)
add(0, boom(), 0.55)
for b in (4, 5, 6, 7, 7.5):
    add(b, boom(), 0.5)
    add(b, snare(10), 0.28)
    add(b, snare(10), 0.25, 0, wet)
add(5, riser(3), 0.5)
for k in range(8):
    add(7 + k / 8, hat(), 0.12 + 0.03 * k)

# ---- drop 1 (8-24), build (24-32), drop 2 (32-40)
for bar, name in enumerate(BARS):
    b0 = 8 + bar * 4
    build, big = 4 <= bar < 6, bar >= 6
    pad(b0, name, 4, 0.2 if build else 0.26, 900 + 500 * (bar - 4) if build else 1500 + (700 if big else 0))
    tones = CH[name][0]
    for k in range(16):
        pluck(b0 + k / 4, tones[(k * 3) % 4] + 12 + (12 if k % 8 >= 6 else 0), 0.11 + (0.04 if big else 0), 0.5 if k % 2 else -0.5)
    if not build:
        for k in range(8):
            bass(b0 + k / 2, CH[name][1] + (12 if k % 4 == 3 else 0), 0.42)
        for k in range(4):
            add(b0 + k, kick(), 0.95)
            add(b0 + k + 0.5, hat(), 0.2, 0.3)
            if big:
                add(b0 + k + 0.25, hat(110), 0.12, -0.3)
                add(b0 + k + 0.75, hat(110), 0.12, -0.3)
            if k % 2:
                add(b0 + k, snare(), 0.5)
                add(b0 + k, snare(), 0.22, 0, wet)
    if bar >= 2 and not build:
        hi = 12 if big else 0
        lead(b0, LEAD[name][0] + hi, 2, 0.2)
        lead(b0 + 2, LEAD[name][1] + hi, 2, 0.2)
for b in (8, 16, 32):
    add(b, boom(), 0.8)
    add(b, crash(), 0.3 if b != 16 else 0.16)
    add(b, crash(), 0.2, 0, wet)
# build: one hit per fast cut, then the roll
add(24, boom(), 0.7)
for k in range(4):
    add(24 + k, snare(14), 0.5)
    add(24 + k, kick(), 0.7)
for k in range(4):
    add(28 + k / 2, snare(16), 0.38 + 0.03 * k)
    if k % 2 == 0:
        add(28 + k / 2, kick(), 0.7)
for k in range(8):
    add(30 + k / 4, snare(22), 0.3 + 0.045 * k)
for k in (0, 1):
    add(30 + k, kick(), 0.7)
add(28, riser(4), 0.6)

# ---- ending: F, C, then the last D hit that rings out
for b, name in ((40, "F"), (42, "C")):
    pad(b, name, 2, 0.28, 2000)
    add(b, kick(), 0.95)
    add(b, boom(), 0.45)
    lead(b, LEAD[name][1] + 12, 2, 0.2)
    for k in range(8):
        pluck(b + k / 4, CH[name][0][(k * 3) % 4] + 12, 0.12, 0.5 if k % 2 else -0.5)
        bass(b + k / 2, CH[name][1], 0.4) if k < 4 else None
for k in range(4):
    add(43 + k / 4, snare(20), 0.34 + 0.06 * k)
add(44, boom(), 1.0)
add(44, crash(), 0.36)
add(44, crash(), 0.25, 0, wet)
t = tt(4 * BEAT)
final = lp(sum(saw(hz(m), 4 * BEAT, 7, 0.012) for m in (38, 50, 57, 62, 69, 74)) / 6, 2400) * np.minimum(1, t / 0.01) * np.exp(-t * 1.5)
add(44, final, 0.6, -0.2)
add(44, np.roll(final, 401), 0.6, 0.2)
add(44, final, 0.5, 0, wet)
lead(44, 86, 3.5, 0.13)

# ---- reverb, limiter, fades
tr = tt(2.2)
ir = np.stack([rng.standard_normal(len(tr)) * np.exp(-tr * 2.8) for _ in range(2)], axis=1)
ir = hp(ir.T, 250).T / 60
rev = np.stack([fftconvolve(wet[:, c], ir[:, c])[:N] for c in range(2)], axis=1)
out = mix + 0.55 * rev
out = np.tanh(out * 1.25) / np.tanh(1.25)
out /= np.max(np.abs(out)) / 0.94
fo = int(SR * 0.5)
out[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 2
path = Path(sys.argv[1])
path.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(path), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((out * 32767).astype("<i2").tobytes())
sys.stdout.write(f"{path} {N / SR:.2f}s peak {np.max(np.abs(out)):.2f}\n")
