#!/usr/bin/env python3
"""
pooh.py - a little ASCII love story for my Pooh, from your Piglet.

Made in the style of the_archer.py: one small world on a dark, quiet
screen, ray-marched characters drawn in ASCII, one slow camera that never
cuts, and a soundtrack (song.m4a, from Sammy's video) that it is timed to.

  0-4s    a storybook opens: "winnie the pooh"; sparkles fly out of the page
  3-9s    morning under the honey tree: Pooh sits, then stretches
  8-12s   Piglet comes running... "the part when you and me... become we":
          they hug, and a heart lights up above them
  15-49s  they sit together holding hands while the quote is written above:
          "If you live to be a hundred, I want to live to be a hundred minus
          one day, so I never have to live without you."
          (peekaboo on "I do like surprises", the music swells at 34.9 s and
          the heart bursts, then a little honey on "rumbly in my tumbly")
  49-75s  they get up and walk through the woods, hand in hand
  75-97s  they sit on the hill under the stars; the stars draw a heart one
          beat at a time, "I love you, Pooh", and it bursts into fireworks on
          the song's biggest hit and stays a while

Run: python3 pooh.py   (Ctrl+C to quit)
"""
import math
import os
import subprocess
import sys
import time

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
LOOP = 97.5                      # the song (92.5 s) plus quiet time on the heart
PRE = 8.0                        # the storybook plays this long before the song starts
FPS = 24
RAMP = " .:-=+*#%@"              # dark -> bright characters
BG = np.array([16, 15, 24], np.float32)

QUOTE = [(16.8, "If you live to be a hundred,"),
         (21.4, "I want to live to be a hundred minus one day,"),
         (27.0, "so I never have to live without you.")]
QUOTE_END = 33.8
LOVE1 = "I   l o v e   y o u ,   P o o h"
LOVE2 = "love always, your Piglet"

# material id -> base colour
MATS = {
    0: (150, 125, 200),  # ground dots
    1: (236, 168, 58),   # Pooh's fur
    2: (255, 222, 150),  # Pooh's tummy and muzzle
    3: (40, 28, 30),     # eyes and nose
    4: (250, 178, 192),  # Piglet
    5: (120, 196, 128),  # Piglet's striped jumper
    6: (105, 78, 72),    # tree bark
    7: (255, 50, 78),    # the heart
    8: (70, 120, 96),    # leaves
    9: (232, 128, 150),  # Piglet's snout and ears
    10: (214, 136, 58),  # honey pot
}
MAT_COLS = np.array([MATS[i] for i in range(len(MATS))], np.float32)


# ------------------------------------------------------------ the soundtrack
def _load(name, fallback):
    try:
        return np.load(os.path.join(HERE, name))
    except OSError:
        return fallback


ENV = _load("envelope.npy", np.full(2400, 0.5, np.float32))
BEATS = _load("beats.npy", np.arange(11.84, 87.6, 1.03)).astype(float)
HITS_T, HITS_S = _load("hits.npy", np.stack([BEATS, np.full(len(BEATS), 0.4)])).astype(float)


def loud(t):
    return float(ENV[min(max(int(t * 24), 0), len(ENV) - 1)])


def kick(t):
    """A flash that decays after each big hit in the song (0..1)."""
    m = (HITS_T <= t) & (HITS_T > t - 1.0)
    return float(min(1.0, (HITS_S[m] * np.exp(-(t - HITS_T[m]) * 7)).sum()))


def pulse(t):
    k = int(np.searchsorted(BEATS, t, side="right")) - 1
    a = t - BEATS[k] if k >= 0 else 9.0
    return math.exp(-a * 5) if a < 3 else 0.0


# ----------------------------------------------------------------- helpers
def smooth(a, b, x):
    t = min(max((x - a) / (b - a), 0.0), 1.0)
    return t * t * (3 - 2 * t)


def window(a, b, x, edge=0.5):
    return smooth(a, a + edge, x) * (1 - smooth(b - edge, b, x))


def norm(v):
    return v / np.linalg.norm(v)


def length(v):
    return np.sqrt((v * v).sum(-1))


def lerp(a, b, k):
    return a + (b - a) * k


V = lambda *a: np.array(a, np.float32)


def keyed(t, keys):
    """Smoothly ease between (time, values...) keyframes."""
    if t <= keys[0][0]:
        return keys[0][1:]
    for k0, k1 in zip(keys, keys[1:]):
        if t <= k1[0]:
            k = smooth(k0[0], k1[0], t)
            return tuple(lerp(a, b, k) for a, b in zip(k0[1:], k1[1:]))
    return keys[-1][1:]


# ------------------------------------------------------------ SDF library
def sd_sphere(p, c, r):
    return length(p - c) - r


def sd_ellipsoid(p, c, r):
    q = p - c
    k0 = length(q / r)
    k1 = length(q / (r * r))
    return k0 * (k0 - 1.0) / (k1 + 1e-6)


def sd_capsule(p, a, b, r):
    pa, ba = p - a, b - a
    h = np.clip((pa @ ba) / (ba @ ba + 1e-9), 0.0, 1.0)
    return length(pa - h[:, None] * ba) - r


def sd_heart(p, c, s):
    """Inigo Quilez's 2D heart, extruded along z and rounded."""
    q = (p - c) / s
    x = np.abs(q[:, 0])
    y = q[:, 1] + 0.55
    z = q[:, 2]
    lobe = np.sqrt((x - 0.25) ** 2 + (y - 0.75) ** 2) - math.sqrt(2) / 4
    m = np.maximum(x + y, 0.0) * 0.5
    tip = np.sqrt(np.minimum(x ** 2 + (y - 1) ** 2, (x - m) ** 2 + (y - m) ** 2)) * np.sign(x - y)
    d2 = np.where(x + y > 1, lobe, tip)
    wy = np.abs(z) - 0.02
    d = (np.minimum(np.maximum(d2, wy), 0)
         + np.sqrt(np.maximum(d2, 0) ** 2 + np.maximum(wy, 0) ** 2) - 0.22)
    return d * s


# ------------------------------------------------------------ characters
# Each character is built in its own little space: x = its side, y = up,
# z = the way it faces. yaw 0 faces the camera.
def frame(yaw):
    f = V(math.sin(yaw), 0, -math.cos(yaw))
    s = V(math.cos(yaw), 0, math.sin(yaw))
    return s, f


def to_local(pt, root, s, f):
    d = pt - root
    return V(float(d @ s), float(d[1]), float(d @ f))


def turn_head(o, yaw, pitch):
    x, y, z = (float(c) for c in o)
    y, z = y * math.cos(pitch) + z * math.sin(pitch), z * math.cos(pitch) - y * math.sin(pitch)
    x, z = x * math.cos(yaw) + z * math.sin(yaw), z * math.cos(yaw) - x * math.sin(yaw)
    return V(x, y, z)


def pooh_body_y(sit):
    return 0.44 - 0.17 * sit


def pooh(root, yaw, sit=0.0, walk=0.0, hands=(None, None), head_yaw=0.0, head_pitch=0.0, lean=0.0):
    """A round, plump honey bear: round head, round ears, short muzzle."""
    s, f = frame(yaw)
    by = pooh_body_y(sit) + 0.02 * abs(math.sin(walk)) * (1 - sit)
    up = V(lean, 0, 0)                                    # upper body leans sideways
    hc = V(0, by + 0.52, 0.02) + up * 1.4
    P = [(sd_ellipsoid, (V(0, by, 0) + up * 0.5, V(0.31, 0.35, 0.28)), 1),
         (sd_ellipsoid, (V(0, by - 0.03, 0.09) + up * 0.5, V(0.23, 0.25, 0.21)), 2),
         (sd_sphere, (hc, 0.25), 1)]
    for sx in (-1, 1):
        P.append((sd_sphere, (hc + turn_head(V(0.17 * sx, 0.18, -0.03), head_yaw, head_pitch), 0.08), 1))
        P.append((sd_sphere, (hc + turn_head(V(0.085 * sx, 0.06, 0.215), head_yaw, head_pitch), 0.034), 3))
    P.append((sd_ellipsoid, (hc + turn_head(V(0, -0.07, 0.19), head_yaw, head_pitch), V(0.12, 0.09, 0.1)), 2))
    P.append((sd_sphere, (hc + turn_head(V(0, -0.03, 0.29), head_yaw, head_pitch), 0.045), 3))
    for i, sx in enumerate((-1, 1)):                     # arms
        sh = V(0.25 * sx, by + 0.2, 0.02) + up
        sw = 0.1 * math.sin(walk + i * math.pi) * (1 - sit)
        hand = V(0.33 * sx, by - 0.06, 0.12 + sw) + up * 0.6 if hands[i] is None else hands[i]
        P.append((sd_capsule, (sh, hand, 0.075), 1))
    for i, sx in enumerate((-1, 1)):                     # legs: standing, or sitting with feet out
        sw = 0.13 * math.sin(walk + i * math.pi) * (1 - sit)
        hip = V(0.14 * sx, by - 0.2, 0.02)
        foot = lerp(V(0.15 * sx, 0.08, 0.04 + sw), V(0.2 * sx, 0.09, 0.42), sit)
        P.append((sd_capsule, (hip, foot, 0.1), 1))
    return (root + V(0, 0.55, 0), 0.95, root, s, f, P)


def piglet_body_y(sit):
    return 0.27 - 0.1 * sit


def piglet(root, yaw, sit=0.0, walk=0.0, hands=(None, None), head_yaw=0.0, head_pitch=0.0, lean=0.0):
    """Small and pink, in a striped jumper, with tall ears and a round snout."""
    s, f = frame(yaw)
    by = piglet_body_y(sit) + 0.02 * abs(math.sin(walk)) * (1 - sit)
    up = V(lean, 0, 0)
    hc = V(0, by + 0.29, 0.01) + up * 1.4
    P = [(sd_ellipsoid, (V(0, by, 0) + up * 0.5, V(0.15, 0.19, 0.14)), 5),
         (sd_ellipsoid, (hc, V(0.135, 0.14, 0.125)), 4)]
    for sx in (-1, 1):
        P.append((sd_ellipsoid, (hc + turn_head(V(0.075 * sx, 0.15, -0.01), head_yaw, head_pitch),
                                 V(0.035, 0.075, 0.022)), 9))
        P.append((sd_sphere, (hc + turn_head(V(0.05 * sx, 0.035, 0.11), head_yaw, head_pitch), 0.022), 3))
    P.append((sd_ellipsoid, (hc + turn_head(V(0, -0.03, 0.125), head_yaw, head_pitch),
                             V(0.055, 0.045, 0.045)), 9))
    for i, sx in enumerate((-1, 1)):
        sh = V(0.12 * sx, by + 0.09, 0.0) + up
        sw = 0.08 * math.sin(walk + i * math.pi) * (1 - sit)
        hand = V(0.17 * sx, by - 0.07, 0.05 + sw) if hands[i] is None else hands[i]
        P.append((sd_capsule, (sh, hand, 0.038), 4))
    for i, sx in enumerate((-1, 1)):
        sw = 0.09 * math.sin(walk + i * math.pi) * (1 - sit)
        hip = V(0.065 * sx, by - 0.13, 0.0)
        foot = lerp(V(0.07 * sx, 0.045, 0.02 + sw), V(0.085 * sx, 0.05, 0.24), sit)
        P.append((sd_capsule, (hip, foot, 0.045), 4))
    return (root + V(0, 0.35, 0), 0.6, root, s, f, P)


def tree(base, h, r, crowns):
    P = [(sd_capsule, (base, base + V(0, h, 0), r), 6)]
    for dx, dy, dz, rr in crowns:
        P.append((sd_sphere, (base + V(dx, h + dy, dz), rr), 8))
    return (base + V(0, h * 0.75, 0), h * 0.75 + 1.4, None, None, None, P)


def honey_pot(c):
    P = [(sd_sphere, (c + V(0, 0.15, 0), 0.16), 10),
         (sd_capsule, (c + V(0, 0.28, 0), c + V(0, 0.31, 0), 0.1), 10)]
    return (c + V(0, 0.18, 0), 0.3, None, None, None, P)


# ----------------------------------------------------------- the timeline
HUG, SWELL, HONEY0, HONEY1 = 12.18, 34.85, 38.6, 46.6
WALK0, WALK1 = 51.2, 74.4
END_X = 12.0
LOVE_T, FINALE = 84.24, 86.78
STARS0, STARS1 = 78.5, 85.6
TREE_A = V(-1.6, 0, 1.3)
POT = V(-0.95, 0, -0.25)
PI = math.pi

WOODS = [(TREE_A, 1.7, 0.2, ((0, 0.25, 0, 0.75), (-0.5, -0.1, 0.1, 0.55), (0.45, -0.05, -0.1, 0.5)))]
for _x, _z, _h in ((3.2, 2.2, 1.9), (5.6, 1.6, 1.5), (7.9, 2.6, 2.1), (10.2, 1.9, 1.6),
                   (2.0, 3.6, 1.6), (6.8, 3.8, 1.8), (9.5, 3.4, 1.5)):
    WOODS.append((V(_x, 0, _z), _h, 0.15, ((0, 0.2, 0, 0.6), (0.35, -0.15, 0.1, 0.42))))
WOODS.append((V(END_X + 1.5, 0, 1.4), 1.9, 0.2, ((0, 0.25, 0, 0.8), (-0.55, -0.1, 0.1, 0.55))))

# where each of them is: (time, x, z, yaw, sit)
POOH_KEYS = [(0, -0.35, 0, 0, 1), (9.4, -0.35, 0, 0, 1), (10.6, -0.35, 0, 0, 0),
             (11.6, -0.3, 0, 1.0, 0), (12.1, -0.26, 0, 1.15, 0), (14.0, -0.26, 0, 1.15, 0),
             (15.0, -0.35, 0, 0, 0), (16.0, -0.35, 0, 0, 1), (49.2, -0.35, 0, 0, 1),
             (50.3, -0.35, 0, 0, 0), (WALK0, -0.1, 0.22, PI / 2, 0)]
POOH_END = [(WALK1, END_X - 0.33, 0.22, PI / 2, 0), (75.8, END_X - 0.33, 0, PI, 0),
            (77.2, END_X - 0.33, 0, PI, 1)]
PIG_KEYS = [(0, 7.0, 0, -PI / 2, 0), (7.6, 7.0, 0, -PI / 2, 0), (11.8, 0.32, 0, -PI / 2, 0),
            (12.1, 0.24, 0, -1.15, 0), (14.0, 0.24, 0, -1.15, 0), (15.0, 0.3, 0, 0, 0),
            (16.0, 0.3, 0, 0, 1), (49.2, 0.3, 0, 0, 1), (50.3, 0.3, 0, 0, 0),
            (WALK0, 0.45, -0.2, PI / 2, 0)]
PIG_END = [(WALK1, END_X + 0.22, -0.2, PI / 2, 0), (75.8, END_X + 0.3, 0, PI, 0),
           (77.2, END_X + 0.3, 0, PI, 1)]


def walk_x(t):
    return lerp(-0.1, END_X - 0.33, (t - WALK0) / (WALK1 - WALK0))


def place(t, keys, end, offset):
    if t < WALK0:
        return keyed(t, keys)
    if t < WALK1:
        return (walk_x(t) + offset, keys[-1][2], PI / 2, 0.0)
    return keyed(t, end)


def build_state(t):
    groups = [tree(*w) for w in WOODS] + [honey_pot(POT)]
    px, pz, pyaw, psit = place(t, POOH_KEYS, POOH_END, 0.0)
    gx, gz, gyaw, gsit = place(t, PIG_KEYS, PIG_END, 0.55)
    proot, groot = V(px, 0, pz), V(gx, 0, gz)

    walking = window(WALK0 - 0.3, WALK1 + 0.3, t, 0.4)
    pwalk = 2 * PI * (t - WALK0) / 1.029 * walking
    gwalk = (2 * PI * (t - WALK0) / 1.029 * walking
             + 2 * PI * t * 2.4 * window(7.6, 11.8, t, 0.3))         # Piglet scurries in

    holding = window(15.4, 49.6, t, 0.5) + window(WALK0 - 0.4, 200, t, 0.6)
    peek = window(27.8, 30.42, t, 0.35)                 # "I do like surprises": peekaboo
    surprise = window(30.42, 31.6, t, 0.3)
    stretch = window(3.4, 7.0, t, 1.0)
    hug = window(11.9, 14.4, t, 0.4)
    honey = window(HONEY0, HONEY1, t, 0.6)

    # the held hands sit between them, a little in front
    mid = (proot + groot) / 2
    if t < WALK0 - 0.4:
        held = mid + V(0.0, 0.24, -0.16)
    elif t < WALK1:
        held = mid + V(0.2, 0.33, 0.0)
    else:
        held = mid + V(0.0, 0.25 + 0.08 * (1 - smooth(75.8, 77.2, t)), 0.14)

    lean_p = 0.05 * window(31.0, 34.6, t, 0.8) + 0.05 * smooth(LOVE_T, LOVE_T + 1.2, t)
    lean_g = -0.06 * window(31.0, 34.6, t, 0.8) - 0.06 * smooth(LOVE_T, LOVE_T + 1.2, t)
    look = 0.3 * window(16.0, 27.0, t, 1.5) + 0.5 * window(47.6, 50.0, t, 0.4)
    up_look = 0.35 * smooth(78.0, 80.0, t)

    # Pooh's paws
    ps, pf = frame(pyaw)
    pby = pooh_body_y(psit)
    hc = V(0, pby + 0.52, 0.02)
    rest_p = [V(0.33 * sx, pby - 0.06, 0.12) for sx in (-1, 1)]
    ph = [None, None]
    if stretch > 0.01:
        for i, sx in enumerate((-1, 1)):
            ph[i] = lerp(rest_p[i], V(0.36 * sx, hc[1] + 0.38, 0.05), stretch)
    if hug > 0.01:
        for i, sz in enumerate((-1, 1)):
            back = to_local(groot + V(0.12, 0.42, 0.16 * sz), proot, ps, pf)
            ph[i] = lerp(rest_p[i], back, hug)
    if holding > 0.01:
        side = 1 if t < WALK0 - 0.4 else 0
        ph[side] = lerp(rest_p[side], to_local(held, proot, ps, pf), min(holding, 1.0))
    if peek > 0.01:
        for i, sx in enumerate((-1, 1)):
            ph[i] = lerp(rest_p[i], hc + V(0.07 * sx, 0.07, 0.2), peek)
    if surprise > 0.01:
        for i, sx in enumerate((-1, 1)):
            ph[i] = lerp(rest_p[i], V(0.45 * sx, hc[1] + 0.25, 0.1), surprise)
    if honey > 0.01:                                     # a paw in the honey pot, then a taste
        k = 0.5 - 0.5 * math.cos(2 * PI * (t - HONEY0) / 2.06)
        pot = to_local(POT + V(0.05, 0.3, 0), proot, ps, pf)
        ph[0] = lerp(rest_p[0], lerp(pot, hc + V(-0.03, -0.12, 0.25), k), honey)
    P = pooh(proot, pyaw, psit, pwalk, tuple(ph), head_yaw=look, head_pitch=up_look, lean=lean_p)

    # Piglet's hands
    gs, gf = frame(gyaw)
    gby = piglet_body_y(gsit)
    rest_g = [V(0.17 * sx, gby - 0.07, 0.05) for sx in (-1, 1)]
    gh = [None, None]
    if hug > 0.01:
        for i, sz in enumerate((-1, 1)):
            back = to_local(proot + V(-0.05, 0.46, 0.22 * sz), groot, gs, gf)
            gh[i] = lerp(rest_g[i], back, hug)
    if holding > 0.01:
        side = 0 if t < WALK0 - 0.4 else 1
        gh[side] = lerp(rest_g[side], to_local(held, groot, gs, gf), min(holding, 1.0))
    hop = 0.0
    for b in (68.7, 30.42, 12.18):
        hop += 0.18 * math.exp(-((t - b - 0.2) / 0.16) ** 2)
    G = piglet(groot + V(0, hop, 0), gyaw, gsit, gwalk, tuple(gh),
               head_yaw=-look, head_pitch=up_look, lean=lean_g)
    groups += [P, G]

    # the heart above them: lights up on "become we", beats with the song
    swell = 0.9 * math.exp(-max(t - SWELL, 0) * 3.0) * (t > SWELL)
    hs = 0.2 * smooth(HUG, HUG + 0.7, t) * (1 + 0.25 * pulse(t) + 0.25 * kick(t) + swell
                                             + 0.35 * smooth(FINALE - 0.3, FINALE, t))
    hp = mid + V(0.0, 1.35 + 0.05 * math.sin(t * 2.0), 0.0)
    rise = smooth(77.0, 80.5, t)                         # at night it floats up to the stars
    hp = hp + V(0, 2.6 * rise, 3.0 * rise)
    hs *= 1 - smooth(79.0, 80.8, t)
    if t < 15:
        hp = lerp(mid + V(0, 1.1, 0), hp, smooth(HUG, HUG + 1.5, t))
    return {"groups": groups, "hs": hs, "hp": hp, "mid": mid}


def camera(t):
    if WALK0 <= t <= WALK1:                              # tracking them through the woods
        x = walk_x(t)
        sway = 0.4 * math.sin((t - WALK0) / 6.0)
        return V(x + 0.3 + sway, 1.3, -3.7), V(x + 0.55, 0.7, 0.0)
    x0, x1 = walk_x(WALK0), walk_x(WALK1)
    keys = [
        (0.0, (0.5, 2.6, -8.0), (0.2, 0.9, 0)),
        (4.5, (0.4, 1.7, -5.2), (0.0, 0.7, 0)),
        (9.0, (1.2, 1.5, -4.8), (0.5, 0.65, 0)),
        (12.2, (0.1, 1.35, -4.3), (0.0, 0.85, 0)),
        (17.0, (-0.7, 1.45, -4.1), (0.0, 0.8, 0)),
        (27.0, (0.8, 1.3, -3.6), (0.0, 0.7, 0)),
        (34.8, (0.1, 1.25, -3.4), (0.0, 0.85, 0)),
        (40.0, (-0.8, 1.25, -3.2), (-0.35, 0.6, 0)),
        (47.0, (0.2, 1.4, -3.8), (0.0, 0.7, 0)),
        (WALK0, (x0 + 0.3, 1.3, -3.7), (x0 + 0.55, 0.7, 0)),
        (WALK1, (x1 + 0.3 + 0.4 * math.sin((WALK1 - WALK0) / 6.0), 1.3, -3.7), (x1 + 0.55, 0.7, 0)),
        (78.0, (END_X, 1.5, -4.0), (END_X, 1.6, 4.0)),
        (86.0, (END_X, 1.25, -3.7), (END_X, 2.1, 4.0)),
        (LOOP, (END_X, 1.15, -3.4), (END_X, 2.2, 4.0)),
    ]
    for (t0, p0, a0), (t1, p1, a1) in zip(keys, keys[1:]):
        if t <= t1:
            k = smooth(t0, t1, t)
            return lerp(V(*p0), V(*p1), k), lerp(V(*a0), V(*a1), k)
    return V(*keys[-1][1]), V(*keys[-1][2])


# ------------------------------------------------------------- rendering
def scene(p, st):
    d = p[:, 1].copy()                       # the ground, y = 0
    m = np.zeros(len(p), np.int8)
    for c, r, root, s, f, prims in st["groups"]:
        sel = np.nonzero(length(p - c) - r < d)[0]
        if sel.size == 0:
            continue
        q = p[sel]
        if root is not None:
            dq = q - root
            q = np.stack([dq @ s, dq[:, 1], dq @ f], 1)
        dg = np.full(len(sel), 1e3, np.float32)
        mg = np.zeros(len(sel), np.int8)
        for fn, args, mid in prims:
            dd = fn(q, *args)
            k = dd < dg
            dg = np.where(k, dd, dg)
            mg = np.where(k, mid, mg)
        k = dg < d[sel]
        d[sel[k]] = dg[k]
        m[sel[k]] = mg[k]
    if st["hs"] > 0.01:
        dh = sd_heart(p, st["hp"], st["hs"])
    else:
        dh = np.full(len(p), 1e3, np.float32)
    k = dh < d
    return np.where(k, dh, d), np.where(k, 7, m), dh


def normals(p, st):
    e = 0.003
    ks = [V(1, -1, -1), V(-1, -1, 1), V(-1, 1, -1), V(1, 1, 1)]
    n = sum(k * scene(p + k * e, st)[0][:, None] for k in ks)
    return n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-9)


_stars = {}


def stars(W, H):
    if (W, H) not in _stars:
        rng = np.random.default_rng(7)
        _stars[(W, H)] = (rng.random((H, W)) < 0.012, rng.random((H, W)) * 6.28,
                          0.5 + rng.random((H, W)) * 2)
    return _stars[(W, H)]


# fireflies drifting in the woods (world position + phase)
_rng = np.random.default_rng(5)
FIREFLIES = np.column_stack([_rng.uniform(-3, 14, 40), _rng.uniform(0.3, 2.2, 40),
                             _rng.uniform(-1.5, 2.5, 40), _rng.uniform(0, 6.28, 40)]).astype(np.float32)

# stars that gather into a heart at the end, a piece on each beat
_sr = np.random.default_rng(21)
SH_N = 120
_u = np.linspace(0, 2 * math.pi, SH_N, endpoint=False)
SH_X = 16 * np.sin(_u) ** 3
SH_Y = 13 * np.cos(_u) - 5 * np.cos(2 * _u) - 2 * np.cos(3 * _u) - np.cos(4 * _u)
SH_START = _sr.random((SH_N, 2))
_hb = BEATS[(BEATS >= STARS0 - 0.01) & (BEATS <= STARS1 + 0.01)]
SH_ARRIVE = (_hb[(np.arange(SH_N) * len(_hb)) // SH_N] if len(_hb)
             else np.linspace(STARS0, STARS1, SH_N))
SH_PH = _sr.random(SH_N) * 6.28
# fireworks around the heart from the song's biggest hit onwards
FIREWORKS = [(FINALE, 0.0, 0.0, 0), (FINALE + 0.75, -0.33, -0.12, 1), (FINALE + 1.25, 0.33, -0.18, 2),
             (FINALE + 2.3, -0.24, 0.12, 3), (FINALE + 3.1, 0.27, 0.08, 4), (FINALE + 4.4, 0.0, -0.26, 5),
             (FINALE + 5.6, -0.36, 0.02, 6), (FINALE + 6.6, 0.36, -0.04, 7)]
FW_COLS = [(255, 150, 180), (255, 210, 120), (190, 170, 255), (255, 140, 160),
           (150, 220, 255), (255, 200, 220), (255, 225, 140), (220, 160, 255)]


def render_grid(t, W, H, bt=None):
    """Return (chars[H][W], colours[H,W,3] uint8) for song time t (bt = storybook time)."""
    if bt is None:
        bt = t + PRE
    st = build_state(t)
    ro, ta = camera(t)
    fw = norm(ta - ro)
    rt = norm(np.cross(V(0, 1, 0), fw))
    up = np.cross(fw, rt)
    aspect = W / (2.0 * H)                   # terminal cells are ~2x taller than wide
    ii, jj = np.meshgrid(np.arange(W), np.arange(H))
    u = ((2 * (ii + 0.5) / W - 1) * aspect).ravel()
    v = (1 - 2 * (jj + 0.5) / H).ravel()
    rd = u[:, None] * rt + v[:, None] * up + 1.6 * fw
    rd = (rd / np.linalg.norm(rd, axis=1, keepdims=True)).astype(np.float32)

    N = W * H
    dist = np.zeros(N, np.float32)
    alive = np.ones(N, bool)
    hit = np.zeros(N, bool)
    mat = np.zeros(N, np.int8)
    hmin = np.full(N, 1e3, np.float32)
    for _ in range(90):                      # ray march
        idx = np.nonzero(alive)[0]
        if idx.size == 0:
            break
        p = ro + rd[idx] * dist[idx, None]
        d, m, dh = scene(p, st)
        hmin[idx] = np.minimum(hmin[idx], dh)
        h = d < 0.001 + 0.002 * dist[idx]
        hit[idx[h]] = True
        mat[idx[h]] = m[h]
        alive[idx[h]] = False
        dist[idx[~h]] += d[~h] * 0.9
        alive[idx[dist[idx] > 30]] = False

    fade = smooth(3.4, 5.2, t) * (1 - smooth(LOOP - 1.6, LOOP - 0.2, t))
    lv = loud(t)
    kk = kick(t)
    chars = np.full(N, " ", dtype="<U1")
    cols = np.tile(BG, (N, 1))

    # --- lit surfaces
    hi = np.nonzero(hit)[0]
    if hi.size:
        p = ro + rd[hi] * dist[hi, None]
        n = normals(p, st)
        L = norm(V(-0.4, 0.8, -0.5))
        lam = np.clip(n @ L, 0, 1)
        rim = np.clip(1 + (n * rd[hi]).sum(1), 0, 1) ** 3
        mh = mat[hi]
        lum = 0.3 + 0.75 * lam + 0.4 * rim + 0.25 * (mh == 7)
        jm = mh == 5                                    # the jumper's stripes
        lum[jm] *= 0.65 + 0.45 * (np.sin(p[jm, 1] * 55) > 0)
        tr = (mh == 6) | (mh == 8)                      # trees stay quiet
        lum[tr] *= 0.55
        # ground: sparse dots that fade with distance + a pink glow under the heart
        g = mh == 0
        gx, gz = p[g, 0], p[g, 2]
        fx, fz = (gx * 2.2) % 1.0, (gz * 2.2) % 1.0
        dots = ((fx < 0.28) & (fz < 0.28)).astype(np.float32)
        hd = np.sqrt((gx - st["hp"][0]) ** 2 + (gz - st["hp"][2]) ** 2)
        glow = np.exp(-hd * 1.4) * min(st["hs"] * 4, 1.0)
        lum[g] = (0.28 + 0.25 * glow) * np.maximum(dots, glow * 0.9)
        base = MAT_COLS[mh].copy()
        base[g] = base[g] * (1 - glow[:, None] * 0.6) + MAT_COLS[7] * glow[:, None] * 0.6
        col = base * np.clip(0.3 + 0.8 * lum, 0, 1.3)[:, None]
        fog = np.exp(-0.04 * dist[hi])[:, None]
        col = BG + (col - BG) * fog * fade
        lum = np.clip(lum * fog[:, 0] * fade, 0, 1)
        k = 1 + (lum * (len(RAMP) - 2)).astype(int)
        k[g & (lum < 0.03)] = 0
        k[~g & (fade < 0.02)] = 0
        chars[hi] = np.array(list(RAMP))[np.clip(k, 0, len(RAMP) - 1)]
        cols[hi] = col

    # --- background: heart glow
    bg = np.nonzero(~hit)[0]
    gl = np.exp(-hmin[bg] * 9.0) * (st["hs"] > 0.01) * fade
    chars[bg] = np.where(gl > 0.5, ":", np.where(gl > 0.25, ".", " "))
    cols[bg] = BG + (MAT_COLS[7] - BG) * np.clip(gl, 0, 1)[:, None]

    chars = chars.reshape(H, W)
    cols = cols.reshape(H, W, 3)
    hitg = hit.reshape(H, W)
    distg = dist.reshape(H, W)

    # --- twinkling stars (brighter at night)
    night = 0.45 + 0.55 * smooth(WALK1 - 4, 78.0, t)
    smask, sph, ssp = stars(W, H)
    tw = 0.5 + 0.5 * np.sin(t * ssp + sph)
    sm = smask & ~hitg & (chars == " ")
    chars[sm & (tw > 0.85)] = "+"
    chars[sm & (tw <= 0.85) & (tw > 0.3)] = "."
    cols[sm] = BG + (V(255, 235, 245) - BG) * (tw[sm] * night * max(fade, 0.35 * smooth(0, 1, bt)))[:, None]

    def put(x, y, ch, rgb, a, over=True):
        if 0 <= x < W and 0 <= y < H and a > 0.02:
            if not over and (hitg[y, x] or chars[y, x] != " "):
                return
            chars[y, x] = ch
            cols[y, x] = BG + (V(*rgb) - BG) * min(a, 1.0)

    def project(pt):
        rel = pt - ro
        z = float(rel @ fw)
        if z < 0.1:
            return None
        x = ((rel @ rt) / z * 1.6 / aspect + 1) / 2 * W
        y = (1 - (rel @ up) / z * 1.6) / 2 * H
        return int(x), int(y), float(np.linalg.norm(rel))

    def visible(pt):
        pr = project(pt)
        if pr is None:
            return None
        x, y, dd = pr
        if not (0 <= x < W and 0 <= y < H) or (hitg[y, x] and distg[y, x] < dd):
            return None
        return x, y

    def streaks(cx, cy, age, rgb, seed, n=36, reach=1.0):
        fa = 1 - smooth(1.6, 3.2, age)
        rng = np.random.default_rng(seed)
        for a in rng.random(n) * 2 * math.pi:
            speed = (9 + rng.random() * 12) * reach
            r0 = 3 + age * speed
            c = "-" if abs(math.cos(a)) > 0.92 else "|" if abs(math.cos(a)) < 0.38 else (
                "/" if math.cos(a) * math.sin(a) > 0 else "\\")
            for r in np.arange(r0, r0 + 3.0, 0.7):
                x, y = int(cx + math.cos(a) * r), int(cy - math.sin(a) * r * 0.5)
                if 0 <= x < W and 0 <= y < H and not hitg[y, x]:
                    put(x, y, c, rgb, fa)

    # --- fireflies in the woods: soft golden sparkles
    for fx_, fy_, fz_, ph in FIREFLIES:
        pt = V(fx_ + 0.3 * math.sin(t * 0.4 + ph), fy_ + 0.15 * math.sin(t * 0.7 + ph * 2), fz_)
        xy = visible(pt)
        if xy:
            b = (0.5 + 0.5 * math.sin(t * 2.1 + ph * 3)) ** 2 * fade * (0.35 + 0.5 * night)
            if b > 0.1:
                put(xy[0], xy[1], "*" if b > 0.6 else "+" if b > 0.3 else ".", (255, 230, 130), b)

    # --- the heart: bursts of light on "become we" and when the music swells
    hp = project(st["hp"])
    if hp:
        for t0, seed in ((HUG, 3), (SWELL, 4)):
            if t0 < t < t0 + 3.2:
                streaks(hp[0], hp[1], t - t0, (255, 190, 210), seed)
        # little hearts float up from it on every other beat
        for b in BEATS[(BEATS > HUG + 2) & (BEATS < STARS0) & (BEATS > t - 3.0) & (BEATS <= t)][::2]:
            age = t - b
            sx = 0.25 * math.sin(b * 7.1)
            xy = visible(st["hp"] + V(sx + 0.05 * math.sin(age * 3), 0.25 + age * 0.35, 0))
            if xy:
                put(xy[0], xy[1], "♥", (255, 120, 150), (1 - age / 3.0) * fade * 0.9)

    # --- sparkles fly out of the storybook into the world
    if 2.4 < t < 6.5:
        rng = np.random.default_rng(11)
        for i in range(70):
            t0 = 2.4 + rng.random() * 1.4
            a = rng.random() * 2 * math.pi
            sp = 6 + rng.random() * 22
            age = t - t0
            if age < 0 or age > 2.6:
                continue
            x = W / 2 + math.cos(a) * sp * age * 1.6
            y = H * 0.45 - math.sin(a) * sp * age * 0.55 + 4 * age * age
            b = (1 - age / 2.6) * (0.6 + 0.4 * math.sin(t * 9 + i))
            put(int(x), int(y), "*" if b > 0.6 else "+" if b > 0.3 else ".", (255, 225, 150), b)

    # --- the end: the stars draw a heart, then it bursts into fireworks
    if t > STARS0 - 1:
        cx, cy = W / 2, H * 0.3
        sc = min(H * 0.014, W * 0.0072) * (1 + 0.05 * lv * smooth(FINALE, FINALE + 1, t))
        fa = 1 - smooth(LOOP - 1.6, LOOP - 0.2, t)
        for i in range(SH_N):
            k = smooth(SH_ARRIVE[i] - 0.9, SH_ARRIVE[i], t)
            tx, ty = cx + SH_X[i] * sc * 2, cy - SH_Y[i] * sc
            sx, sy = SH_START[i, 0] * W, SH_START[i, 1] * H * 0.6
            x, y = int(lerp(sx, tx, k)), int(lerp(sy, ty, k))
            tw_ = 0.6 + 0.4 * math.sin(t * 3 + SH_PH[i])
            land = math.exp(-max(t - SH_ARRIVE[i], 0) * 4) * (t > SH_ARRIVE[i])
            b = (((0.5 + 0.7 * k) * tw_ * (0.7 + 0.3 * lv) + land + 0.6 * kk) * fa
                 * smooth(STARS0 - 1, STARS0, t))
            rgb = tuple(lerp(V(240, 240, 255), V(255, 130, 160), k).astype(int))
            put(x, y, "*" if k > 0.95 else "+" if k > 0.5 else ".", rgb, b)
        if t > FINALE:                            # the climax: the heart blazes
            glow = (1 - smooth(0, 4.0, t - FINALE) * 0.5) * fa
            rng = np.random.default_rng(int(t * 8))
            for _ in range(90):
                u_ = rng.random() * 2 * math.pi
                r_ = math.sqrt(rng.random()) * 0.9
                hx = 16 * math.sin(u_) ** 3 * r_
                hy = (13 * math.cos(u_) - 5 * math.cos(2 * u_) - 2 * math.cos(3 * u_)
                      - math.cos(4 * u_)) * r_
                put(int(cx + hx * sc * 2), int(cy - hy * sc), "." if rng.random() < 0.7 else "+",
                    (255, 120, 150), glow * rng.random(), over=False)
            for t0, ox, oy, seed in FIREWORKS:
                if t0 < t < t0 + 3.4:
                    streaks(int(cx + ox * W), int(cy + 2 * sc + oy * H), t - t0, FW_COLS[seed],
                            8 + seed, n=40 if seed == 0 else 22, reach=1.0 if seed == 0 else 0.55)

    # --- scanlines (every other row a bit darker, like The Archer)
    cols[1::2] = BG + (cols[1::2] - BG) * 0.72

    # --- words
    def put_text(row, c0, text, rgb, a):
        for k, ch in enumerate(text):
            if ch != " ":
                put(c0 + k, row, ch, rgb, a)

    def typed(text, t0, t1, row, rgb, a, cursor=True):
        n = int(len(text) * min(max((t - t0) / (t1 - t0), 0), 1))
        c0 = (W - len(text)) // 2
        put_text(row, c0, text[:n], rgb, a)
        if cursor and 0 < n < len(text) and int(t * 3) % 2 == 0:
            put(c0 + n, row, "_", (255, 200, 120), a)

    if bt < PRE + 4.2:
        draw_book(bt, W, H, put, put_text)

    for i, (t0, line) in enumerate(QUOTE):               # the quote, a line at a time
        a = window(t0, QUOTE_END, t, 0.6)
        if a > 0:
            typed(line, t0, t0 + len(line) / 16, int(H * 0.1) + 2 * i, (255, 228, 190), a)

    if t > LOVE_T:
        a = 1 - smooth(LOOP - 1.6, LOOP - 0.2, t)
        base = int(H * 0.3 + 13 * min(H * 0.014, W * 0.0072)) + 3
        typed(LOVE1, LOVE_T, LOVE_T + 1.6, base, (255, 220, 150), min(1.0, a + 0.3 * kk))
        typed(LOVE2, FINALE + 0.8, FINALE + 2.6, base + 2, (255, 160, 185), min(1.0, a + 0.3 * kk))

    return chars, np.clip(cols, 0, 255).astype(np.uint8)


# ------------------------------------------------------------- storybook
HEART_ART = (" .-.   .-. ", "(   `v'   )", " `.     .' ", "   `. .'   ", "     v     ")


def draw_book(t, W, H, put, put_text):
    """An ASCII storybook: the cover, then it opens to the first page."""
    a = smooth(0.0, 0.8, t) * (1 - smooth(PRE + 3.0, PRE + 4.0, t))
    if a <= 0:
        return
    line = (225, 190, 140)
    ink = (255, 228, 190)
    pw, ph = 30, 15                                    # one page
    cx, top = W // 2, int(H * 0.45) - ph // 2
    bot = top + ph
    flip = smooth(3.6, 4.8, t)                         # the cover swings open

    def box(x0, x1, y0, y1, al):
        x0, x1 = min(x0, x1), max(x0, x1)
        for x in range(x0 + 1, x1):
            put(x, y0, "_", line, al)
            put(x, y1, "_", line, al)
        for y in range(y0 + 1, y1 + 1):
            put(x0, y, "|", line, al)
            put(x1, y, "|", line, al)

    if flip > 0.02:                                    # the open pages underneath
        pa = a * smooth(0.0, 0.4, flip)
        box(cx - pw, cx, top, bot, pa)
        box(cx, cx + pw, top, bot, pa)
        for x in range(cx - pw + 1, cx + pw):
            put(x, bot + 1, "~", line, pa * 0.45)
        if flip > 0.6:
            pa2 = a * smooth(4.8, 5.2, t)
            for i, s in enumerate(("Welcome to the", "Hundred Acre Wood")):
                n = int(len(s) * smooth(5.0 + i * 0.8, 5.9 + i * 0.8, t))
                put_text(top + 5 + i * 2, cx - pw // 2 - len(s) // 2, s[:n], ink, pa2)
            for i, s in enumerate(("a story for my Pooh,", "from your Piglet")):
                n = int(len(s) * smooth(6.6 + i * 0.8, 7.5 + i * 0.8, t))
                put_text(top + 3 + i * 2, cx + pw // 2 - len(s) // 2, s[:n], ink, pa2)
            for i, s in enumerate(HEART_ART):
                put_text(top + 8 + i, cx + pw // 2 - len(s) // 2, s, (255, 120, 150),
                         pa2 * smooth(8.2, 8.8, t))
    if flip < 0.98:                                    # the cover turns over, right to left
        w = int(round(pw * math.cos(flip * math.pi)))
        lift = int(4 * math.sin(flip * math.pi))
        if abs(w) >= 1:
            box(cx, cx + w, top - lift, bot - lift, a)
        if flip < 0.2:                                 # the cover's title
            ca = a * (1 - smooth(0.05, 0.2, flip))
            for i, s in enumerate(("w i n n i e", "t h e", "p o o h")):
                n = int(len(s) * smooth(0.6 + i * 0.5, 1.2 + i * 0.5, t))
                put_text(top + 4 + i * 2, cx + pw // 2 - len(s) // 2, s[:n], ink, ca)
            put_text(top + 11, cx + pw // 2 - 2, "~ * ~", (255, 160, 185), ca * smooth(2.2, 2.6, t))
            for y in range(top + 2, bot):                 # a dotted frame on the cover
                put(cx + 3, y, ":", line, ca * 0.45)
                put(cx + pw - 3, y, ":", line, ca * 0.45)
            for x in range(cx + 3, cx + pw - 2):
                put(x, top + 1, ".", line, ca * 0.45)
                put(x, bot - 1, ".", line, ca * 0.45)


# --------------------------------------------------------------- output
def to_ansi(chars, cols):
    out = []
    bg = "\x1b[48;2;%d;%d;%dm" % tuple(int(c) for c in BG)
    for row_c, row_k in zip(chars, cols.tolist()):
        line, last = [bg], None
        for ch, k in zip(row_c, row_k):
            if ch != " " and k != last:
                line.append("\x1b[38;2;%d;%d;%dm" % tuple(k))
                last = k
            line.append(ch)
        out.append("".join(line))
    return "\n".join(out)


SONG = next((os.path.join(HERE, f) for f in ("song.m4a", "song.mp3", "song.wav", "music.m4a")
             if os.path.exists(os.path.join(HERE, f))), None)


def play_song(old=None):
    if old is not None and old.poll() is None:
        old.terminate()
    if SONG is None:
        return None
    try:
        return subprocess.Popen(["afplay", SONG], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    except OSError:
        return None


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass
    try:
        size = os.get_terminal_size()
        W, H = min(size.columns, 160), min(size.lines - 1, 80)
    except OSError:
        W, H = 140, 69
    if W < 20 or H < 10:
        W, H = 140, 69
    sys.stdout.write("\x1b[?25l\x1b[2J")
    start = time.time()
    music, playing = None, False
    try:
        while True:
            t0 = time.time()
            bt = t0 - start
            if bt >= PRE + LOOP:             # the storybook, then the film and the song, again
                start += PRE + LOOP
                bt -= PRE + LOOP
                playing = False
            if bt >= PRE and not playing:    # the song starts as the book finishes opening
                music, playing = play_song(music), True
            frame_ = to_ansi(*render_grid(bt - PRE, W, H, bt))
            sys.stdout.write("\x1b[H" + frame_)
            sys.stdout.flush()
            time.sleep(max(0.0, 1 / FPS - (time.time() - t0)))
    except KeyboardInterrupt:
        pass
    finally:
        if music is not None and music.poll() is None:
            music.terminate()
        sys.stdout.write("\x1b[0m\x1b[?25h\x1b[2J\x1b[H")


if __name__ == "__main__":
    main()
