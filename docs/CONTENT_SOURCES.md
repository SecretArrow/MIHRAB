# Provenans Konten — Status Sumber Resmi

Dokumen ini mencatat **asal setiap file konten** dan menandai bagian yang **masih perlu
diverifikasi/dicocokkan dengan sumber resmi**. Aturan lengkap ada di `SOURCES.md`.

Sumber resmi yang diizinkan (gate CI `tools/validate_content.py`):
`*.kemenag.go.id`, `*.kemenag.dev`, `sunnah.com`, `bmkg.go.id`, `nu.or.id`.

## Ringkasan status

| File | Isi | Sumber resmi | Status |
|---|---|---|---|
| `yasin_full.json` | Yasin 83 ayat (Arab, latin, terjemahan) | **MSI LPMQ Kemenag** + transliterasi & terjemah Kemenag | ✅ resmi |
| `surah_001/112/113/114.json` | Al-Fatihah, Al-Ikhlas, Al-Falaq, An-Nas | idem | ✅ resmi |
| `ayat_kursi.json` | Ayat Kursi (Al-Baqarah 255) | idem | ✅ resmi |
| `tahlil_full.json` | 48 bagian susunan tahlil (Tahlil & Doa Arwah): 40 bagian `ta_*` (32 seksi Lengkap + 1 penunjuk Surat Yasin `ta_yasin` merujuk `yasin_full.json` untuk susunan Yasin dan Tahlil, 2026-12-22 + 7 seksi khas Ringkas: `ta_rk_tawassul_arwah`, `ta_rk_ikhlas`, `ta_rk_falaq`, `ta_rk_nas`, `ta_rk_wirid`, `ta_rk_doa`, `ta_rk_penutup`) + 8 entri warisan tanpa susunan: `istighfar` (HR Muslim 591 — target rujukan `dzikir.json#istighfar`), `doa_mayit` (penjaga LafazSama menuntut lafaz itu di dua modul), dan enam penunjuk rujukan surah/ayat Kursi (`ikhlas`, `falaq`, `nas`, `fatihah_1`, `fatihah_2`, `kursi` — penjaga RujukanKontenBawaan memaku 6 kunci `rujukan_file`). Bagian `bi_*` (Buku Imam) dihapus atas permintaan pengguna (2026-12-13) | **Tahlil-App** (SecretArrow/Tahlil-App — **isi 100% sama**: judul, subjudul, teks blok, catatan blok, urutan, dan tanda ulangan diambil persis dari bundel webnya, permintaan pengguna 2026-12-31; permintaan pertama 2026-12-12; lafaz transisi & wirid mengikuti konvensi NU Online; frasa atribusi "Kitab Tahlil Lengkap (Malam Jumat)" dibersihkan dari seluruh teks aplikasi atas permintaan pengguna 2026-12-13 — rujukan ini tetap di docs sebagai satu-satunya jejak) + MSI Kemenag (berkas rujukan surah & ayat Kursi, dipakai modul lain) | ✅ resmi |
| `tahlil.json` | Deskriptor 3 susunan (id merujuk `tahlil_full`): **Yasin dan Tahlil** (33 bagian — Lengkap + `ta_yasin` disisip setelah blok tawassul, urutan litequran.net/tahlil, 2026-12-22) + **Tahlil Lengkap** (32 bagian `ta_*`) + **Tahlil Ringkas** (16 bagian — memakai ulang bagian Lengkap yang blok+catatannya identik, ditambah 7 bagian khas Ringkas; ditutup bagian **Penutup — Taqabbalallahu**, bukan Salam Penutup — persis susunan Tahlil-App versi 2026-12-31). Susunan Buku Imam dihapus atas permintaan pengguna (2026-12-13) | Tahlil-App (SecretArrow/Tahlil-App, permintaan pengguna 2026-12-31: kedua versi 100% sama isinya dengan sumber, urutan persis sumbernya) | ✅ resmi |
| `adzan.json` | Lafaz adzan, iqomah, doa setelah adzan, menjawab adzan (daftar pasangan muadzin→jawaban, perbaikan 2026-12-31: dahulu hanya la haula dalam satu kartu berjudul "Doa sebelum adzan") | **sunnah.com** (hadis sahih) + Fasolatan Kemenag | ✅ resmi |
| `dzikir.json` | Dzikir & doa harian — 8 kelompok: *setelah sholat*, *pagi & petang*, *harian*, *Doa dari Al-Qur'an*, *Doa dari Hadits*, *Doa ibadah haji & umrah*, *doa khusus*, *doa memohon ampunan*; kelompok *harian* bertambah 25 entri kegiatan sehari-hari (2026-12-26: mimpi, kamar mandi, pakaian, cermin, kendaraan darat/laut + tiba di tempat tujuan, menjelang Subuh, sambut pagi/petang, menuju masjid, bersetubuh, pasar, pikun, susah tidur, pasien tanpa harapan sembuh ×2, duduk setelah tidur, sesudah wudhu) | **sunnah.com** + Qur'an Kemenag (sumber per-entri) + **Kumpulan Doa Sehari-hari** (buku resmi Kementerian Agama RI, Cetakan III, 2013 — untuk 25 entri baru; lafaz & terjemahan diverifikasi langsung ke PDF asli buku itu (salinan pengguna, halaman buku 54-74 & 77) dan dari salinan sementara yang dipakai saat penyusunan awal dibereskan (urutan Arab istinja, kelengkapan doa keluar WC, bismillah pembuka doa bersetubuh & masuk pasar); rujukan riwayat yang tidak tercetak di buku dilengkapi dari atribusi lazim entri itu; dua entri bertingkat ` kategori` per-entri = `quran`). 2026-12-27: kelompok baru `doa_quran` (32 entri, Bagian Kedua buku), `doa_hadits` (8 entri, Bagian Ketiga), `doa_haji` (8 entri manasik, Bagian Ketujuh), plus doa menjenguk/meruwat orang sakit (2, Bagian Keempat) di `doa_khusus` dan doa mujibati rahmat (1) di `doa_hadits` — kelompok `ampunan` memang dirancang tanpa lafaz Arab langsung (entri penunjuk, dijaga uji unit); rujukan riwayat diisi dari verifikasi sendiri (buku tidak mencetaknya untuk bab hadits), dan doa haji berlabel "Doa manasik haji & umrah" karena buku tidak mencetak rujukan riwayat. Yang sengaja tidak dimasukkan: Sayyidul Istighfar (sudah ada di `pagi_petang`/`ampunan`), 3 doa pilihan rezeki & litani marabahaya Bagian Kedelapan (tanpa rujukan yang bisa diverifikasi; komponen intinya sudah ada di app), dan judul bawaan buku yang salah cetak (mis. "Api Neraka" untuk A'raf 47) diganti sesuai isi doanya. | ✅ resmi |
| `sholat_bacaan.json` | Bacaan sholat (takbir..salam, qunut) | **sunnah.com** + Fasolatan Kemenag | ✅ resmi |
| `sholat_daftar.json` | Daftar sholat wajib/sunnah + niat | **sunnah.com** + Fasolatan Kemenag | ✅ resmi |
| `sholat_ghaib.json` | Sholat ghaib | **sunnah.com** (Bukhari 1335, Muslim 394) + imbauan Kemenag + **NU Online** (kritik sanad) | ✅ resmi |
| `sholat_jenazah.json` | Sholat jenazah (syarat, langkah, niat — varian niat laki-laki & wanita) | **sunnah.com** (Bukhari 1335) | ✅ resmi |
| `sholat_mayit.json` | Doa untuk mayit — dhamir laki-laki & varian wanita (muannats) | **sunnah.com** (HR Muslim, Tirmidzi, Ibnu Majah) | ✅ resmi |
| `wudhu.json` | Wudhu, tayamum, rukun, pembatal, beserta lafaz niat & doanya (perbaikan 2026-12-31, sebelumnya tanpa lafaz menunggu verifikasi) | **Fasolatan Kemenag** (kerangka) + **NU Online** (Seri Doa Wudhu untuk lafaz niat & doa wudhu; NU Online Lampung untuk niat tayamum dan doa setelahnya) + **HR Muslim & Ibnu as-Sunni** (doa setelah bersuci) | ✅ resmi |
| `sholat_syarat.json` | Syarat wajib/sah, persiapan, penutup aurat, kebersihan tempat | **Fasolatan Kemenag** (kerangka) | ⚠️ kerangka, menunggu verifikasi kata-per-kata |
| `kota.json` | Koordinat kota | **sihat.kemenag.dev** (metode SIHAT) | ✅ resmi |

## Kategori sumber bacaan (wajib)

`plan.txt` meminta bacaan **dibedakan menurut sumbernya**. Setiap berkas yang memuat teks Arab
karena itu wajib menyatakan `kategori`:

| Kunci | Arti | Label di layar |
|---|---|---|
| `quran` | Ayat Al-Qur'an (MSI LPMQ Kemenag) | Al-Qur'an |
| `hadis` | Hadis/atsar dari kitab hadis (sunnah.com) | Hadis |
| `dzikir` | Dzikir & doa umum tanpa nisbah ayat/hadis tertentu | Dzikir umum |
| `tradisi` | Rumusan yang lazim di Indonesia (mis. lafaz niat, susunan tahlil) | Tradisi lokal |

Kategori boleh dinyatakan **sekali di tingkat berkas**, dan **ditimpa per entri** bila berkasnya
bercampur. Contohnya `sholat_bacaan.json` bertingkat berkas `hadis`, tetapi entri `niat`-nya
`tradisi` dan `fatihah`/`surat_setelah_fatihah` `quran`; `tahlil_full.json` bertingkat `dzikir`
dengan bagian tawassul & doa Tahlil-App = `tradisi`, potongan Al-Qur'an = `quran`, wirid & tahlil
= `dzikir`, dan entri warisan tanpa susunan mewarisi tingkat berkas.

Kunci di luar daftar di atas **gagal di gate CI**. Di aplikasi, `SumberKategori.dikenal()`
menyaringnya sehingga kunci tak dikenal **tidak ditampilkan sama sekali** — lebih baik tanpa label
daripada label yang belum diverifikasi. Dua sisi ini (gate Python dan `SumberKategori.kt`) harus
tetap sepakat; `SumberKategoriTest` membandingkan daftarnya dan gagal bila salah satu berubah
sendiri.

## Teks Al-Qur'an: MSI + transliterasi resmi (selesai)

Seluruh teks Al-Qur'an kini berasal dari layanan resmi **Qur'an Kemenag**
(`quran.kemenag.go.id`), bukan lagi dari cermin non-resmi:

- **Teks Arab** memakai **Mushaf Standar Indonesia (MSI) LPMQ Kemenag** (bukan standar
  Utsmani/Tanzil). Ciri MSI antara lain `الْقُرْاٰنِ` (alif khanjariyah), bukan `ٱلْقُرْءَانِ`.
- **Transliterasi Latin** memakai transliterasi resmi Kemenag berbahasa Indonesia
  (mis. `Bismillāhir-raḥmānir-raḥīm(i).`), menggantikan transliterasi Inggris dari
  `api.quran.com`.
- **Terjemahan** memakai terjemah Kemenag edisi 2019 dari sumber yang sama (penanda
  catatan kaki dibuang karena aplikasi belum menampilkan catatan kaki).

Penyegaran dilakukan lewat `tools/fetch_quran_kemenag.py` (alat pengembang, **tidak**
dijalankan di CI) sehingga jejak pengambilan data dapat diaudit dan diulang. Invarian
"sumber teks harus MSI Kemenag dan tidak boleh merujuk cermin non-resmi" dijaga oleh
uji `ContentSourceTest.quranTextUsesMsiAndOfficialTransliteration` dan
`ContentSourceTest.noContentFileCitesNonOfficialTextSource`.

## Pembaruan susunan Tahlil — Tahlil-App (2026-12-12)

Permintaan pengguna: *"Untuk Tahlil dan doa saya mau ambilkan dari SecretArrow/Tahlil-App,
buatkan versi Ringkas dan Lengkapnya masing-masing sesuai UI/UX MIHRAB."*

- Kedua susunan NU Online (`nu_online_lengkap` 41 bagian, `nu_online_ringkas` 28 bagian)
  **digantikan** `ta_lengkap` (32 bagian) dan `ta_ringkas` (16 bagian) — isi & urutan persis
  bundel web Tahlil-App (`web/src/data/tahlil-content.ts` + `tahlil-content-ringkas.ts`),
  diekstrak tanpa suntingan teks. Seksi Ringkas yang bloknya identik dengan Lengkap memakai
  bagian yang sama (Tahlil-App sendiri memakai ulang lewat `reuse()`/`blockOf()`).
- Susunan **Buku Imam dihapus** beserta `tahlil_imam.json` dan Mode Imam-nya (permintaan
  pengguna 2026-12-13): "hapus imam dan buku imam, setelah tahlil di klik maka muncul menu
  Ringkas, Lengkap". Ketukan Tahlil di Beranda (Android) kini membuka **layar pilihan**
  `TahlilPilihScreen` (rute `tahlil/pilih`, kisi ubin ala Aksi cepat — tanpa popup, atas
  permintaan lanjutan 2026-12-13); versi web menyimpan pilihannya pada chip di kepala
  halaman.
- **Judul bagian dirapikan** (permintaan pengguna 2026-12-13): awalan kategori dibuang
  ("Pembuka — Basmalah dan Syahadat" → "Basmalah dan Syahadat"), "Surah" pada nama surah
  dibuang ("Surah Al-Ikhlas" → "Al-Ikhlas"), jembatan em-dash dibuang, dan judul kartu
  bacaan kini "N — judul". Daftar lengkapnya pada `scripts/bangun_tahlil_app_mihrab.py`
  (peta `JUDUL`).
- Entri `istighfar` lama (HR Muslim 591) dipertahankan **tanpa susunan** semata sebagai target
  rujukan `dzikir.json#istighfar` — kelompok "Doa memohon ampunan" tidak berubah lafaznya.
  Entri `doa_mayit` lama juga tersisa dengan alasan yang sama: penjaga
  `doaMayitTetapAdaDiDuaModulDenganTerjemahanYangSama` menuntut lafaz itu tetap tercatat di
  dua modul dengan terjemahan identik. Enam penunjuk rujukan surah/ayat Kursi tetap karena
  penjaga `jumlahRujukanPerBerkasTidakBerkurangDiamDiam` memaku 6 kunci `rujukan_file`.
- ID susunan lama dihapus: chip pemilih versi di `TahlilScreen` kini menunjuk `ta_ringkas` /
  `ta_lengkap`, dan nilai localStorage web `tahlil_susunan` lama (termasuk `buku_imam`) jatuh ke
  susunan pertama secara aman.
- Teks Arab Tahlil-App berharakat penuh dengan tanda ayat mushaf `۝X` — di web, tanda itu
  dirender sebagai lingkaran angka (renderer ayah mark) dan bagian tanpa tanda ayat dipecah
  per klausa koma, mengikuti mesin render Tahlil-App yang diporting ke `web/aplikasi.js`.

## Pembaruan susunan Tahlil — NU Online (sejarah)

> Catatan: bagian ini menjelaskan pembaruan susunan **lama** yang kini telah digantikan
> Tahlil-App (lihat bagian di atas). Klaim rujukan di bawah hanya berlaku pada masa itu;
> entri `istighfar` HR Muslim 591 tetap dipertahankan hingga kini sebagai target rujukan.

Susunan Tahlil diperbarui mengikuti halaman resmi **NU Online** (`quran.nu.or.id/tahlil`, domain
`nu.or.id` ada di whitelist): Tawassul 4 bagian, Al-Ikhlas/Falaq/Nas/Fatihah/Ayat Kursi via
**rujukan** ke berkas MSI Kemenag, potongan Al-Baqarah (1-5, 163, 284-286) dan Al-Ahzab (33, 56)
teks NU Online dengan kategori `quran`, wirid & sholawat NU, dan rangkaian doa arwah.

- Terjemahan Al-Baqarah 284-286 memakai **terjemah Kemenag edisi 2019** (teks NU pada payload
  halaman tidak lengkap), diambil dari layanan resmi yang sama dengan `tools/fetch_quran_kemenag.py`.
- `istighfar` (HR Muslim 591), `tasbih` (33x), `tahlil` (100x), dan `doa_mayit` **tetap dipertahankan
  apa adanya**: yang pertama dirujuk `dzikir.json#istighfar`, yang terakhir wajib identik dengan
  `sholat_mayit.json` (`LafazSamaSatuTerjemahanTest`).
- Entri `doa_penutup` lama (QS Al-Baqarah 201, terpisah) digantikan doa penutup NU
  (Rabbana arinal haqqa) yang memuat doa tersebut di dalam rangkaiannya; karena itu
  `tahlil_full.json` tidak lagi menjadi target `FLAT_TARGETS` pada `tools/fetch_quran_kemenag.py`.

## Kekurangan yang masih menunggu sumber resmi

`plan.txt` meminta beberapa bacaan yang **belum dapat dicantumkan** karena teks Arabnya belum
tersedia dari sumber di whitelist. Sesuai aturan proyek ("Jangan karang teks agama"), entri ini
**dibiarkan kosong, bukan dikarang** — dan dicatat di sini agar dapat diisi setelah diverifikasi
manusia dari sumber resmi.

| Yang diminta `plan.txt` | Status | Sumber yang diperlukan |
|---|---|---|
| Doa **keluar masjid** | ✅ ada di `dzikir.json` | HR Abu Dawud 465 (sahih, Al-Albani) — sunnah.com |
| Doa **masuk rumah** | ✅ ada di `dzikir.json` — **diberi catatan derajat hadis** | HR Abu Dawud 5096 (**daif** menurut Al-Albani) — sunnah.com |
| Doa **bepergian (safar)** | ✅ ada di `dzikir.json` | HR Muslim 1342 — sunnah.com |
| **Lafaz sholawat setelah adzan** | ✅ ada di `adzan.json` (`sholawat_setelah_adzan`) & tampil di layar Doa Adzan | HR Bukhari 3370 — sunnah.com |
| **Penjelasan waktu membaca tiap bacaan adzan** | ✅ setiap entri di `adzan.json` (`menjawab_adzan`, `sholawat_setelah_adzan`, `doa_setelah_adzan`) punya field `waktu`, dan gate konten menolak entri yang kehilangannya | mengikuti urutan yang diperintahkan pada hadis yang **sudah dikutip entri itu sendiri** (menjawab → sholawat → doa; HR Bukhari & Muslim — sunnah.com). Field `waktu` hanya keterangan berbahasa Indonesia, **bukan lafaz atau hadis baru** |
| **Niat sholat Jumat** | ⚠️ ditandai belum dicantumkan di panduan sholat | Fasolatan Kemenag / MSI LPMQ |
| **Susunan Tahlil kedua** (`plan.txt`: "jika memungkinkan") | ✅ dua susunan di `tahlil.json`, keduanya dari NU Online: **Lengkap** (41 bagian) dan **Ringkas** (28 bagian — urutan asli tab "Ringkas" di halamannya); susunan lazim Indonesia yang lama dilepas agar pilihan pengguna persis seperti situs sumbernya — *(sejarah; sejak 2026-12-12 kedua susunan diambil dari Tahlil-App, lihat bagian "Pembaruan susunan Tahlil — Tahlil-App")* | NU Online (quran.nu.or.id/tahlil), diambil langsung dari halaman resminya |
| **Rincian kata syarat/persiapan sholat** (`sholat_syarat.json`) | ⚠️ kerangka berbahasa Indonesia sudah ada dan tampil di layar detail sholat; kalimatnya **belum dicocokkan kata-per-kata** dengan modul Fasolatan resmi | modul Fasolatan Ditjen Bimas Islam (unduhan resmi) |

> Catatan: teks Arab/hadis **tidak pernah** dibuat dengan AI. Bila sumber resmi belum
> tersedia, entri ditandai `catatan_verifikasi` dan dibiarkan apa adanya, bukan dikarang.
> Doa untuk orang yang meninggal dan doa ampunan sudah tersedia (modul Tahlil, sholat
> jenazah/ghaib, serta Istighfar/Sayyidul Istighfar di `dzikir.json`). Sejak kelompok
> **"Doa khusus"** ditambahkan, doa jenazah juga tampil sebagai entri tersendiri di pustaka
> dzikir — tetapi **tidak disalin**: entri itu menunjuk `sholat_mayit.json#doa_mayit`, sehingga
> hanya ada satu salinan teks yang terverifikasi di seluruh aplikasi.
>
> **"Doa memohon ampunan"** (`plan.txt` §"Pustaka Doa dan Dzikir") kini menjadi kelompok
> tersendiri di `dzikir.json`. Isinya juga **tidak ada yang baru**: ketiga entrinya menunjuk
> lafaz yang sudah terverifikasi — Istighfar 3x (`tahlil_full.json#istighfar`, HR Muslim 591;
> tetap dipertahankan apa adanya sekalipun susunan Tahlil diperbarui ke NU Online),
> Sayyidul Istighfar, dan Subhanallahi wa bihamdih 100x (HR Bukhari-Muslim) — yang dua terakhir
> ada di kelompok *Dzikir pagi & petang* di berkas yang sama. Agar rujukan seperti itu mungkin,
> setiap entri `dzikir.json` diberi `id` stabil dan `ContentRepo` mencari `#id` juga di dalam
> `kelompok[].items[]` (sebelumnya hanya `bagian`/`bacaan`); `RujukanTest` menguji penyelesai itu
> dan `DzikirRujukanTest` menjaga agar **tidak satu pun** entri penunjuk menyalin teksnya sendiri.
>
> **Doa masuk rumah** disertakan beserta derajat hadisnya (daif menurut Al-Albani) secara
> terbuka pada field `sumber`, agar pengguna dapat menilai sendiri — bukan disembunyikan.
> Lafaz menjawab adzan dipindahkan dari kode Kotlin ke `adzan.json` supaya tervalidasi gate
> konten dan tidak ada teks Arab hardcoded di layar.
>
> **`sholat_syarat.json` sengaja tanpa satu pun huruf Arab.** Isinya daftar periksa berbahasa
> Indonesia (syarat wajib, syarat sah, persiapan, batas aurat, kebersihan tempat) yang dibaca
> pembaca langkah demi langkah sebelum takbiratul ihram. Aturan proyek melarang menyusun lafaz
> atau hadis tanpa sumber resmi, jadi berkas ini tidak memuat keduanya — dan `SyaratSholatTest`
> menolak masuknya karakter Arab maupun kunci `arab`/`latin` ke dalamnya. Statusnya dinyatakan
> terbuka di layar lewat field `catatan_verifikasi`: kerangkanya mengikuti Fasolatan, rincian
> katanya masih menunggu pencocokan dengan modul resmi. Menggabungkannya ke sini bukan menambah
> klaim keagamaan baru, melainkan menaruh bagian panduan yang selama ini tidak ada di alur.

## Cara memeriksa

```bash
python3 tools/validate_content.py          # peringatan (non-blocking) — untuk pengembangan
python3 tools/validate_content.py --strict # gate: gagal bila ada entri tanpa sumber resmi
```

Selain `sumber_url` tingkat berkas, gate ini juga menuntut **sumber per-entri** pada
`dzikir.json` (agar ayat Qur'an, hadis sahih, dan hadis **daif** dapat dibedakan pengguna —
lihat doa masuk rumah dan doa sesudah makan) serta menolak **placeholder** di field `arab`/`latin`
(mis. `"— lihat rujukan file —"`). Bila teks asli diambil dari berkas rujukan (`rujukan`), field
inline-nya dibiarkan kosong alih-alih diisi prosa penunjuk.

Mode `--strict` dijalankan di **setiap PR** (`ci.yml`) dan di rilis (`release.yml`), sehingga
entri tanpa sumber resmi tidak dapat masuk ke `main`.

Gate yang sama juga **menolak teks Arab tanpa harakat** (kata Arab ≥ 3 huruf yang sama sekali
tak punya tanda baris). Teks berharakat wajib agar pemula dapat membaca; teks mentah yang belum
divokalkan hampir pasti salah tempel. Invarian ini dijaga pula oleh uji `ArabicTextTest`, yang
sekaligus memastikan tidak ada teks Arab yang ditulis langsung di kode Kotlin — seluruh lafaz
harus berasal dari `assets/content` agar sumbernya dapat ditelusuri.

Terakhir, gate **menuntut `kategori`** pada setiap berkas ber-Arab (nilai tak dikenal = galat),
dan **menolak nilai `kategori` di luar** `quran`/`hadis`/`dzikir`/`tradisi`. Lihat bagian
"Kategori sumber bacaan (wajib)" di atas; pasangan ujinya adalah `SumberKategoriTest`.

## Salinan konten di `web/content/` (versi web)

Versi web (`web/`) melayani konten Tahlil yang sama. Sumber tunggalnya TETAP bundel Android
di atas — `web/content/tahlil.json` dan `tahlil_full.json` hanyalah
**salinan** yang dibuat `tools/sinkron_web.py`. Gerbang ganda menjaga salinan itu tidak
pernah basi: deploy GitHub Pages (`web-pages.yml`) menolak terbit bila `--check` mendeteksi
perbedaan byte dengan bundelnya, dan perubahan pada salah satu sisi menggugat deploy berikutnya.
Perbaiki teks di bundel Android, jalankan `python3 tools/sinkron_web.py`, commit keduanya
sebagai satu perubahan.
