#!/usr/bin/env python3
"""
the_archer_lyrics.py - the one-minute version, with the story following the song, of an ASCII, ray-marched "archer shoots a heart" animation
that runs right inside your terminal.

How it works
------------
* The scene is built from signed distance functions (SDFs): spheres,
  capsules, tapered cones, a ground plane and an extruded 3D heart.
* Every terminal character is a pixel. For each one we cast a ray from a
  moving camera and "march" it through the SDF scene (vectorised with numpy).
* Hit points are lit (Lambert + rim light), turned into a character from a
  brightness ramp, and coloured with 24-bit ANSI colour codes.
* A timeline drives everything: title -> archer draws the bow -> arrow flies
  -> a beating heart gets hit -> light streaks burst out. It loops forever.

Requirements: Python 3.8+, numpy  (pip install numpy)
Run:          python3 the_archer_lyrics.py         (Ctrl+C to quit)
Tip:          use a truecolor terminal (iTerm2, VS Code, Windows Terminal,
              macOS Terminal on Sonoma+), make the window tall, and shrink the
              font so you get roughly 120 x 70 characters.
"""
import math
import os
import sys
import time

import numpy as np

LOOP = 63.56                     # seconds per loop (the length of song-long.m4a)
FPS = 24
RAMP = " .:-=+*#%@"              # dark -> bright characters
BG = np.array([22, 20, 27], np.float32)

# material id -> base colour
MATS = {
    0: (165, 80, 175),   # ground (purple dots)
    1: (240, 190, 200),  # skin
    2: (215, 85, 215),   # dress
    3: (110, 40, 85),    # hair
    4: (240, 145, 70),   # bow (orange)
    5: (250, 225, 230),  # string
    6: (255, 240, 245),  # arrow
    7: (255, 45, 70),    # heart
}
MAT_COLS = np.array([MATS[i] for i in range(len(MATS))], np.float32)


# ----------------------------------------------------------------- helpers
def smooth(a, b, x):
    t = min(max((x - a) / (b - a), 0.0), 1.0)
    return t * t * (3 - 2 * t)


def norm(v):
    return v / np.linalg.norm(v)


def length(v):
    return np.sqrt((v * v).sum(-1))


V = lambda *a: np.array(a, np.float32)


# ------------------------------------------------------------ SDF library
def sd_sphere(p, c, r):
    return length(p - c) - r


def sd_capsule(p, a, b, r):
    pa, ba = p - a, b - a
    h = np.clip((pa @ ba) / (ba @ ba), 0.0, 1.0)
    return length(pa - h[:, None] * ba) - r


def sd_cone_y(p, c, y0, y1, r0, r1):
    """Vertical tapered cylinder (used for the dress). Approximate SDF."""
    q = p - c
    y = q[:, 1]
    h = np.clip((y - y0) / (y1 - y0), 0.0, 1.0)
    side = np.sqrt(q[:, 0] ** 2 + q[:, 2] ** 2) - (r0 + (r1 - r0) * h)
    cap = np.abs(y - (y0 + y1) / 2) - (y1 - y0) / 2
    return np.maximum(side, cap) * 0.8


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


# ----------------------------------------------------------- the timeline
# Story (seconds), timed to song-long.m4a (125 BPM, beats at 0.205 + 0.48 n):
# Each part follows what that part of the song is about:
#   0-17.5   searching verse: the archer draws, shoots, the heart is hit
#   17.5-24  restless night: she paces back and forth like a ghost, embers rise
#            like a room on fire, the wounded heart floats away into the sky
#   24-32.8  reaching out to hold on: she turns the bow up and draws again
#   32.84    archer and prey (chorus, the big beat): the heart bursts into little hearts
#   34.8-40  fireworks on every bar while the little hearts circle in the sky
#   40.5-48  the hunter becomes the hunted: the little hearts swoop down and circle her
#   48-56    holding on: they gather into one heart right in front of her
#   55-63.5  the title returns, everything fades to stars, and it loops
HEART_POS = V(3.2, 1.55, 0.0)
SKY = V(1.4, 4.2, 0.0)
CHEST = V(-1.5, 1.2, 0.0)                         # where the little hearts circle her
HOLD = V(-0.75, 1.45, -0.2)                       # the heart she holds on to at the end
RELEASE, IMPACT = 8.2, 9.8
RELEASE2, IMPACT2 = 31.4, 32.84
BEAT0, BEAT = 0.205, 0.48
DOWNBEATS = [2.125 + 1.92 * m for m in range(40)]
FIREWORKS = [d for d in DOWNBEATS if 34.0 < d < 48.0]
AIM_UP = math.atan2(SKY[1] - 1.36, SKY[0] + 1.5)


def beat_pulse(t):
    return math.exp(-((t - BEAT0) % BEAT) * 9.0)


def rz(p, piv, a):
    d = p - piv
    c, s = math.cos(a), math.sin(a)
    return piv + V(c * d[0] - s * d[1], s * d[0] + c * d[1], d[2])


def build_state(t):
    """Positions of every primitive at time t."""
    prims = []  # (fn, args, material)
    pace = -0.45 * math.sin(2 * math.pi * smooth(18.0, 23.2, t))   # pacing like a ghost
    step = 0.025 * abs(math.sin(t * 7.0)) * (18.0 < t < 23.2)
    G = V(-1.5 + pace, step, 0.0)                   # archer's feet
    draw1 = smooth(4.0, 6.8, t) * (1 - smooth(RELEASE, RELEASE + 0.08, t))
    draw2 = smooth(27.5, 30.9, t) * (1 - smooth(RELEASE2, RELEASE2 + 0.08, t))
    draw = draw1 + draw2
    aim = AIM_UP * smooth(23.5, 27.5, t) * (1 - smooth(48.5, 53.0, t))
    breathe = 0.01 * math.sin(t * 2.0)
    look = 0.08 * smooth(18.0, 24.0, t) * (1 - smooth(52.0, 57.0, t))  # tilt head up

    # body
    for z in (0.09, -0.09):
        prims.append((sd_capsule, (G + V(0, 0.0, z), G + V(0, 0.6, z * 0.8), 0.055), 1))
    prims.append((sd_cone_y, (G, 0.45, 1.15, 0.32, 0.11), 2))
    prims.append((sd_capsule, (G + V(0, 1.05, 0), G + V(0, 1.38 + breathe, 0), 0.13), 2))
    head = G + V(0.03 + look * 0.4, 1.62 + breathe, 0)
    prims.append((sd_sphere, (head, 0.14), 1))
    prims.append((sd_sphere, (head + V(-0.04 - look * 0.3, 0.03, 0), 0.145), 3))
    prims.append((sd_capsule, (head + V(-0.12, 0.02, 0),
                               head + V(-0.3, -0.22 + 0.02 * math.sin(t * 3), 0), 0.05), 3))

    # bow, built pointing along +x and then turned up by `aim` around the shoulders
    piv = G + V(0.02, 1.36, 0.0)
    grip0 = G + V(0.8, 1.38, 0.0)
    R = 0.78 - 0.12 * draw
    span = 1.0 + 0.18 * draw
    cx = grip0[0] - R
    angs = np.linspace(-span, span, 10)
    pts = [rz(V(cx + R * math.cos(a), grip0[1] + R * math.sin(a), 0.0), piv, aim) for a in angs]
    for a, b in zip(pts[:-1], pts[1:]):
        prims.append((sd_capsule, (a, b, 0.028), 4))
    top, bot = pts[-1], pts[0]
    grip = rz(grip0, piv, aim)
    rest_x = cx + R * math.cos(span)
    hand = rz(V(rest_x - 0.42 * draw, grip0[1], 0.0), piv, aim)
    fwd = V(math.cos(aim), math.sin(aim), 0.0)

    # arms
    prims.append((sd_capsule, (G + V(0.04, 1.36, 0.1), grip, 0.04), 1))
    s2 = G + V(0.0, 1.36, -0.1)
    elbow = (s2 + hand) / 2 + rz(V(-0.12 * draw, 0.06, -0.12), V(0, 0, 0), aim)
    prims.append((sd_capsule, (s2, elbow, 0.04), 1))
    prims.append((sd_capsule, (elbow, hand, 0.035), 1))

    # string
    prims.append((sd_capsule, (top, hand, 0.008), 5))
    prims.append((sd_capsule, (hand, bot, 0.008), 5))

    # the heart's path: on the ground, then up into the sky
    rise = smooth(17.5, 27.0, t)
    hp = HEART_POS + (SKY - HEART_POS) * rise
    bp = beat_pulse(t)

    def arrow(tail, tip):
        prims.append((sd_capsule, (tail, tip, 0.014), 6))
        prims.append((sd_sphere, (tip, 0.04), 6))
        d = norm(tip - tail)
        side = V(-d[1], d[0], 0.0)
        prims.append((sd_capsule, (tail, tail + d * 0.12 + side * 0.05, 0.02), 7))  # fletching
        prims.append((sd_capsule, (tail, tail + d * 0.12 - side * 0.05, 0.02), 7))

    # arrow 1: nocked, flies, sticks in the heart and rides up with it
    if t < IMPACT2:
        target = HEART_POS + V(0.12, 0.0, 0.0)
        if t < RELEASE:
            arrow(hand, hand + fwd * 0.95)
        else:
            tip0 = hand + V(0.95, 0, 0)
            u = min((t - RELEASE) / (IMPACT - RELEASE), 1.0)
            dirn = norm(target - tip0)
            tip = tip0 + (target - tip0) * u + (hp - HEART_POS)
            arrow(tip - dirn * 0.95, tip)

    # arrow 2: picked up, aimed at the sky heart, flies on the big beat
    if 25.5 <= t < IMPACT2:
        if t < RELEASE2:
            arrow(hand, hand + fwd * 0.95)
        else:
            tip0 = hand + fwd * 0.95
            u = min((t - RELEASE2) / (IMPACT2 - RELEASE2), 1.0)
            u = u * u * (2 - u)                     # fast off the string
            tip = tip0 + (SKY - tip0) * u
            arrow(tip - norm(SKY - tip0) * 0.95, tip)

    # hearts: (position, scale)
    hearts = []
    hit1 = math.exp(-max(t - IMPACT, 0) * 4) * (t > IMPACT)
    big = (smooth(7.0, 9.5, t) * (1 + 0.07 * bp + 0.25 * hit1)
           * (1 - 0.22 * rise) * (1 - smooth(IMPACT2, IMPACT2 + 0.2, t)))
    reform = 0.85 * smooth(52.0, 54.0, t) * (1 + 0.08 * bp)
    reform *= 1 + 0.3 * math.exp(-max(t - 53.9, 0) * 4) * (t > 53.9)
    if big + reform > 0.01:
        hearts.append((hp if t < IMPACT2 else HOLD, big + 0.55 * reform))
    if IMPACT2 < t < 54.0:
        out = smooth(IMPACT2, 34.6, t) * (1 - smooth(48.2, 53.0, t))
        sc = (0.3 - 0.1 * smooth(40.5, 44.5, t)) * smooth(IMPACT2, 33.3, t) * (1 - smooth(52.3, 53.8, t)) * (1 + 0.18 * bp)
        if sc > 0.01:
            for i in range(10):
                a = 2 * math.pi * i / 10 + 0.35 * (t - IMPACT2)
                r = 2.5 * out * (1 + 0.12 * math.sin(i * 2.3))
                desc = smooth(40.5, 44.5, t)              # swoop down to circle the archer
                ctr = SKY + (CHEST - SKY) * desc
                ctr = ctr + (HOLD - ctr) * smooth(48.2, 53.0, t)
                r *= 1 - 0.55 * desc
                sa = math.sin(a)
                pos = ctr + V(r * math.cos(a), 0.8 * r * sa * (1 - desc) + 0.15 * math.sin(a * 2) * desc,
                              r * sa * desc + 0.7 * out * math.sin(i * 1.7) * (1 - desc))
                hearts.append((pos, sc))

    # light bursts: (start, position, count, size, life, seed, looping)
    bursts = [(IMPACT, HEART_POS, 36, 1.0, 17.5 - IMPACT, 3, True),
              (IMPACT2, SKY, 48, 1.5, 2.6, 11, False),
              (53.9, HOLD, 30, 0.6, 2.0, 17, False)]
    rng = np.random.default_rng(5)
    for k, d in enumerate(FIREWORKS):
        pos = V(-2.0 + rng.random() * 6.5, 3.0 + rng.random() * 3.2, rng.random() * 2 - 1)
        bursts.append((d, pos, 26, 0.9 + 0.4 * rng.random(), 1.8, 20 + k, False))

    return {"prims": prims, "hearts": hearts, "hs": sum(s for _, s in hearts),
            "bursts": bursts, "embers": smooth(17.5, 19.5, t) * (1 - smooth(30.5, 33.0, t))}


CAM_KEYS = [  # time, position, look-at
    (0.0, V(-0.5, 2.8, -7.5), V(-0.5, 1.7, 0)),
    (3.5, V(-0.3, 1.5, -4.8), V(-0.9, 1.15, 0)),
    (7.5, V(-1.8, 1.6, -3.0), V(-1.0, 1.25, 0)),
    (9.8, V(2.6, 1.7, -4.2), V(3.0, 1.5, 0)),
    (13.5, V(3.2, 1.6, -3.4), V(3.2, 1.5, 0)),
    (18.0, V(1.8, 2.0, -6.8), V(1.0, 1.9, 0)),
    (24.0, V(0.6, 0.9, -6.0), V(1.0, 3.2, 0)),
    (29.0, V(-3.4, 1.2, -3.2), V(-0.4, 2.3, 0)),
    (33.0, V(-1.2, 1.8, -7.2), V(0.8, 3.5, 0)),
    (38.0, V(0.4, 1.3, -9.6), V(0.8, 3.7, 0)),
    (44.0, V(0.6, 1.5, -6.8), V(-0.9, 1.8, 0)),
    (50.0, V(-2.6, 1.3, -4.8), V(-1.2, 1.4, 0)),
    (56.0, V(-0.4, 1.8, -4.6), V(-1.0, 1.4, 0)),
    (LOOP, V(-0.5, 2.8, -7.5), V(-0.5, 1.7, 0)),
]


def _spline(i, u, k):
    """Catmull-Rom through the camera keys, so the camera never stops and starts."""
    P = [CAM_KEYS[min(max(j, 0), len(CAM_KEYS) - 1)][k] for j in (i - 1, i, i + 1, i + 2)]
    u2, u3 = u * u, u * u * u
    return 0.5 * ((2 * P[1]) + (-P[0] + P[2]) * u + (2 * P[0] - 5 * P[1] + 4 * P[2] - P[3]) * u2
                  + (-P[0] + 3 * P[1] - 3 * P[2] + P[3]) * u3)


def camera(t):
    for i in range(len(CAM_KEYS) - 1):
        t0, t1 = CAM_KEYS[i][0], CAM_KEYS[i + 1][0]
        if t <= t1:
            u = (t - t0) / (t1 - t0)
            if i == 0:
                u = smooth(0, 1, u) * 0.5 + u * 0.5    # ease in at the very start
            return _spline(i, u, 1), _spline(i, u, 2)
    return CAM_KEYS[-1][1], CAM_KEYS[-1][2]


# ------------------------------------------------------------- rendering
def scene(p, st):
    d = p[:, 1].copy()                       # ground plane y = 0
    m = np.zeros(len(p), np.int8)
    for fn, args, mid in st["prims"]:
        dd = fn(p, *args)
        s = dd < d
        d = np.where(s, dd, d)
        m = np.where(s, mid, m)
    dh = np.full(len(p), 1e3, np.float32)
    for hpos, hs in st["hearts"]:
        dh = np.minimum(dh, sd_heart(p, hpos, hs))
    s = dh < d
    return np.where(s, dh, d), np.where(s, 7, m), dh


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


BURST_COLS = [(255, 200, 215), (255, 170, 90), (255, 240, 245), (225, 120, 235), (255, 70, 100)]


def render_grid(t, W, H):
    """Return (chars[H][W], colours[H,W,3] uint8) for time t."""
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

    fade_out = 1 - smooth(60.8, 63.2, t)
    fade = smooth(2.3, 4.0, t) * fade_out    # scene fades in after the title, out at the end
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
        g = mh == 0
        # ground: a lattice of dots that fades with distance + pink glow under the hearts
        gx, gz = p[g, 0], p[g, 2]
        lattice = ((np.floor(gx * 6) + np.floor(gz * 6)) % 2) * 0.15
        glow = np.zeros(len(gx), np.float32)
        for hpos, hs in st["hearts"]:
            hd = np.sqrt((gx - hpos[0]) ** 2 + (gz - hpos[2]) ** 2) + 0.6 * max(hpos[1] - 1.55, 0)
            glow += np.exp(-hd * 0.9) * hs
        glow = np.clip(glow, 0, 1)
        lum[g] = 0.25 + lattice + 0.5 * glow
        base = MAT_COLS[mh].copy()
        base[g] = base[g] * (1 - glow[:, None] * 0.6) + MAT_COLS[7] * glow[:, None] * 0.6
        col = base * np.clip(0.3 + 0.8 * lum, 0, 1.3)[:, None]
        fog = np.exp(-0.05 * dist[hi])[:, None]
        col = BG + (col - BG) * fog * fade
        lum = np.clip(lum * fog[:, 0] * fade, 0, 1)
        k = 1 + (lum * (len(RAMP) - 2)).astype(int)
        chars[hi] = np.array(list(RAMP))[np.clip(k, 1, len(RAMP) - 1)]
        cols[hi] = col

    # --- background: heart glow + twinkling stars
    bg = np.nonzero(~hit)[0]
    gl = np.exp(-hmin[bg] * 2.2) * (st["hs"] > 0.01) * fade
    gchar = np.where(gl > 0.5, ":", np.where(gl > 0.25, ".", " "))
    chars[bg] = gchar
    cols[bg] = BG + (MAT_COLS[7] - BG) * np.clip(gl, 0, 1)[:, None]

    chars = chars.reshape(H, W)
    cols = cols.reshape(H, W, 3)
    hitg = hit.reshape(H, W)
    smask, sph, ssp = stars(W, H)
    tw = 0.5 + 0.5 * np.sin(t * ssp + sph)
    sm = smask & ~hitg & (chars == " ")
    chars[sm & (tw > 0.85)] = "+"
    chars[sm & (tw <= 0.85) & (tw > 0.3)] = "."
    cols[sm] = (BG + (V(255, 235, 245) - BG) * tw[sm][:, None])

    # --- embers drifting up like a room on fire
    if st["embers"] > 0.02:
        rng = np.random.default_rng(9)
        for _ in range(70):
            x0, z0 = -4.0 + rng.random() * 9.0, -1.5 + rng.random() * 4.0
            sp, ph = 0.25 + rng.random() * 0.45, rng.random() * 5.0
            y = (t * sp + ph) % 5.0
            wp = V(x0 + 0.25 * math.sin(t * 1.3 + ph * 3), y, z0)
            rel = wp - ro
            z = rel @ fw
            if z < 0.3:
                continue
            x = int(((rel @ rt) / z * 1.6 / aspect + 1) / 2 * W)
            yy = int((1 - (rel @ up) / z * 1.6) / 2 * H)
            if 0 <= x < W and 0 <= yy < H and not hitg[yy, x]:
                a = st["embers"] * fade * (1 - y / 5.0) * (0.6 + 0.4 * math.sin(t * 5 + ph * 7))
                chars[yy, x] = "'" if rng.random() < 0.5 else "."
                cols[yy, x] = BG + (V(255, 150, 60) - BG) * max(a, 0)

    # --- light bursts: the first hit, the big hit, fireworks, the heart coming home
    for (t0, pos, count, size, life, seed, looping) in st["bursts"]:
        age = t - t0
        if age < 0 or age > life:
            continue
        rel = pos - ro
        z = rel @ fw
        if z < 0.3:
            continue
        cx = ((rel @ rt) / z * 1.6 / aspect + 1) / 2 * W
        cy = (1 - (rel @ up) / z * 1.6) / 2 * H
        rng = np.random.default_rng(seed)
        if looping:     # the original endless streaks, fading out when the heart starts to rise
            alpha = (1 - smooth(life - 2.0, life, age)) * fade
            base_col = V(255, 200, 215)
        else:
            alpha = (1 - smooth(life * 0.45, life, age)) * fade_out
            base_col = V(*BURST_COLS[seed % len(BURST_COLS)])
        if alpha <= 0.02:
            continue
        col = BG + (base_col - BG) * alpha
        pix = H * 0.5 * 1.6 / z                 # screen rows per world unit at that depth
        for a in rng.random(count) * 2 * math.pi:
            speed = 8 + rng.random() * 10
            if looping:
                r0 = 6 + (age * speed) % 22
                drop = 0.0
            else:
                r0 = size * (0.2 + 2.2 * (1 - math.exp(-age * 2.8))) * pix * (0.8 + speed / 40)
                drop = 0.35 * age * age * pix
            c = "-" if abs(math.cos(a)) > 0.92 else "|" if abs(math.cos(a)) < 0.38 else (
                "/" if math.cos(a) * math.sin(a) > 0 else "\\")
            for j, r in enumerate(np.arange(r0, r0 + 3.5, 0.7)):
                x, y = int(cx + math.cos(a) * r * 1.0), int(cy - math.sin(a) * r * 0.5 + drop)
                if 0 <= x < W and 0 <= y < H and not hitg[y, x]:
                    chars[y, x] = "*" if (not looping and j == 4) else c
                    cols[y, x] = col

    # --- title text, at the start and again at the end
    title = "t h e   a r c h e r"
    if t < 3.4:
        typed = int(len(title) * smooth(0.5, 2.4, t))
        a = 1 - smooth(2.8, 3.4, t)
    else:
        typed = int(len(title) * smooth(55.5, 57.5, t))
        a = 1 - smooth(62.4, 63.3, t)
    if typed and a > 0:
        row, c0 = int(H * 0.38) if t < 3.4 else int(H * 0.12), (W - len(title)) // 2
        for k, ch in enumerate(title[:typed]):
            if 0 <= c0 + k < W:
                chars[row, c0 + k] = ch
                cols[row, c0 + k] = BG + (V(255, 225, 235) - BG) * a

    # --- scanlines (every other row a bit darker, like the video)
    cols[1::2] = BG + (cols[1::2] - BG) * 0.72
    return chars, np.clip(cols, 0, 255).astype(np.uint8)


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


SONG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "song-long.m4a")
AUDIO_LAG = 0.12                 # afplay takes a moment to start making sound


def main():
    import signal
    import subprocess

    def stop(*_):
        raise KeyboardInterrupt
    signal.signal(signal.SIGHUP, stop)
    signal.signal(signal.SIGTERM, stop)

    size = os.get_terminal_size()
    W, H = min(size.columns, 160), min(size.lines - 1, 80)
    sys.stdout.write("\x1b[?25l\x1b[2J")
    music = None
    try:
        while True:
            if music:
                music.terminate()
            if os.path.exists(SONG):
                music = subprocess.Popen(["afplay", SONG])
            start = time.time() + AUDIO_LAG
            while True:
                t0 = time.time()
                t = max(t0 - start, 0.0)
                if t >= LOOP:
                    break
                frame = to_ansi(*render_grid(t, W, H))
                sys.stdout.write("\x1b[H" + frame)
                sys.stdout.flush()
                time.sleep(max(0.0, 1 / FPS - (time.time() - t0)))
    except KeyboardInterrupt:
        pass
    finally:
        if music:
            music.terminate()
        sys.stdout.write("\x1b[0m\x1b[?25h\x1b[2J\x1b[H")


if __name__ == "__main__":
    main()
