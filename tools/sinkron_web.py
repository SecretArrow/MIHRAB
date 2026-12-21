#!/usr/bin/env python3
"""Sinkronkan konten Tahlil dari bundel Android ke web/.

Permintaan pengguna (2026-10-20): versi web di folder `web/`. Sumber tunggal konten tetap
bundel Android (`android/app/src/main/assets/content/`) — `web/content/` hanyalah SALINAN
yang dibuat skrip ini, supaya perbaikan teks (harakat, Latin polos, atribusi) tidak pernah
hanya terjadi di salah satu versi. Dipanggil:

  python3 tools/sinkron_web.py          # salin ulang
  python3 tools/sinkron_web.py --check  # gagal bila salinan basi (dipakai workflow Pages)

Selain dua berkas inti (tahlil.json, tahlil_full.json — tahlil_imam.json dihapus 2026-12-13),
skrip ini juga
menyalin **berkas rujukan**: bagian surat pada Ringkas/Lengkap tidak menyimpan teksnya,
melainkan menunjuk `rujukan_file` (surah_001/112/113/114.json, ayat_kursi.json) — di Android
teks itu diselesaikan `ContentRepo.resolveArabLatinTerjemah`. Daftar salinannya dipindai dari
bundel sendiri (kunci `rujukan_file`/`rujukanFile`, di mana pun kedalannya), jadi rujukan baru
ikut tersalin tanpa menyunting daftar di dua tempat. Rujukan mati (berkas sasaran tidak ada
di bundel) menggagalkan sinkronisasi — perilaku yang sama dengan `BundelKonten.periksaRujukan`
di Android; tanpa itu kartu surat justru tampil kosong tanpa galat (ditemukan 2026-10-31).

Sejak porting web-≡-Android (2026-12-13), skrip ini menyalin **SELURUH bundel konten** —
bukan hanya berkas inti — ditambah aset mandiri yang di Android dibaca dari folder lain:
`asmaul/asmaul_husna.json` dan dokumen legal `legal/{PRIVACY.md,PERMISSIONS.md,LICENSE.txt}`
(`DokumenLegal`). Aturannya sama: `web/` hanyalah salinan, sumber tunggal tetap bundel Android.

Idempoten: salinan identik tidak ditulis ulang (mtime tidak berubah tanpa perubahan isi).
"""
import json
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ASAL = ROOT / "android" / "app" / "src" / "main" / "assets" / "content"
TUJUAN = ROOT / "web" / "content"

# tahlil_imam.json dihapus (permintaan pengguna 2026-12-13: "hapus imam dan buku imam") —
# Mode Imam & Buku Imam tak lagi ada; versi web hanya dua susunan Ringkas/Lengkap.
BERKAS_INTI = ["tahlil.json", "tahlil_full.json"]
KUNCI_RUJUKAN = ("rujukan_file", "rujukanFile")


def kumpulkan_rujukan(o, hasil: set) -> None:
    """Kumpulkan sasaran `rujukan_file` (tanpa akhiran `#id`) dari struktur JSON mana pun."""
    if isinstance(o, dict):
        for kunci, nilai in o.items():
            if kunci in KUNCI_RUJUKAN and isinstance(nilai, str) and nilai.strip():
                nama = nilai.split("#", 1)[0].strip()
                if nama:
                    hasil.add(nama)
            else:
                kumpulkan_rujukan(nilai, hasil)
    elif isinstance(o, list):
        for x in o:
            kumpulkan_rujukan(x, hasil)


def daftar_salinan() -> list:
    """Berkas inti + seluruh sasaran rujukan; gagal keras bila ada rujukan mati."""
    nama_rujukan: set = set()
    for nama in BERKAS_INTI:
        try:
            dok = json.loads((ASAL / nama).read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as e:
            sys.exit(f"GAGAL: {nama} tidak dapat dibaca dari bundel sumber: {e}")
        kumpulkan_rujukan(dok, nama_rujukan)
    salinan = list(BERKAS_INTI)
    for nama in sorted(nama_rujukan):
        if "/" in nama or nama.startswith("."):
            sys.exit(f"GAGAL: nama rujukan mencurigakan: {nama!r}")
        if not (ASAL / nama).is_file():
            sys.exit(f"GAGAL: rujukan mati — '{nama}' tidak ada di bundel sumber "
                     f"(BundelKonten akan menolaknya juga)")
        salinan.append(nama)
    return salinan


# Salinan tambahan di luar content/: (folder aset relatif assets/, nama tujuan relatif web/)
ASET_TAMBAHAN = [
    ("asmaul/asmaul_husna.json", "content/asmaul_husna.json"),
    ("legal/PRIVACY.md", "content/legal/PRIVACY.md"),
    ("legal/PERMISSIONS.md", "content/legal/PERMISSIONS.md"),
    ("legal/LICENSE.txt", "content/legal/LICENSE.txt"),
]
ASSET_ROOT = ROOT / "android" / "app" / "src" / "main" / "assets"


def main():
    cek = "--check" in sys.argv
    if not ASAL.is_dir():
        sys.exit(f"GAGAL: bundel sumber tidak ada di {ASAL}")
    TUJUAN.mkdir(parents=True, exist_ok=True)
    basi = []
    salinan_konten = daftar_salinan()
    # Seluruh berkas bundel konten (paritas penuh), tak hanya inti+rujukan:
    salinan_konten += sorted(p.name for p in ASAL.glob("*.json")
                             if p.name not in salinan_konten)
    for nama in salinan_konten:
        asal = ASAL / nama
        tujuan = TUJUAN / nama
        if cek:
            if not tujuan.is_file() or tujuan.read_bytes() != asal.read_bytes():
                basi.append(f"content/{nama}")
            continue
        if tujuan.is_file() and tujuan.read_bytes() == asal.read_bytes():
            print(f"  sama  {nama}")
            continue
        shutil.copyfile(asal, tujuan)
        print(f"  salin {nama}")
    # Aset mandiri (asmaul, legal):
    for asal_rel, tujuan_rel in ASET_TAMBAHAN:
        asal = ASSET_ROOT / asal_rel
        tujuan = ROOT / "web" / tujuan_rel
        if cek:
            if not tujuan.is_file() or tujuan.read_bytes() != asal.read_bytes():
                basi.append(tujuan_rel)
            continue
        if not asal.is_file():
            sys.exit(f"GAGAL: aset sumber tidak ada: {asal}")
        tujuan.parent.mkdir(parents=True, exist_ok=True)
        if tujuan.is_file() and tujuan.read_bytes() == asal.read_bytes():
            print(f"  sama  {tujuan_rel}")
            continue
        shutil.copyfile(asal, tujuan)
        print(f"  salin {tujuan_rel}")
    if cek:
        if basi:
            sys.exit(f"GAGAL: salinan web basi — jalankan 'python3 tools/sinkron_web.py': {basi}")
        print("OK: salinan web sinkron dengan bundel Android (konten+asmaul+legal)")
        return
    print("OK: web/content tersinkron (konten+asmaul+legal)")


if __name__ == "__main__":
    main()
