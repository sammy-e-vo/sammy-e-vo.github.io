#!/usr/bin/env python3
"""
the_archer.py - an ASCII, ray-marched "archer shoots a heart" animation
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
Run:          python3 the_archer.py         (Ctrl+C to quit)
Tip:          use a truecolor terminal (iTerm2, VS Code, Windows Terminal,
              macOS Terminal on Sonoma+), make the window tall, and shrink the
              font so you get roughly 120 x 70 characters.
"""
import math
import os
import sys
import time

import numpy as np

LOOP = 18.0                      # seconds per loop of the animation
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
HEART_POS = V(3.2, 1.55, 0.0)
RELEASE, IMPACT = 8.0, 9.6


def build_state(t):
    """Positions of every primitive at time t."""
    prims = []  # (fn, args, material)
    G = V(-1.5, 0.0, 0.0)                           # archer's feet
    draw = smooth(4.0, 6.8, t) * (1 - smooth(RELEASE, RELEASE + 0.08, t))
    breathe = 0.01 * math.sin(t * 2.0)

    # body
    for z in (0.09, -0.09):
        prims.append((sd_capsule, (G + V(0, 0.0, z), G + V(0, 0.6, z * 0.8), 0.055), 1))
    prims.append((sd_cone_y, (G, 0.45, 1.15, 0.32, 0.11), 2))
    prims.append((sd_capsule, (G + V(0, 1.05, 0), G + V(0, 1.38 + breathe, 0), 0.13), 2))
    head = G + V(0.03, 1.62 + breathe, 0)
    prims.append((sd_sphere, (head, 0.14), 1))
    prims.append((sd_sphere, (head + V(-0.04, 0.03, 0), 0.145), 3))
    prims.append((sd_capsule, (head + V(-0.12, 0.02, 0),
                               head + V(-0.3, -0.22 + 0.02 * math.sin(t * 3), 0), 0.05), 3))

    # bow (an arc of capsules that bends more as it is drawn)
    grip = G + V(0.8, 1.38, 0.0)
    R = 0.78 - 0.12 * draw
    span = 1.0 + 0.18 * draw
    cx = grip[0] - R
    angs = np.linspace(-span, span, 10)
    pts = [V(cx + R * math.cos(a), grip[1] + R * math.sin(a), 0.0) for a in angs]
    for a, b in zip(pts[:-1], pts[1:]):
        prims.append((sd_capsule, (a, b, 0.028), 4))
    top, bot = pts[-1], pts[0]

    # arms
    rest_x = top[0]
    hand = V(rest_x - 0.42 * draw, grip[1], 0.0)
    prims.append((sd_capsule, (G + V(0.04, 1.36, 0.1), grip, 0.04), 1))
    s2 = G + V(0.0, 1.36, -0.1)
    elbow = (s2 + hand) / 2 + V(-0.12 * draw, 0.06, -0.12)
    prims.append((sd_capsule, (s2, elbow, 0.04), 1))
    prims.append((sd_capsule, (elbow, hand, 0.035), 1))

    # string
    prims.append((sd_capsule, (top, hand, 0.008), 5))
    prims.append((sd_capsule, (hand, bot, 0.008), 5))

    # arrow: nocked, then flying, then stuck in the heart
    tip0 = hand + V(0.95, 0, 0)
    target = HEART_POS + V(0.12, 0.0, 0.0)
    u = min(max((t - RELEASE) / (IMPACT - RELEASE), 0.0), 1.0)
    tip = tip0 + (target - tip0) * u
    tail = tip - norm(target - tip0 if u > 0 else V(1, 0, 0)) * 0.95
    if t < RELEASE:
        tail = hand
    prims.append((sd_capsule, (tail, tip, 0.014), 6))
    prims.append((sd_sphere, (tip, 0.04), 6))
    prims.append((sd_capsule, (tail, tail + V(0.12, 0.05, 0), 0.02), 7))  # fletching
    prims.append((sd_capsule, (tail, tail + V(0.12, -0.05, 0), 0.02), 7))

    # heart: grows in, beats, and pulses hard on impact
    beat = max(0.0, math.sin(t * 2 * math.pi * 1.1)) ** 6
    hit = math.exp(-max(t - IMPACT, 0) * 4) * (t > IMPACT)
    hs = 1.0 * smooth(7.0, 9.5, t) * (1 + 0.07 * beat + 0.25 * hit)
    return {"prims": prims, "hs": hs, "impact": smooth(IMPACT, IMPACT + 0.3, t)}


def camera(t):
    keys = [  # time, position, look-at
        (0.0, V(-0.5, 2.8, -7.5), V(-0.5, 1.7, 0)),
        (3.5, V(-0.3, 1.5, -4.8), V(-0.9, 1.15, 0)),
        (7.5, V(-1.8, 1.6, -3.0), V(-1.0, 1.25, 0)),
        (9.6, V(2.6, 1.7, -4.2), V(3.0, 1.5, 0)),
        (13.0, V(3.2, 1.6, -3.4), V(3.2, 1.5, 0)),
        (LOOP, V(2.0, 2.6, -6.5), V(1.5, 1.3, 0)),
    ]
    for (t0, p0, a0), (t1, p1, a1) in zip(keys, keys[1:]):
        if t <= t1:
            k = smooth(t0, t1, t)
            return p0 + (p1 - p0) * k, a0 + (a1 - a0) * k
    return keys[-1][1], keys[-1][2]


# ------------------------------------------------------------- rendering
def scene(p, st):
    d = p[:, 1].copy()                       # ground plane y = 0
    m = np.zeros(len(p), np.int8)
    for fn, args, mid in st["prims"]:
        dd = fn(p, *args)
        s = dd < d
        d = np.where(s, dd, d)
        m = np.where(s, mid, m)
    if st["hs"] > 0.01:
        dh = sd_heart(p, HEART_POS, st["hs"])
    else:
        dh = np.full(len(p), 1e3, np.float32)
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

    fade = smooth(2.3, 4.0, t)               # scene fades in after the title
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
        # ground: a lattice of dots that fades with distance + pink glow under the heart
        gx, gz = p[g, 0], p[g, 2]
        lattice = ((np.floor(gx * 6) + np.floor(gz * 6)) % 2) * 0.15
        hd = np.sqrt((gx - HEART_POS[0]) ** 2 + gz ** 2)
        glow = np.exp(-hd * 0.9) * st["hs"]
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

    # --- light streaks bursting from the heart after impact
    if st["impact"] > 0:
        rel = HEART_POS - ro
        z = rel @ fw
        if z > 0.1:
            cx = ((rel @ rt) / z * 1.6 / aspect + 1) / 2 * W
            cy = (1 - (rel @ up) / z * 1.6) / 2 * H
            rng = np.random.default_rng(3)
            age = t - IMPACT
            for a in rng.random(36) * 2 * math.pi:
                speed = 8 + rng.random() * 10
                r0 = 6 + (age * speed) % 22
                c = "-" if abs(math.cos(a)) > 0.92 else "|" if abs(math.cos(a)) < 0.38 else (
                    "/" if math.cos(a) * math.sin(a) > 0 else "\\")
                for r in np.arange(r0, r0 + 3.5, 0.7):
                    x, y = int(cx + math.cos(a) * r * 1.0), int(cy - math.sin(a) * r * 0.5)
                    if 0 <= x < W and 0 <= y < H and not hitg[y, x]:
                        chars[y, x] = c
                        cols[y, x] = (255, 200, 215)

    # --- title text
    title = "t h e   a r c h e r"
    typed = int(len(title) * smooth(0.5, 2.4, t))
    if t < 3.4 and typed:
        a = 1 - smooth(2.8, 3.4, t)
        row, c0 = int(H * 0.38), (W - len(title)) // 2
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


def main():
    size = os.get_terminal_size()
    W, H = min(size.columns, 160), min(size.lines - 1, 80)
    sys.stdout.write("\x1b[?25l\x1b[2J")
    start = time.time()
    try:
        while True:
            t0 = time.time()
            t = (t0 - start) % LOOP
            frame = to_ansi(*render_grid(t, W, H))
            sys.stdout.write("\x1b[H" + frame)
            sys.stdout.flush()
            time.sleep(max(0.0, 1 / FPS - (time.time() - t0)))
    except KeyboardInterrupt:
        pass
    finally:
        sys.stdout.write("\x1b[0m\x1b[?25h\x1b[2J\x1b[H")


if __name__ == "__main__":
    main()
