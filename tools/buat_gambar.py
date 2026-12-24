#!/usr/bin/env python3
"""Pembuat seluruh gambar MIHRAB (PNG).

Semua gambar aplikasi digambar ulang di sini sebagai PNG, satu gaya flat yang
sama: jubah zamrud, kopiah gading, sajadah bermotif lengkung mihrab, tanpa
teks di dalam gambar.

Gerakan sholat: 12 posisi x 4 tampak (depan, kanan, kiri, belakang) = 48 PNG.
Tampak kanan = dilihat dari sisi kanan orangnya (arah kiblat ke kanan gambar),
tampak kiri sebaliknya; keduanya tidak pernah berkas yang sama. Rincian posisi
mengikuti tata cara yang umum diajarkan di Indonesia, antara lain:

- takbir: telapak setinggi bahu, ujung jari setinggi telinga atas, ibu jari
  dekat cuping telinga, telapak menghadap kiblat;
- bersedekap: tangan kanan menggenggam pergelangan tangan kiri di bawah dada,
  di atas pusar;
- qunut: kedua telapak menengadah setinggi dada (bukan seperti takbir);
- rukuk: punggung rata, kepala segaris punggung, tangan menggenggam lutut
  dengan jari direnggangkan, kaki lurus;
- sujud: dahi dan hidung menempel, telapak rata sejajar bahu dengan jari
  rapat menghadap kiblat, siku terangkat dan menjauh dari lambung, perut
  menjauh dari paha, ujung jari kaki ditekuk menghadap kiblat;
- duduk di antara dua sujud dan tasyahud awal: iftirasy (duduk di atas kaki
  kiri yang dibentangkan, kaki kanan tegak, ujung jari kaki menghadap kiblat),
  tangan di atas paha dekat lutut; pada tasyahud, jari tangan kanan
  digenggam dan telunjuk diacungkan;
- tasyahud akhir dan salam: tawarruk (pantat menyentuh lantai, kaki kiri
  dikeluarkan di bawah betis kanan, kaki kanan tetap tegak);
- salam: wajah menoleh penuh ke kanan lalu ke kiri (dari tampak depan,
  menoleh ke kanan orangnya berarti ke kiri gambar).

Keluaran:
- android/app/src/main/res/drawable-nodpi/posisi_*.png   (512x512)
- android/app/src/main/res/drawable-nodpi/ic_launcher_{foreground,background,monochrome}.png
- android/app/src/main/res/drawable-nodpi/widget_latar.9.png (nine-patch)
- web/img/posisi/posisi_*.png                            (sama persis Android)
- web/icons/ikon.png                                     (512x512)

Jalankan: python3 tools/buat_gambar.py   (butuh Pillow)
"""

from __future__ import annotations

import math
import os
import shutil

from PIL import Image, ImageDraw

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SS = 4                      # supersampling: gambar di 4x lalu diperkecil
UKURAN = 384                # ukuran akhir ilustrasi posisi (tampil ~80-160dp)

# Palet mengikuti tema aplikasi (Theme.kt / colors.xml).
ZAMRUD = (11, 122, 85, 255)
ZAMRUD_GELAP = (6, 61, 43, 255)
ZAMRUD_TUA = (8, 92, 66, 255)
ZAMRUD_MUDA = (32, 150, 108, 255)
GARIS = (5, 46, 33, 255)
GADING = (246, 238, 220, 255)
GADING_TUA = (232, 219, 190, 255)
KULIT = (233, 190, 150, 255)
KULIT_TUA = (214, 164, 120, 255)
EMAS = (201, 165, 92, 255)
EMAS_MUDA = (238, 220, 154, 255)
TEAL = (18, 54, 67, 255)
TEAL_MUDA = (29, 74, 90, 255)
SAJADAH = (13, 94, 70, 255)
SAJADAH_TUA = (9, 70, 52, 255)
LATAR = (240, 246, 238, 255)
BAYANGAN = (4, 40, 28, 52)


def S(v: float) -> float:
    return v * SS


def titik(p):
    return (S(p[0]), S(p[1]))


def kotak(b):
    return [S(b[0]), S(b[1]), S(b[2]), S(b[3])]


class Kanvas:
    """Pembungkus ImageDraw dengan koordinat logis 512x512, keluaran 384x384."""

    def __init__(self, ukuran=UKURAN, logis=512):
        self.ukuran = ukuran
        self.img = Image.new("RGBA", (logis * SS, logis * SS), (0, 0, 0, 0))
        self.d = ImageDraw.Draw(self.img, "RGBA")

    def selesai(self) -> Image.Image:
        return self.img.resize((self.ukuran, self.ukuran), Image.LANCZOS)

    def elips(self, b, isi, garis=None, lebar=3):
        self.d.ellipse(kotak(b), fill=isi,
                       outline=garis, width=int(S(lebar)) if garis else 1)

    def lingkaran(self, c, r, isi, garis=None, lebar=3):
        self.elips([c[0] - r, c[1] - r, c[0] + r, c[1] + r], isi, garis, lebar)

    def poligon(self, pts, isi, garis=None, lebar=3, sambung="curve"):
        p = [titik(x) for x in pts]
        self.d.polygon(p, fill=isi)
        if garis:
            self.d.line(p + [p[0]], fill=garis, width=int(S(lebar)), joint=sambung)

    def garis(self, pts, warna, lebar=3):
        self.d.line([titik(x) for x in pts], fill=warna,
                    width=int(S(lebar)), joint="curve")

    def lengkung(self, b, mulai, akhir, warna, lebar=3):
        self.d.arc(kotak(b), mulai, akhir, fill=warna, width=int(S(lebar)))

    def kapsul(self, a, b, lebar, isi, garis=None, lebar_garis=3):
        """Segmen tebal membulat (lengan/kaki) dari a ke b."""
        if garis:
            self.d.line([titik(a), titik(b)], fill=garis,
                        width=int(S(lebar + lebar_garis * 2)))
            self.lingkaran(a, lebar / 2 + lebar_garis, garis)
            self.lingkaran(b, lebar / 2 + lebar_garis, garis)
        self.d.line([titik(a), titik(b)], fill=isi, width=int(S(lebar)))
        self.lingkaran(a, lebar / 2, isi)
        self.lingkaran(b, lebar / 2, isi)

    def runcing(self, a, b, lebar_a, lebar_b, isi, garis=None, lebar_garis=3):
        """Segmen meruncing dari a (lebar_a) ke b (lebar_b)."""
        dx, dy = b[0] - a[0], b[1] - a[1]
        panjang = math.hypot(dx, dy) or 1
        nx, ny = -dy / panjang, dx / panjang
        pts = [(a[0] + nx * lebar_a / 2, a[1] + ny * lebar_a / 2),
               (b[0] + nx * lebar_b / 2, b[1] + ny * lebar_b / 2),
               (b[0] - nx * lebar_b / 2, b[1] - ny * lebar_b / 2),
               (a[0] - nx * lebar_a / 2, a[1] - ny * lebar_a / 2)]
        self.poligon(pts, isi, garis, lebar_garis)
        self.lingkaran(a, lebar_a / 2 - 1, isi)
        self.lingkaran(b, lebar_b / 2 - 1, isi)

    def persegi_bulat(self, b, radius, isi, garis=None, lebar=3):
        self.d.rounded_rectangle(kotak(b), radius=S(radius), fill=isi,
                                 outline=garis,
                                 width=int(S(lebar)) if garis else 1)


# ---------------------------------------------------------------- sajadah

def latar(k: Kanvas):
    """Lingkaran lembut di belakang figur + cincin emas tipis."""
    k.lingkaran((256, 248), 216, LATAR)
    k.lengkung([40, 32, 472, 464], 0, 360, (201, 165, 92, 120), 3)


def sajadah_depan(k: Kanvas, lebar=300, atas=392, bawah=478):
    """Sajadah tampak depan/belakang: trapesium perspektif + lengkung mihrab."""
    cx = 256
    atas_lebar = lebar * 0.78
    pts = [(cx - atas_lebar / 2, atas), (cx + atas_lebar / 2, atas),
           (cx + lebar / 2, bawah), (cx - lebar / 2, bawah)]
    k.poligon(pts, SAJADAH, GARIS, 3)
    inset = 14
    pts2 = [(cx - atas_lebar / 2 + inset, atas + 10),
            (cx + atas_lebar / 2 - inset, atas + 10),
            (cx + lebar / 2 - inset, bawah - 10),
            (cx - lebar / 2 + inset, bawah - 10)]
    k.poligon(pts2, SAJADAH_TUA)
    k.garis(pts2 + [pts2[0]], EMAS, 3)
    # Lengkung mihrab di tengah sajadah.
    k.lengkung([cx - 52, atas + 16, cx + 52, atas + 96], 180, 360, EMAS, 4)
    k.garis([(cx - 52, atas + 56), (cx - 52, bawah - 22)], EMAS, 4)
    k.garis([(cx + 52, atas + 56), (cx + 52, bawah - 22)], EMAS, 4)
    k.lingkaran((cx, atas + 40), 7, EMAS_MUDA)


def sajadah_samping(k: Kanvas, arah=1, y=438):
    """Sajadah tampak samping: memanjang ke arah kiblat (arah=+1 ke kanan)."""
    x0, x1 = (66, 452) if arah > 0 else (60, 446)
    k.persegi_bulat([x0, y, x1, y + 40], 12, SAJADAH, GARIS, 3)
    k.persegi_bulat([x0 + 12, y + 8, x1 - 12, y + 32], 8, SAJADAH_TUA)
    k.garis([(x0 + 12, y + 20), (x1 - 12, y + 20)], EMAS, 3)
    # Ujung kiblat diberi tanda lengkung kecil.
    xk = x1 - 34 if arah > 0 else x0 + 34
    k.lengkung([xk - 16, y + 6, xk + 16, y + 34], 180, 360, EMAS_MUDA, 4)


def bayangan(k: Kanvas, cx=256, cy=452, rx=120, ry=16):
    # Sajadah sendiri yang menanahkan figur; elips bayangan semi-transparan
    # di atasnya justru tampak sebagai oval pucat, jadi tidak digambar.
    pass


# ---------------------------------------------------------------- kepala

def kepala_depan(k: Kanvas, cx=256, cy=122, r=52, wajah=True, toleh=0):
    """Kepala tampak depan. toleh: -1 menoleh ke kiri gambar, +1 ke kanan."""
    if toleh == 0:
        k.elips([cx - r - 8, cy - 6, cx - r + 8, cy + 20], KULIT, GARIS, 3)
        k.elips([cx + r - 8, cy - 6, cx + r + 8, cy + 20], KULIT, GARIS, 3)
    k.lingkaran((cx, cy), r, KULIT, GARIS, 3.5)
    # Kopiah gading dengan pita zamrud.
    k.d.pieslice(kotak([cx - r, cy - r - 6, cx + r, cy + r - 18]),
                 180, 360, fill=GADING, outline=GARIS, width=int(S(3.5)))
    k.persegi_bulat([cx - r, cy - r + 22, cx + r, cy - r + 36], 6, ZAMRUD)
    k.garis([(cx - r + 4, cy - r + 29), (cx + r - 4, cy - r + 29)], EMAS, 2.5)
    if not wajah:
        return
    geser = toleh * r * 0.52
    if toleh == 0:
        # Pandangan tertuju ke tempat sujud: mata menunduk.
        k.lengkung([cx - 30, cy + 2, cx - 10, cy + 18], 15, 165, GARIS, 3.5)
        k.lengkung([cx + 10, cy + 2, cx + 30, cy + 18], 15, 165, GARIS, 3.5)
        k.garis([(cx - 32, cy - 4), (cx - 10, cy - 7)], GARIS, 3.5)
        k.garis([(cx + 10, cy - 7), (cx + 32, cy - 4)], GARIS, 3.5)
        k.garis([(cx, cy + 12), (cx - 3, cy + 24), (cx + 3, cy + 25)], KULIT_TUA, 3)
        k.lengkung([cx - 11, cy + 26, cx + 11, cy + 40], 20, 160, (146, 84, 62, 255), 3.5)
        k.elips([cx - 40, cy + 16, cx - 24, cy + 28], (240, 170, 140, 110))
        k.elips([cx + 24, cy + 16, cx + 40, cy + 28], (240, 170, 140, 110))
    else:
        # Profil menoleh penuh: hidung di sisi arah toleh, satu mata.
        arah = toleh
        hidung = (cx + arah * (r + 8), cy + 14)
        k.poligon([(cx + arah * (r - 8), cy + 2), hidung,
                   (cx + arah * (r - 6), cy + 24)], KULIT, GARIS, 3)
        k.lengkung([cx + geser - 10, cy + 2, cx + geser + 10, cy + 18],
                   15, 165, GARIS, 3.5)
        k.garis([(cx + geser - 12, cy - 5), (cx + geser + 10, cy - 7)], GARIS, 3.5)
        k.lengkung([cx + geser - 4, cy + 26, cx + geser + 14, cy + 40],
                   20, 160, (146, 84, 62, 255), 3.5)
        # Telinga yang jauh terlihat di sisi berlawanan.
        k.elips([cx - arah * r + (0 if arah > 0 else -14), cy - 2,
                 cx - arah * r + (14 if arah > 0 else 0), cy + 22],
                KULIT, GARIS, 3)


def kepala_belakang(k: Kanvas, cx=256, cy=122, r=52, toleh=0):
    """Kepala tampak belakang; toleh menampakkan pipi di sisi arah toleh."""
    k.lingkaran((cx, cy), r, KULIT, GARIS, 3.5)
    k.d.pieslice(kotak([cx - r, cy - r - 6, cx + r, cy + r - 18]),
                 180, 360, fill=GADING, outline=GARIS, width=int(S(3.5)))
    k.persegi_bulat([cx - r, cy - r + 22, cx + r, cy - r + 36], 6, ZAMRUD)
    # Rambut pendek di bawah kopiah.
    k.d.pieslice(kotak([cx - r + 4, cy - 6, cx + r - 4, cy + r - 2]),
                 0, 180, fill=(58, 44, 34, 255))
    k.elips([cx - r - 8, cy - 2, cx - r + 6, cy + 22], KULIT, GARIS, 3)
    k.elips([cx + r - 6, cy - 2, cx + r + 8, cy + 22], KULIT, GARIS, 3)
    if toleh:
        # Pipi terlihat dari belakang saat menoleh penuh.
        arah = toleh
        k.elips([cx + arah * (r - 16) - 12, cy + 6,
                 cx + arah * (r - 16) + 16, cy + 38], KULIT, GARIS, 3)
        k.lengkung([cx + arah * (r - 4) - 8, cy + 16,
                    cx + arah * (r - 4) + 8, cy + 30], 15, 165, GARIS, 3)


def kepala_samping(k: Kanvas, cx, cy, r=44, arah=1, tunduk=0.35, wajah=True, leher_ke=None):
    """Kepala profil; arah=+1 menghadap kanan gambar (kiblat ke kanan)."""
    # Leher: tegak saat berdiri, mendatar ke bahu saat rukuk/sujud.
    if leher_ke is not None:
        k.kapsul((cx - arah * r * 0.55, cy + r * 0.35), leher_ke,
                 30, KULIT, GARIS, 3)
    else:
        k.kapsul((cx - arah * 6, cy + r - 6), (cx - arah * 10, cy + r + 22),
                 30, KULIT, GARIS, 3)
    k.lingkaran((cx, cy), r, KULIT, GARIS, 3.5)
    # Hidung.
    ny = cy + 6 + tunduk * 16
    k.poligon([(cx + arah * (r - 10), ny - 14),
               (cx + arah * (r + 10), ny + 2),
               (cx + arah * (r - 8), ny + 12)], KULIT, GARIS, 3)
    # Kopiah.
    k.d.pieslice(kotak([cx - r, cy - r - 6, cx + r, cy + r - 20]),
                 180, 360, fill=GADING, outline=GARIS, width=int(S(3.5)))
    k.persegi_bulat([cx - r, cy - r + 20, cx + r, cy - r + 34], 6, ZAMRUD)
    k.garis([(cx - r + 4, cy - r + 27), (cx + r - 4, cy - r + 27)], EMAS, 2.5)
    # Telinga.
    k.elips([cx - arah * 20 - 6, cy, cx - arah * 20 + 6, cy + 18],
            KULIT, GARIS, 3)
    k.lengkung([cx - arah * 20 - 3, cy + 4, cx - arah * 20 + 3, cy + 14],
               0, 360, KULIT_TUA, 2.5)
    if wajah:
        ex = cx + arah * 18
        ey = cy + 4 + tunduk * 10
        k.lengkung([ex - 9, ey - 6, ex + 9, ey + 8], 15, 165, GARIS, 3.5)
        k.garis([(ex - 11, ey - 12), (ex + 10, ey - 14)], GARIS, 3.5)
        k.lengkung([cx + arah * 22 - 8, cy + 26, cx + arah * 22 + 10, cy + 38],
                   20, 160, (146, 84, 62, 255), 3)


# ---------------------------------------------------------------- tangan

def telapak_depan(k: Kanvas, cx, cy, arah=1, skala=1.0):
    """Telapak menghadap penonton (takbir): jari rapat ke atas."""
    w, h = 34 * skala, 52 * skala
    k.persegi_bulat([cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2],
                    14 * skala, KULIT, GARIS, 3)
    for i in (-1, 0, 1):
        x = cx + i * 9 * skala
        k.garis([(x, cy - h / 2 + 6 * skala), (x, cy - h / 2 + 24 * skala)],
                KULIT_TUA, 2.5)
    # Ibu jari di sisi dalam (dekat telinga).
    k.kapsul((cx - arah * w / 2, cy + 8 * skala),
             (cx - arah * (w / 2 + 10 * skala), cy - 8 * skala),
             13 * skala, KULIT, GARIS, 3)


def telapak_menengadah(k: Kanvas, cx, cy, arah=1, skala=1.0):
    """Telapak menengadah (qunut): mangkuk terbuka ke atas."""
    w = 58 * skala
    k.d.pieslice(kotak([cx - w / 2, cy - 26 * skala, cx + w / 2, cy + 30 * skala]),
                 0, 180, fill=KULIT, outline=GARIS, width=int(S(3)))
    k.elips([cx - w / 2 + 5, cy - 12 * skala, cx + w / 2 - 5, cy + 4 * skala],
            (246, 205, 168, 255), KULIT_TUA, 2.5)
    for i in (-2, -1, 0, 1, 2):
        x = cx + i * 10 * skala
        k.garis([(x, cy - 8 * skala), (x + i * 2, cy - 17 * skala)],
                KULIT_TUA, 2.5)


def tangan_rata(k: Kanvas, cx, cy, arah=1, skala=1.0, telunjuk=False):
    """Tangan rata di atas paha; telunjuk=True menggenggam jari + telunjuk tegak."""
    w, h = 62 * skala, 30 * skala
    k.persegi_bulat([cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2],
                    14 * skala, KULIT, GARIS, 3)
    if telunjuk:
        # Jari digenggam, telunjuk diacungkan ke arah kiblat (ke penonton).
        k.lingkaran((cx + arah * 16 * skala, cy - 4 * skala), 13 * skala,
                    KULIT, GARIS, 3)
        k.kapsul((cx + arah * 22 * skala, cy - 8 * skala),
                 (cx + arah * 34 * skala, cy - 34 * skala),
                 11 * skala, KULIT, GARIS, 3)
        k.lengkung([cx - 20 * skala, cy - 8 * skala, cx + 6 * skala, cy + 8 * skala],
                   0, 360, KULIT_TUA, 2.5)
    else:
        for i in (-1, 0, 1):
            x = cx + i * 14 * skala
            k.garis([(x, cy - h / 2 + 5), (x, cy + h / 2 - 6)], KULIT_TUA, 2.5)


def kaki_depan(k: Kanvas, cx, cy, arah=1):
    """Kaki tampak depan: punggung kaki + jari menghadap penonton."""
    k.persegi_bulat([cx - 24, cy - 12, cx + 24, cy + 16], 12, KULIT, GARIS, 3)
    for i, dx in enumerate((-15, -5, 5, 15)):
        k.lingkaran((cx + dx, cy + 14), 7 - abs(i - 1.5), KULIT, GARIS, 2.5)


def kaki_samping(k: Kanvas, cx, cy, arah=1, tegak=False):
    """Kaki profil. tegak=True: kaki kanan ditegakkan, jari ditekuk ke kiblat."""
    if tegak:
        k.poligon([(cx - arah * 10, cy), (cx + arah * 6, cy - 44),
                   (cx + arah * 22, cy - 40), (cx + arah * 16, cy)],
                  KULIT, GARIS, 3)
        for i in range(3):
            k.lingkaran((cx + arah * (16 + i * 2), cy - 42 + i * 7), 6,
                        KULIT, GARIS, 2.5)
    else:
        k.persegi_bulat([min(cx, cx + arah * 58), cy - 14,
                         max(cx, cx + arah * 58), cy + 8], 10, KULIT, GARIS, 3)
        for i in range(3):
            k.lingkaran((cx + arah * (52 + i * 3), cy - 2 + i * 5), 6 - i,
                        KULIT, GARIS, 2.5)


# ---------------------------------------------------------------- badan

def jubah_depan(k: Kanvas, atas=176, bawah=436, lebar_bahu=150, lebar_bawah=196,
                belakang=False):
    """Jubah tampak depan/belakang: bahu membulat melebar ke bawah."""
    cx = 256
    pts = [(cx - lebar_bahu / 2, atas + 26), (cx - lebar_bahu / 2 + 18, atas),
           (cx + lebar_bahu / 2 - 18, atas), (cx + lebar_bahu / 2, atas + 26),
           (cx + lebar_bawah / 2, bawah - 14), (cx + lebar_bawah / 2 - 16, bawah),
           (cx - lebar_bawah / 2 + 16, bawah), (cx - lebar_bawah / 2, bawah - 14)]
    k.poligon(pts, ZAMRUD, GARIS, 3.5)
    # Bayangan sisi + lipatan.
    k.poligon([(cx - lebar_bawah / 2 + 8, bawah - 16),
               (cx - lebar_bahu / 2 + 6, atas + 30),
               (cx - lebar_bahu / 2 + 34, atas + 26),
               (cx - lebar_bawah / 2 + 44, bawah - 12)], ZAMRUD_TUA)
    k.poligon([(cx + lebar_bawah / 2 - 8, bawah - 16),
               (cx + lebar_bahu / 2 - 6, atas + 30),
               (cx + lebar_bahu / 2 - 34, atas + 26),
               (cx + lebar_bawah / 2 - 44, bawah - 12)], ZAMRUD_TUA)
    k.garis([(cx - 40, atas + 90), (cx - 52, bawah - 30)], ZAMRUD_TUA, 4)
    k.garis([(cx + 40, atas + 90), (cx + 52, bawah - 30)], ZAMRUD_TUA, 4)
    if belakang:
        k.garis([(cx, atas + 16), (cx, bawah - 24)], ZAMRUD_TUA, 4)
    else:
        # Kerah + kancing gading.
        k.poligon([(cx - 30, atas + 2), (cx + 30, atas + 2), (cx, atas + 44)],
                  GADING, GARIS, 3)
        for i in range(3):
            k.lingkaran((cx, atas + 62 + i * 34), 5, EMAS_MUDA, GARIS, 2)
    # Kelim bawah gading.
    k.garis([(cx - lebar_bawah / 2 + 14, bawah - 22),
             (cx + lebar_bawah / 2 - 14, bawah - 22)], GADING, 5)


def lengan(k: Kanvas, bahu, siku, pergelangan, jauh=False):
    warna = ZAMRUD_TUA if jauh else ZAMRUD
    k.runcing(bahu, siku, 52, 42, warna, GARIS, 3.5)
    k.runcing(siku, pergelangan, 42, 34, warna, GARIS, 3.5)
    # Manset gading.
    dx, dy = pergelangan[0] - siku[0], pergelangan[1] - siku[1]
    p = math.hypot(dx, dy) or 1
    mx, my = pergelangan[0] - dx / p * 16, pergelangan[1] - dy / p * 16
    k.kapsul((mx, my), pergelangan, 36, GADING, GARIS, 3)


# ------------------------------------------------------- posisi berdiri

def berdiri_depan(k, pose):
    sajadah_depan(k)
    bayangan(k, cy=452)
    kaki_depan(k, 216, 438)
    kaki_depan(k, 296, 438)
    if pose in ("kiyam", "itidal"):
        lengan(k, (188, 206), (168, 300), (176, 386))
        lengan(k, (324, 206), (344, 300), (336, 386))
    jubah_depan(k)
    if pose in ("kiyam", "itidal"):
        # Tangan rileks di sisi badan, jari ke bawah.
        for cx, arah in ((176, -1), (336, 1)):
            k.persegi_bulat([cx - 16, 384, cx + 16, 430], 14, KULIT, GARIS, 3)
            for i in (-1, 0, 1):
                k.garis([(cx + i * 8, 404), (cx + i * 8, 424)], KULIT_TUA, 2.5)
    elif pose == "takbir":
        lengan(k, (192, 210), (150, 268), (168, 196))
        lengan(k, (320, 210), (362, 268), (344, 196))
        telapak_depan(k, 168, 148, arah=-1, skala=1.25)
        telapak_depan(k, 344, 148, arah=1, skala=1.25)
    elif pose == "sedekap":
        # Lengan kiri menyilang di bawah dada, kanan menggenggam pergelangannya.
        lengan(k, (192, 214), (172, 292), (288, 300))
        lengan(k, (320, 214), (340, 284), (230, 292))
        k.persegi_bulat([260, 284, 312, 318], 15, KULIT, GARIS, 3)   # tangan kiri
        for i in range(3):
            k.garis([(276 + i * 11, 290), (276 + i * 11, 312)], KULIT_TUA, 2.5)
        k.lingkaran((236, 292), 21, KULIT, GARIS, 3)                  # genggaman kanan
        k.lengkung([221, 279, 251, 305], 0, 360, KULIT_TUA, 2.5)
    elif pose == "qunut":
        lengan(k, (192, 214), (168, 306), (216, 286))
        lengan(k, (320, 214), (344, 306), (296, 286))
        telapak_menengadah(k, 220, 270, arah=-1, skala=1.2)
        telapak_menengadah(k, 292, 270, arah=1, skala=1.2)
    kepala_depan(k)


def berdiri_belakang(k, pose):
    sajadah_depan(k)
    bayangan(k, cy=452)
    # Tumit dari belakang.
    for cx in (216, 296):
        k.persegi_bulat([cx - 22, 424, cx + 22, 452], 12, KULIT, GARIS, 3)
    if pose in ("kiyam", "itidal"):
        lengan(k, (188, 206), (168, 300), (176, 386))
        lengan(k, (324, 206), (344, 300), (336, 386))
    jubah_depan(k, belakang=True)
    if pose in ("kiyam", "itidal"):
        for cx in (176, 336):
            k.persegi_bulat([cx - 16, 384, cx + 16, 430], 14, KULIT, GARIS, 3)
    elif pose == "takbir":
        lengan(k, (192, 210), (150, 268), (168, 196))
        lengan(k, (320, 210), (362, 268), (344, 196))
        # Punggung telapak dari belakang.
        for cx in (170, 342):
            k.persegi_bulat([cx - 17, 126, cx + 17, 178], 14, KULIT, GARIS, 3)
            k.garis([(cx - 8, 140), (cx - 8, 164)], KULIT_TUA, 2.5)
            k.garis([(cx + 8, 140), (cx + 8, 164)], KULIT_TUA, 2.5)
    elif pose == "sedekap":
        lengan(k, (192, 214), (172, 298), (206, 330))
        lengan(k, (320, 214), (340, 298), (306, 330))
    elif pose == "qunut":
        lengan(k, (192, 214), (166, 304), (214, 288))
        lengan(k, (320, 214), (346, 304), (298, 288))
        telapak_menengadah(k, 220, 274, arah=-1)
        telapak_menengadah(k, 292, 274, arah=1)
    kepala_belakang(k)


def jubah_samping(k, arah, atas=182, bawah=438, cx=246):
    """Jubah profil: dada ke arah kiblat, punggung lurus."""
    depan = cx + arah * 52
    belakang = cx - arah * 58
    pts = [(belakang, atas + 22), (belakang + arah * 20, atas),
           (depan - arah * 16, atas), (depan, atas + 30),
           (depan + arah * 22, bawah - 16), (depan + arah * 8, bawah),
           (belakang - arah * 14, bawah), (belakang - arah * 24, bawah - 18)]
    k.poligon(pts, ZAMRUD, GARIS, 3.5)
    k.poligon([(belakang - arah * 18, bawah - 18), (belakang + arah * 2, atas + 26),
               (belakang + arah * 30, atas + 22), (belakang + arah * 16, bawah - 14)],
              ZAMRUD_TUA)
    k.garis([(cx + arah * 6, atas + 96), (cx + arah * 16, bawah - 34)], ZAMRUD_TUA, 4)
    k.garis([(belakang - arah * 10, bawah - 22), (depan + arah * 16, bawah - 22)],
            GADING, 5)


def berdiri_samping(k, pose, arah):
    sajadah_samping(k, arah)
    bayangan(k, cx=256, cy=452, rx=104)
    cx = 246
    # Kaki jauh (lebih gelap) lalu kaki dekat, jari ke arah kiblat.
    kaki_samping(k, cx - arah * 26, 446, arah)
    kaki_samping(k, cx + arah * 6, 452, arah)
    bahu = (cx + arah * 8, 212)
    if pose in ("kiyam", "itidal"):
        lengan(k, (cx - arah * 22, 218), (cx - arah * 30, 306),
               (cx - arah * 24, 390), jauh=True)
    jubah_samping(k, arah, cx=cx)
    if pose in ("kiyam", "itidal"):
        lengan(k, bahu, (cx + arah * 2, 306), (cx + arah * 10, 390))
        k.persegi_bulat([cx + arah * 10 - 15, 388, cx + arah * 10 + 15, 432],
                        13, KULIT, GARIS, 3)
        for i in (-1, 0, 1):
            x = cx + arah * 10 + i * 8
            k.garis([(x, 406), (x, 426)], KULIT_TUA, 2.5)
    elif pose == "takbir":
        lengan(k, (cx - arah * 20, 218), (cx + arah * 26, 282),
               (cx + arah * 44, 206), jauh=True)
        lengan(k, bahu, (cx + arah * 40, 276), (cx + arah * 58, 198))
        # Telapak profil menghadap kiblat, ibu jari dekat cuping telinga.
        px, py = cx + arah * 62, 158
        k.persegi_bulat([px - 13, py - 30, px + 13, py + 26], 12, KULIT, GARIS, 3)
        for i in range(3):
            y = py - 22 + i * 12
            k.garis([(px - 6, y), (px + 7, y)], KULIT_TUA, 2.5)
    elif pose == "sedekap":
        lengan(k, (cx - arah * 20, 218), (cx + arah * 16, 300),
               (cx + arah * 52, 312), jauh=True)
        lengan(k, bahu, (cx + arah * 30, 296), (cx + arah * 58, 306))
        k.lingkaran((cx + arah * 62, 306), 17, KULIT, GARIS, 3)
        k.lengkung([cx + arah * 62 - 12, 295, cx + arah * 62 + 12, 317],
                   0, 360, KULIT_TUA, 2.5)
    elif pose == "qunut":
        lengan(k, (cx - arah * 20, 218), (cx + arah * 22, 306),
               (cx + arah * 58, 282), jauh=True)
        lengan(k, bahu, (cx + arah * 36, 302), (cx + arah * 74, 276))
        telapak_menengadah(k, cx + arah * 84, 264, arah=arah, skala=0.95)
    kepala_samping(k, cx + arah * 14, 120, r=50, arah=arah)


# ---------------------------------------------------------------- rukuk

def rukuk_depan(k):
    sajadah_depan(k)
    bayangan(k, cy=452)
    kaki_depan(k, 212, 440)
    kaki_depan(k, 300, 440)
    # Kaki lurus di bawah jubah.
    for cx in (212, 300):
        k.runcing((cx, 300), (cx, 434), 62, 50, ZAMRUD, GARIS, 3.5)
        k.garis([(cx - 22, 404), (cx + 22, 404)], GADING, 5)
    # Punggung rata menghadap penonton (foreshortened), kepala segaris punggung.
    k.elips([146, 196, 366, 322], ZAMRUD, GARIS, 3.5)
    k.elips([170, 214, 342, 306], ZAMRUD_TUA)
    k.garis([(186, 232), (326, 232)], ZAMRUD_MUDA, 5)
    # Lengan lurus ke lutut, tangan menggenggam lutut jari direnggangkan.
    lengan(k, (168, 258), (182, 330), (206, 392))
    lengan(k, (344, 258), (330, 330), (306, 392))
    for cx, arah in ((210, -1), (302, 1)):
        k.persegi_bulat([cx - 28, 382, cx + 28, 420], 16, KULIT, GARIS, 3)
        for i in range(4):
            x = cx - 18 + i * 12
            k.garis([(x, 392), (x + (i - 1.5) * 4, 416)], KULIT_TUA, 3)
    kepala_depan(k, cy=238, r=44)


def rukuk_belakang(k):
    sajadah_depan(k)
    bayangan(k, cy=452)
    for cx in (212, 300):
        k.persegi_bulat([cx - 22, 426, cx + 22, 454], 12, KULIT, GARIS, 3)
        k.runcing((cx, 302), (cx, 436), 62, 50, ZAMRUD, GARIS, 3.5)
        k.garis([(cx - 22, 406), (cx + 22, 406)], GADING, 5)
    # Pinggul dan punggung rata dari belakang, kepala jauh di depan.
    k.elips([140, 188, 372, 326], ZAMRUD, GARIS, 3.5)
    k.elips([168, 206, 344, 310], ZAMRUD_TUA)
    k.garis([(256, 200), (256, 312)], ZAMRUD_GELAP, 4)
    lengan(k, (164, 256), (178, 330), (204, 392))
    lengan(k, (348, 256), (334, 330), (308, 392))
    for cx in (208, 304):
        k.persegi_bulat([cx - 27, 382, cx + 27, 418], 16, KULIT, GARIS, 3)
        for i in range(4):
            x = cx - 18 + i * 12
            k.garis([(x, 392), (x + (i - 1.5) * 4, 414)], KULIT_TUA, 3)
    kepala_belakang(k, cy=196, r=40)


def rukuk_samping(k, arah):
    sajadah_samping(k, arah)
    bayangan(k, cx=250, cy=452, rx=130)
    pinggul = (256 - arah * 78, 238)
    bahu = (256 + arah * 84, 238)
    # Kaki lurus tegak di bawah pinggul (jauh lalu dekat).
    for geser, jauh in ((-34, True), (6, False)):
        x = pinggul[0] + arah * geser
        warna = ZAMRUD_TUA if jauh else ZAMRUD
        k.runcing((x, 252), (x, 436), 60, 48, warna, GARIS, 3.5)
        k.garis([(x - 21, 404), (x + 21, 404)], GADING, 5)
        kaki_samping(k, x - arah * 10, 450 if not jauh else 442, arah)
    # Badan mendatar: punggung rata sejajar lantai.
    k.runcing(pinggul, bahu, 98, 86, ZAMRUD, GARIS, 3.5)
    k.garis([(pinggul[0] - arah * 8, 198), (bahu[0] + arah * 14, 198)],
            ZAMRUD_MUDA, 6)
    k.poligon([(pinggul[0] - arah * 44, 212), (pinggul[0] + arah * 26, 208),
               (pinggul[0] + arah * 22, 282), (pinggul[0] - arah * 38, 286)],
              ZAMRUD_TUA)
    # Lengan lurus tegak ke bawah, tangan menggenggam lutut.
    lutut = (pinggul[0] + arah * 8, 366)
    lengan(k, (bahu[0] - arah * 38, 262), (lutut[0] - arah * 26, 322),
           (lutut[0] - arah * 24, 376), jauh=True)
    lengan(k, (bahu[0] - arah * 10, 268), (lutut[0] + arah * 2, 326),
           (lutut[0] + arah * 4, 382))
    kx, ky = lutut[0] + arah * 6, 392
    k.persegi_bulat([kx - 27, ky - 15, kx + 27, ky + 23], 15, KULIT, GARIS, 3)
    for i in range(4):
        x = kx - 17 + i * 11
        k.garis([(x, ky - 5), (x + (i - 1.5) * 4, ky + 19)], KULIT_TUA, 3)
    # Kepala segaris punggung, pandangan ke tempat sujud.
    kepala_samping(k, bahu[0] + arah * 54, 226, r=46, arah=arah, tunduk=0.85, leher_ke=(bahu[0], 244))

# ---------------------------------------------------------------- sujud

def sujud_depan(k):
    sajadah_depan(k, lebar=330, atas=330, bawah=482)
    bayangan(k, cy=458, rx=150)
    # Lutut di kedua sisi, betis ke belakang.
    for cx, arah in ((150, -1), (362, 1)):
        k.elips([cx - 52, 348, cx + 52, 448], ZAMRUD, GARIS, 3.5)
        k.elips([cx - 34, 368, cx + 34, 432], ZAMRUD_TUA)
    # Punggung menurun ke kepala di tengah.
    k.poligon([(168, 430), (196, 316), (316, 316), (344, 430)], ZAMRUD, GARIS, 3.5)
    k.poligon([(196, 316), (316, 316), (330, 392), (182, 392)], ZAMRUD_TUA)
    # Siku terangkat menjauh dari lambung, telapak rata sejajar bahu.
    lengan(k, (196, 336), (138, 386), (176, 436))
    lengan(k, (316, 336), (374, 386), (336, 436))
    for cx in (182, 330):
        k.persegi_bulat([cx - 30, 424, cx + 30, 462], 15, KULIT, GARIS, 3)
        for i in range(4):
            x = cx - 18 + i * 12
            k.garis([(x, 432), (x, 456)], KULIT_TUA, 3)
    # Kepala menunduk penuh: dahi dan hidung menempel sajadah, wajah tak terlihat.
    k.lingkaran((256, 396), 48, KULIT, GARIS, 3.5)
    k.d.pieslice(kotak([208, 344, 304, 440]), 180, 360,
                 fill=GADING, outline=GARIS, width=int(S(3.5)))
    k.persegi_bulat([208, 386, 304, 402], 7, ZAMRUD)
    k.garis([(212, 394), (300, 394)], EMAS, 2.5)
    k.elips([224, 428, 288, 450], KULIT_TUA)


def sujud_belakang(k):
    sajadah_depan(k, lebar=330, atas=330, bawah=482)
    bayangan(k, cy=458, rx=150)
    # Punggung menurun menjauh, kepala jauh di depan.
    k.poligon([(176, 318), (336, 318), (362, 446), (150, 446)], ZAMRUD, GARIS, 3.5)
    k.poligon([(206, 330), (306, 330), (326, 430), (186, 430)], ZAMRUD_TUA)
    k.garis([(256, 326), (256, 438)], ZAMRUD_GELAP, 4)
    # Siku terangkat di kedua sisi.
    lengan(k, (196, 340), (140, 384), (178, 430))
    lengan(k, (316, 340), (372, 384), (334, 430))
    for cx in (184, 328):
        k.persegi_bulat([cx - 28, 418, cx + 28, 454], 15, KULIT, GARIS, 3)
    k.lingkaran((256, 336), 40, KULIT, GARIS, 3.5)
    k.d.pieslice(kotak([216, 292, 296, 372]), 180, 360,
                 fill=GADING, outline=GARIS, width=int(S(3.5)))
    k.persegi_bulat([216, 326, 296, 340], 6, ZAMRUD)
    # Tumit rapat, ujung jari kaki ditekuk menghadap kiblat (menjauh).
    for cx in (226, 286):
        k.persegi_bulat([cx - 24, 420, cx + 24, 464], 14, KULIT, GARIS, 3)
        for i in range(3):
            k.lingkaran((cx - 12 + i * 12, 462), 7, KULIT, GARIS, 2.5)


def sujud_samping(k, arah):
    sajadah_samping(k, arah, y=442)
    bayangan(k, cx=256, cy=458, rx=150)
    lutut = (256 - arah * 52, 416)
    pinggul = (256 - arah * 104, 318)
    bahu = (256 + arah * 58, 384)
    # Betis rebah di lantai, ujung jari kaki ditekuk menghadap kiblat.
    k.runcing(lutut, (256 - arah * 150, 440), 50, 38, ZAMRUD_TUA, GARIS, 3.5)
    tx = 256 - arah * 162
    k.poligon([(tx, 446), (tx + arah * 28, 446), (tx + arah * 22, 404),
               (tx + arah * 4, 406)], KULIT, GARIS, 3)
    for i in range(3):
        k.lingkaran((tx + arah * (12 + i * 3), 406 + i * 9), 6, KULIT, GARIS, 2.5)
    # Paha lutut->pinggul dan punggung pinggul->bahu (perut jauh dari paha).
    k.runcing(lutut, pinggul, 80, 90, ZAMRUD, GARIS, 3.5)
    k.runcing(pinggul, bahu, 94, 82, ZAMRUD, GARIS, 3.5)
    k.garis([(pinggul[0] - arah * 12, 282), (bahu[0] + arah * 4, 350)],
            ZAMRUD_MUDA, 6)
    k.poligon([(pinggul[0] - arah * 42, 300), (pinggul[0] + arah * 34, 316),
               (pinggul[0] + arah * 10, 386), (pinggul[0] - arah * 40, 372)],
              ZAMRUD_TUA)
    # Lengan: siku terangkat dari lantai, telapak rata sejajar bahu.
    lengan(k, (bahu[0] - arah * 30, 392), (bahu[0] - arah * 70, 404),
           (bahu[0] + arah * 8, 434), jauh=True)
    lengan(k, bahu, (bahu[0] - arah * 42, 412), (bahu[0] + arah * 30, 438))
    px = bahu[0] + arah * 36
    k.persegi_bulat([min(px, px + arah * 60), 428, max(px, px + arah * 60), 456],
                    12, KULIT, GARIS, 3)
    for i in range(3):
        x = px + arah * (38 + i * 9)
        k.garis([(x, 434), (x, 450)], KULIT_TUA, 2.5)
    # Kepala rendah, dahi menempel sajadah di depan telapak.
    kepala_samping(k, bahu[0] + arah * 82, 402, r=42, arah=arah, tunduk=1.0, leher_ke=(bahu[0] + arah * 18, 398))

# ---------------------------------------------------------------- duduk

def duduk_depan(k, pose, toleh=0):
    sajadah_depan(k, lebar=330, atas=368, bawah=482)
    bayangan(k, cy=458, rx=150)
    # Alas kaki terlipat.
    k.elips([118, 372, 394, 470], ZAMRUD, GARIS, 3.5)
    k.elips([146, 392, 366, 458], ZAMRUD_TUA)
    if pose == "duduk":
        # Iftirasy: kaki kanan tegak di sisi kanan orangnya (kiri gambar).
        kaki_depan(k, 168, 428)
        k.persegi_bulat([300, 416, 352, 448], 14, KULIT, GARIS, 3)  # kaki kiri rebah
    else:
        # Tawarruk: kaki kiri keluar di bawah betis kanan (kiri gambar),
        # kaki kanan tegak; pantat menyentuh lantai.
        k.persegi_bulat([128, 424, 196, 454], 14, KULIT, GARIS, 3)
        for i in range(3):
            k.lingkaran((140 + i * 14, 452), 7, KULIT, GARIS, 2.5)
        kaki_depan(k, 196, 420)
    # Badan tegak.
    jubah_depan(k, atas=178, bawah=410, lebar_bahu=146, lebar_bawah=210)
    # Tangan di atas paha dekat lutut.
    lengan(k, (192, 214), (172, 302), (196, 374))
    lengan(k, (320, 214), (340, 302), (316, 374))
    telunjuk = pose in ("tasyahud_awal", "tasyahud_akhir", "salam_kanan", "salam_kiri")
    tangan_rata(k, 202, 388, arah=-1)
    tangan_rata(k, 310, 388, arah=1, telunjuk=telunjuk)
    if toleh:
        kepala_depan(k, cy=122, toleh=toleh)
    else:
        kepala_depan(k, cy=122)


def duduk_belakang(k, pose, toleh=0):
    sajadah_depan(k, lebar=330, atas=368, bawah=482)
    bayangan(k, cy=458, rx=150)
    k.elips([118, 372, 394, 470], ZAMRUD, GARIS, 3.5)
    k.elips([146, 392, 366, 458], ZAMRUD_TUA)
    if pose == "duduk":
        # Tumit kaki kanan tegak + kaki kiri rebah dari belakang.
        k.persegi_bulat([146, 408, 192, 452], 14, KULIT, GARIS, 3)
        k.persegi_bulat([306, 420, 358, 450], 14, KULIT, GARIS, 3)
    else:
        k.persegi_bulat([316, 424, 384, 454], 14, KULIT, GARIS, 3)
        for i in range(3):
            k.lingkaran((330 + i * 14, 452), 7, KULIT, GARIS, 2.5)
        k.persegi_bulat([178, 404, 224, 448], 14, KULIT, GARIS, 3)
    jubah_depan(k, atas=178, bawah=410, lebar_bahu=146, lebar_bawah=210,
                belakang=True)
    lengan(k, (192, 214), (172, 302), (196, 374))
    lengan(k, (320, 214), (340, 302), (316, 374))
    tangan_rata(k, 202, 388, arah=-1)
    tangan_rata(k, 310, 388, arah=1,
                telunjuk=pose in ("tasyahud_awal", "tasyahud_akhir",
                                  "salam_kanan", "salam_kiri"))
    kepala_belakang(k, cy=122, toleh=toleh)


def duduk_samping(k, pose, arah, toleh_ke_kamera=False, toleh_menjauh=False):
    sajadah_samping(k, arah, y=442)
    bayangan(k, cx=256, cy=458, rx=140)
    pinggul = (256 - arah * 54, 398)
    # Kaki: paha mendatar ke lutut di depan, betis terlipat.
    lutut = (256 + arah * 78, 414)
    k.runcing(pinggul, lutut, 76, 62, ZAMRUD, GARIS, 3.5)
    k.runcing(lutut, (256 - arah * 30, 442), 54, 44, ZAMRUD_TUA, GARIS, 3.5)
    if pose == "duduk":
        # Iftirasy: duduk di atas kaki kiri rebah, kaki kanan tegak.
        kaki_samping(k, 256 - arah * 96, 450, arah)          # kaki rebah di bawah
        kaki_samping(k, 256 - arah * 34, 452, arah, tegak=True)
    else:
        # Tawarruk: pantat di lantai, kaki kiri keluar di bawah betis kanan.
        kaki_samping(k, 256 + arah * 30, 452, -arah)
        kaki_samping(k, 256 - arah * 40, 452, arah, tegak=True)
    # Badan tegak.
    jubah_samping(k, arah, atas=184, bawah=428, cx=238)
    bahu = (238 + arah * 10, 216)
    lengan(k, (238 - arah * 24, 222), (238 - arah * 6, 310),
           (256 + arah * 58, 388), jauh=True)
    lengan(k, bahu, (256 + arah * 30, 312), (256 + arah * 76, 392))
    telunjuk = pose in ("tasyahud_awal", "tasyahud_akhir", "salam_kanan", "salam_kiri")
    tangan_rata(k, 256 + arah * 88, 402, arah=arah, skala=0.95, telunjuk=telunjuk)
    if toleh_ke_kamera:
        kepala_depan(k, cx=238 + arah * 14, cy=122, r=50)
    elif toleh_menjauh:
        kepala_belakang(k, cx=238 + arah * 14, cy=122, r=50)
    else:
        kepala_samping(k, 238 + arah * 14, 122, r=50, arah=arah)


# ---------------------------------------------------------------- ikon

def lengkung_mihrab(k, cx, atas, bawah, lebar, isi):
    """Lengkung ogee mihrab: dua lengkung bertemu runcing di puncak."""
    kiri, kanan = cx - lebar / 2, cx + lebar / 2
    pts = [(kiri, bawah), (kiri, atas + lebar * 0.62)]
    for i in range(1, 25):
        t = i / 24
        x = kiri + (cx - kiri) * t
        y = atas + lebar * 0.62 - math.sin(t * math.pi / 2) * lebar * 0.62 \
            + math.sin(t * math.pi) * 6
        pts.append((x, y))
    for i in range(1, 25):
        t = i / 24
        x = cx + (kanan - cx) * t
        y = atas + (1 - math.cos(t * math.pi / 2)) * lebar * 0.62 \
            - math.sin(t * math.pi) * 6
        pts.append((x, y))
    pts.append((kanan, bawah))
    k.poligon(pts, isi)


def bulan_sabit(k, cx, cy, r, isi, latar_warna):
    k.lingkaran((cx, cy), r, isi)
    k.lingkaran((cx + r * 0.42, cy - r * 0.30), r * 0.84, latar_warna)


def buku_terbuka(k, cx, cy, lebar, isi=GADING, garis=EMAS):
    w = lebar / 2
    k.poligon([(cx - w, cy - 14), (cx, cy + 2), (cx, cy + 44),
               (cx - w, cy + 28)], isi, garis, 3)
    k.poligon([(cx + w, cy - 14), (cx, cy + 2), (cx, cy + 44),
               (cx + w, cy + 28)], isi, garis, 3)
    k.garis([(cx, cy + 2), (cx, cy + 44)], garis, 4)
    for i in range(3):
        y = cy + 6 + i * 11
        k.garis([(cx - w + 14, y - 6), (cx - 12, y + 2)], (176, 160, 128, 255), 3)
        k.garis([(cx + 12, y + 2), (cx + w - 14, y - 6)], (176, 160, 128, 255), 3)


def ikon_foreground(ukuran=1024):
    """Layer depan ikon adaptif: medali mihrab emas, tembus pandang."""
    k = Kanvas(ukuran, logis=ukuran)
    u = ukuran / 512
    cx = 256 * u
    # Isi zona aman tengah ikon adaptif tanpa terpotong masker.
    lengkung_mihrab(k, cx, 78 * u, 408 * u, 272 * u, EMAS)
    lengkung_mihrab(k, cx, 104 * u, 408 * u, 216 * u, TEAL)
    lengkung_mihrab(k, cx, 126 * u, 408 * u, 168 * u, TEAL_MUDA)
    bulan_sabit(k, cx - 8 * u, 222 * u, 40 * u, EMAS_MUDA, TEAL_MUDA)
    k.lingkaran((cx + 46 * u, 196 * u), 8 * u, EMAS_MUDA)
    buku_terbuka(k, cx, 352 * u, 228 * u)
    return k.selesai()

def ikon_background(ukuran=1024):
    k = Kanvas(ukuran, logis=ukuran)
    u = ukuran / 512
    k.d.rectangle([0, 0, ukuran * SS, ukuran * SS], fill=TEAL)
    k.lingkaran((256 * u, 256 * u), 196 * u, (22, 69, 90, 255))
    k.lingkaran((256 * u, 256 * u), 138 * u, TEAL_MUDA)
    k.lengkung([256 * u - 196 * u, 256 * u - 196 * u,
                256 * u + 196 * u, 256 * u + 196 * u], 0, 360,
               (201, 165, 92, 90), 3 * u)
    return k.selesai()


def ikon_monochrome(ukuran=1024):
    """Siluet putih untuk ikon bertema; rongga mihrab benar-benar tembus."""
    k = Kanvas(ukuran, logis=ukuran)
    u = ukuran / 512
    cx = 256 * u
    putih = (255, 255, 255, 255)
    lengkung_mihrab(k, cx, 78 * u, 408 * u, 272 * u, putih)
    buku_terbuka(k, cx, 352 * u, 228 * u, isi=putih, garis=putih)
    img = k.selesai()
    # Potong rongga + sabit sebagai lubang alpha.
    lubang = Kanvas(ukuran, logis=ukuran)
    lengkung_mihrab(lubang, cx, 112 * u, 352 * u, 196 * u, putih)
    lubang_img = lubang.selesai()
    alpha = img.getchannel("A")
    potong = lubang_img.getchannel("A")
    alpha = Image.composite(Image.new("L", img.size, 0), alpha,
                            potong.point(lambda a: 255 if a > 0 else 0))
    img.putalpha(alpha)
    # Sabit digambar ulang sebagai siluet di dalam rongga.
    sabit = Kanvas(ukuran, logis=ukuran)
    bulan_sabit(sabit, cx - 8 * u, 222 * u, 40 * u, putih, (0, 0, 0, 0))
    sabit_img = sabit.selesai()
    # Bulan sabit utuh dikurangi lingkaran penggeser secara manual.
    mask = Image.new("L", img.size, 0)
    md = ImageDraw.Draw(mask)
    r = 40 * u
    md.ellipse([(cx - 8 * u - r), (222 * u - r), (cx - 8 * u + r), (222 * u + r)], fill=255)
    r2 = r * 0.84
    md.ellipse([(cx - 8 * u + r * 0.42 - r2), (222 * u - r * 0.30 - r2),
                (cx - 8 * u + r * 0.42 + r2), (222 * u - r * 0.30 + r2)], fill=0)
    putih_img = Image.new("RGBA", img.size, putih)
    img = Image.composite(putih_img, img, mask)
    return img

def ikon_web(ukuran=512):
    latar_img = ikon_background(ukuran)
    depan = ikon_foreground(ukuran)
    hasil = Image.alpha_composite(latar_img, depan)
    mask = Image.new("L", (ukuran, ukuran), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, ukuran, ukuran],
                                           radius=ukuran // 5, fill=255)
    hasil.putalpha(mask)
    return hasil


def widget_latar():
    """Latar widget nine-patch: zamrud gelap membulat, tepi emas tipis."""
    w, h, tepi = 240, 180, 1
    img = Image.new("RGBA", (w + 2 * tepi, h + 2 * tepi), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, "RGBA")
    for y in range(h):
        t = y / h
        warna = tuple(int(ZAMRUD_TUA[i] + (ZAMRUD_GELAP[i] - ZAMRUD_TUA[i]) * t)
                      for i in range(3)) + (255,)
        d.line([(tepi, tepi + y), (tepi + w - 1, tepi + y)], fill=warna)
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, w - 1, h - 1], radius=56,
                                           fill=255)
    isi = img.crop((tepi, tepi, tepi + w, tepi + h))
    isi.putalpha(mask)
    d2 = ImageDraw.Draw(isi, "RGBA")
    d2.rounded_rectangle([2, 2, w - 3, h - 3], radius=54,
                         outline=(201, 165, 92, 160), width=3)
    img.paste(isi, (tepi, tepi))
    # Penanda nine-patch: rentang regang di tengah, isi di dalam tepi.
    hitam = (0, 0, 0, 255)
    for x in range(70, 172):
        img.putpixel((x, 0), hitam)
        img.putpixel((x, h + 1), hitam)
    for y in range(56, 126):
        img.putpixel((0, y), hitam)
        img.putpixel((w + 1, y), hitam)
    return img


# ---------------------------------------------------------------- utama

GERAKAN = ["kiyam", "takbir", "sedekap", "qunut", "rukuk", "itidal",
           "sujud", "duduk", "tasyahud_awal", "tasyahud_akhir",
           "salam_kanan", "salam_kiri"]


def gambar_posisi(gerakan: str, tampak: str) -> Image.Image:
    k = Kanvas()
    latar(k)
    if gerakan in ("kiyam", "takbir", "sedekap", "qunut", "itidal"):
        pose = "kiyam" if gerakan == "itidal" else gerakan
        if tampak == "depan":
            berdiri_depan(k, pose)
        elif tampak == "belakang":
            berdiri_belakang(k, pose)
        elif tampak == "kanan":
            berdiri_samping(k, pose, arah=1)
        else:
            berdiri_samping(k, pose, arah=-1)
    elif gerakan == "rukuk":
        if tampak == "depan":
            rukuk_depan(k)
        elif tampak == "belakang":
            rukuk_belakang(k)
        elif tampak == "kanan":
            rukuk_samping(k, arah=1)
        else:
            rukuk_samping(k, arah=-1)
    elif gerakan == "sujud":
        if tampak == "depan":
            sujud_depan(k)
        elif tampak == "belakang":
            sujud_belakang(k)
        elif tampak == "kanan":
            sujud_samping(k, arah=1)
        else:
            sujud_samping(k, arah=-1)
    else:
        # duduk / tasyahud / salam. Salam kanan: menoleh ke kanan orangnya.
        toleh = {"salam_kanan": 1, "salam_kiri": -1}.get(gerakan, 0)
        if tampak == "depan":
            # Dari depan, kanan orangnya ada di kiri gambar.
            duduk_depan(k, gerakan, toleh=-toleh)
        elif tampak == "belakang":
            duduk_belakang(k, gerakan, toleh=toleh)
        elif tampak == "kanan":
            # Dilihat dari kanan: salam kanan menoleh ke kamera,
            # salam kiri menoleh menjauhi kamera.
            duduk_samping(k, gerakan, arah=1,
                          toleh_ke_kamera=(gerakan == "salam_kanan"),
                          toleh_menjauh=(gerakan == "salam_kiri"))
        else:
            duduk_samping(k, gerakan, arah=-1,
                          toleh_ke_kamera=(gerakan == "salam_kiri"),
                          toleh_menjauh=(gerakan == "salam_kanan"))
    return k.selesai()


def main():
    dir_android = os.path.join(AKAR, "android/app/src/main/res/drawable-nodpi")
    dir_web = os.path.join(AKAR, "web/img/posisi")
    dir_ikon_web = os.path.join(AKAR, "web/icons")
    for d in (dir_android, dir_web, dir_ikon_web):
        os.makedirs(d, exist_ok=True)

    for gerakan in GERAKAN:
        for tampak in ("depan", "kanan", "kiri", "belakang"):
            nama = f"posisi_{gerakan}_{tampak}.png"
            img = gambar_posisi(gerakan, tampak)
            img = img.quantize(colors=256, method=Image.FASTOCTREE)
            img.save(os.path.join(dir_android, nama), optimize=True)
            img.save(os.path.join(dir_web, nama), optimize=True)
            print("posisi", nama)

    ikon_foreground().save(os.path.join(dir_android, "ic_launcher_foreground.png"),
                           optimize=True)
    ikon_background().save(os.path.join(dir_android, "ic_launcher_background.png"),
                           optimize=True)
    ikon_monochrome().save(os.path.join(dir_android, "ic_launcher_monochrome.png"),
                           optimize=True)
    widget_latar().save(os.path.join(dir_android, "widget_latar.9.png"),
                        optimize=True)
    ikon_web().save(os.path.join(dir_ikon_web, "ikon.png"), optimize=True)
    print("ikon + widget selesai")


if __name__ == "__main__":
    main()
