#!/usr/bin/env python3
"""Gate sintaks JS web — menangkap galat sintaks yang paling fatal dan paling mudah lolos.

Versi web (`web/`) adalah situs statis tanpa tahap bangun: `web-pages.yml` memuat
direktorinya apa adanya dan men-deploy-nya ke GitHub Pages. Tanpa pemeriksaan sintaks,
satu tanda kutip yang hilang di satu berkas JS membuat berkas itu gagal di-parse di
browser — dan kalau berkas itu mendefinisikan simbol yang dipakai berkas lain (misalnya
`Layar` di `js/kartu.js`), seluruh aplikasi mati diam-diam: halaman hanya menampilkan
navbar, tanpa pesan galat apa pun di CI maupun di halaman. Itu pernah terjadi.

Pemeriksaan: setiap berkas `.js` di bawah folder yang diberikan (bawaan `web/`) divalidasi
dengan `node --check` — parser resmi Node, tanpa menjalankan kodenya. Runner GitHub
(`ubuntu-latest`) dan lingkungan pengembangan membawa Node bawaan, jadi gate ini tidak
menambah dependensi.

Ini **bukan** pengganti pengujian perilaku; ia hanya memastikan setiap berkas JS web
setidaknya bisa di-parse, supaya galat sejenis tidak perlu menunggu deploy untuk ketahuan.

Penggunaan: `python3 tools/check_web_js.py [folder]`   (bawaan: `web/`)
            `python3 tools/check_web_js.py --uji-diri` (memeriksa pemindainya sendiri)
"""

from __future__ import annotations

import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

# Sampel uji-diri: yang sah harus lolos, yang kutip pembukanya hilang (bentuk persis yang
# pernah mematikan halaman) harus ditolak.
SAH = 'const Layar = { salam: ["salam_kanan", "Duduk, menoleh", "Masih duduk."] };\n'
RUSAK = 'const PETA = { salam: ["a", "b", Masih duduk." + " kanan."] };\n'


def periksa_berkas(berkas: Path, node: str) -> str | None:
    """Kembalikan pesan galat bila `node --check` menolak berkas, atau None bila sah."""
    hasil = subprocess.run(
        [node, "--check", str(berkas)],
        capture_output=True,
        text=True,
        timeout=60,
    )
    if hasil.returncode != 0:
        pesan = (hasil.stderr or hasil.stdout).strip()
        # Ringkas: hanya baris pertama pesan parser yang perlu dilaporkan.
        baris_pertama = pesan.splitlines()[0] if pesan.splitlines() else "tanpa pesan"
        return f"{berkas}: {baris_pertama}"
    return None


def kumpulkan_js(folder: Path) -> list[Path]:
    """Semua berkas .js di bawah folder, urut agar laporan stabil."""
    return sorted(folder.rglob("*.js"))


def uji_diri(node: str) -> int:
    """Sah harus lolos, rusak (kutip hilang) harus ditolak — bukti gate menangkap kasusnya."""
    with tempfile.TemporaryDirectory() as daerah:
        akar = Path(daerah)
        f_sah = akar / "sah.js"
        f_rusak = akar / "rusak.js"
        f_sah.write_text(SAH, encoding="utf-8")
        f_rusak.write_text(RUSAK, encoding="utf-8")

        if periksa_berkas(f_sah, node) is not None:
            print("uji-diri GAGAL: berkas sah justru ditolak", file=sys.stderr)
            return 1
        if periksa_berkas(f_rusak, node) is None:
            print("uji-diri GAGAL: berkas dengan kutip pembuka hilang lolos", file=sys.stderr)
            return 1
    print("uji-diri OK: sampel sah diterima, sampel rusak (kutip hilang) ditolak")
    return 0


def main(argv: list[str]) -> int:
    node = shutil.which("node")
    if node is None:
        print("galat: Node tidak ditemukan di PATH — gate ini butuh `node --check`",
              file=sys.stderr)
        return 2

    if "--uji-diri" in argv:
        return uji_diri(node)

    akar = Path(argv[0]) if argv else Path("web")
    if not akar.is_dir():
        print(f"galat: folder tidak ada: {akar}", file=sys.stderr)
        return 2

    berkas_js = kumpulkan_js(akar)
    if not berkas_js:
        print(f"galat: tidak ada berkas .js di bawah {akar}", file=sys.stderr)
        return 2

    galat = [pesan for berkas in berkas_js if (pesan := periksa_berkas(berkas, node))]
    if galat:
        for pesan in galat:
            print(pesan, file=sys.stderr)
        print(f"GAGAL: {len(galat)} dari {len(berkas_js)} berkas JS tak bisa di-parse",
              file=sys.stderr)
        return 1

    print(f"OK: {len(berkas_js)} berkas JS lolos node --check")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
