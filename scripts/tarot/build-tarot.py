#!/usr/bin/env python3
"""Builds assets/tarot/wear.webp, the light wear laid over the tarot cards (tarot.css sets how strong it is).

It's arithmetic on noise. Nothing here comes from an AI model.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = Path(__file__).resolve().parents[2] / 'assets' / 'tarot'
W, H = 570, 977
rng = np.random.default_rng(1909)


def noise(scale, size=(H, W)):
    """Smooth noise from 0 to 1, with blotches about `scale` pixels across."""
    small = rng.random((max(2, size[0] // scale + 2), max(2, size[1] // scale + 2))) * 255
    big = Image.fromarray(small.astype('uint8')).resize((size[1], size[0]), Image.BICUBIC)
    return np.asarray(big, dtype='float32') / 255


def wear():
    """Grime at the edges, paper showing through where fingers and tables rubbed the ink off, one crease."""
    y, x = np.mgrid[0:H, 0:W].astype('float32')
    edge = np.minimum(np.minimum(x, W - x), np.minimum(y, H - y))
    corner = np.minimum(np.hypot(np.minimum(x, W - x), np.minimum(y, H - y)), 200)
    blotch = noise(90) * .6 + noise(24) * .4
    fine = noise(3) * .5 + noise(7) * .5

    grime = np.clip(1 - edge / 120, 0, 1) ** 1.5 * (.25 + blotch * .6) + np.clip(blotch - .62, 0, 1) * .5 + .1
    alpha = np.clip(grime, 0, .52)
    colour = np.zeros((H, W, 3), 'float32') + np.array([134, 88, 36], 'float32')

    # Rubbed spots: mostly the rim and the corners, with a few scuffs in the middle.
    rub = np.clip(1 - edge / 9, 0, 1) * .8 * (.5 + blotch) + np.clip(1 - corner / 58, 0, 1) * .8 + np.clip(noise(60) - .77, 0, 1) * 1.7
    bare = np.clip((rub + fine * .8 - 1.02) * 5, 0, 1)

    # Creases: a dark fold with the ink cracked off along one side of it.
    fold = Image.new('L', (W, H)); crack = Image.new('L', (W, H))
    for start, end in (((W * .72, -5), (W + 5, H * .16)),):
        steps = 60
        line = []
        for i in range(steps + 1):
            t = i / steps
            line.append((start[0] + (end[0] - start[0]) * t + rng.normal(0, 1.1), start[1] + (end[1] - start[1]) * t + rng.normal(0, 1.1)))
        ImageDraw.Draw(fold).line([(a + 2, b + 2) for a, b in line], fill=150, width=4)
        ImageDraw.Draw(crack).line(line, fill=255, width=4)
    fold = np.asarray(fold.filter(ImageFilter.GaussianBlur(1.6)), dtype='float32') / 255
    crack = np.asarray(crack.filter(ImageFilter.GaussianBlur(.7)), dtype='float32') / 255 * np.clip(fine * 2.6 - .75, 0, 1)
    alpha = np.maximum(alpha, fold * .6)
    bare = np.maximum(bare, crack)

    colour = colour * (1 - bare[..., None]) + np.array([226, 208, 172], 'float32') * bare[..., None]
    alpha = np.maximum(alpha, bare * .95)
    out = np.dstack([colour, alpha * 255]).clip(0, 255).astype('uint8')
    Image.fromarray(out, 'RGBA').save(HERE / 'wear.webp', quality=62, method=6)


if __name__ == '__main__':
    wear()
