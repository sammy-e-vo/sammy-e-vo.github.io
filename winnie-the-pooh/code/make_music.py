#!/usr/bin/env python3
"""Make a gentle, original music-box waltz (26 seconds, loops with the animation)."""
import wave

import numpy as np

SR = 44100
BEAT = 26.0 / 39                 # 13 bars of 3/4 = 26 seconds
A4 = 69
N = {"F3": 53, "G3": 55, "A3": 57, "Bb3": 58, "C4": 60, "D4": 62, "E4": 64, "F4": 65,
     "G4": 67, "A4": 69, "Bb4": 70, "C5": 72, "D5": 74, "E5": 76, "F5": 77, "G5": 79, "A5": 81}

melody = [  # (note, beats) bar by bar
    [("A4", 1), ("C5", 1), ("F5", 1)],
    [("E5", 2), ("D5", 1)],
    [("D5", 1), ("F5", 1), ("A5", 1)],
    [("G5", 2), ("F5", .5), ("E5", .5)],
    [("F5", 1), ("C5", 1), ("A4", 1)],
    [("G4", 1), ("C5", 1), ("E5", 1)],
    [("D5", 1.5), ("C5", .5), ("Bb4", 1)],
    [("C5", 3)],
    [("A4", 1), ("C5", 1), ("F5", 1)],
    [("A5", 2), ("G5", .5), ("F5", .5)],
    [("F5", 1), ("D5", 1), ("G5", 1)],
    [("E5", 1.5), ("F5", .5), ("G5", 1)],
    [("F5", 3)],
]
chords = [("F3", "A3", "C4"), ("C4", "E4", "G4"), ("D4", "F4", "A4"), ("Bb3", "D4", "F4"),
          ("F3", "A3", "C4"), ("C4", "E4", "G4"), ("Bb3", "D4", "F4"), ("C4", "E4", "G4"),
          ("F3", "A3", "C4"), ("D4", "F4", "A4"), ("Bb3", "D4", "F4"), ("C4", "E4", "G4"),
          ("F3", "A3", "C4")]


def hz(n):
    return 440.0 * 2 ** ((N[n] - A4) / 12)


def chime(f, dur, vol):
    t = np.arange(int(SR * dur)) / SR
    env = np.exp(-t * 3.2) * np.minimum(t / 0.004, 1)
    tone = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 4)
            + 0.12 * np.sin(2 * np.pi * 4.2 * f * t) * np.exp(-t * 9))
    return tone * env * vol


total = int(SR * 26.0)
out = np.zeros(total + SR * 3)


def place(sig, start):
    i = int(start * SR)
    out[i:i + len(sig)] += sig


for bar, notes in enumerate(melody):
    b = bar * 3
    for n, d in notes:
        place(chime(hz(n), 2.5, 0.32), b * BEAT)
        b += d
    root, third, fifth = chords[bar]
    place(chime(hz(root) / 2, 2.5, 0.22), bar * 3 * BEAT)
    place(chime(hz(third), 1.5, 0.10), (bar * 3 + 1) * BEAT)
    place(chime(hz(fifth), 1.5, 0.10), (bar * 3 + 2) * BEAT)

# simple room echo
for delay, g in ((0.11, 0.3), (0.23, 0.2), (0.37, 0.12)):
    d = int(delay * SR)
    out[d:] += out[:-d] * g

# fold the tail back onto the start so it loops smoothly
tail = out[total:]
out = out[:total]
out[:len(tail)] += tail
out = out / np.abs(out).max() * 0.6

with wave.open("music.wav", "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((out * 32767).astype(np.int16).tobytes())
print("wrote music.wav")
