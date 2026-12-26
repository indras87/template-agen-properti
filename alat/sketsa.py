"""Mengubah foto rumah berlatar transparan (foto/potong-*.webp) menjadi sketsa garis berarsir.

Jalankan: python3 alat/sketsa.py        (butuh Pillow dan NumPy)
Hasil: foto/sketsa-*.webp, garis berwarna tinta di atas latar transparan, perbandingan sisinya sama dengan fotonya.
"""
import glob
import os
import re
import numpy as np
from PIL import Image, ImageFilter

AKAR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
TINTA = tuple(int(re.search(r"tinta: '#(\w{6})'", open(os.path.join(AKAR, 'alat/data.mjs')).read())[1][i:i + 2], 16) for i in (0, 2, 4))
TINGGI = 1100  # kerja di ukuran besar supaya garis halus, disimpan paling tinggi 680


def kabur(a, r):
    return np.asarray(Image.fromarray(np.uint8(np.clip(a, 0, 1) * 255)).filter(ImageFilter.GaussianBlur(r))).astype(float) / 255


def halus(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def goyang(h, w, r, kuat, benih):
    n = np.random.default_rng(benih).random((h // r + 3, w // r + 3))
    return (np.asarray(Image.fromarray(np.uint8(n * 255)).resize((w, h), Image.BICUBIC)).astype(float) / 255 - .5) * kuat


def sketsa(f):
    im = Image.open(f).convert('RGBA')
    im = im.resize((round(im.width * TINGGI / im.height), TINGGI), Image.LANCZOS)
    a = np.asarray(im).astype(float) / 255
    alfa = a[..., 3]
    L = (a[..., :3] @ [.3, .59, .11]) * alfa + (1 - alfa)
    h, w = L.shape
    isi = alfa > .5
    lo, hi = np.percentile(L[isi], [2, 97])
    L = np.where(isi, np.clip((L - lo) / (hi - lo), 0, 1), 1)

    # garis tepi: beda dua kabur (XDoG), kasar untuk bentuk dan halus untuk detail
    garis = np.zeros_like(L)
    for s, kuat in ((1.3, .75), (2.6, 1)):
        d = kabur(L, s) - .985 * kabur(L, s * 1.6)
        garis = np.maximum(garis, kuat * (1 - halus(-.035, .004, d)))

    # arsiran mengikuti gelap terang foto: satu arah, lalu silang di bagian paling gelap
    nada = kabur(L, 5)
    y, x = np.mgrid[0:h, 0:w].astype(float)
    g = goyang(h, w, 90, 9, 1) + goyang(h, w, 14, 1.4, 2)
    tekan = .72 + goyang(h, w, 40, .7, 3)  # tekanan pensil

    def arsir(arah, jarak, tebal):
        k = (x * np.cos(arah) + y * np.sin(arah) + g) / jarak
        return 1 - halus(tebal, tebal + .16, np.abs((k % 1) - .5) * 2)

    A = arsir(np.pi / 4, 15, .13) * halus(.62, .42, nada)
    A = np.maximum(A, arsir(-np.pi / 4.4, 15, .12) * halus(.36, .2, nada))
    A = np.maximum(A, arsir(np.pi / 2.1, 12, .13) * halus(.17, .06, nada))

    tepi = np.clip(np.abs(kabur(alfa, 1.2) - kabur(alfa, 2.6)) * 5, 0, 1)
    o = np.clip(np.maximum(np.maximum(garis, A * .62 * tekan), tepi * .8), 0, 1) * halus(.1, .6, kabur(alfa, 1))
    px = np.dstack([np.full((h, w), c, np.uint8) for c in TINTA] + [np.uint8(o * 255)])
    out = Image.fromarray(px, 'RGBA')
    out.thumbnail((1300, 680), Image.LANCZOS)
    n = f.replace('potong-', 'sketsa-')
    out.save(n, quality=50, method=6, alpha_quality=45)
    print(os.path.basename(n), out.size, os.path.getsize(n) // 1024, 'KB')


if __name__ == '__main__':
    for f in sorted(glob.glob(os.path.join(AKAR, 'foto/potong-*.webp'))):
        sketsa(f)
