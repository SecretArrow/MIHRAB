# Changelog

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.1.0/).
Versi mengikuti [Semantic Versioning](https://semver.org/lang/id/).

## [Unreleased]

## [1.38.1] - 2027-01-01

### Diperbaiki

- **Doa susunan Lengkap kini memuat frasa khusus Syaikh Abdul Qadir al-Jilani** (permintaan pengguna, 2027-01-01: *"harusnya setelah 'wal-malâ'ikatil-muqarrabîn, ' ada ini juga 'khusûshan ilâ sayyidinâsy-syaikh 'Abdil-Qâdir al-Jîlânî radhiyallâhu 'anhu'. perbaiki bagian doa yang lengkap, kalau versi ringkas kayaknya sudah ada"*): pada bagian "Doa Tahlil — Menyampaikan Pahala Bacaan", setelah *"wal-malâ'ikatil-muqarrabîn"* kini tersambung *"khusûshan ilâ sayyidinâsy-syaikh 'Abdil-Qâdir al-Jîlânî radhiyallâhu 'anhu"* — teks Arab, transliterasi Latin, dan terjemahannya berjalan serentak (*"khususnya kepada junjungan kami Syekh Abdul Qadir Al-Jailani — semoga Allah meridhainya"*), menyamai versi Ringkas yang sudah memuatnya. Salinan web tersinkron byte-per-byte; catatan provenansinya (`sumber_umum`, `catatan_verifikasi`) ikut mencatat koreksi ini — sumber Tahlil-App sendiri belum memuat frasa tersebut pada doa versi Lengkap.

**Rilis otomatis** dari commit `f7571750f38cb6cea612143fb821a392b69199f6`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.38.1`.

## [1.38.0] - 2026-12-31

### Diubah

- **Isi Tahlil Lengkap dan Ringkas kini 100% sama dengan Tahlil-App** (permintaan pengguna, 2026-12-31: *"untuk tahlil lengkap dan ringkas buat sama 100% dengan Tahlil-App isi kontentnya"*): judul bagian, subjudul, teks Arab/Latin/terjemahan tiap blok, catatan blok, urutan, dan tanda ulangan diambil persis dari sumbernya (`tahlil-content.ts` + `tahlil-content-ringkas.ts`) — judul tidak lagi dirapikan ("Pembuka — Basmalah dan Syahadat", "Surah Al-Ikhlas", "Tahlil — La Ilaha Illallah"), blok penunjuk Al-Fatihah sebelum doa penutup kini tampil utuh, dan lencana ulangan mengikuti repeat blok pertama seksi (Al-Ikhlas ×3, istighfar pengantar ×3, sholawat Habib ×2 — selaras lencana Tahlil-App).
- **Catatan blok dan subjudul seksi kini sampai ke pembaca** — dua rumah baru pada bundel (`catatan` per blok, `subjudul` per seksi) yang dibaca `TahlilItem`, dirender kartu bacaan (subjudul kecil di bawah judul; catatan kotak ◆ di bawah terjemahan, terang/gelap) di Android dan web. Dahulu catatan blok ditumpuk ke `sumber` yang tak pernah dicetak — keterangan seperti *"Dibaca 2× setelah tahlil 100× (sumber MUI)"* tidak pernah sampai ke pengguna.
- **Susunan Ringkas ditutup bagian "Penutup — Taqabbalallahu"** — persis Tahlil-App terbaru (`rk-penutup`), menggantikan Salam Penutup yang dahulu menutupnya; tawassul arwah versi Ringkas ("Tawassul Arwah Khusus") menjadi bagian tersendiri `ta_rk_tawassul_arwah` (judulnya beda dari versi Lengkap) dan Daftar Arwah kini tampil di keduanya. Susunan Lengkap (32) dan Yasin dan Tahlil (33) tidak berubah urutannya.

**Rilis otomatis** dari commit `c1618f21a580f6dcdb67a7458850d9c8d77fb7b0`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.38.0`.

## [1.37.1] - 2026-12-31

**Rilis otomatis** dari commit `610c51ace4aef8a6de588e878ede3a23f23345ca`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.37.1`.

## [1.37.0] - 2026-12-31

### Diubah

- **Ikon "Ke ayat" kini tepat di kiri ikon Info dan membuka dialog isian nomor ayat** (permintaan pengguna, revisi 2026-12-31: *"'Ke ayat' ini buatkan icon saja samping kiri ⓘ nanti kalau di klik tampilkan dialog input no ayat yang dituju. samping kirinya lagi icon Layar Penuh"*): urutan kepala layar Surat Yasin menjadi **Layar penuh → Ke ayat → Info** — ikon layar penuh paling kiri, ikon Ke ayat (crosshair, menggantikan ikon cari yang tumpang-tindih dengan layar Pencarian) tepat di kiri ⓘ. Ketukan Ke ayat membuka **dialog isian nomor ayat**: papan angka dengan fokus otomatis, rentang sah 1–total (isian di luar rentang menampilkan galat tanpa menghapus yang diketik, tombol "Lompat" mati selama belum sah), keadaan bukaan dan isian bertahan saat perangkat diputar, dan lompatannya menandai posisi terakhir dibaca lalu menggulir lewat fungsi bersama yang sama dengan baris "Terakhir dibaca". Dialog ini satu-satunya pengecualian aturan tanpa-popup — diminta eksplisit pengguna — dan dijaga ketat `NavigasiAktivitasTest`; layar "Ke ayat" yang lama (rute, holder `KeadaanYasin`, dan berkasnya) dibongkar karena tak lagi dipakai.
- **Cermin web mengikuti urutan ikon yang sama**: kepala layar Yasin versi web kini Layar penuh → Ke ayat → Info dengan dialog isian nomor ayat pasangannya (validasi langsung, Enter untuk lompat, ketukan lapisan gelap menutup); baris isian "Ayat + tombol Ke ayat + chip Layar penuh" yang menumpuk di badan layar dihapus.

**Rilis otomatis** dari commit `7f325aefe35c3a084e2e0be3cda229ce557d482f`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.37.0`.

## [1.36.0] - 2026-12-31

### Diubah

- **Navigasi penuh Activity — tanpa dialog/popup** (permintaan pengguna 2026-12-31: *"Semua halaman, pengaturan, pemilihan opsi, informasi tambahan, dan input harus menggunakan Activity. Jangan menggunakan Dialog, AlertDialog, BottomSheet, atau popup dialog"*): seluruh sisa `AlertDialog` dan `ModalBottomSheet` di aplikasi dibongkar — isian data membuka layarnya sendiri, konfirmasi destruktif (hapus bagian data, kosongkan riwayat Tasbih, kembalikan konten bawaan) kini kartu **inline** di badan layar, dan lembar aksi tekan-lama kartu bacaan menjadi **halaman aksi penuh** dengan tombol kembali yang digambar di atas segalanya (`LembarAksiHalaman`). Penjaga baru `NavigasiAktivitasTest` menolak kembalinya komponen popup ke `src/main`.
- **Ikon kiblat menempel di ujung garis penunjuk** (permintaan pengguna: *"icon kiblat di Arah Kiblat salah, harusnya di ujung garis penandanya"*): gambar Ka'bah yang dahulu berdiri di pusat kompas kini dipusatkan tepat pada ujung jarum emas — ikon, garis, dan sudut azimut memakai hitungan `sin(rel)/cos(rel)` yang sama sehingga selalu sinkron; jarum disingkat sepanjang setengah ikon agar tak menembus tepi lingkaran, dan keterangan layarnya ikut diperbarui (Android).
- **Kendali "Ke ayat" dan "Layar penuh" menjadi ikon di kiri ikon Info** (permintaan pengguna: *"beri icon disamping kiri icon ⓘ dan jika di klik baru muncul … menurut fungsinya"*): baris isian "Ayat / Ke ayat" dan tombol layar penuh yang menumpuk di badan Surat Yasin dihapus — ikon **Ke ayat** membuka layar isian nomor ayatnya sendiri (valid 1–total, menandai terakhir dibaca lalu menggulir), dan ikon **Layar penuh** membuka layar "Mode layar penuh" bersama (saklar + penjelasan efeknya). Chip "Layar penuh" yang sama di Iqomah, Jenazah, Ghaib (varian imam), Kiblat, Tahlil, dan kedua layar Dzikir ikut menjadi ikon kepala layar dengan tujuan yang sama; hasilnya dibawa holder lintas-layar (`KeadaanYasin`, `KeadaanLayarPenuh`) kembali ke layar pembukanya.
- **Materi "Sebelum sholat" pindah ke konten ⓘ** (permintaan pengguna: *"Sebelum sholat: Wudhu & Tayamum / Arah Kiblat / Syarat & persiapan sholat / Pemula / Ringkas … taruh di kontent ⓘ kalau banyak buatkan dalam new activity saja"*): badan layar rincian sholat kembali murni urutan langkahnya — keterangan rincian (ikon Info) kini memuat bagian "Sebelum sholat" berisi tautan Wudhu & Tayamum dan Arah Kiblat, tombol ke **layar baru "Syarat & persiapan sholat"** (seluruh daftar syarat wajib/sah, persiapan, penutup aurat, kebersihan tempat, catatan mazhab & status verifikasinya — dibaca ulang dari bundel yang sama), serta chip **Pemula/Ringkas** yang kini tersimpan persisten (`Store.SHOLAT_RINGKAS`) dan langsung berlaku di layar rincian.
- **Pilihan mazhab tidak lagi selalu menumpuk di halaman konten** (permintaan pengguna: *"opsi Mazhab panduan tampilkan icon samping kiri ⓘ dan tampilkan dialog popup atau activity untuk pilihannya, defaultnya sudah diatur di settings aja yang jadi patokan"*): chip empat mazhab di badan rincian sholat dihapus — ikon pengatur mazhab di kepala layar membuka **layar "Mazhab panduan"** (Syafi'i, Hanafi, Maliki, Hambali) yang menandai pilihan aktif, membaca bawaannya dari kunci `Store.MADHAB` yang sama dengan tab Pengaturan, dan menyimpan pilihannya secara persisten sebagai acuan seluruh konten.
- **"Sumber panduan: Fasolatan Ditjen Bimas Islam Kemenag" dihapus** (permintaan pengguna: *"ini ga perlu … bikin penuh app saja"*) — dari kartu menu Sholat maupun keterangannya, tanpa pengganti sumber lain; atribusi seluruh sumber tetap terkumpul di satu tempatnya, layar Sumber Konten (Pengaturan).

### Ditambahkan

- **Layar kendali baru sebagai halaman penuh** (permintaan pengguna 2026-12-31): "Ke ayat" (Yasin), "Mode layar penuh" (satu layar untuk seluruh layar bacaan, dengan catatan varian mode imam Ghaib), "Mazhab panduan", "Syarat & persiapan sholat", penyusun "Susunan saya" (pengganti bottom sheet-nya), "Target Tasbih" (pengganti dialog "Lainnya"), "Tambah catatan almarhum" (pengganti dialog tambahnya), dan "Ubah nama jenis suara" (pengganti dialognya) — semuanya dengan tombol kembali, keadaan yang tersimpan, dan mengikuti tema terang/gelap.

### Diperbaiki

- **Layar penyusun "Susunan saya" kini menyegarkan layar Tahlil**: menyimpan susunan di layarnya kini langsung memuat ulang keadaan layar Tahlil yang masih hidup di tumpukan (`TahlilViewModel.muatUlang`), sehingga pilihan terbaru tampil tanpa membuka ulang aplikasi.
- **Keterangan layar kiblat ikut sinkron** dengan tampilan kompas baru ("Ikon Ka'bah menempel di ujung jarum emas") — tidak ada lagi dua penjelasan untuk satu jarum.

**Rilis otomatis** dari commit `1cf7c6f24e1f2d92f73406da975e3d890c930a3f`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.36.0`.

## [1.35.0] - 2026-12-31

### Diubah

- **Dzikir pagi & petang kini satu konten utuh** (permintaan pengguna 2026-12-31: *"Dzikir pagi & petang itu 1 konten bukan sub menu"*): kelompok ini diberi flag `"tampil": "gabung"` pada `dzikir.json` — seluruh bacaannya (Ayat Kursi + tiga qul, Sayyidul Istighfar, doa pagi/petang, dst.) mengalir bersambung dalam satu halaman dengan penghitung ulangan dan mode layar penuh, seperti kelompok "Dzikir setelah sholat"; kelompok lain tetap submenu nama doa.
- **"Doa sebelum adzan" dibetulkan menjadi "Menjawab adzan"** (permintaan pengguna: *"Doa sebelum adzan itu tampaknya salah???"*): bacaannya hidup ketika adzan berkumandang, bukan sebelumnya, dan ia bukan satu doa utuh melainkan rangkaian jawaban atas lafaz muadzin — dahulu layar ini hanya menampilkan satu kartu *la haula* sehingga terbaca seolah lafaz itu jawaban untuk seluruh adzan. Kini tiap lafaz muadzin tampil berpasangan dengan jawabannya (menyamai lafaz muadzin; dua seruan *hayya* dijawab *la haula wa la quwwata illa billah*), lengkap dengan aturan adzan Subuh, di Android dan web; rute layarnya tetap `adzan/doa_sebelum` agar favorit lama tetap terbuka.
- **Wudhu & Tayamum menjadi submenu berisi dua konten terpisah** (permintaan pengguna: *"Wudhu & Tayamum di buatkan submenu didalamnya dan di pisah masing2 kontent dan buatkan lengkap beserta doa niat dan lainnyaa"*): menu "Wudhu & Tayamum" kini membuka dua baris — Tata cara wudhu (niat, langkah, rukun, doa setelah wudhu, dan yang membatalkannya) serta Tata cara tayamum (niat, langkah, dan doanya) — masing-masing layar sendiri dengan tanda "sudah dipelajari" tersendiri. Lafaz niat & doanya yang dahulu sengaja dikosongkan menunggu verifikasi kini terisi dari sumber resmi: lafaz niat wudhu & doa setelahnya dari **NU Online (Seri Doa Wudhu)**, niat tayamum & doa setelahnya dari **NU Online Lampung**, doa setelah bersuci dari **HR Muslim & Ibnu as-Sunni** — tiap lafaz membawa `sumber_url`, `sumber`, dan `kategori`-nya sendiri, dijaga penjaga konten yang kini menuntutnya.
- **Iqomah pindah ke menu Ibadah** (permintaan pengguna: *"Iqomah pindahkan ke Ibadah (bukankah begini yang benar)???"*): lafaz iqomah dan timer persiapannya sholat adalah ibadah, bukan alat bantu — barisnya kini di bagian "Lafaz Adzan" menu Ibadah, dan menu Alat kembali murni alat (Android + web).
- **Pad kalender menjadi satu baris** (permintaan pengguna: *"buat pad kalender jadi 1 baris … buat ada yang rata kanan dan kiri"*): kartu hari ini kini Masehi di kiri ("31 Desember 2026") dan Hijriah + weton di kanan ("21 Rajab 1448 H • Kamis Pahing") dalam satu baris — bukan tiga baris bertumpuk (Android + web).
- **Pengaturan Jadwal Sholat diringkas jadi satu kartu** (permintaan pengguna: *"perbaiki layout Jadwal sholat agar lebih menarik dan minimalis"*): Metode, Kota, GPS, Ikuti perubahan lokasi, dan Zona waktu kini berbaris dalam satu kartu — label di kiri, nilai terpilih di kanan, daftar pilihannya mengembang di tempatnya, dan keterangannya diringkas satu baris (Android + web).

### Ditambahkan

- **Asmaul Husna diberi kolom pencarian** (permintaan pengguna: *"di Asmaul Husna beri kolom search"*): satu isian yang sama menampung dua maksud — angka menyaring nomor namanya, selain itu mencocokkan nama Latin dan artinya; daftarnya menyaring langsung saat diketik. Isian "Nama ke-" + tombol "Ke nama" yang lama dibubarkan (Android + web).
- **Tombol Tasbih Digital dibuat menarik dengan cincin kemajuan** (permintaan pengguna: *"buat tombol Tasbih Digital yang menarik"*): bilah emas mengitari tombol sesuai hitungan terhadap target putaran yang sedang berjalan — penuh tepat saat target dicapai, lalu mulai lagi untuk putaran berikutnya (Nx) — dengan warna tombol yang tetap berganti saat target tercapai (Android + web). Tata letak mobile-nya juga dirapikan (permintaan yang sama: *"perbauiki layout untuk mobile view"*): judul dan ikon belnya satu baris, chip target tetap satu deretan, serta tombol Reset dan Riwayat menjadi deretan aksi kecil.
- **Arah Kiblat diberi gambar Ka'bah** (permintaan pengguna: *"gambar Arah Kiblat perbaiki berikan logo/gambar kakbahnya png"*): Ka'bah kini berdiri di pusat kompas — jarum emasnya berhenti di tepi Ka'bah, menunjuk kepadanya — dan menjadi penanda tujuan rute pada peta lingkaran besar, menggantikan bintang geometris (berkas `kabah.png`, digambar ulang sebagai kubus kiswah dengan hizam dan pintu emas; Android + web). Label "Anda" pada peta web juga dijepit ke dalam kanvas agar tak lagi terpotong tepi.

**Rilis otomatis** dari commit `bbd547f989320e2475920c2b8f2de2c78984e439`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.35.0`.

## [1.34.2] - 2026-12-29

### Diperbaiki

- **Situs web kembali tampil utuh — sebelumnya hanya navbar** (laporan pengguna 2026-12-29: *"kok hanya navbar???"*): satu tanda kutip pembuka yang hilang pada deskripsi posisi salam (`"Masih duduk tasyahud akhir…"`) di `web/js/kartu.js` membuat berkas itu gagal di-parse di browser; karena `Layar` didefinisikan di berkas yang sama, seluruh layar mati diam-diam dan halaman hanya menyisakan tab navigasi. Kutipnya dipulihkan, dan gerbang baru `tools/check_web_js.py` (parser resmi `node --check` atas seluruh JS web, dengan uji-diri) kini berjalan di CI dan di workflow Pages sehingga galat sejenis menolak deploy sebelum terbit.

**Rilis otomatis** dari commit `f20bc120ed9760bd1712481de2ad33a2291958ac`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.34.2`.

## [1.34.1] - 2026-12-29

### Diubah

- **Kelompok "Dzikir setelah sholat" kini terbuka sebagai satu konten utuh** (permintaan pengguna 2026-12-29: *"Doa sesudah sholat bukannya malah yang bener digabung jadi 1 konten itu?? bukan malah submenu???"*): kelompok ber-flag `"tampil": "gabung"` pada `dzikir.json` tidak lagi membuka submenu nama doa — seluruh wiridnya (Istighfar → Doa keselamatan → Tahlil → Tasbih → Tahmid → Takbir → Ayat Kursi → Doa kecukupan → Doa pertolongan ibadah) mengalir bersambung dalam satu halaman, dengan penghitung ulangan (opt-in) dan mode layar penuh di layar itu. Kelompok lain tetap submenu **nama doa > konten doa** (permintaan 2026-12-28). Kunci kartu favorit/penghitung tetap `id kelompok:judul`, sehingga hitungan lama tidak terpisah dari pemiliknya. Web diberi perilaku yang sama (layar `dzikir/<kelompok>` bercabang pada flag bundelnya); `PenyaringHalamanTest` diperbarui untuk desain ini.
- **Bacaan sholat tidak lagi berbaris sebagai sub menu di menu Sholat** (permintaan pengguna 2026-12-29: *"Bacaan sholat harusnya kan didalam konten masing2 sholat bukan malah jadi sub menu???"*): seluruh lafaznya memang sudah tampil sebagai langkah ("Langkah 1 — Niat", "Langkah 2 — Takbiratul ihram", dst.) di layar rinci tiap sholat, sehingga deretan baris bacaan di menu hanya menggandakan tempat yang sama — bagian itu (beserta lembar bawahnya) dihapus di Android dan web; rute web `sholat-bacaan/<id>` tetap hidup untuk tautan/favorit lama.

### Diperbaiki

- **Judul layar Tahlil tidak lagi digandakan** untuk susunan "Yasin dan Tahlil" (permintaan pengguna 2026-12-29: *"'Tahlil yasin dan tahlil' ini salah dan harusnya hanya 'Yasin dan Tahlil' gitu saja"*): prefiks "Tahlil" kini hanya ditempel pada nama susunan yang sama sekali tidak menyebut kata itu, sehingga "Yasin dan Tahlil", "Tahlil Lengkap", dan "Tahlil Ringkas" tampil apa adanya di kepala layar (Android + web).

**Rilis otomatis** dari commit `5fd7c3e2e7d6ea7731d7ee7843e43b07b443aa67`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.34.1`.

## [1.34.0] - 2026-12-28

### Diubah

- **Dzikir & Doa kini submenu nama doa + kotak cari** (permintaan pengguna 2026-12-28: "doa setiap aksi seperti Keluar WC, Memakai pakaian ditampilkan masing-masing sub menu … nama doanya > konten doa, juga di Doa beri kolom Search"):
  - Menu **Dzikir & Doa** mendapat kotak cari di atas daftar kelompoknya — ketikan menyaring entri lintas kelompok (nama, latin, terjemahan, Arab; medan yang sama dengan layar Pencarian) dan hasilnya membuka **doanya langsung**.
  - Tiap kelompok (Doa dari Al-Qur'an, Doa dari Hadits, harian, dst.) kini membuka **daftar nama doa** (keterangan barisnya = sumber entri), dan tiap nama membuka layar rinci berisi lafaz lengkap — penghitung ulangan (opt-in) dan mode layar penuh pindah ke layar rinci itu.
  - Kunci rute layar rinci = id entri bundel (`dzikir/<kelompok>/<id>`, cadangan bundel lama: judul ter-encode); kunci kartu favorit/penghitung **tetap** `id kelompok:judul` sehingga hitungan dan favorit lama tak terpisah dari pemiliknya. Hasil pencarian (layar Pencarian Android & web, dan indeks pencarian web) kini juga membuka doanya langsung, bukan kelompoknya.
  - Web diberi perilaku yang sama persis (router dua-param `dzikir/:id/:no`, submenu, kotak cari, layar rinci), dijaga uji paritas web ≡ Android; `PenyaringHalamanTest` diperbarui untuk desain baru + dua uji penjaga (kotak cari & submenu, layar rinci).

**Rilis otomatis** dari commit `45d79862fdc1cdd846fb81468bb8dba23eb6b596`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.34.0`.

## [1.33.0] - 2026-12-27

**Rilis otomatis** dari commit `98738c43c9c6111abe9f39d0c4756a3270a554a8`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.33.0`.

## [1.32.0] - 2026-12-26

**Rilis otomatis** dari commit `a79d2ad1d10ec3be8cb685cf411a4995f5f87b32`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.32.0`.

## [1.31.0] - 2026-12-26

**Rilis otomatis** dari commit `e1e511e2a63f5778555ffdf81916f35076cf35a6`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.31.0`.

## [1.30.0] - 2026-12-26

### Ditambah
- **25 doa kegiatan sehari-hari baru di Dzikir & Doa → kelompok "Doa harian"** (permintaan pengguna, 2026-12-26: menambah doa dari "Kumpulan Doa Sehari-hari" Kementerian Agama RI — Cetakan III 2013, tanpa menyebut sumber webnya di aplikasi; atribusi tiap entri tetap rujukan riwayat/surah sesuai aturan konten): mimpi baik & buruk, masuk/keluar kamar mandi + istinja, memakai & melepas pakaian, bercermin, naik kendaraan darat (QS Az-Zukhruf 13-14) & laut (QS Hud 41), terkejut bangun tidur, menjelang Subuh, menyambut pagi & petang, mohon ilmu bermanfaat, menuju masjid, bersetubuh, masuk pasar, agar tidak pikun, susah tidur, doa pasien tanpa harapan sembuh (dibaca pasien & dari orang lain), tiba di tempat tujuan, duduk setelah tidur, dan sesudah wudhu. Setelah PDF asli bukunya tersedia (unggahan pengguna), seluruh lafaz & terjemahan diverifikasi langsung ke buku: 7 entri diperbaiki mengikuti teks aslinya (urutan Arab istinja, doa keluar WC utuh dua kalimat, doa pakaian tanpa kata "pakaian" di Arab, bismillah pembuka doa bersetubuh & masuk pasar, Arab mimpi baik) dan 3 entri yang semula ditunda kini masuk. Rujukan yang tidak tercetak di buku dilengkapi dari atribusi lazim entri itu (Bukhari 142/144, Abu Dawud 4023, Ibnu Majah 925, Muslim 234 — diverifikasi). Doa baru ini ikut rotasi kartu "Info Islami harian" di beranda.
- **3 kelompok doa baru di Dzikir & Doa** — "Doa dari Al-Qur'an" (32 entri: rabbanatina dunia-akhirat, tabah, husnul khatimah, istighfar Nabi Adam, Isra' 80, Taha 25-28, Anbiya' 87, Tahrim 11, dst. — seluruh Bagian Kedua buku), "Doa dari Hadits" (8 entri: doa agama-dunia-akhirat, curahan rahmat, doa orang zalim terhadap dirinya, kesehatan lahir batin, Lailatul Qadar, teguh pendirian), dan "Doa ibadah haji & umrah" (8 entri manasik: Mekkah, Masjidil Haram, Ka'bah, Madinah, ihram, thawaf, sa'i, wukuf). Ditambah doa menjenguk & meruwat orang sakit di "Doa khusus" dan doa mujibati rahmat di "Doa memohon ampunan". Rujukan riwayat yang tidak tercetak di buku diisi dari verifikasi sendiri (Bukhari 6398/6346, Muslim 2704, Abu Dawud 5090/1516, Tirmidzi 3513/3534/3553/3554, al-Hakim); doa haji berlabel "Doa manasik haji & umrah" karena buku tidak mencetak rujukan riwayat. Doa mujibati rahmat ditempatkan di "Doa dari Hadits" — kelompok "Doa memohon ampunan" dirancang tanpa lafaz Arab langsung (entri penunjuk, dijaga uji unit). Tidak dimasukkan (tercatat di docs): sayyidul istighfar (sudah ada), 3 doa pilihan rezeki & litani marabahaya tanpa rujukan terverifikasi, dan salah cetak buku diganti sesuai isi doa (mis. judul "Api Neraka" yang isinya A'raf 47).
- **Tombol Tasbih Digital dapat dipindah** (permintaan pengguna, 2026-12-24): tekan dan tahan
  lingkaran tasbih lalu seret ke posisi yang diinginkan di dalam arena gesernya, di Android
  maupun web. Ketukan biasa tetap menambah hitungan, pelepasan setelah menggeser tidak ikut
  menghitung, dan posisi tersimpan (pecahan arena di DataStore/`Simpanan`) untuk kunjungan
  berikutnya.


### Diubah
- **Menu Ibadah: baris Tahlil kini tampil layar pilihan susunan dulu** (permintaan pengguna, 2026-12-23: *"menu di ibadah itu juga tampil sub menu seperti aksi cepat menu di klik, ga langsung ke last yang dipilih"*). Ketukan Tahlil di Menu Ibadah membuka kisi pilihan susunan (Yasin dan Tahlil / Lengkap / Ringkas) — persis perilaku ubin Aksi cepat Beranda dan layar web. Rute `tahlil` polos tetap sah untuk notifikasi/widget (RuteKonten) dan tombol favorit yang memang menyasar susunan tersimpan.
- **Seluruh gambar aplikasi digambar ulang sebagai PNG baru** (permintaan pengguna, 2026-12-24):
  93 gambar lama berformat vektor (44 ilustrasi posisi Android `res/drawable/posisi_*.xml`,
  44 salinan web `web/img/posisi/*.svg`, ikon peluncur 3 layer, ikon web `icons/ikon.svg`,
  latar widget) dihapus dan diganti gambar baru satu gaya flat — jubah zamrud, kopiah gading,
  sajadah bermotif lengkung mihrab, tanpa teks — yang digambar `tools/buat_gambar.py`:
  - **Gerakan sholat 12 posisi x 4 tampak = 48 PNG** (`res/drawable-nodpi/posisi_*.png`,
    salinan sama persis di `web/img/posisi/`): qunut kini punya posisinya sendiri (kedua
    telapak menengadah setinggi dada), tidak lagi meminjam gambar takbir. Rincian posisi
    diperbaiki: takbir ujung jari setinggi telinga atas dan ibu jari dekat cuping telinga;
    bersedekap tangan kanan menggenggam pergelangan kiri di bawah dada di atas pusar; rukuk
    kepala segaris punggung dan jari menggenggam lutut direnggangkan; sujud telapak rata
    sejajar bahu, siku terangkat menjauh dari lambung, ujung jari kaki ditekuk; duduk antara
    dua sujud dan tasyahud awal iftirasy dengan telunjuk diacungkan dan jari lain digenggam;
    tasyahud akhir dan salam tawarruk. Deskripsi posisi di `Posture.kt` dan web diselaraskan.
  - **Ikon peluncur** 3 layer PNG baru gaya modern 3D (`ic_launcher_foreground/background/
    monochrome.png`, lengkung mihrab emas berukir dengan cahaya lembut dan buku terbuka
    di atas teal zamrud, tanpa bulan sabit; hasil review pengguna 2026-12-24), **ikon web**
    `web/icons/ikon.png` (termasuk `manifest.webmanifest`), dan **latar widget**
    `widget_latar.9.png` nine-patch agar sudut membulatnya tidak ikut meregang.
  - Penjaga diperbarui: `PostureTest` (48 PNG + tanda tangan PNG + tidak ada sisa vektor),
    `IconAndThemeResourcesTest`, `WidgetJadwalTest`.

### Diperbaiki
- **Tampak kanan dan kiri ilustrasi posisi dahulu berkas yang identik persis**, dan tolehan
  salam pada tampak depan terbalik (menoleh ke kanan orangnya digambar ke kanan gambar).
  Kini tampak kanan adalah pandangan dari sisi kanan orangnya (kiblat ke kanan gambar),
  tampak kiri sebaliknya, dan arah toleh salam benar dari keempat tampak.
- **Web: ilustrasi salam tidak pernah tampil** (`salam` tidak ada di peta posisi `kartu.js`,
  sehingga cabang dua variannya mati), tasyahud awal/akhir meminjam gambar duduk biasa, dan
  qunut meminjam gambar takbir. Peta posisi web kini lengkap dan sama dengan Android;
  salah ketik deskripsi ("Dahulu, hidung…", "I tidal") ikut diperbaiki.

### Diperbaiki
- **Backup tidak memulihkan posisi tasbih; bawaan posisi ditulis literal** (lanjutan fitur
  tap-hold geser tasbih 2026-12-24): kunci `tasbih_pos_x/y` kini ikut diimpor `importJson`
  (sebelumnya kembali ke bawaan diam-diam saat backup dipulihkan), nilai bawaannya
  `0.5f`/`0.15f` dipindah ke `BawaanPreferensi` dan dipakai `TasbihViewModel` — memenuhi
  penjaga `StoreBackupLengkapTest` dan `BawaanPreferensiTest`.

**Rilis otomatis** dari commit `cd5a96f4f4b5b5a7786bd3912844b12614c35972`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.30.0`.

## [1.29.0] - 2026-12-23

### Diubah
- **Nama situs/URL dihilangkan dari teks tampil** (permintaan pengguna, 2026-12-23: *"hapus semacam — sunnah.com dan sisakan info asli seperti HR Muslim 713, HR Abu Dawud 5095 (sahih, Al-Albani) … cari lainnya masih banyak"*):
  - **Bundel konten** (Android + salinan web, 13 berkas): akhiran "— sunnah.com" (juga litequran.net/tahlil, quran.kemenag.go.id, quran.nu.or.id/tahlil) dilepas dari seluruh nilai `sumber`; "(sunnah.com)" dari `edisi`; "(quran.kemenag.go.id)" dari `catatan_verifikasi`; "; verifikasi hadis via sunnah.com" dari `panduan` sholat_daftar; "urutan litequran.net/tahlil" dari sumber susunan Tahlil. **Sitasi asli tetap utuh**: HR Muslim 713, HR Bukhari 3370, HR Abu Dawud 5095, Muwatta Malik 49/34, (sahih, Al-Albani), dst.
  - **Kode**: `InfoHarian.SUMBER_JUMAT` kini "HR Abu Dawud" (Android) dan web mengikuti; dua baris sumber default alat web ("HR Muslim 591", "HR Bukhari–Muslim") dilepas situsnya; ~10 komentar kode direphrase tanpa nama situs.
  - **Tetap utuh (infrastruktur, bukan teks tampil)**: field `sumber_url` + `sumber_tambahan` bundel (provenans pembaruan konten + daftar domain layar Tentang), allowlist `ContentValidator` (keamanan pembaruan), layar Tentang sebagai satu tempat atribusi domain, dan `docs/CONTENT_SOURCES.md` sebagai catatan provenans lengkap di repositori.
  - **Penjaga**: `InfoHarianTest` dibalik (wajib "HR Abu Dawud", larang nama situs); pemeriksa warisan `uji_tahlil_app_web` mengizinkan perubahan `sumber` HANYA pada pola pelepasan "— <domain>" — isi lain (arab/latin/terjemahan) tetap wajib identik git HEAD.

**Rilis otomatis** dari commit `1129e5ca47a4b001bb78f91a70d5b8d284e7bdd3`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.29.0`.

## [1.28.0] - 2026-12-23

**Rilis otomatis** dari commit `0a2a3961e4e11272aaf5f408fd10ed1734b61c58`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.28.0`.

## [1.27.0] - 2026-12-22

**Rilis otomatis** dari commit `c59538b867adb5dd17d9f892f5a5cb245c21d999`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.27.0`.

## [1.26.1] - 2026-12-22

**Rilis otomatis** dari commit `7039ea93ed6bf0ede658eb59d3c5b76428277a7d`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.26.1`.

## [1.26.0] - 2026-12-22

**Rilis otomatis** dari commit `6c4668a3114689aaf1d29dde562a94dfc7cc85d6`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.26.0`.

## [1.25.0] - 2026-12-21

**Rilis otomatis** dari commit `c4e6fc36652696488b6d03abd6d6c42797e44b4b`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.25.0`.

## [1.24.0] - 2026-12-21

### Diperbaiki
- **Susunan "Yasin dan Tahlil": Surat Yasin kini tampil per ayat per bingkai, bukan satu kartu teks utuh** (keluhan pengguna, 2026-12-22: *"8 — Surat Yasin kok full ga per ayat per bingkai"*). Bagian `ta_yasin` sebelumnya dirender dua kali: sekali sebagai kartu generik berisi teks rangkaian resolver (83 ayat digabung koma Arab — kartu raksasa), sekali lagi sebagai 83 kartu ayat. Kartu rangkai dihapus; tempatnya **judul bagian "8 — Surat Yasin"** diikuti kartu per ayat (Yasin ayat 1…83) — urutan baca tidak berubah.

### Diubah
- **Konten beropsi banyak kini selalu lewat menu dulu, bukan chip di dalam konten** (permintaan pengguna, 2026-12-21, web dahulu — Android menyusul setelah disetujui: *"tahlil kalau di klik harusnya muncul opsi lengkap ataupun ringkas barulah muncul kontentnya; setelah itu di dalam konten ga perlu lagi tombol ringkas atau lengkap"*). Ketuk Tahlil (menu Ibadah maupun aksi cepat Beranda) membuka layar **"Tahlil — pilih susunan"** — kisi dua ubin satu baris (Ringkas · 16 bagian ✨ / Lengkap · 32 bagian 📖) persis pola `TahlilPilihScreen` Android, lengkap dengan keterangan "Ringkas untuk majelis singkat, Lengkap untuk malam Jumat."; layar bacaan sesudahnya **tanpa** chip pilihan susunan (hanya Layar penuh) dan judulnya memakai nama susunan. Prinsip yang sama diterapkan pada **Bacaan sholat**: mengetuk salah satu bacaan di menu Sholat kini membuka **layar penuh** bacaan (dengan ilustrasi posisi tubuhnya), bukan popup. Sekalian dibenahi: urutan DOM 33 layar yang membuat judul layar tergambar **di bawah** konten (`kolomLayar` dibuat sebelum `kepalaLayar`) — ditemukan lewat pemeriksaan visual, diperbaiki serentak, seluruh 35 rute diuji ulang di peramban.
- **Web ≡ aplikasi Android penuh** (permintaan pengguna, 2026-12-13: *"jadikan sama dengan full app androidnya untuk ui dan kontennya"* — https://secretarrow.github.io/MIHRAB/). Halaman web yang dahulu hanya Tahlil kini menjadi aplikasi satu halaman setara tab bawah Android (AppNav.kt): **Beranda** (tanggal/jam + Hijriah beranotasi, kartu waktu sholat berikutnya bergradien zamrud, kisi aksi cepat, kartu terakhir dibaca, Info Islami harian), **Ibadah** (Yasin 83 ayat + penanda/bookmark/murottal everyayah, Tahlil dua susunan + Daftar Arwah, Dzikir 5 kelompok + penghitung, panduan Sholat wajib/sunnah terkelompok + langkah berilustrasi 4 tampak + Pemula/Ringkas + mazhab + tandai selesai, Sholat Ghaib/Jenazah dengan varian niat, Wudhu & Tayamum, 3 layar Lafaz Adzan, Iqomah dengan timer), **Alat** (Jadwal Sholat — 5 metode + 31 kota + GPS + zona + koreksi, Arah Kiblat — kompas perangkat + peta lingkaran besar offline, Kalender Masehi-Hijriah-pasaran dengan puasa sunnah & hari besar, Tasbih Digital — target 33/99/100/999 + riwayat 7 hari + umpan balik getar/beep, Zakat 3 jenis dengan nisab, Asmaul Husna 99, Khataman & Streak, Tahlil Almarhum 7/40/100/1000 + 3 haul, Pencarian seluruh konten, Favorit & Riwayat), **Pengaturan** (tema terang/gelap/sistem, tema halaman krem/gelap, tetap menyala/Wake Lock, tampilan bacaan + panel teks Arab lanjutan yang tetap ada, penghitung ulangan, tombol tasbih melayang, umpan balik tasbih, mazhab & Asar, jadwal & pengingat, kompas, koreksi Hijriah, data lokal, Pembaruan konten dengan validasi bundel, Sumber Konten, Tentang dengan dokumen legal). Onboarding 3 halaman untuk pengguna baru; layar Keterangan tersedia per layar. Seluruh algoritma Android diporting ke `web/js/utilitas.js` (PrayerCalc Meeus, HijriCalc tabular, KalenderJawa, QiblaCalc, PuasaSunnah, ZakatHitung, RangkaianHari, AlmarhumHitung, Pencarian) dan diuji paritas Node↔Python (`scripts/uji_logika_web.js` vs `scripts/acuan_logika_web.py`); penjaga baru `scripts/uji_web_paritas.py` (33 rute, 30 label NamaLayar, 25 anker rumus). `tools/sinkron_web.py` kini menyalin SELURUH bundel + asmaul_husna + dokumen legal; 44 ilustrasi posisi sholat dikonversi XML→SVG ke `web/img/posisi/`.

**Rilis otomatis** dari commit `6356f6180ba9e2c55ab236b07698d16a8b61c921`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.24.0`.

## [1.23.0] - 2026-12-13

### Ditambah
- **Tombol Tasbih melayang pada bacaan berulang** (permintaan pengguna, 2026-12-13: *"tambah fitur tasbih tombol yang muncul untuk bacaan yang dibaca 7x 11x 100x … bisa di enable disable di pengaturan. tombol ini selalu muncul dan mengambang … jika di tap/klik akan nilainya bertambah dari 1 sampai angka tersebut tercapai, jika di tap hold lebih 3 detik maka reset dari 0, jika di tap hold lebih 5 detik maka tombol tersebut menghilang"*). Tombol bundar mengambang di pojok kanan-bawah tiap kartu bacaan berulang (7x/100x/2x dst): tap = +1 sampai target (jenuh, tak melewati); tahan >3 dtk = reset ke 0; tahan >5 dtk = tombol menghilang. Per-kartu di Android (logika murni `TasbihMelayang` + `TombolTasbih`, uji JVM `TasbihMelayangTest`), sama di web (`buatTasbih` di aplikasi.js). Saklarnya di Pengaturan → Tasbih ("Tombol Tasbih melayang"), bawaan nyala; menyalakan kembalinya juga menghidupkan tombol yang pernah dihilangkan. Hitungan web tidak dipersistenkan (menutup laman = majelis selesai).

### Diubah
- **Logo aplikasi baru** dari gambar yang dilampirkan pengguna (2026-12-13: *"jadikan logo app ini"*): medali mihrab emas — lengkung ogee dua tingkat, bulan sabit di langit rongganya, buku terbuka di dasar, di atas teal tua (palet mengikuti gambar: emas `#C9A55C`/`#EEDC9A`, ivory, teal). Ikon adaptif Android (`ic_launcher_foreground/background/monochrome` — layer monochrome kini berkas siluet sendiri), ikon web `icons/ikon.svg` (geometri diturunkan langsung dari foreground Android). Sebelumnya bulan sabit + bintang putih polos.

**Rilis otomatis** dari commit `9305c5678e32fe35b1e38ae34a791d30e22218c4`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.23.0`.

## [1.22.1] - 2026-12-13

### Diubah
- **Frasa atribusi "Tahlil-App — Kitab Tahlil Lengkap (Malam Jumat)" dihapus dari seluruh teks aplikasi** (permintaan pengguna, 2026-12-13: *"hapus semua kata Tahlil-App — Kitab Tahlil Lengkap (Malam Jumat)"*). Bersih dari: `sumber` tiap bagian tahlil (37 entri kini cukup "Tahlil" + catatan bloknya), `sumber` kedua susunan, `catatan_tradisi`, `edisi`, `sumber_umum` di `tahlil.json`/`tahlil_full.json` (Android + web); subjudul layar pilihan Tahlil; keterangan layar Sumber Konten; meta description web. Asal-usul tetap tercatat di `docs/CONTENT_SOURCES.md` sebagai jejak internal, dan komentar kode penyebut porting (pengaturan.js, gaya.css) dinetralkan menjadi "aplikasi sumber".

**Rilis otomatis** dari commit `c51a70d2cec7ff3d50f2416eaf1583e7eab31f2a`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.22.1`.

## [1.22.0] - 2026-12-13

### Diubah
- **Menu pilihan Tahlil kini layar, bukan popup dialog** (permintaan pengguna,
  2026-12-13 lanjutan: *"hindari / jangan pakai popup dialog dan ganti saja pakai new
  activity; kalau opsinya banyak, tampilkan seperti gridview Aksi cepat"*). Ubin Tahlil di
  Beranda kini membuka `TahlilPilihScreen` (rute baru `tahlil/pilih`) berisi kisi ubin
  `MenuTile` — satu ubin per susunan, label + jumlah bagian dibaca dari bundel — dan
  `TahlilMenuDialog.kt` dihapus. Tidak ada lagi `AlertDialog` pada alur Tahlil.
- **Judul bagian tahlil dirapikan** (permintaan pengguna, 2026-12-13: *"Bagian 1 -
  pembuka - Basmalah dan syahadat ubah saja menjadi 1 - Basmalah dan Syahadat dan juga
  lainnya perbaiki semuanya"*): awalan kategori dibuang ("Pembuka — Basmalah dan
  Syahadat" → "Basmalah dan Syahadat"), kata "Surah" pada nama surah dibuang ("Surah
  Al-Ikhlas" → "Al-Ikhlas"), jembatan/em-dash hilang ("Tahlil — La Ilaha Illallah" →
  "Tahlil La Ilaha Illallah"; "Sholawat Penutup — Maulaya…" → "Sholawat Maulaya dan
  Syair Burdah"), dan "(versi Ringkas)" pada bagian khas Ringkas dibuang. Judul kartu
  bacaan kini "N — judul" (sebelumnya "Bagian N — judul") di Android dan web.
- **44 kartun gerakan sholat digambar ulang** (permintaan pengguna, 2026-12-13; pesan
  terpotong "menjadi gambar yang" — diinterpretasikan sebagai permintaan gambar yang
  lebih bagus): jubah zamrud identitas MIHRAB dengan lipatan krem, sarung kepala krem,
  garis tepi membulat lebih tebal, dan bayangan lantai lembut — tetap 11 posisi × 4
  tampak tanpa teks, digenerate `scripts/gambar_postur_sholat.py` dan diverifikasi
  render (tinta 16–21%, wajah depan terdeteksi > belakang).

**Rilis otomatis** dari commit `e36e7027302a5d2c2bd59dad9b3d4c7e4ac583ea`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.22.0`.

## [1.21.0] - 2026-12-13

### Dihapus
- **Buku Imam, Mode Imam, dan `tahlil_imam.json`** (permintaan pengguna, 2026-12-13:
  *"hapus imam dan buku imam, setelah tahlil di klik maka muncul menu Ringkas, Lengkap"*).
  - Susunan `buku_imam` dihapus dari `tahlil.json`; 22 bagian `bi_*` dihapus dari
    `tahlil_full.json` (total kini 45 bagian: 37 `ta_*` + 8 warisan); berkas
    `tahlil_imam.json` dihapus dari bundel Android dan salinan web; `tools/sinkron_web.py`
    dan `web-pages.yml` tidak lagi menyebutnya.
  - Android: chip "Imam", `modeImam` di ViewModel/state, `Store.TAHLIL_IMAM`,
    `BawaanPreferensi.MODE_IMAM`, `TahlilImamAba` + `ContentRepo.tahlilImam()`,
    `BerkasKonten.TAHLIL_IMAM`, lencana "siapa membaca", dan keterangan Mode Imam di layar
    keterangan — semuanya dihapus. Preferensi lama `tahlil_imam`/`buku_imam` tersimpan jatuh
    ke susunan pertama secara aman (`PreferensiSusunan.idAktif`).
  - Web: chip "Imam", `KUNCI_IMAM`, pemuatan `tahlil_imam.json`, dan lencana dihapus dari
    `aplikasi.js`; deskripsi `index.html` & manifest kini dua susunan.

### Ditambah
- **Menu Tahlil di Beranda (Android)**: ketukan ubin Tahlil kini memunculkan dialog pilihan
  **Ringkas (16 bagian) / Lengkap (32 bagian)** (permintaan pengguna, 2026-12-13) — rute
  baru `tahlil/{susunan}` (`Routes.tahlil`) membuka layar bacaan dengan susunan terpilih
  lewat `TahlilViewModel.pilihAwal`. Daftar Arwah berpindah jangkar ke kartu
  `ta_tawassul_arwah` (panel pengingat di `ta_doa_pahala`/`ta_rk_doa`/`ta_doa_ahlulqubur`)
  di kedua platform, menggantikan `bi_04`/`bi_20`/`bi_21` yang telah dihapus.

**Rilis otomatis** dari commit `f2e373d1958e4cf70630ad830bd24a00e16f6668`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.21.0`.

## [1.20.0] - 2026-12-12

### Ditambah
- **Konten Tahlil & doa diambil dari Tahlil-App** (permintaan pengguna, 2026-12-12:
  *"Untuk Tahlil dan doa saya mau ambilkan dari SecretArrow/Tahlil-App, buatkan versi
  Ringkas dan Lengkapnya masing-masing sesuai UI/UX MIHRAB"*). Kedua susunan NU Online
  digantikan **Tahlil Lengkap** (32 bagian `ta_*`, urutan & teks persis 32 seksi bundel
  web Tahlil-App) dan **Tahlil Ringkas** (16 bagian — seksi yang bloknya identik memakai
  bagian yang sama, 5 seksi khas Ringkas jadi bagian `ta_rk_*`). Susunan Buku Imam (22
  bagian `bi_*`) tidak disentuh; entri warisan `istighfar` (HR Muslim 591, target rujukan
  `dzikir.json#istighfar`) dan `doa_mayit` (penjaga LafazSama menuntutnya di dua modul) serta enam penunjuk rujukan
  surah/ayat Kursi (penjaga RujukanKontenBawaan memaku 6 kunci `rujukan_file`)
  dipertahankan tanpa susunan — total 67 bagian. Teks Arab Tahlil-App
  berharakat penuh dengan tanda ayat mushaf `۝X`. Chip Android (`TahlilScreen`) menunjuk
  `ta_ringkas`/`ta_lengkap`/`buku_imam`; nilai preferensi lama jatuh ke susunan pertama
  secara aman (`PreferensiSusunan.idAktif`). Verifikasi: `validate_content.py --strict`,
  simulasi penjaga JVM (LafazSama 210 lafaz tanpa penyimpangan, `ragam_dokumen` tetap 22,
  jumlah bagian 61 selaras docs, penjaga doa mayit dua modul, atribusi edisi), dan uji
  urutan/isi langsung terhadap ekstraksi Tahlil-App — semua lulus.
- **Sistem Pengaturan Tahlil-App diimplementasikan ke versi web** (permintaan pengguna,
  2026-12-12). Panel "⚙ Pengaturan" di `web/` membawa: toggle Teks Arab/Transliterasi/
  Terjemahan, Koma pada Teks Arab (sisip koma sebelum sambungan وَ — ayat Qur'an tidak
  diubah), Koma = Baris Baru, Warnai Kata Arab, **Tajwid** (7 aturan berwarna + tanda
  Hamzatul Washal), **Warnai Waqaf** (biru pada huruf yang berubah bacaannya saat
  berhenti), **Gulir Otomatis** (mode Terus-menerus/Per Blok, kecepatan 0.1–25, jeda per
  bagian, FAB oranye yang bisa digeser dan posisinya tersimpan, ketuk layar = jeda),
  **Pilihan 6 font Arab** (Amiri, Amiri Quran, Scheherazade New, Uthman Taha, Noto Naskh,
  Lateef — dibundel di `web/fonts/`, tanpa CDN), Mode Tebal, slider tipografi (ukuran,
  jarak antarbaris/antarkalimat/antarkata/antar huruf), perataan Smart/Kanan/Justifikasi/
  Tengah, pratinjau langsung dengan legenda warna, **tema gelap/terang**, dan tombol
  Reset — semua tersimpan otomatis di localStorage. Mesin teks Arabnya adalah port
  baris-per-baris dari Tahlil-App (koma, pemecah kalimat, tanda ayat, warna kata,
  TajwidUtil, WaqafUtil, HamzaWashalUtil) — teks bacaan tidak pernah diubah, hanya
  diberi warna/dipotong baris. Daftar Arwah ikut menempel pada kartu slot arwah
  Tahlil-App (`ta_tawassul_arwah`, `ta_doa_pahala`, `ta_rk_doa`) di samping Buku Imam.

**Rilis otomatis** dari commit `9ee8d5d670e27574cd1937fb7bdde9d98629fa33`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.20.0`.

## [1.19.3] - 2026-10-31

### Diperbaiki
- **Kartu surat pada Ringkas/Lengkap versi web kini terisi** (ditemukan saat verifikasi
  urutan & bacaan atas permintaan pengguna, 2026-10-31). Bagian Al-Ikhlas,
  Al-Falaq, An-Nas, Al-Fatihah (pembuka & penutup), dan Ayat Kursi tidak menyimpan teks —
  ia menunjuk `rujukan_file` (surah_001/112/113/114.json, ayat_kursi.json) yang di Android
  diselesaikan `ContentRepo`; salinan web tidak memuat berkas itu dan halamannya tidak
  menyelesaikan rujukan, sehingga enam kartu tampil kosong. Kini `tools/sinkron_web.py`
  memindai seluruh `rujukan_file` di bundel lalu menyalin sasarannya dan menolak rujukan
  mati (sejalur `BundelKonten.periksaRujukan`), sementara `web/aplikasi.js` menyelesaikan
  rujukannya persis seperti Android — Arab surat dirangkai koma Arab (U+060C), Latin dan
  terjemahan dengan spasi. Verifikasi penuh: Buku Imam 22/22 bagian cocok dokumen jamaah
  (urutan, judul, huruf dasar Arab, Latin, pengulangan, slot arwah utuh), Ringkas 28 dan
  Lengkap 41 tanpa bagian kosong, urutan keduanya tak bergeser dari v1.18.4.

**Rilis otomatis** dari commit `618934259addc942032f94dd020ae5d57d5485f6`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.19.3`.

## [1.19.2] - 2026-10-31

### Diperbaiki
- **Halaman web tanpa catatan kaki panjang** (permintaan pengguna, 2026-10-31: *"tanpa teks
  semacam ini …"*). Tiga paragraf catatan kaki di `web/index.html` — ringkasan sumber bacaan,
  catatan privasi Daftar Arwah, dan catatan "versi web dari aplikasi Android" — dihapus
  seluruhnya beserta gaya `footer` di `gaya.css`; halaman kini berhenti pada daftar bacaan.
  Sumber tiap bagian tetap tersedia di lipatan "Sumber" pada kartunya; salinan konten tidak
  berubah sehingga gerbang `tools/sinkron_web.py --check` tetap lulus dan deploy GitHub
  Pages terbit ulang. Sesuai pesan yang sama, pengembangan aplikasi Android dihentikan
  sementara — fokus perbaikan pada versi web.

**Rilis otomatis** dari commit `f7803a9049b2da27390d6e860ec791dbc2986eb2`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.19.2`.

## [1.19.1] - 2026-10-31

### Diperbaiki
- **Semua branding NU/Nahdlatul Ulama pada teks tampil menjadi umum** (permintaan pengguna,
  2026-10-31: *"ubah semua versi nahdlatul ulama/nu menjadi umum"*). Nama susunan
  "Tahlil Lengkap/Ringkas — NU Online" → "Tahlil Lengkap"/"Tahlil Ringkas"; seluruh sumber &
  catatan (susunan, per bagian, "Sumber bacaan", catatan tradisi, edisi) kini memakai wording
  "susunan bacaan tahlil yang beredar umum"; klausa pujian untuk pendiri organisasi dibuang
  dari lafaz tawassul — Arab, Latin, dan terjemahannya dibersihkan serentak agar tetap setia
  satu sama lain; lencana Mode Imam "masyhur di majelis NU" → "masyhur di majelis tahlil";
  catatan sholat ghaib "syarat & kritik sanad: NU Online" → "panduan tahlil umum"; layar
  Sumber dan label domain di layar Tentang ikut diumumkan. Domain metadata (`quran.nu.or.id`
  pada `sumber_url`, `nu.or.id` pada daftar Tentang/`allowedHosts`) dipertahankan untuk
  transparansi Tentang dan gerbang konten; id internal `nu_online_*` tidak berubah sehingga
  pilihan susunan tersimpan pengguna aman; versi web ikut (footer + salinan konten
  tersinkron ulang).

**Rilis otomatis** dari commit `05533e324391c8a8d76f89eca037a8422e9e220a`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.19.1`.

## [1.19.0] - 2026-10-31

### Fitur
- **Daftar Arwah** (permintaan pengguna, 2026-10-20: *"saya lihat imam disini membaca daftar
  nama nama orang yang sudah wafat di tahlil dan juga doa"*). Buku "Tahlil dan doa IMAM"
  menulis titik-titik pada Bagian 4 ("hadhrati ruhi…") — tempat imam menyebut nama arwah yang
  dituju — dan frasa doa *"man ijtama'na hahuna bisababihi"* menunjuk orang tertentu tanpa
  menulis namanya. Aplikasi kini menyediakan tempatnya: kartu Daftar Arwah di Bagian 4
  (tulis–tambah–hapus nama) dan panel pengingat di kartu doa 20/21. Nama adalah **data
  pengguna sendiri** — disimpan lokal di perangkat (`Store.ARWAH`, ikut backup/pulihkan),
  tidak pernah disisipkan ke lafaz bacaan, dan buku tetap persis.

### Diubah
- **Struktur repo: proyek Android kini di `android/`, versi web di `web/`** (permintaan
  pengguna, 2026-10-20). Seluruh pipeline (CI, E2E, Rilis Otomatis, Auto Release) mengikuti
  lokasi baru — `working-directory: android`, keystore.properties ditulis ke `android/`,
  Dependabot memantau `/android`, dan rantai resolusi path penjaga uji diperluas naik ke akar
  repo. Isi aplikasi tidak berubah.
- **Versi web di `web/`**: halaman statis tanpa tahap bangun — Tahlil tiga susunan, Mode Imam
  dengan lencana siapa membaca, dan Daftar Arwah (localStorage); konten disalin dari bundel
  Android lewat `tools/sinkron_web.py`, deploy GitHub Pages (`web-pages.yml`) menolak bila
  salinannya basi.

**Rilis otomatis** dari commit `e29151d434f566273a08f49a74fa589a0c62c8ea`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.19.0`.

## [1.18.4] - 2026-10-19

### Diperbaiki
- **Atribusi Buku Imam bebas penyebutan NU** (permintaan pengguna, 2026-10-20). Susunan
  Ringkas & Lengkap tetap menyandang atribusi NU Online; khusus Buku Imam kini tidak ada
  lagi kata NU pada teks yang tampil di aplikasi: sumber susunan di layar Keterangan,
  sumber tiap kartu `bi_*` di lembaga info bacaan, paragraf Buku Imam & Mode Imam di layar
  Sumber, serta "Sumber bacaan" tingkat modul (kini menyebut NU Online hanya untuk
  Ringkas & Lengkap — Buku Imam merujuk dokumen jamaah "Tahlil dan doa IMAM"). Teks Arab,
  Latin, harakat, dan susunan bacaan tidak berubah satu pun.

**Rilis otomatis** dari commit `362b1f7f3afcb7a2e564739532064d98aba1fba4`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.18.4`.

## [1.18.3] - 2026-10-19

### Diubah
- **Mode Imam kini membaca susunan Buku Imam** (permintaan pengguna, 2026-10-19: "buku imam
  pakai seperti docx aja jangan ikut nu"). Semula chip "Imam" memaksa bacaan kembali ke
  susunan Lengkap NU Online (41 bagian) meski pengguna memilih Buku Imam — kini bacaan imam
  persis buku jamaah "Tahlil dan doa IMAM" (22 bagian) dan yang bertambah hanya lencana siapa
  yang membaca per kartu. Dokumen tidak mencantumkan penanda peran, sehingga lencana tiap
  bagian `bi_*` diturunkan dari padanan tahapannya pada panduan umum tradisi tahlil
  (hadiah Al-Fatihah pembuka: imam; surat & ayat: bersama; tahlil 100x & tasbih 33x:
  sendiri-sendiri; rangkaian doa: imam + āmīn) — dicatat jujur di `tahlil_imam.json`;
  entri panduan 41 bagian Lengkap dipertahankan sebagai rujukan padanan.

**Rilis otomatis** dari commit `149bd279d0b5b62fbeca5f64a4b0f6003788f542`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.18.3`.

## [1.18.2] - 2026-10-19

### Diperbaiki
- **Buku Imam: tanpa gaya NU dan berharakat lengkap** (permintaan pengguna, 2026-10-19).
  Transliterasi Latin 22 bagian `bi_*` disederhanakan dari gaya ilmiah dokumen menjadi
  polos — `ā→a, ī→i, ū→u, ṭ→t` dan `ḫ→h` (dalam dokumen, tanda `ḫ` selalu mewakili
  ح, sedangkan خ memang ditulis `kh`), mis. `musthafā`→`musthafa`,
  `Muḫammadin`→`Muhammadin`, `syaiṭānir`→`syaitanir`. Lafaz Allah yang ditulis telanjang
  dalam dokumen (24 lokasi: tahlil, tasbih, istighfar, takbir penutup, bismillah doa)
  kini berharakat penuh `اللّٰه` — persis bentuk bismillah surat di bagian yang sama;
  ditambah empat perbaikan harakat satuan (`مُحَمَّدٍ`, `أَهْلِ`, `اِغْفِرْ`,
  `الْعٰلَمِيْنَ`). Huruf Arab tidak ada yang berubah — hanya tandanya; urutan, judul,
  dan jumlah bagian tetap. Klaim sumber diperbarui: teks dokumen dengan harakat
  dilengkapi & Latin polos, bukan lagi "apa adanya".

**Rilis otomatis** dari commit `d005605ece0dce131836a4968fd4be04aeac9d99`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.18.2`.

## [1.18.1] - 2026-10-19

### Perbaikan konten
- **Bacaan susunan "Buku Imam" kini persis dokumen "Tahlil dan doa IMAM"** (keluhan pengguna,
  2026-10-19): semula 22 bagian buku hanya dipetakan ke id bagian susunan Lengkap NU Online —
  lafaz Arabnya memang identik, tetapi transliterasi Latinnya tetap gaya NU (`musthafâ`,
  `Afdlaludz dzikri`), istighfarnya versi panjang, dan takbir antar surat berdiri sebagai kartu
  sendiri (29 kartu), sehingga bacaannya tidak sesuai buku. Kini 22 bagian khusus (`bi_01`–
  `bi_22`) memuat teks Arab dan Latin **apa adanya dari dokumen** — termasuk takbir yang menyatu
  di bagian suratnya dan gaya transliterasi dokumen (`ḫ`, `ā`) — tanpa terjemahan, sebab dokumen
  tidak menyertakannya. Lencana Mode Imam tetap milik susunan Lengkap NU Online.
- **Aturan harakat menerima tanda maddah kecil mushaf** (U+06E4): lafaz muqatta'ah "Alif Lâm
  Mîm" pada bagian 9 Buku Imam ditulis mushaf dengan tanda kecil ini tanpa harakat rentang
  utama; tanpa kode itu lafaz yang sah ditolak gate sebagai "tanpa harakat". Satu tempat
  (`TeksArab.HARAKAT_TUNGGAL`) — gate Python, uji assets, dan pemeriksa bundel ikut konsisten.
- **Penjaga "satu lafaz, satu bacaan" mengenal `ragam_dokumen`**: bagian Buku Imam memuat lafaz
  yang sama dengan item NU Online tetapi dari **dokumen sumber lain** (konvensi transliterasi
  ā/ḫ dan takbir menyatu adalah bagian dari kesetiaan pada dokumen) — penjaga kini melewatinya,
  sementara pasangan satu-sumber (adzan×iqomah, doa mayit) tetap dipindai. Gagal CI
  `LafazSamaSatuTerjemahanTest` pada perbaikan pertama tertangkap dan dibereskan sebelum rilis;
  tidak ada versi terbit dari commit yang gagal (gerbang rilis menolak).

**Rilis otomatis** dari commit `0a232830ceef570647b1668bd45fb668d389a6e6`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.18.1`.

## [1.18.0] - 2026-10-18

**Rilis otomatis** dari commit `7bf6e2c93d5b248d969932b61c7b5c909415b2ee`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.18.0`.

## [1.17.0] - 2026-10-17

**Rilis otomatis** dari commit `2fee291f15ec5ce85d65e541689ce8584c590599`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.17.0`.

## [1.16.1] - 2026-10-17

### Perbaikan konten
- **Sisa markup & escape liar di Penutup Al-Baqarah 284-286 dibersihkan** (laporan pengguna,
  2026-10-17): bagian "Amanar rasul" pada Tahlil Lengkap menyisakan artefak hasil pengambilan
  konten web — teks `\r\n` liar di tengah Arab dan bagian Latin yang terpotong berakhir pada
  potongan tag `<span style=…>`. Arab kini mengalir bersambung dengan pergantian baris yang
  wajar, dan kalimat penutup Latin yang hilang ("Anta maulânâ fanshurnâ 'alal qaumil
  kâfirîn.") dipulihkan dari sumber aslinya.

### Tahlil & Sholat
- **Bacaan tidak lagi tampil dobel** (laporan pengguna, 2026-10-17): kartu yang merujuk satu
  surat utuh dahulu menampilkan Arab utuh di atas, lalu mengulang seluruh ayatnya lagi di
  blok "Ayat demi ayat" — Al-Fatihah, Al-Ikhlas, Al-Falaq, dan An-Nas terbaca dua kali di
  Tahlil (Al-Fatihah bahkan dua kartu sekaligus), demikian pula Al-Fatihah & Al-Ikhlas pada
  bacaan Sholat. Blok pengulangan itu dihapus; kartu kini menampilkan satu salinan bacaan —
  Arab utuh, latin, terjemahan.

**Rilis otomatis** dari commit `3c453be5ddcf9ebd044c4b0d03443d0cc0db30ae`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.16.1`.

## [1.16.0] - 2026-10-16

### Beranda
- **Sapaan "Assalamu'alaikum" dihilangkan dari kepala beranda** (permintaan pengguna,
  2026-10-16): baris pertama kini tanggal dan jam — informasi yang berguna setiap hari —
  diikuti chip tanggal Hijriah dan ikon Pencarian seperti sebelumnya.

### Tahlil
- **Chip "Teks besar" dihapus dari layar Tahlil** (permintaan pengguna, 2026-10-16): ukuran
  bacaan cukup diatur dari Pengaturan dan mode layar penuh; baris chip kini hanya memuat
  pilih versi (Ringkas/Lengkap) dan Mode Imam.

### Ibadah
- **"Panduan Sholat" disederhanakan menjadi "Sholat"** (permintaan pengguna, 2026-10-16) —
  menu Ibadah, kartu Aksi cepat beranda, judul layar, dan label tujuan "Buka" ikut memakai
  nama baru.
- **Sholat Ghaib & Sholat Jenazah tidak lagi berbaris sendiri di menu Ibadah**: keduanya entri
  di dalam layar Sholat (bagian Sholat wajib) — satu pintu untuk seluruh panduan sholat.
- **Bagian baru "Adzan" di menu Ibadah berisi tiga layar bacaan** (permintaan pengguna,
  2026-10-16): Doa sebelum adzan (menjawab adzan), Adzan (lafaznya), dan Doa setelah adzan
  (sholawat lalu doanya) — dahulu ketiganya menumpuk di satu layar "Doa Adzan".
- **Lafaz adzan pindah ke layarnya sendiri**: dahulu menempel di bagian bawah layar pengaturan
  "Adzan & Pengingat"; kini dibuka dari bagian "Adzan" di menu Ibadah, dengan id kartu yang
  sama sehingga favorit lama tetap menempel. Ketukan notifikasi pengingat doa setelah adzan
  kini mendarat di layar "Doa setelah adzan" yang baru.

**Rilis otomatis** dari commit `ca343d047652acfacca676c93f3b37c983be310e`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.16.0`.

## [1.15.0] - 2026-10-16

**Rilis otomatis** dari commit `e6c99d97705b4179f983d300b5ee67e223089f81`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.15.0`.

## [1.14.0] - 2026-10-16

**Rilis otomatis** dari commit `ee820da91963790ff7f899ea0f62b331fbd7783e`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.14.0`.

## [1.13.0] - 2026-10-16

### Diubah
- **Sel kalender bergaya kalender dinding penuh**: tiap nomor tanggal kini memuat angka Masehi
  yang besar, angka Hijriah kecil **di dalam lingkaran** di samping kiri nama pasaran
  (Legi/Pahing/Pon/Wage/Kliwon), sedangkan nama hari penuh (Minggu–Sabtu) tampil di kepala
  kolom — weton "Jumat Kliwon" terbaca langsung pada tiap tanggal tanpa perlu mengetuknya.
- **Kartu hari ini & kartu hari terpilih menampilkan hari + pasaran saja**: sisa bulan-tahun
  Jawa ("Jumadilawal 1370") dihapus dari kedua kartu, melengkapi penghapusan angka neptu
  sebelumnya.
- **Nama layar "Kalender Hijriah & Jawa" disederhanakan menjadi "Kalender"** — menu Alat,
  judul layar, dan judul layar keterangannya ikut memakai nama baru; kalimat pengantar
  onboarding menyesuaikan.

**Rilis otomatis** dari commit `0a875de9da5c90752b1b0014e54608c451890e8a`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.13.0`.

## [1.12.0] - 2026-10-16

### Ditambahkan
- **Pilihan Laki-laki / Wanita pada Sholat Jenazah & Sholat Ghaib** — pilihan diletakkan
  sebelum konten: niat langsung memakai varian yang sesuai (Jenazah kini punya niat wanita
  `jenazah_perempuan`; Ghaib tetap tiga varian: laki-laki, wanita, jamak) dan doa takbir ke-3
  dan ke-4 memakai varian dhamir muannats (`doa_mayit_wanita`, `doa_mayit_tambahan_wanita`,
  riwayat hadis yang sama dari sunnah.com).
- **Pemilih versi Tahlil Ringkas / Lengkap di kepala layar Tahlil** — persis dua tab di
  quran.nu.or.id/tahlil, tanpa perlu membuka Pengaturan.
- Pintu keterangan (ikon Info) pada layar Kalender; isi keterangannya dibaca dari aturan yang
  sama dengan layar lainnya.

### Diubah
- **Tasbih Digital, Kalkulator Zakat, dan Tahlil Almarhum pindah ke tab Alat** (kelompok
  "Hitung & ingatan"); menu Ibadah kini murni bacaan, panduan, referensi, dan simpanan.
- **Susunan Tahlil mengikuti situs sumbernya**: `nu_online_lengkap` (41 bagian, default) dan
  `nu_online_ringkas` (28 bagian — urutan asli tab Ringkas di quran.nu.or.id/tahlil); susunan
  "lazim Indonesia" dilepas agar pilihan pengguna persis seperti situs sumbernya. Chip "Jamaah"
  pada layar Tahlil diganti label "Teks besar" agar tidak tertukar dengan pilihan versi.
- **Keterangan panjang yang sudah dipindah ke layar keterangan dihapus dari badan layar**:
  kartu keterangan pada Sholat Jenazah & Ghaib (tersisa hukum + baris dalil), paragraf cara
  kerja di menu Adzan (tersisa baris metode aktif), kartu azimut di Kiblat, serta dua kalimat
  keterangan di Kalender — semuanya kini hanya di layar keterangan masing-masing.
- **Kalender dirapikan**: kisi di dalam kartu dengan sel persegi berjarak, hari ini berlatar
  penuh dan hari terpilih berlatar lembut bersudut jelas, navigasi bulan memakai tombol panah
  dengan label di tengah; angka neptu tidak lagi ditampilkan — kartu hari menampilkan weton
  (hari + pasaran Legi/Pahing/Pon/Wage/Kliwon) saja.

**Rilis otomatis** dari commit `0aed601f752dafc1c7fbdaf1d6d54239d5917da3`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.12.0`.

## [1.11.0] - 2026-10-15

### Ditambahkan
- **Identitas baru: MIHRAB — Sahabat Ibadah Muslim.** Nama aplikasi, slogan
  ("Sahabat Ibadah Muslim"), dan deskripsi ("Teman Setia dalam Setiap Ibadah") diperbarui di
  launcher, layar Tentang, Pengaturan, onboarding, dan footer gambar bagikan; dokumentasi
  (README, kebijakan privasi) ikut diselaraskan.
- **Susunan Tahlil kedua** — pemilih susunan kini berisi dua susunan: **Tahlil NU Online
  (ringkas)** dan susunan lazim Indonesia (ringkas), dengan sumber per-susunan yang tampil di
  layar keterangan.

### Diubah
- **Konten Tahlil diperbarui total mengikuti NU Online** (`quran.nu.or.id/tahlil`, domain
  `nu.or.id` — whitelist sumber resmi): Tawassul 4 bagian, Al-Ikhlas 3x, Al-Falaq, An-Nas,
  Al-Fatihah, potongan Al-Baqarah (1-5, 163, 284-286) dan Al-Ahzab (33, 56), Ayat Kursi,
  wirid & sholawat NU (Irhamna, Afdhaludz dzikri, Hasbunallah, tiga sholawat afdhal, tasbih
  33x/100x, dsb.), serta rangkaian doa arwah hingga Al-Fatihah penutup — 41 bagian.
  Bacaan surah dan ayat Kursi tetap MSI LPMQ Kemenag via berkas rujukan; terjemahan
  Al-Baqarah 284-286 Kemenag edisi 2019; `istighfar` (HR Muslim 591) dan `doa_mayit`
  dipertahankan apa adanya karena dirujuk modul lain (`dzikir.json`, `sholat_mayit.json`).
- `tahlil_full.json` tidak lagi menjadi target `FLAT_TARGETS` `tools/fetch_quran_kemenag.py`
  (entri `doa_penutup` lama kini bagian dari doa penutup NU).

**Rilis otomatis** dari commit `580907896aadf2bbddab5b90464abab0386ea5d3`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.11.0`.

## [1.10.0] - 2026-10-15

### Ditambahkan
- **Tasbih Digital** — penghitung ketuk dengan getar, pilihan target harian (33/99/100/`Lainnya`),
  dan riwayat tujuh hari yang tersimpan di perangkat (tabel Room `tasbih`); hitungan tidak pernah
  hilang oleh rotasi layar maupun proses yang dimatikan sistem.
- **Kalkulator Zakat** — perkiraan zakat fitrah, mal & tabungan, dan penghasilan lengkap hitungan
  nisab emas; hasil mengikuti ketikan tanpa tombol "Hitung", seluruh isian tahan putar layar, dan
  kepastian hukumnya (haul, utang) diarahkan pada amil atau ulama setempat.
- **Asmaul Husna** — 99 nama Allah berharakat penuh beserta artinya, dengan lompat `Ke nama ke-`
  (pola `Ke ayat` milik Yasin); ukuran Arabnya tetap karena leksikon, bukan bacaan ritual yang
  tunduk pada preferensi ukuran bacaan.
- **Kalender Hijriah & Jawa** — kisi bulan Masehi bergaya kalender dinding dengan anotasi tanggal
  Hijriah per sel, penanda puasa sunnah & hari besar Islam, kartu hari ini (Hijriah, weton &
  neptu, bulan & tahun Jawa), dan kartu hari yang diketuk; koreksi Hijriahnya mengikuti pilihan di
  Pengaturan sehingga selalu sama dengan beranda. Pasaran/weton/neptu ditampilkan sebagai
  pengetahuan budaya Jawa, bukan anjuran ibadah.
- **Khataman & Streak** — rangkaian hari baca yang tercatat otomatis begitu layar Yasin/Tahlil
  dibuka (sekunci per hari), tombol catat khataman Yasin yang idempoten, total khatam, dan rekor
  rangkaian terpanjang.
- **Tahlil Almarhum** — catatan nama & tanggal wafat dengan hitungan hari ke-7, 40, 100, 1000, dan
  haul tahunan plus pemeriksa harian lewat notifikasi (pekerja WorkManager periodik). Hitungan
  tujuh-empat puluh-seratus-seribu adalah tradisi masyarakat Indonesia untuk mendoakan yang wafat,
  bukan ketentuan syariat.
- **Murottal Surat Yasin** — tiap ayat dapat diputar/dihentikan dari lembar aksi tekan-lama
  kartunya, dengan mini-player sebagai umpan balik. Audio dialirkan per ayat dari everyayah.com
  (qari Mishary Alafasy) supaya APK tetap ±2,6 MB — inilah satu-satunya pemakai izin `INTERNET`,
  dan penjaganya memastikan jaringan tak pernah dipakai untuk hal lain.
- **Bagikan sebagai gambar** — kartu bacaan dapat dirender menjadi PNG bergaya tema aplikasi (atau
  kertas bacaan pilihan pengguna) lalu dibagikan lewat berkas cache aman (FileProvider); berkas
  lamanya dibersihkan otomatis.
- **Mode Bacakan (TTS)** — teks bacaan (judul, latin, terjemahan) dibacakan suara bahasa Indonesia
  dari lembar aksi kartu — aksesibilitas bagi lansia dan penglihatan terbatas; teks Arab sengaja
  tidak dibacakan karena mesin TTS umum tidak dapat membinakannya dengan benar.
- **Pengingat imsak** — opsional (bawaan mati), berbunuh beberapa menit sebelum Subuh (5–30 menit,
  bawaan 10), diatur dari Pengaturan berdampingan pengingat iqomah; notifikasinya menjelaskan
  dirinya sebagai perkiraan dari jadwal Subuh di perangkat.
- **Widget jadwal sholat** — widget homescreen 4×3 dengan RemoteViews klasik (tanpa dependensi
  baru): lima waktu sholat, tanggal Masehi & Hijriah, dan kota — dihitung ulang sepenuhnya di
  perangkat pada tiap pembaruan (±30 menit).
- **Pengantar sekali di awal** — tiga halaman sambutan (Assalamu'alaikum, amalan harian, waktu
  sholat & pengaturan) yang hanya tampil sekali seumur pemasangan; posisi halamannya tahan putar
  layar dan bilah navigasinya disembunyikan sampai "Mulai" ditekan.

### Diubah
- **Izin jaringan kini dinyatakan jujur.** `INTERNET` dideklarasikan untuk murottal Yasin saja;
  dokumen izin & privasi (repositori maupun aset legal yang ditampilkan di layar Tentang)
  diperbarui seiring bersama penjaganya; `ACCESS_NETWORK_STATE` tetap tidak diminta karena
  aplikasi tidak pernah memeriksa status jaringan.
- **Basis data Room naik ke skema v2** dengan migrasi otomatis dari v1 — tiga tabel baru
  (`tasbih`, `almarhum`, `kegiatan`) dibuat tanpa menyentuh tabel lama, sehingga data pengguna
  yang sudah terpasang tetap utuh.
- **Daftar dzikir, doa, dan pencarian** tidak berubah letak; seluruh fitur baru masuk lewat menu
  Ibadah (bagian "Amalan & referensi") dan menu Alat (Kalender), satu keluarga bentuk menu yang
  sama dengan yang sudah ada.

**Rilis otomatis** dari commit `2494341b35165d997e9042edb24c16e4878c9c2a`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.10.0`.

## [1.9.0] - 2026-10-15

### Diubah
- **Pengaturan dirapikan ke dalam delapan kelompok berkartu.** Tampilan, Pengaturan bacaan,
  Ibadah & mazhab, Jadwal & pengingat, Kompas kiblat, Data lokal, Pembaruan konten, dan Tentang —
  masing-masing dalam kartu berbingkai dengan nama pengaturan di atas, kendalinya di bawah, dan
  catatan penjelas di ujung; pengukur ukuran teks kini menampilkan angkanya di baris namanya.
  Bagian "Jadwal & lokasi" diubah namanya menjadi "Jadwal & pengingat" — kotanya memang dipilih
  di menu Jadwal; yang dikelola di sini pengingat serta koreksinya.
- **Satu pengaturan, satu rumah — kendali kembar dibubarkan.** Mazhab Asar kini hanya diatur dari
  Pengaturan (chip kembar di menu Jadwal dihapus; jam Asar di sana tetap mengikuti pilihannya),
  satuan & tampilan kompas hanya dari Pengaturan (chip di layar Kiblat diganti penunjuk; layar itu
  kini membaca pilihannya secara langsung sehingga perubahan langsung berlaku), saklar pengingat
  doa setelah adzan hanya di menu Adzan (salinannya di layar Doa Adzan diganti penunjuk), dan
  saklar pengingat iqomah pindah ke Pengaturan — satu kelompok dengan durasinya — sehingga layar
  Iqomah murni timer dan bacaannya.
- **Keterangan arahan yang tidak akurat dibetulkan.** Kartu jadwal di menu Adzan dahulu menyuruh
  mengubah koreksi menit di menu Jadwal padahal kendalinya sudah ada di Pengaturan; kini tiap
  pengaturan diarahkan ke rumahnya yang sebenarnya, termasuk pada layar keterangan Jadwal, Iqomah,
  dan Doa Adzan.

**Rilis otomatis** dari commit `4c018bec341781e3da1c9ee163274f0ed0671bf4`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.9.0`.

## [1.8.0] - 2026-10-15

### Diubah
- **Tahlil kini bersambung seperti Surat Yasin.** Seluruh bagian mengalir dalam satu daftar gulir
  panjang — tombol "Sebelumnya/Berikutnya", bilah kemajuan, dan panel "Semua bagian" dibubarkan.
  Posisi baca ditandai lewat tindakan "Tandai terakhir dibaca" pada kartunya (tekan lama) dan
  lompatan lewat baris "Ke bagian"; layar terbuka pada penanda terakhir dibaca. Susunan aktif
  tidak lagi diganti dari tab di layar ini — pilihannya terpusat di Pengaturan (Ibadah & mazhab),
  sementara penyusun "Susunan saya" tetap ada sebagai ikon Tune. Penghitung ulangan (opt-in)
  mengikuti bagian yang ditandai.
- **Dzikir & Doa dibuka sebagai menu, bukan tab.** Tiap kelompok menjadi baris menu berikon —
  bentuk yang sama dengan menu Ibadah — dan membuka bacaannya di layar kelompok sendiri yang
  mengalir bersambung, lengkap dengan mode layar penuh dan penghitung ulangan opt-in. Tombol
  "Buka" pada favorit/riwayat dzikir dan hasil Pencarian kini mendarat langsung di kelompoknya.
- **Panduan Sholat dibuka sebagai menu, bukan tab.** Tab "Wajib/Sunnah/Bacaan" menjadi tiga
  bagian pada satu halaman yang dapat digulir; tiap sholat menjadi baris menu berketerangan
  rakaat & waktunya, dan tiap bacaan sholat terbuka sebagai lembar bawah berisi kartu
  bacaannya utuh. Pengelompokan sunnah (waktu/rakaat/tujuan) tetap dipertahankan.
- **Tata cara sholat bersambung.** Langkah-langkahnya tersusun berurutan pada satu halaman —
  tombol "Sebelumnya/Berikutnya/Ulangi" dan bilah kemajuannya dibubarkan; penanda "Langkah N",
  ilustrasi empat tampak, dan tanda "sudah dipraktikkan" tetap utuh.

**Rilis otomatis** dari commit `cce0b2a0af21bbf2274787b29b319cec3b922a0f`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.8.0`.

## [1.7.0] - 2026-10-15

### Diubah
- **Ilustrasi gerakan sholat dibuat ulang sebagai kartun empat tampak.** Tujuh skema garis
  bergaya diagram (`posisi_berdiri` … `posisi_salam`) diganti 44 kartun figuratif
  (`posisi_<gerakan>_<tampak>.xml`) — tiap gerakan terlihat dari depan, kanan, kiri, dan
  belakang, dibangun dari satu kerangka 3D sehingga keempat sudut pandangnya selalu sejalan.
  Gaya mengikuti palet tema: jubah gading, kopiah zamrud, garis luar zamrud gelap; tanpa
  satu pun teks di dalam gambar. Cakupannya kini juga lebih lengkap: berdiri tegak, bersedekap,
  dan i'tidal punya ilustrasinya sendiri (dahulu ketiganya berbagi skema berdiri), tasyahud
  awal menampilkan telunjuk yang diacungkan, dan salam menampilkan dua varian — menoleh ke
  kanan lalu ke kiri. Rincian tata cara tiap langkah kini menampilkan deret empat tampak
  di atas label dan deskripsi posisinya.

**Rilis otomatis** dari commit `986ac6e43b7f4b3606320b75b0d8a173279b4a07`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.7.0`.

## [1.6.0] - 2026-10-15

### Diubah
- **Beranda diringkas jadi dasbor yang lega.** Kisi aksi cepat dipangkas dari sebelas ubin
  (empat baris) menjadi enam tujuan terbanyak (dua baris); Pencarian mendapat ikonnya sendiri di
  kepala beranda, kartu waktu sholat kini dapat diketuk untuk membuka jadwal lengkap, dan baris
  metode hisab yang mengulangi layar Jadwal dihapus. Kartu saklar pengingat dan kartu ringkasan
  favorit/riwayat dibubarkan — keduanya mengulangi tab Pengaturan dan layar Favorit & Riwayat.
- **Menu Ibadah dan Alat lebih ringkas.** Tinggi baris menunya dirapatkan (ikon dan teks
  proporsional), bagian "Temuan" di menu Alat yang hanya memuat satu baris Pencarian dihapus,
  serta judul bagian dan kartu entri menyusut jaraknya.
- **Layar Tahlil kehilangan satu tombol yang mengulang tugas tombol lain.** Tombol penuh
  "Tandai selesai" dibubarkan — tombol "Berikutnya" dan penanda "✓ Selesai" di bawah kartu sudah
  menuntaskan alur yang sama.
- **Layar Jadwal lebih bersih.** Baris label metode yang mengulangi isi tombol dan chip di
  bawahnya dihapus; sudut Fajr/Isya tiap metode kini tampil sebagai keterangan kecil tepat di
  pilihannya saat daftar metode dibuka, dan keterangan saklar ikuti-lokasi dipadatkan satu baris.

**Rilis otomatis** dari commit `dd08505a7731ad9cd62cda51643d081a505749aa`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.6.0`.

## [1.5.0] - 2026-10-14

### Diubah
- **Keterangan susunan Tahlil tidak lagi menumpuk di layar Tahlil.** Kartu teksnya (nama susunan,
  catatan tradisi, sumber hingga sunnah.com) dihapus dari badan layar — seluruhnya tinggal di
  layar keterangan yang dibuka lewat ikon Info, dibaca ulang dari bundel yang sama, kini lengkap
  dengan penegasan bahwa "Susunan saya" tidak mengklaim rujukan apa pun.
- **Seluruh tombol − dan + terpusat di tab Pengaturan.** Koreksi menit per waktu dipindah dari
  layar Jadwal dan durasi iqomah dari layar Iqomah ke bagian "Jadwal & lokasi" — kedua layar itu
  kini cukup membaca dan menampilkan hasilnya. Penghitung ulangan di Tahlil dan Dzikir jadi
  opt-in lewat saklar "Penghitung ulangan" di bagian Pengaturan bacaan: mati secara bawaan agar
  layar bacaan bersih, dan hitungan yang pernah tersimpan tidak hilang.

**Rilis otomatis** dari commit `48147d73866b50cda5a90ed1d13ede89a3507724`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.5.0`.

## [1.4.0] - 2026-10-14

### Diubah
- **Layar Surat Yasin diringkas jadi minimalis.** Kotak cari dalam Yasin dihapus — mencari ayat
  kini tugas layar Pencarian yang menelusuri seluruh konten, bukan hanya Yasin. Tombol layar
  penuh pindah ke kanan tombol "Ke ayat" dan jadi ikon saja; baris "Terakhir dibaca" menjadi
  tombol lompat; nomor ayat di luar kartu dihapus karena judul kartu sudah menyebutnya; chip
  "Tetap menyala" digantikan preferensi global di tab Pengaturan.
- **Aksi bacaan kini muncul hanya saat kartunya ditekan lama.** Salin, bagikan, favorit, dan
  (pada kartu ayat Yasin) tandai terakhir dibaca serta bookmark, dibuka lewat lembar aksi
  tekan-lama — menggantikan deretan tombol yang menempel di setiap kartu di seluruh layar
  bacaan. Daftar bookmark tersimpan di layar Favorit.
- **Segala pengaturan terpusat di tab Pengaturan**, dikelompokkan rapi: Tampilan, Pengaturan
  bacaan, Ibadah, Jadwal & lokasi, Kompas kiblat, Data lokal, lalu Pembaruan konten & Tentang.
  Tombol "Pengaturan bacaan" beserta bottom sheet-nya dihapus dari sepuluh layar bacaan;
  preferensi "Tetap menyala saat membaca" ditambahkan ke bagian Pengaturan bacaan.
- **Layar Pencarian didesain ulang** agar luas dan ramah: kotak cari lebar dengan ikon kaca
  pembesar dan tombol kosongkan, saran cepat serta pencarian terbaru berbentuk chip, dan jumlah
  hasil yang jelas. Keterangan "Cara membaca" Yasin ikut diperbarui mengikuti kendali barunya.

**Rilis otomatis** dari commit `3ece393f62e8a80386117115dff1d3e3776aa207`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.4.0`.

## [1.3.1] - 2026-10-14

**Rilis otomatis** dari commit `3166846cd63c66ef3b45878f7ba682afebbd4041`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.3.1`.

## [1.3.0] - 2026-10-14

### Diubah
- **Seluruh layar konten dirapikan dan keterangan panjang dipindah ke activity keterangan.**
  Badan setiap layar konten (Surat Yasin, Tahlil, Dzikir, Panduan Sholat beserta rinciannya,
  Wudhu & Tayamum, Sholat Ghaib/Jenazah, Adzan & Pengingat, Iqomah, Doa Adzan, Arah Kiblat,
  Jadwal Sholat, Pencarian, Favorit) ditata ulang: kepala layar berikut deretan kendali yang
  dapat digulir (`BarisChip`) menggantikan tumpukan tombol yang meluber di layar sempit,
  daftar panjang (bookmark Yasin, seluruh bagian Tahlil) menjadi panel tersendiri, kartu entri
  berlencana (`KartuEntri`) dan langkah bernomor (`LangkahNomor`) menyatukan bentuk seluruh
  daftar, serta penghitung (`CounterRow`) dipadatkan. Keterangan yang dahulu menumpuk sebagai
  baris-baris teks lepas — atribusi teks Yasin, catatan tradisi dan sumber susunan Tahlil,
  hukum/dalil/syarat sholat mayit, edisi wudhu, cara kerja pengingat adzan, verifikasi rashdul
  kiblat, perhitungan jadwal — kini dipadatkan ke kartu keterangan ringkas (`KartuKeterangan`)
  dengan versi lengkapnya di layar keterangan terpisah, dibuka lewat ikon **Info** kecil
  (`TombolInfo`, `Routes.keterangan(asal)`). Layar keterangan membaca ulang isi dari bundel
  konten dan aturan bersama — satu fakta tetap satu rumah — dan dijaga uji baru
  `KeteranganLayarTest`.

**Rilis otomatis** dari commit `402f46b60011fcf6b9212fef1f657f00dbae92ed`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.3.0`.

## [1.2.0] - 2026-10-14

### Ditambahkan
- **Rilis otomatis di setiap akhir pipeline.** Setiap push ke `main` yang lulus seluruh
  pipeline-nya (CI lint+unit+build, E2E emulator API 36, workflow-lint) kini berujung rilis
  terbit tanpa ada yang memotong tag manual: `auto-release.yml` menunggu semua run `event=push`
  untuk SHA itu hijau, menaikkan versi (SemVer: ada subjek commit `feat` sejak tag terakhir →
  MINOR, selain itu PATCH) beserta `versionCode` lewat `tools/naik_versi.py`, memindahkan
  CHANGELOG `[Unreleased]` ke bagian versi, mendorong keduanya ke `main`, menandai `vX.Y.Z`, lalu
  mem-*dispatch* `release.yml` pada tag itu — jadi build, verifikasi tanda tangan, dan penerbitan
  tetap hidup di satu tempat yang sudah dijaga `AlurKerjaRilisDanAutofixTest`. SHA yang
  terlampaui (main maju selagi menunggu) dilewati dengan sengaja: SHA terbarulah yang dirilis
  oleh rangkaian pipeline-nya sendiri. Keputusan alurnya dikunci uji baru `RilisOtomatisTest`.

### Diubah
- **Antarmuka didesain ulang total — bahasa desain "Zamrud Modern".** Palet tonal Material 3
  penuh (container mint/emas) dengan mode gelap ber-tint hijau, tipografi dan bentuk sudut khas,
  hero beranda `primaryContainer` ber-ornamen Islami, kartu waktu sholat gradien zamrud, grid
  aksi cepat `MenuTile`, serta menu Ibadah/Alat yang kini baris berikon. Status kosong/gagal,
  penggeser ukuran bacaan, dan seluruh layar bacaan ikut disesuaikan; E2E instrumen
  (NavSmokeTest, ThemeAndScreenSizeTest) tetap hijau di atas UI baru.

**Rilis otomatis** dari commit `8a7e2918e5801dbd77b3476a4a71ce294992f0e9`: seluruh pipeline push `main` (CI lint+unit+build, E2E emulator, workflow-lint) telah lulus sebelum versi dinaikkan. Versi dan changelog ditulis oleh `tools/naik_versi.py` melalui `.github/workflows/auto-release.yml`; catatan lengkap perubahan dihasilkan otomatis pada GitHub Release tag `v1.2.0`.

## [1.1.1] - 2026-10-14

**Rilis pertama yang memenuhi syarat pengajuan Google Play.** v1.1.0 dipotong dari basis kode yang
masih `targetSdk` 34, sedangkan Play mewajibkan API 36 sejak 31 Agustus 2026 — jadi v1.1.0 tidak
dapat diajukan sama sekali. Perubahan di bawah ini tidak menambah kemampuan apa pun (karena itu
PATCH, bukan MINOR): yang berubah adalah toolchain, `targetSdk`, dan kebersihan kompilasi.

### Diubah
- **Toolchain dinaikkan sebagai satu kesatuan: AGP 8.13.2, Kotlin 2.3.21, KSP 2.3.12, Hilt 2.58,
  Compose BOM 2026.06.01, Gradle 8.14.6, `compileSdk`/`targetSdk` 36.** Google Play mewajibkan aplikasi
  baru dan pembaruan menargetkan Android 16 (API 36) sejak 31 Agustus 2026; selama ini `targetSdk`
  dipatok 34, sehingga aplikasi belum memenuhi syarat pengajuan. Kenaikannya tidak bisa parsial —
  Kotlin/KSP/Compose BOM satu toolchain, sedangkan plafon Hilt dan pustaka androidx ditentukan oleh
  versi AGP dan `compileSdk` — jadi seluruhnya dinaikkan sekaligus dan diuji lewat CI.
  Batasnya diambil dari metadata resmi, bukan tebakan: AGP 8.13 adalah rilis 8.x terakhir yang
  mendukung API 36 (AGP 9 mengubah DSL dan menyalakan Kotlin bawaan secara default — perubahan besar
  yang tak diperlukan hanya untuk syarat Play); patch **8.13.2** dipakai karena R8 8.13.19-lah yang
  mengenal metadata Kotlin 2.3; Kotlin berhenti di **2.3.21** karena KSP 2.3.x hanya mendukung KGP
  sampai 2.3.x dan belum ada KSP 2.4.x; Hilt berhenti di **2.58** karena 2.59 mewajibkan AGP >= 9;
  Gradle justru **turun** ke **8.14.6**, sebab AGP 8.x memakai `InternalProblems` — API internal Gradle
  yang dihapus di **Gradle 9.6.0**, sehingga AGP 8.13 gagal diterapkan di 9.8.1 (batas ini tak terlihat
  sebelumnya karena AGP 8.5.2 tidak menyentuh provider itu). Pustaka androidx dipilih
  dari `minCompileSdk`/`minAndroidGradlePluginVersion` di dalam AAR-nya, dan ternyata nomor terbaru
  bukan yang paling jauh bisa dipakai: `core-ktx` 1.19.0, `androidx.hilt` 1.4.0,
  `navigation-compose` 2.10.0, `lifecycle` 2.11.0, dan compose-ui 1.12.0 semuanya sudah menuntut
  `compileSdk` 37 + AGP 9.1. Karena itu `core-ktx`/`androidx.hilt` tetap di 1.18.0/1.3.0,
  `navigation-compose` turun ke **2.9.8**, `lifecycle` ke **2.10.0**, dan Compose BOM ke
  **2026.06.01** (BOM 2026.08.00 sudah memetakan ui 1.12.0).
  `kotlinOptions` yang sudah dihapus dari DSL Kotlin 2.3 diganti blok
  `kotlin { compilerOptions { jvmTarget.set(JvmTarget.JVM_17) } }` (tetap JDK 17), dan
  `vectorDrawables { useSupportLibrary = true }` dibuang karena tak lagi berarti pada `minSdk` 26.
  Emulator E2E juga dinaikkan dari API 29 ke **API 36**, sebab perilaku yang bergantung `targetSdk`
  (tepi-ke-tepi wajib, tipe layanan foreground, izin notifikasi runtime) hanya berlaku di perangkat
  yang API-nya juga >= 35. Plafon Dependabot (`.github/dependabot.yml`), baris patokan toolchain di
  `README.md`, dan penjaga yang membandingkan keduanya (`ReadmeToolchainTest`, `DependabotConfigTest`)
  ikut disesuaikan, sehingga dokumen tak bisa diam-diam menua lagi.
- **Peringatan kompilator Kotlin diperlakukan sebagai galat (`allWarningsAsErrors`).** Log CI tidak
  dapat dijadikan penjaga: setiap pemanggilan Gradle memakai `--build-cache`, dan tugas yang dilayani
  `FROM-CACHE` tidak mencetak keluaran kompilator sama sekali — sehingga "nol baris `w:` di log" hanya
  berarti tugasnya tak berjalan, bukan bahwa kodenya bersih. Gate ini berlaku untuk seluruh kompilasi
  modul (main, uji unit, dan uji instrumentasi lewat `assembleDebugAndroidTest` di `ci.yml`), jadi
  peringatan baru menggagalkan PR alih-alih menumpuk tanpa ada yang membacanya. Konsekuensinya kode
  harus benar-benar nol peringatan lebih dulu — lihat butir terakhir `### Diperbaiki`.

### Diperbaiki
- **Uji instrumented kembali hijau di emulator API 36.** Setelah emulator E2E dinaikkan ke API 36,
  `NavSmokeTest` merah dengan *"No compose hierarchies found in the app"* sementara 40 uji lain lolos.
  Sebabnya bukan aplikasinya: `MainActivity.onCreate` meminta izin `POST_NOTIFICATIONS` sejak API 33,
  dan di perangkat yang izinnya belum diberikan permintaan itu memunculkan dialog izin sistem tepat
  saat Activity start — sehingga dialog itu yang menerima fokus, bukan jendela aplikasi. Cabang izin
  itu hanya dilalui kelas uji ini, dan di emulator lama (API 29) tak pernah jalan; karena itu
  masalahnya baru terlihat setelah `api-level` dinaikkan. Izin kini diberikan **sebelum** Activity
  diluncurkan, lewat aturan luar `RuleChain.outerRule(izinNotifikasi).around(rule)` — `@Before` sudah
  terlambat, sebab aturan Compose meluncurkan Activity-nya lebih dulu. Sebagai jaring berikutnya,
  `.github/scripts/e2e-instrumented.sh` membuang bukti pada **kedua** jalur kegagalan (buffer crash,
  logcat aplikasi, daftar proses, dan laporan uji XML) selagi emulator masih hidup; sebelumnya hanya
  jalur sukses yang memeriksa crash, sehingga setiap kegagalan berbiaya satu siklus CI tambahan
  hanya untuk menebak sebabnya. Sebagai penutup lubang yang sama, `ci.yml` kini ikut mengompilasi
  `:app:assembleDebugAndroidTest`: sebelumnya tak satu pun tugas di gerbang PR menyentuh
  `app/src/androidTest`, sehingga kesalahan kompilasi di sana baru terbaca setelah digabung — saat
  `e2e.yml` (yang sengaja hanya jalan di `main`/nightly) menjalankannya.
- **Peringatan API Compose-test yang usang dihapus.** Compose 1.11 (BOM 2026.06.01) menandai
  `androidx.compose.ui.test.junit4.createComposeRule` dan `createAndroidComposeRule` sebagai
  `@Deprecated`, sehingga `assembleDebugAndroidTest` mengeluarkan peringatan untuk keduanya
  (`NavSmokeTest`, `ThemeAndScreenSizeTest`). Keduanya kini diimpor dari paket penggantinya,
  `…junit4.v2` — tipe yang dikembalikan sama persis dan tak ada `@OptIn` yang dibutuhkan (diperiksa
  dari bytecode `ui-test-junit4-android:1.11.4`, bukan dari dokumentasi), sehingga yang berubah
  hanyalah dispatcher internalnya (`StandardTestDispatcher` menggantikan `UnconfinedTestDispatcher`);
  kedua uji itu hanya `setContent` lalu memeriksa simpul, jadi tidak bergantung pada eksekusi segera.
  `UjiInstrumentedTanpaApiUsangTest` menutupnya: impor maupun pemanggilan berpaket penuh ke jalur
  lama ditolak, sedangkan prosa yang menyebutnya (komentar dan isi string) sengaja tidak dihitung.
- **Tiga peringatan *nullable receiver* di uji unit dihapus.** `compileSdk` 36 membuat `android.jar`
  menandai `org.json.JSONObject.opt` sebagai `@RecentlyNullable`, dan Kotlin membacanya sebagai
  `Any?` — sehingga `FixtureGateKontenTest` memperingatkan dua kali pada `eSah.opt(k).toString()`.
  Yang menyebabkan itu **bukan** versi `org.json`: `json-20260814` maupun `json-20240303` tidak
  membawa satu pun anotasi (diperiksa dari bytecode), sedangkan `android.jar` 36 membawa
  `@RecentlyNullable` pada `opt` — dan Kotlin 2.0.20, kompilator sebelum migrasi, pun sudah
  memperingatkannya bila dihadapkan pada jar 36 itu, jadi yang berubah memang SDK-nya, bukan
  kompilatornya. Peringatan ketiga — `berkas.parentFile.listFiles` di `AturanMetodeSatuTempatTest` —
  berasal dari anotasi JDK (`File.getParentFile()` bertipe `File?`) dan sudah ada sebelum migrasi.
  Ketiganya **tidak** dibungkam dengan `@Suppress` maupun `?.` yang menyamarkan: nilainya dibaca
  lewat `?: error(…)`, sebab `opt` bernilai `null` hanya bila kuncinya tidak ada dan direktori induk
  berkas berjalur relatif selalu ada — dua invarian yang lebih berguna gagal terbaca daripada lolos
  diam-diam sebagai `"null" == "null"`.
- **Dua puluh peringatan kompilator di sumber utama dihapus.** Jumlahnya tak pernah terbaca: setiap
  pemanggilan Gradle memakai `--build-cache`, dan tugas yang dilayani `FROM-CACHE` tidak mencetak
  satu pun keluaran kompilator — sehingga log job `build` yang "bersih dari `w:`" hanya berarti
  `compileDebugKotlin` tak pernah benar-benar berjalan. Ketika `allWarningsAsErrors` dicoba
  dinyalakan, kompilasi gagal dengan 20 peringatan di 15 berkas: `hiltViewModel()` pindah paket ke
  `androidx.hilt.lifecycle.viewmodel.compose` (8 layar), `TabRow`/`ScrollableTabRow` digantikan
  varian `Primary…` (3 layar; indikatornya kini batang membulat 24 dp, sesuai varian tab M3
  terbaru), `Divider` → `HorizontalDivider`, `Locale("id")` → `Locale.forLanguageTag("id")`,
  `Icons.Filled.MenuBook` → `Icons.AutoMirrored.Filled.MenuBook` (ikon buku memang dibalik pada tata
  letak kanan-ke-kiri), `Context.VIBRATOR_SERVICE` yang usang sejak API 31 →
  `getSystemService(Vibrator::class.java)` (mengembalikan getar bawaan yang sama — pada API 31+
  `SystemServiceRegistry` sendiri yang mengarahkannya ke `VibratorManager` — jadi bekerja sejak
  `minSdk` 26 tanpa cabang versi), satu `.toInt()` berlebih di `HijriCalc`, dan tiga peringatan
  KT-73255 pada `@ApplicationContext` di konstruktor ViewModel yang kini bertarget eksplisit
  `@param:`. Tak satu pun dibungkam dengan `@Suppress`. Karena kelas yang diimpor langsung kini juga
  dideklarasikan langsung, `androidx.hilt:hilt-navigation-compose` diganti
  `androidx.hilt:hilt-lifecycle-viewmodel-compose` — artefak yang benar-benar memuat `hiltViewModel`
  yang dipakai, sedangkan artefak lamanya kini hanya berisi shim usang yang tak lagi disinggung satu
  berkas pun (sebelumnya kelas itu memang sudah ada di classpath lewat dependensi transitif, tetapi
  ketergantungan yang tak terlihat akan gagal tanpa sebab yang terbaca di katalog begitu
  `hilt-navigation-compose` berhenti menariknya).

## [1.1.0] - 2026-10-13

Kumpulan perubahan sejak v1.0.0 **menambah kemampuan** — panduan sholat lengkap, pustaka dzikir &
doa, kontrol baca Yasin/Tahlil, kiblat dengan peta offline, adzan dengan penjadwalan latar, serta
penutupan sistematis kelas bug "satu aturan di banyak tempat" — sehingga menurut Semantic Versioning
penandanya adalah **MINOR**, bukan patch.

Kode yang sama sempat terbit sebentar dengan nomor `1.0.1`, lalu rilis dan tagnya ditarik kembali,
jadi tidak ada bagian `[1.0.1]` di changelog ini. Seluruh perubahannya sejak v1.0.0 ada di bawah.

### Ditambahkan
- **Jenis suara adzan** (`plan.txt` §"Fitur Adzan": *"Pilihan suara adzan dari sumber audio yang
  legal digunakan"* dan *"Pengaturan volume dan jenis suara"*): layar Adzan hanya punya **satu**
  berkas audio (`Store.ADZAN_URI`) dan satu slider volume — "jenis suara" tidak ada sama sekali,
  sehingga memilih berkas lain berarti kehilangan berkas sebelumnya tanpa cara kembali. Kini
  pengguna dapat menyimpan **beberapa** jenis suara sekaligus, masing-masing berkas pilihannya
  sendiri yang ia beri nama (mis. "adzan masjid lokal"), lalu memilih satu yang aktif, menamainya
  ulang, atau menghapusnya. Aplikasi tetap **tidak menyertakan audio bawaan** (lisensi) — jenis
  suara tidak pernah berarti katalog suara dari aplikasi. Daftarnya disimpan di kunci **baru**
  `Store.ADZAN_SOUNDS`, sedangkan berkas yang berbunyi tetap satu kunci lama `Store.ADZAN_URI`,
  sehingga penjadwal dan pekerja latar tidak perlu tahu apa pun tentang daftar itu — berkas yang
  terdengar dijamin sama dengan yang terlihat aktif. Berkas aktif dari versi sebelumnya tetap
  muncul di daftar meski belum tercatat, jenis suara terakhir tidak dapat dihapus (menghapusnya
  menyisakan layar tanpa apa pun yang bisa dipilih), dan menghapus yang sedang aktif memindahkan
  pilihan ke berkas tersisa. Aturannya murni (tanpa Android) di `DaftarSuaraAdzan` dan dijaga
  `JenisSuaraAdzanTest`, yang juga menolak audio bawaan di `assets/`.
- **Jadwal sholat mengikuti perubahan lokasi** (`plan.txt` §"Jadwal Sholat dan Pengaturan Adzan":
  *"Pembaruan jadwal saat lokasi berubah"*): sebelumnya tombol "Pakai lokasi GPS" hanya membaca
  **satu** perbaikan terakhir (`LocationProvider.lastKnown`) lalu diam — jadwal tetap memakai
  koordinat tempat pengguna pertama kali menekannya sampai ia menekan tombol itu lagi, meskipun
  ia sudah berpindah kota. Layar Kiblat sudah lama mengikuti aliran lokasi live; Jadwal kini
  melakukan hal yang sama lewat saklar **"Ikuti perubahan lokasi"**. Hitung ulang hanya terjadi
  bila perpindahan melewati **1 km** (`AMBANG_PINDAH_METER`): GPS bergoyang beberapa meter saat
  perangkat diam, dan menghitung ulang sekaligus menjadwalkan ulang pengingat pada setiap goyangan
  hanya membuang baterai. Memilih kota secara manual menghentikan ikutan ini (lokasi manual menang
  atas GPS), dan bila penyedia lokasi mati saklarnya dikembalikan sendiri agar tidak menyala
  sementara tak ada yang diperbarui. Pilihannya disimpan di kunci **baru** `Store.JADWAL_IKUT` —
  bukan menumpang `Store.USE_GPS` yang berarti "koordinat berasal dari GPS" dan dipakai bersama
  layar Kiblat — dan ikut backup/pemulihan. Dijaga `JadwalLokasiTest`.
- **Penyaring di dalam halaman Dzikir & Panduan Sholat** (`plan.txt` §"UI/UX dan Navigasi":
  *"Sediakan pencarian dan akses cepat pada halaman yang memiliki banyak konten"*): pencarian
  terpadu sudah ada di menu Pencarian, tetapi ia menjawab pertanyaan lain ("di mana bacaan X di
  seluruh aplikasi") dan berpindah layar. Dua halaman terpadat — Pustaka Dzikir (31 entri dalam 5
  kelompok) dan Panduan Sholat (puluhan entri dalam 3 tab) — sebelumnya hanya bisa ditelusuri
  dengan menggulir dan berpindah tab. Kini masing-masing punya kotak pencarian yang menyaring
  daftar **di tempat**, mencocokkan judul, teks Arab, transliterasi, dan terjemahan; jumlah hasil
  ditampilkan, dan kata kunci yang tak menemukan apa pun dijelaskan beserta tombol mengosongkan.
  Logikanya dipisahkan ke `core/util/Saring.kt` yang murni tanpa Android sehingga dapat diuji
  langsung (`SaringTest`) — kata kunci kosong berarti **semua** entri, bukan nol: daftar yang
  sedang dibaca tidak boleh mendadak kosong hanya karena kotak pencariannya belum diisi.
- **"Doa memohon ampunan" sebagai koleksi bernama** (`plan.txt` §"Pustaka Doa dan Dzikir"
  mendaftarnya sebagai salah satu koleksi yang harus disediakan): lafaznya sudah ada dan
  terverifikasi, tetapi **tersebar** — Istighfar di "Dzikir setelah sholat", Sayyidul Istighfar dan
  Subhanallahi wa bihamdih di "Dzikir pagi & petang", Istighfar 3x di modul Tahlil — sehingga
  pengguna yang mencari "doa ampunan" tidak menemukan tempat yang menjawabnya. Kini ada kelompok
  **"Doa memohon ampunan"** di pustaka dzikir berisi ketiganya. Isinya **tidak satu pun disalin**:
  setiap entri hanya menunjuk lafaz yang sudah ada (`tahlil_full.json#istighfar`,
  `dzikir.json#sayyidul_istighfar`, `dzikir.json#subhanallahi_wa_bihamdih`), jadi seluruh aplikasi
  tetap memuat **satu salinan** per doa — `DzikirRujukanTest` menolak entri penunjuk yang menyimpan
  teksnya sendiri maupun yang menunjuk id tidak ada. Agar rujukan ke berkas yang sama mungkin,
  setiap entri `dzikir.json` kini punya `id` stabil dan penyelesai rujukan dipisahkan ke
  `entriRujukan()` (`core/data/Rujukan.kt`) yang mencari `#id` di `bagian`, `bacaan`, **dan**
  `kelompok[].items[]` — sebelumnya bentuk ketiga tidak dikenali, sehingga rujukan di dalam pustaka
  dzikir akan menjadi tautan mati. `RujukanTest` menguji penyelesai itu langsung (tanpa `Context`)
  sekaligus memastikan `ContentRepo` benar-benar memakainya, bukan menyalin logikanya.
- **Tata letak responsif, ornamen geometris Islami, dan animasi ringan** (`plan.txt` §"Konsep dan
  Identitas Aplikasi": *"Layout responsif untuk berbagai ukuran layar dan kepadatan piksel
  Android"*, *"Ornamen geometris Islami yang halus, tanpa membuat antarmuka terlihat ramai"*, dan
  *"Ikon konsisten, animasi ringan, transisi halus, serta feedback visual pada setiap interaksi"*):
  ketiganya dulu **tidak ada sama sekali**. Yang paling merugikan adalah batas lebar — tanpa satu
  pun batas, di tablet atau ponsel lanskap satu baris terjemahan membentang sepanjang layar,
  sehingga mata kehilangan awal baris berikutnya saat berpindah dari ujung kanan ke kiri. Kini
  seluruh isi dipusatkan pada kolom `LEBAR_KONTEN_MAKS` (720 dp) lewat `KolomKonten` yang dipasang
  **sekali di `AppNav`**, dan **kartu bacaan dibatasi lebih sempit lagi** (`LEBAR_BACA_MAKS`, 640 dp)
  karena teksnya yang terpanjang — di layar ponsel tata letaknya tidak berubah sama sekali, batas
  ini hanya bekerja saat layar memang lebih lebar. **Ornamen**nya motif **khatam** (dua bujur
  sangkar, satu diputar 45°): murni geometris, jadi tidak memuat lafaz yang perlu diverifikasi
  sumbernya — `TataLetakResponsifTest` menolak masuknya karakter Arab ke berkas itu, sama seperti
  penjaga pada `sholat_syarat.json`. Digambar sebagai garis tipis beralfa 0,07 di belakang blok
  salam Beranda agar menjadi tekstur latar, bukan hiasan yang berebut perhatian. **Animasinya**
  dibatasi pada tiga tempat yang memang butuh umpan balik: progres penghitung tasbih dihaluskan
  (`animateFloatAsState`), tinggi kartu bacaan ikut beranimasi saat chip "Arab"/"Latin"/"Terjemahan"
  dinyalakan (`animateContentSize`), dan daftar syarat sholat muncul dengan transisi
  (`AnimatedVisibility`). Dependensi `androidx.compose.animation` dideklarasikan eksplisit alih-alih
  mengandalkan transitif `foundation`.
- **Syarat, persiapan, dan penutup aurat sholat — di depan langkah pertama** (`plan.txt` §"Tata
  Cara Sholat Langkah demi Langkah" membuka daftar langkahnya dengan *"Syarat wajib dan syarat
  sah"*, *"Persiapan sebelum sholat"*, *"Wudhu dan hal yang membatalkannya"*, *"Penutup aurat dan
  kebersihan tempat sholat"*, dan *"Penentuan arah kiblat"*): kelimanya dulu **tidak ada sama
  sekali di alur belajar**. Layar tata cara langsung dimulai dari niat dan langkah pertama,
  sedangkan wudhu dan arah kiblat hanya dapat dicapai lewat menu lain — sehingga pembaca yang
  mengikuti tombol "Berikutnya" sampai takbir tidak pernah diberi tahu bahwa ada syarat yang harus
  dipenuhi lebih dulu. Kini layar tata cara membuka dengan bagian **"Sebelum sholat"**: tombol
  menuju **Wudhu & Tayamum** dan **Arah Kiblat** (kontennya **ditautkan, tidak disalin** — lafaz
  tetap hanya ada di `wudhu.json`), serta daftar **syarat wajib, syarat sah, persiapan, penutup
  aurat, dan kebersihan tempat sholat** dari berkas baru `sholat_syarat.json`. Di ujung rangkaian
  ada tombol **"Dzikir & doa setelah sholat"** (`plan.txt` menutup langkahnya dengan *"Dzikir dan
  doa setelah sholat"*). Berkas syarat itu **sengaja tanpa satu pun huruf Arab**: isinya daftar
  periksa berbahasa Indonesia, dan aturan proyek melarang menyusun lafaz/hadis tanpa sumber resmi
  — statusnya dinyatakan terbuka di layar lewat `catatan_verifikasi` (kerangka mengikuti Fasolatan
  Kemenag, rincian kata masih menunggu pencocokan dengan modul resmi), bukan disembunyikan.
  `SyaratSholatTest` menolak masuknya karakter Arab maupun kunci `arab`/`latin` ke berkas itu,
  sehingga ia tidak dapat diam-diam berubah menjadi tempat menaruh teks agama yang belum
  terverifikasi. Seluruh butir syarat juga masuk ke indeks **Pencarian**.
- **Tasyahud awal dan tasyahud akhir sebagai dua langkah tersendiri** (`plan.txt` §"Tata Cara Sholat
  Langkah demi Langkah" mendaftar *"Tasyahud awal **jika relevan**"* dan *"Tasyahud akhir"* sebagai
  dua langkah): dulu keduanya satu entri "Tasyahud (awal & akhir)", sehingga pengguna yang
  mengikuti tombol "Berikutnya" tidak pernah diberi tahu bahwa tasyahud awal hanya ada pada sholat
  lebih dari dua rakaat. Kini masing-masing punya keterangan waktunya sendiri, dan mode **Ringkas**
  sengaja melewati tasyahud awal karena ringkasan harus berlaku untuk semua sholat. Pemisahan ini
  **tidak menambah satu pun teks Arab baru**: entri `tasyahud_awal` hanya merujuk lafaz yang sudah
  ada lewat `rujukan_file` (`sholat_bacaan.json#tasyahud_akhir`), mekanisme yang sama yang dipakai
  `niat` dan `fatihah`. Ilustrasi posisinya juga dipisah: duduk akhir punya skema **tawarruk**
  sendiri (`posisi_duduk_akhir.xml`) dengan deskripsi yang menyebut kedua bentuk duduk menurut
  jumlah rakaat, karena sebelumnya langkah tasyahud akhir menampilkan skema **iftirasy** — yang
  justru bukan bentuk duduk akhir pada sholat tiga/empat rakaat. Sholawat Ibrahimiyah ikut
  dipetakan ke duduk akhir, bukan duduk iftirasy.
- **Pengingat waktu iqomah yang tertambat pada pengingat masuk waktu** (`plan.txt` §"Fitur
  Iqomah": *"Tambahkan pengatur waktu Iqomah opsional setelah pengingat masuk waktu sholat. Fitur
  ini hanya berfungsi sebagai pengingat pribadi dan tidak boleh menganggap waktu Iqomah sama di
  semua masjid"*): timer iqomah dulu **hanya hidup selama layarnya terbuka** — persis keadaan di
  mana pengingat semacam ini paling tidak berguna, karena pengguna menutup ponsel lalu
  meninggalkannya untuk berjamaah. Kini ada saklar **"Ingatkan saat perkiraan iqomah habis"** di
  layar Iqomah yang mengantrekan notifikasi `IQOMAH_MIN` menit setelah pengingat masuk waktu,
  berjalan walau aplikasi ditutup, dan ketukannya membuka layar Iqomah. Kalimatnya tidak
  mengklaim waktu masjid mana pun: judulnya "Perkiraan waktu iqomah", isinya menyebut jumlah menit
  yang dipilih pengguna sendiri beserta keterangan bahwa waktu iqomah tiap masjid berbeda. Panjang
  timer kini ikut disimpan saat diubah, dan penjadwalan disusun ulang agar notifikasi latar tidak
  memakai jeda lama yang berbeda dari angka di layar.

- **Pengelompokan sholat sunnah menurut waktu, rakaat, dan tujuan** (`plan.txt` §"Sholat Sunnah":
  *"Kelompokkan sholat berdasarkan waktu pelaksanaan, jumlah rakaat, dan tujuan"*): tab Sunnah dulu
  hanya daftar datar, dan kolom `tujuan` setiap sholat sunnah — sudah ada di bundel konten dan
  lolos gerbang konten sejak awal — **tidak pernah dibaca kode sama sekali**: data yang ditulis,
  divalidasi, lalu tak sampai ke pengguna. Kini tujuannya tampil di kartu dan di layar tata cara,
  dan daftarnya dapat dikelompokkan menurut **Waktu**, **Rakaat**, atau **Tujuan**. Ketiganya
  ditawarkan karena satu cara tidak menjawab semua pertanyaan: "mana yang dikerjakan malam ini"
  berbeda dari "mana yang tujuannya memohon ampunan". Pengelompokannya tidak mengarang keterangan
  baru: rakaat dan tujuan memakai nilai yang sudah tertulis di entri itu sendiri, sedangkan waktu
  memetakan teks `waktu` yang terlalu khusus ("Sepertiga malam terakhir", "Saat masuk masjid") ke
  rentang yang lebih kasar **berdasarkan kata-kata pada teks itu sendiri**. Entri yang tidak
  terbaca tidak ditebak ke rentang mana pun, dan uji memakai daftar sholat sungguhan untuk
  memastikan setiap sholat sunnah jatuh ke satu kelompok bernama serta tidak ada yang hilang atau
  berganda pada ketiga cara.
- **Layar Tentang: kebijakan privasi, izin, lisensi, dan sumber konten** (`plan.txt` §"Pengaturan
  Aplikasi": *"Tentang aplikasi, sumber konten, lisensi, serta kebijakan privasi"*; §"Keamanan dan
  Privasi": *"Dokumentasikan izin Android dan alasan penggunaannya"*): Pengaturan dulu hanya
  memuat satu paragraf ringkas di dalam kode, sedangkan kebijakan privasi dan daftar izin yang
  lengkap hanya ada di berkas `docs/` — **tidak dapat dibaca pengguna aplikasi**. Kini ada layar
  **Tentang** yang memuat identitas aplikasi beserta versinya, **daftar sumber konten**, kebijakan
  privasi, tabel izin beserta alasan dan akibat bila ditolak, dan lisensi. Dokumennya **tidak
  ditulis ulang**: `docs/PRIVACY.md`, `docs/PERMISSIONS.md`, dan `LICENSE` disalin apa adanya ke
  `assets/legal/` dan dijaga tetap identik byte per byte oleh uji, sehingga apa yang dibaca
  pengguna tidak dapat menyimpang dari apa yang didokumentasikan. Sumber konten pun dibaca dari
  `sumber_url` bundel, bukan dari daftar tetap, sehingga layar ini tidak dapat mengklaim sumber
  yang tidak dipakai — dan uji menuntut setiap domain resmi punya keterangan pemiliknya. Markdown
  sederhana (judul, butir, paragraf, tabel) diurai oleh `MarkdownRingkas` agar mengikuti tema
  aplikasi; tabel izin ditampilkan per baris karena empat kolom tidak terbaca di layar ponsel.
- **Bookmark terlihat di layar Favorit** (`plan.txt` §"Pencarian": *"Sediakan favorit, riwayat
  terakhir dibaca, bookmark, dan pencarian terbaru"*; §"Yasin": *"Bookmark ayat"*): bookmark memang
  sudah disimpan di Room sejak lama, tetapi **tidak pernah tampil di satu pun layar daftar** —
  pengguna hanya melihat jumlahnya di Pengaturan, tanpa cara membukanya. Data yang tersimpan tetapi
  tak dapat dijangkau sama saja dengan hilang. Kini layar Favorit punya bagian **Bookmark** dengan
  judul, tujuan, tombol Buka, dan tombol Hapus, sama seperti bagian Favorit; daftarnya dibaca lintas
  jenis (`allBookmarks()`), sebab bookmark ditulis dari layar bacaan mana pun dan jenisnya beragam —
  bukan hanya `yasin`. Bagian ini ikut dalam satu daftar bergulir bersama favorit dan riwayat,
  sehingga tak ada bagian yang mendorong bagian lain keluar layar.
- **Lompat ke ayat yang benar saat pencarian aktif** (`plan.txt` §"Yasin"): tombol "Ke ayat", tombol
  "Lanjut ayat N", dan daftar bookmark dulu menghitung indeks gulir sebagai `n - 1`. Itu hanya benar
  bila tak ada pencarian aktif: daftar yang digulir adalah hasil penyaringan, sehingga dengan
  pencarian aktif ayat ke-n bukan lagi item ke-(n-1) dan pengguna mendarat di ayat yang salah tanpa
  diberi tahu — persis kelas kerusakan "tombol membawa ke tempat yang salah" yang sudah diperbaiki
  pada tombol "Buka" di Favorit. Sekarang nomor ayat dicari pada daftar yang **sedang tampil**;
  bila ayat itu sedang tersaring, penyaringnya dibuka lalu lompatan diulang; bila nomornya di luar
  surat ini (mis. bookmark dari bundel lain), lompatan dibatalkan alih-alih menebak ayat terdekat.
  Ketiga jalur lompat kini lewat satu fungsi, dan `LompatKeAyatTest` menjaga indeksnya tidak kembali
  dihitung mentah.
- **Penjelasan waktu membaca tiap bacaan adzan** (`plan.txt` §"Bacaan Setelah Adzan": *"Penjelasan
  waktu membacanya"*): layar Doa Adzan hanya menyebut urutannya dalam satu kalimat, sehingga
  pengguna yang membukanya saat adzan sedang berkumandang tidak tahu bacaan mana yang berlaku
  **sekarang**. Kini tiap entri di `adzan.json` (`menjawab_adzan`, `sholawat_setelah_adzan`,
  `doa_setelah_adzan`) menyatakan sendiri kapan dibacanya, dan layar menampilkannya sebagai baris
  "Kapan dibaca: …" di bawah judulnya. Waktunya mengikuti urutan yang diperintahkan pada hadis yang
  **sudah dikutip entri itu sendiri** (menjawab → sholawat → doa); yang ditambahkan hanyalah
  keterangan berbahasa Indonesia, bukan lafaz atau hadis baru, dan itu dicatat di
  `docs/CONTENT_SOURCES.md`. Sekaligus, ketiga bacaan itu kini dirender lewat **satu jalur yang
  sama**: sebelumnya catatan hanya dirender untuk sebagian entri, sehingga catatan pada entri lain
  akan hilang tanpa jejak begitu bundel menambahkannya — kelas kerusakan sunyi yang sama dengan
  kunci JSON ganda. Gate konten (`tools/validate_content.py`, dan lewatnya juga
  `tools/validate_bundle.py`) menolak bacaan adzan yang kehilangan `waktu`, fixture `cacat.json`
  ikut memuat contohnya, dan `WaktuBacaanAdzanTest` menjaganya.
- **Indikator status kalibrasi kompas** (`plan.txt` §"Arah Kiblat": *"Indikator status kalibrasi
  sensor"*, *"Petunjuk menggerakkan perangkat membentuk pola angka delapan jika sensor memerlukan
  kalibrasi"*, dan *"Jangan mengklaim arah kompas selalu akurat"*): layar Kiblat dulu hanya
  menampilkan peringatan **saat bermasalah** — dan status awalnya bahkan "terkalibrasi" sebelum
  sensor mengirim satu pun nilai, klaim yang belum terbukti. Kini ada kartu **"Status kalibrasi
  sensor"** yang selalu tampil dengan empat keadaan yang dibedakan jelas: *tidak ada sensor*,
  *menunggu pembacaan* (belum ada nilai sama sekali — bukan berarti sudah terkalibrasi),
  *terbaca & terkalibrasi*, dan *perlu kalibrasi*. Petunjuk pola angka delapan hanya muncul pada
  keadaan yang memang memerlukannya, keadaan "terkalibrasi" tetap disertai pengingat bahwa casing
  magnetik dan logam di sekitar dapat menyimpangkan arah, dan setiap status punya tanda teks
  sendiri sehingga tidak bergantung pada warna saja. Status kalibrasi awal di `KiblatUiState`
  diubah menjadi `null` ("belum diketahui"), dan aturannya dikumpulkan di `KalibrasiKompas`
  beserta ujinya.
- **Tampilan kompas kiblat** (`plan.txt`: *"Pengaturan satuan dan tampilan kompas"* dan *"Dukungan
  perangkat yang tidak memiliki magnetometer melalui tampilan arah berbasis peta atau sudut hasil
  perhitungan, dengan penjelasan bahwa kompas langsung tidak tersedia"*): pengguna kini dapat
  memilih **"Kompas & peta"** atau **"Angka & peta"** — tersedia di layar Kiblat maupun di
  Pengaturan. Lebih penting lagi, **perangkat tanpa magnetometer tidak lagi menggambar jarum**:
  tanpa sensor, sudut hadap perangkat tidak diketahui, sehingga jarum yang tetap digambar hanya
  menunjuk arah dugaan yang tampak meyakinkan. Layar lalu menjelaskan bahwa jarum tidak tersedia
  dan mengarahkan ke angka azimut beserta peta — persis yang diminta `plan.txt`. Jarum juga
  mendapat label `contentDescription` agar pembaca layar tetap menyampaikan arahnya (TalkBack).
  Aturan "jarum butuh sensor **dan** pilihan pengguna" dikumpulkan di satu fungsi dan diuji
  terpisah, termasuk pemilih yang sengaja tidak ditawarkan pada perangkat tanpa sensor.
- **Doa untuk orang yang meninggal di pustaka dzikir** (`plan.txt` §"Pustaka Doa dan Dzikir":
  *"Doa untuk orang yang meninggal"*): layar Dzikir & Doa kini punya kelompok **"Doa khusus"**
  berisi doa jenazah (takbir ke-3) dan doa tambahannya (takbir ke-4), yang sebelumnya hanya dapat
  dibaca di dalam alur sholat jenazah/ghaib. Teksnya **tidak disalin**: entri itu menunjuk berkas
  rujukan (`sholat_mayit.json#doa_mayit`), sehingga hanya ada satu salinan teks terverifikasi di
  seluruh aplikasi dan tidak mungkin ada dua bacaan berbeda dari satu sumber. Resolusi rujukan
  `berkas#id` diperluas ke daftar `bacaan` (sebelumnya hanya `bagian` pada tahlil), dan dijaga dua
  uji: satu memastikan rujukan tidak menjadi tautan mati atau salinan teks, satu lagi memastikan
  setiap entri dzikir benar-benar menghasilkan teks pada konten sungguhan.
- **Tema halaman bacaan** (`plan.txt`: *"Pengaturan jarak antarbaris dan tema halaman"*): bottom
  sheet pengaturan bacaan kini punya pilihan **Ikut tema / Krem / Gelap** yang mengubah "kertas"
  halaman bacaan — krem gading dengan tinta cokelat, atau halaman gelap — terlepas dari tema
  antarmuka, supaya nyaman dibaca lama tanpa mengubah seluruh aplikasi. Hanya warna permukaan dan
  aksen yang diganti (tipografi, ukuran, dan jarak antarbaris tetap), dan setiap pasangan warna
  baru diuji rasio kontras WCAG AA-nya. Pilihan dibaca di akar aplikasi lewat satu penyedia
  bersama, sehingga **setiap** kartu bacaan menghormatinya tanpa pengkabelan per layar; kunci
  preferensinya ikut serta dalam backup/pemulihan.
- **Susunan tahlil yang dapat dikonfigurasi** (`plan.txt`: *"Sediakan susunan bacaan yang dapat
  dikonfigurasi"*, *"Izinkan pengguna memilih susunan bacaan tanpa mengubah teks sumber secara
  otomatis"*, dan *"Jangan menyatakan bahwa satu susunan Tahlil merupakan satu-satunya susunan yang
  benar"*): layar Tahlil kini punya tombol **"Sesuaikan susunan"** yang membuka penyusun berisi
  seluruh bagian tahlil. Pengguna memilih bagian mana yang dibaca, mengatur urutannya, lalu
  menyimpannya sebagai **"Susunan saya"** yang muncul berdampingan dengan susunan lazim di tab
  pemilih susunan. Yang berubah hanya **pilihan dan urutan** bagian — teks tiap bagian tetap dibaca
  apa adanya dari berkas sumbernya beserta atribusinya, sehingga tidak ada teks keagamaan yang
  dikarang atau disusun ulang. Susunan kosong tidak dapat disimpan (akan membuat layar buntu), id
  bagian yang tak dikenal dilewati alih-alih membuat layar gagal, dan teks penjelas menegaskan bahwa
  susunan ini buatan pengguna — bukan susunan satu-satunya yang benar dan bukan pula susunan suatu
  tradisi. Aturannya diuji terpisah (`SusunanSayaTest`) karena penyusunnya sengaja murni tanpa
  Android, dan pilihan tersimpan mengikuti mekanisme backup/pemulihan preferensi yang sudah ada.
- **Pengingat membaca doa setelah adzan** (`plan.txt`: *"Tambahkan tombol untuk menyalin bacaan,
  membagikan doa, menyimpan favorit, dan mengaktifkan pengingat membaca doa setelah adzan"*):
  menu Adzan kini punya saklar yang menjadwalkan pengingat **kedua** lima menit setelah waktu masuk
  — satu per waktu sholat, mengikuti saklar per waktu di atasnya. Ketukan pada notifikasinya
  **membuka layar Doa Adzan**, bukan hanya beranda: intent notifikasi membawa rute tujuan, dan
  aplikasi hanya membuka rute yang dikenal (`Routes.LANGSUNG`, tanpa rute berargumen) sehingga
  permintaan dari luar tak pernah membuat aplikasi berhenti. `MainActivity` memakai `launchMode`
  `singleTop` agar ketukan saat aplikasi sudah terbuka diteruskan lewat `onNewIntent` alih-alih
  menumpuk instance. Jenis pekerjaan kini eksplisit (`adzan`/`pra`/`doa`), dan pekerjaan lama dari
  versi sebelumnya tetap terbaca lewat field `adzan` sebagai cadangan. Saklar yang sama kini juga
  ada di **layar Doa Adzan** — di situlah orang membacanya, jadi mengaktifkannya tidak lagi
  menuntut berpindah ke menu Adzan lebih dulu. Kedua layar menulis kunci preferensi yang sama
  (`Store.DOA_ADZAN_REMINDER`) dan menjadwalkan ulang, sehingga tidak lahir dua sumber kebenaran;
  dijaga `PengingatDoaAdzanTest.saklarPengingatJugaAdaDiLayarDoaAdzan`.
- **Manajemen data offline** (`plan.txt`: *"Manajemen data offline."*): bagian baru di Pengaturan
  menampilkan **jumlah** favorit, bookmark, riwayat, dan progres yang tersimpan di perangkat
  sebelum apa pun dihapus, lalu menyediakan tombol hapus **per bagian**. Menghapus riwayat tidak
  menyentuh favorit dan bookmark, dan sebaliknya; setiap penghapusan lewat dialog konfirmasi yang
  menyebut berapa entri akan hilang, bukan "hapus semua" tanpa peringatan. Dihitung langsung dari
  database (`SELECT COUNT(*)` per tabel) sehingga angkanya tidak menyesatkan, dan uji instrumented
  membuktikan penghapusan tersimpan setelah aplikasi dibuka ulang (`UserDataPersistenceTest`),
  sementara uji unit menjaga agar keempat bagian tetap punya tombolnya sendiri
  (`ManajemenDataOfflineTest`).
- **Pencarian terpadu atas seluruh konten** (`plan.txt`: *"Sediakan pencarian dan akses cepat pada
  halaman yang memiliki banyak konten"*): layar Pencarian kini menyusun indeks dari **semua** modul
  konten — Yasin (per ayat), Tahlil, pustaka doa & dzikir, panduan sholat wajib/sunnah beserta
  ketentuannya, bacaan sholat, panduan bersuci (wudhu/tayamum/pembatal), sholat ghaib & jenazah
  beserta varian niatnya, doa seputar adzan, dan lafaz iqomah. Pencocokan tidak lagi hanya atas
  teks Indonesia: nomor ayat dicocokkan **persis** (mencari "1" tidak lagi memunculkan ayat 12),
  teks Arab dapat dicari, dan cuplikan hasil diambil dari bagian yang memuat kata kunci lalu
  dipangkas dengan elipsis. Indeks dibangun sekali di luar thread UI, dan kegagalannya tidak lagi
  ditelan diam-diam melainkan tampil sebagai pesan kesalahan dengan tombol mencoba kembali; ada
  pula keadaan memuat, keadaan kosong, dan daftar "pencarian terbaru". Aturan pencocokan diuji
  terpisah (`PencarianTest`) karena mesinnya sengaja murni tanpa Android.
- **Pembaruan konten dengan validasi sumber** (`plan.txt`: *"Sediakan mekanisme pembaruan konten
  dengan validasi sumber."*): Pengaturan → Pembaruan konten memungkinkan pengguna memasang berkas
  bundel (`.json`) pilihannya sendiri. Bundel **tidak pernah diunduh otomatis** dan tidak menambah
  izin apa pun — berkas dibuka lewat pemilih berkas sistem, tanpa jaringan. Sebelum dipasang,
  setiap berkas di dalamnya diperiksa: `sumber_url` wajib dari domain resmi (pencocokan host
  persis/subdomain, sehingga domain yang menyerupai pun ditolak), berkas ber-Arab wajib
  menyatakan `kategori` yang dikenal, teks Arab wajib berharakat, dan field `arab`/`latin` tidak
  boleh berisi prosa penunjuk. Satu berkas yang gagal membatalkan seluruh bundel, jadi konten
  yang sudah diverifikasi tidak pernah tercampur setengah pembaruan. Pembaruan disimpan di
  `filesDir/content_update/` dan dibaca lebih dulu oleh `ContentRepo`; berkas yang rusak atau
  kehilangan sumber resmi otomatis diabaikan sehingga aplikasi kembali ke konten bawaan, dan
  tombol "Kembalikan ke konten bawaan" menghapus seluruh pembaruan. Aturannya dijalankan dua
  sisi dari sumber yang sama — `BundelKonten` di aplikasi (dijaga `BundelKontenTest`) dan
  `tools/validate_bundle.py` di CI, yang memanggil pemeriksa `tools/validate_content.py`
  sehingga tidak ada aturan yang disalin ulang. Lihat `docs/CONTENT_UPDATE.md`.
- **Doa & lafaz adzan yang tadinya kosong**: doa keluar masjid (HR Abu Dawud 465), doa masuk
  rumah (HR Abu Dawud 5096 — derajat **daif** menurut Al-Albani, dicantumkan terbuka pada field
  `sumber`), doa bepergian/safar (HR Muslim 1342), serta **lafaz sholawat setelah adzan**
  (HR Bukhari 3370) yang kini tampil di layar Doa Adzan. Semuanya dari sunnah.com, tanpa teks
  yang dikarang. Lafaz menjawab adzan dipindahkan dari kode Kotlin ke `adzan.json`, dan uji baru
  menjaga agar **tidak ada teks Arab hardcoded di seluruh kode aplikasi**.
- **Uji instrumented lengkap** (`app/src/androidTest`) menutup kriteria pengujian `plan.txt`:
  penyimpanan bookmark/progres/favorit/riwayat beserta backup–pulih (Room), mode offline
  (seluruh modul konten terbaca dari aset + aplikasi terbukti tidak meminta izin `INTERNET`),
  izin lokasi dan kiblat tanpa izin, penjadwalan pengingat (jumlah pekerjaan WorkManager per
  saklar waktu & pra-adzan, pembatalan saat pengingat dimatikan, `BootReceiver` terdaftar),
  serta tema terang/gelap dan lebar layar ponsel kecil maupun tablet.
- **Aksesibilitas peta kiblat**: ringkasan peta (rute, jarak, azimut) diumumkan lewat
  `contentDescription` karena labelnya digambar di kanvas — pembaca layar kini memahami peta.
- **Peta arah kiblat (offline)**: peta skematik tanpa internet — menampilkan posisi pengguna,
  Ka'bah, dan rute lingkaran besar di antaranya (`QiblaCalc.greatCirclePath`/`distanceKm` +
  `MapProjection`), menjadi acuan arah bila perangkat tak punya magnetometer atau kompas belum
  terkalibrasi. Bujur di-*unwrap* agar rute yang melewati garis tanggal tetap benar.
- **Ilustrasi gerakan sholat**: setiap langkah panduan sholat kini menampilkan skema posisi
  tubuh (`res/drawable/posisi_*.xml` — garis geometris, tanpa penggambaran figuratif dan tanpa
  teks Arab) beserta deskripsi posisi yang prosedural; pemetaan bacaan→posisi dijaga oleh uji
  (`PostureTest`).
- **Langkah "Surat atau ayat setelah Al-Fatihah"** pada panduan tata cara sholat (rakaat pertama
  & kedua) — sebelumnya langkah ini tidak ada sama sekali meski `plan.txt` mensyaratkannya.
  Teks contohnya (Al-Ikhlas) diambil dari assets MSI Kemenag, dengan catatan bahwa surat/ayat
  lain juga sah dan rakaat ketiga/keempat cukup Al-Fatihah (HR Bukhari 759 — sunnah.com).
- **Jadwal sholat**: pemilihan metode hisab (Kemenag/SIHAT, MWL, Umm al-Qura, Egyptian,
  Makkah), mazhab Asar (Syafi'i/Hanafi), zona waktu, dan koreksi menit per waktu
  (`JadwalViewModel` + `JadwalScreen`).
- **Adzan & pengingat**: pemutaran audio adzan pilihan pengguna di latar melalui
  *foreground service* media; pengingat pra-adzan; opsi tembus mode senyap/DND; pintasan
  izin sistem (notifikasi, optimasi baterai, alarm tepat waktu).
- **Timer iqomah**: hitung mundur nyata dengan getar saat berakhir.
- **Kalender Hijriah**: koreksi hari manual agar selaras dengan isbat Kemenag.
- **Penyusun pengingat** (`PrayerScheduler`) yang membaca lokasi/metode/koreksi tersimpan,
  berjalan harian, dan disusun ulang otomatis setelah reboot (`BootReceiver`).
- Dokumentasi izin (`docs/PERMISSIONS.md`) dan kebijakan privasi (`docs/PRIVACY.md`).
- **Kiblat**: permintaan izin lokasi saat runtime, lokasi GPS live (bukan hanya
  `lastKnownLocation`), sensor rotasi bila tersedia (cadangan akselerometer + magnetometer),
  mode layar penuh, dan tombol "Perbarui lokasi".
- **Jadwal sholat**: tombol "Pakai lokasi GPS" dengan permintaan izin runtime.
- **Aksesibilitas**: teks Arab memakai arah tata letak RTL; ikon bilah bawah punya
  `contentDescription`.
- **Yasin/Tahlil/Dzikir**: ukuran font & jarak antarbaris, penanda ayat terakhir, bookmark,
  pencarian internal, counter persisten (Room), pemilih susunan tahlil, dan mode layar penuh
  yang benar-benar menyembunyikan bilah navigasi.
- **Favorit & Riwayat**: disimpan di Room (tahan rotasi & penutupan aplikasi), dengan
  migrasi sekali dari penyimpanan lama.
- Dependabot untuk dependensi Gradle & GitHub Actions (`.github/dependabot.yml`).
- Berkas `LICENSE` (Apache-2.0) untuk kode aplikasi, dengan catatan bahwa konten keagamaan
  tetap tunduk pada sumber resminya masing-masing; serta `.editorconfig`.
- **Wudhu & Tayamum**: panduan langkah demi langkah (kerangka Fasolatan/Bimas Islam, mazhab
  Syafi'i), daftar pembatal wudhu, dan penanda "sudah dipelajari" yang tersimpan di Room.
  Lafaz Arab sengaja belum dicantumkan — menunggu verifikasi sumber resmi.
- **Backup/pemulihan penuh**: satu berkas memuat preferensi (DataStore) sekaligus favorit,
  bookmark, riwayat, dan progres (Room); tetap kompatibel dengan backup lama.
- **Pemilihan mazhab panduan** (Syafi'i/Hanafi/Maliki/Hambali) yang benar-benar mengubah
  bacaan: entri bertanda mazhab (mis. doa qunut — Syafi'i) hanya tampil bila mazhab cocok;
  bacaan juga dapat dibatasi per sholat (qunut hanya muncul di Subuh). Dapat diubah di
  Pengaturan maupun langsung di layar panduan sholat.
- **Penjelasan khusus sholat**: daftar ketentuan untuk Jumat (siapa yang wajib, khutbah)
  dan keringanan safar (qashar & jamak) kini tampil di panduan sholat. Lafaz niat Jumat
  ditandai belum dicantumkan — menunggu verifikasi sumber resmi.
- **Identitas visual**: ikon peluncur adaptif (bulan sabit & bintang, latar gradasi zamrud),
  termasuk lapisan *monochrome* untuk ikon bertema Android 13+. Nama aplikasi dipindahkan
  ke `strings.xml`.
- **Tema jendela terang/gelap** (`values`/`values-night`): latar jendela disamakan dengan
  palet aplikasi sehingga tidak ada kedipan putih saat dibuka dalam mode gelap; warna bilah
  status/navigasi mengikuti tema. Palet XML dijaga selaras dengan palet Compose lewat uji.
- **Perapian higiene teks otomatis** (`plan.txt` baris 1: *"auto fix"*): sebelumnya tidak ada
  pemasang apa pun di repo ini — alur kerja `autofix.yml` yang lama hanya menjalankan
  `./gradlew tasks`, sehingga tak pernah memperbaiki apa-apa. Kini `tools/format_teks.py` merapikan
  lima hal yang **tidak dapat mengubah perilaku**: akhir baris LF saja, tanpa spasi/tab di akhir
  baris, tanpa baris berisi spasi saja, tidak lebih dari dua baris kosong beruntun, dan tepat satu
  baris baru di akhir berkas. Alat yang sama dipakai di dua tempat — **gate** di `ci.yml` (mode
  periksa) dan **pemasang** di `.github/workflows/autofix.yml` (mode `--fix`) — sehingga aturan
  periksa dan perbaikan mustahil berbeda. Alur kerja itu dijalankan sengaja lewat
  `workflow_dispatch`, plus sapuan mingguan sebagai jaring pengaman `main`, dan **hanya meng-commit
  bila ada temuan**. Ia sengaja **tidak** dipicu `pull_request`: dibuktikan di PR #37 bahwa commit
  bot ke cabang PR membuat GitHub menahan rangkaian run untuk commit itu di `action_required`
  (aktor `github-actions[bot]` bukan kolaborator), sehingga commit perbaikannya justru tidak pernah
  tervalidasi lint/unit/build — melanggar prinsip "setiap commit yang digabung sudah lulus CI".
  Pemicu itu baru bersih dengan token ber-aktor kolaborator (PAT/GitHub App), yang sengaja tidak
  disimpan di repo ini. Pembagiannya: `ci.yml` **mencegah**, alur ini **memperbaiki**. Batas yang
  diketahui (dinyatakan di komentar alur kerja): commit hasil perbaikan dibuat dengan
  `GITHUB_TOKEN`, dan `push` yang dipicu `GITHUB_TOKEN` tidak memunculkan alur kerja baru —
  sehingga commit itu tidak divalidasi `ci.yml`. Diterima karena alat ini hanya menyentuh spasi dan
  baris baru sehingga secara rancangan tidak dapat mengubah perilaku. Alat ini sengaja **tidak**
  menyentuh indentasi, panjang baris, urutan impor, atau isi teks keagamaan.

### Diperbaiki
- **Rilis kini benar-benar bertanda tangan, dan langkah verifikasinya benar-benar berjalan**:
  langkah *"Verifikasi tanda tangan (bukan debug)"* di `release.yml` **tidak pernah sekali pun
  berjalan** — ia terlewat selama `KEYSTORE_BASE64` kosong, jadi cacatnya tersembunyi sampai
  keystore tersedia. Begitu terpasang, ia gagal dengan `Unsupported command:
  .../build-tools/35.0.0/apksigner`: `"$ANDROID_HOME"/build-tools/*/apksigner` cocok ke **lebih
  dari satu** versi build-tools di runner, dan glob yang meleset ke banyak berkas dipecah shell
  menjadi perintah + argumen, sehingga berkas kedua diperlakukan sebagai nama subperintah. Kini
  satu apksigner dipilih secara pasti (`sort -V | tail -1`). Sekaligus langkah itu dibuat menepati
  namanya: dahulu ia hanya **mencetak** sertifikat tanpa menolak apa pun, sehingga APK bertanda
  tangan debug akan lolos dengan tenang. Sekarang ia menghitung sidik jari SHA-256 sertifikat
  penanda tangan APK dan membandingkannya dengan keystore yang barusan didekode dari secret —
  membuktikan rantai **secret → keystore → APK** utuh, bukan mengasumsikannya. Dijaga
  `AlurKerjaRilisDanAutofixTest` (`apksignerDipilihTunggalBukanLewatGlob`,
  `verifikasiTandaTanganMembandingkanSidikJariKeystore`).
- **Brankas keystore rilis punya aturan tertulis, bukan sekadar kebiasaan**: repositori ini
  **publik** dan keystore rilis adalah identitas aplikasi — siapa pun yang memegangnya dapat
  menerbitkan pembaruan yang dipasang Android sebagai lanjutan resmi aplikasi ini. `.gitignore`
  hanya menutup bentuk **telanjang** (`*.jks`, `*.keystore`, `keystore.properties`) dan tidak
  pernah menyebut arsip kemasannya, padahal justru arsip itulah yang berpindah antar-mesin; satu
  `git add -A` di folder yang memuat salinannya sudah cukup untuk membocorkannya secara permanen,
  sebab riwayat git publik tidak bisa ditarik kembali. Keputusan pemilik proyek kini dinyatakan
  terbuka: arsip **terenkripsi** (`key-sign-apk.zip` + lapisan `key-sign-apk.zip.enc`) ikut
  dilacak agar proyek dapat dipulihkan utuh, sedangkan sandinya hanya hidup di GitHub Secrets dan
  di penyimpanan pemilik. Dijaga `BrankasKeystoreAmanTest`, yang tidak berhenti pada nama berkas:
  ia membaca *general purpose bit flag* entri zip untuk membuktikan arsipnya **benar-benar**
  terenkripsi (nama yang berbunyi "zip terenkripsi" tidak membuktikan apa pun — `zip -P` bisa lupa
  dipakai), menolak lapisan `.enc` yang ternyata masih arsip biasa, dan menyapu seluruh repo untuk
  memastikan tidak ada keystore telanjang yang terselip — termasuk di `assets/`, yang ikut
  dibundel ke APK sehingga bocor ke setiap pemasangan.
- **Rujukan sholat ghaib kini tinggal di bundelnya, dan daftar sumber di layar Tentang tidak lagi
  kehilangan NU Online**: layar Ghaib mengetik sendiri kalimat *"Rujukan tata cara: imbauan Kemenag;
  syarat & kritik sanad: NU Online"* (`GhaibScreen.CATATAN_DALIL`), sementara
  `sholat_ghaib.json#sumber_tambahan` hanya mencantumkan `kemenag.go.id` dan
  `sunnah.com/muslim:394` — **NU Online tak pernah tercatat di bundel**. Layar Tentang membangun
  daftar sumbernya dari seluruh nilai bersumber pada berkas konten dan menjanjikan daftar itu memuat
  *setiap* domain yang dirujuk ("tidak dapat bertambah diam-diam"); karena rujukan NU Online hanya
  hidup sebagai teks di kode, domain itu justru **hilang** dari daftar — janji yang bocor ke arah
  sebaliknya. Kalimatnya kini tinggal di `sholat_ghaib.json#catatan_rujukan`, `sumber_tambahan`-nya
  mencantumkan `nu.or.id`, dan layar Ghaib membacanya lewat `SholatKhusus.catatanRujukan` alih-alih
  mengetiknya; perangkaian "dalil disambung rujukan modulnya" tinggal satu tempat di
  `TampilanSholatKhusus.dalil(teks, catatanRujukan)` untuk kedua layar mayit, sehingga berkas
  Jenazah yang kelak menambah catatan serupa tak perlu mengubah layarnya. Dijaga
  `AtribusiRujukanGhaibTest` — `kalimatRujukanTinggalDiBundelGhaib`,
  `domainYangDisebutRujukanTercatatDiSumberTambahan`, `nuOnlineDikenaliLayarTentang`,
  `jenazahTidakMenyalinCatatanRujukanGhaib`, `repoMembacaCatatanRujukanDariBundel`,
  `layarGhaibMenampilkanRujukanDariBundel`, dan `perangkaianDalilDanRujukanSatuAturan`.
- **Catatan mazhab iqomah kini tinggal di bagiannya sendiri, dan yang tampil adalah ejaan lengkap**:
  `adzan.json` memuat keterangan *"susunan iqomah dapat berbeda menurut mazhab/tradisi"* **dua kali**
  — di tingkat modul (*"…; perbedaan dicatat apa adanya"*) dan di dalam bagian `iqomah` (*"… (mis.
  jumlah lafaz). Perbedaan dicatat apa adanya"*). Yang dibaca `iqomahCatatan()` adalah salinan
  tingkat modul, sehingga salinan di dalam `iqomah` tak pernah tampil; jadi yang terlihat di layar
  Iqomah bukan sekadar salinan yang lebih pendek, melainkan salinan yang **kehilangan contoh** yang
  menjelaskan apa yang berbeda antar mazhab. Keterangan itu kini dibaca dari bagiannya sendiri
  (`adzan.json#iqomah#catatan_mazhab`), mengikuti konvensi berkasnya yang sudah menaruh
  `catatan_subuh` di dalam bagian `adzan`; salinan tingkat modul dihapus. Dijaga
  `AtribusiLafazAdzanTest` — `catatanPerBagianTinggalDiBagiannya` (kedua arah perpindahan),
  `catatanMazhabIqomahMenyebutContohPerbedaan` (kelengkapan ejaan), dan
  `repoMembacaCatatanMazhabIqomahDariBagiannya` (jalur pembacaannya). Uji tampilnya ikut diperketat:
  ia dahulu hanya mencari `repo.iqomahCatatan()`, yang tetap ada di dalam cabang yang dimatikan
  (`if (false)`), sehingga kini **syarat** tampilnya yang diperiksa.
- **`edisi` tingkat modul Tahlil kini punya satu rumah, dan ejaan yang tampil adalah yang lengkap**:
  keterangan provenans *edisi* hidup **dua kali** di bundel — `tahlil.json` (*"Susunan lazim
  Indonesia; bacaan Qur'an Kemenag 2019, doa/dzikir sunnah.com"*) dan `tahlil_full.json` (*"… bacaan
  Qur'an memakai MSI LPMQ Kemenag + terjemah Kemenag edisi 2019 …"*). Yang dibaca kode hanya
  `tahlil.json`, karena keterangan itulah yang menjadi sumber cadangan tiap susunan di
  `tahlilSusunan()` dan tampil sebagai baris *"Sumber: …"* di layar Tahlil; salinan di
  `tahlil_full.json` tak pernah terbaca sehingga memperbaruinya tak mengubah layar apa pun.
  Akibatnya bukan sekadar salinan mati: ejaan yang **dibaca** justru yang lebih pendek, sehingga
  layar menyebut asal bacaan Qur'annya sebagai *"Kemenag 2019"* saja sementara sumbernya sendiri
  mencatat *Mushaf Standar Indonesia (MSI) LPMQ Kemenag* dan *terjemah Kemenag edisi 2019*. Ejaan
  yang lebih lengkap kini pindah ke `tahlil.json` (berkas yang dibaca) dan salinannya di
  `tahlil_full.json` dihapus — satu keterangan, satu rumah. Dijaga
  `AtribusiSusunanTahlilTest` — `edisiModulTinggalDiSatuBerkasTahlil` (faktanya) dan
  `edisiModulMenyebutMsiLpmqDanEdisiTerjemah` (kelengkapan ejaannya). Penjaga lama
  `repoMembacaSumberSusunanDenganCadanganEdisiModul` ikut dipersempit: ia dahulu hanya mencari
  `optString("edisi"`, pola yang juga muncul di `panduanBersuci()` (wudhu), sehingga tetap hijau
  meski pembacaan `edisi` di `tahlilSusunan()` diganti nilai kosong — mutasi `E` pada
  `mutate64.py` membuktikannya, dan pola utuh `val edisiModul = d.optString("edisi", "")` kini
  menutupnya.
- **Catatan tradisi susunan Tahlil kini punya satu rumah, dan layar Pengaturan ikut membacanya**:
  keterangan *"susunan tahlil dapat berbeda menurut tradisi"* hidup **dua kali** di bundel —
  `tahlil.json` (*"…; bukan satu-satunya versi yang benar"*) dan `tahlil_full.json` (*"… Ini salah
  satu susunan yang lazim di Indonesia, bukan satu-satunya yang benar"*) — sementara kode hanya
  membaca `tahlil.json`, sehingga salinan di `tahlil_full.json` tak pernah tampil dan memperbaruinya
  tak mengubah layar apa pun. Salinan mati itu bahkan sempat menyesatkan: dokumentasi perbaikan ini
  mula-mula mengutip kalimatnya seolah kalimat itu yang ditampilkan. Ejaan yang **lebih lengkap**
  kini pindah ke `tahlil.json` (berkas yang dibaca) dan salinannya dihapus — satu keterangan, satu
  rumah. Pada saat yang sama layar **Pengaturan**, yang sebelumnya mengetik versinya sendiri
  (*"Susunan dapat berbeda menurut tradisi dan rujukan — tidak ada susunan yang diklaim paling
  benar"*), kini memakai `repo.tahlilCatatanTradisi()` yang sama dengan layar Tahlil: satu
  keterangan itu tadinya punya tiga ejaan, dan memperbarui kalimat di berkasnya hanya mengubah dua
  di antaranya. Dijaga `AtribusiModulTest` — `catatanTradisiTinggalDiSatuBerkasTahlil` (faktanya
  tidak boleh punya salinan kedua), `catatanTradisiMenyebutSusunanIniLazimDiIndonesia` (ejaan yang
  lebih lengkap benar-benar yang tersisa), dan `layarPengaturanMembacaCatatanTradisiDariBundel`
  (layar Pengaturan membacanya, dan tidak lagi memuat salinan lamanya). Uji terakhir membaca
  layarnya **tanpa komentar** — KDoc di layar itu mengutip kalimat lama, dan kutipan itu akan
  memuaskan penjaganya seolah salinannya masih hidup.
- **Judul bagian layar Wudhu kini dibaca dari bundel, bukan diketik di layar**: `wudhu.json`
  mencantumkan `wudhu.judul` dan `tayamum.judul`, tetapi `WudhuScreen` mengetik kedua headingnya
  sendiri — dan salinannya sudah menyimpang. Judul tayamum di berkas berbunyi *"Tata cara tayamum
  (pengganti wudhu saat tidak ada air / sakit)"*, sedangkan layar hanya menampilkan *"Tata cara
  tayamum"*; keterangan di dalam tanda kurung itulah yang menjawab kapan bagian itu dipakai, dan
  pengguna tidak pernah melihatnya. Karena salinannya di kode, mengubah judul di berkasnya pun tak
  mengubah layar sama sekali. Kedua judul kini sampai lewat `PanduanBersuci.judulWudhu` /
  `judulTayamum`, dengan cadangan teks di layar hanya sebagai jaring pengaman bila berkasnya
  kehilangan judulnya — persis pola yang sudah dipakai provenans `edisi` pada layar yang sama.
  Dijaga `JudulBagianBersuciTest`, yang juga menolak argumen judul `LangkahBagian` berupa literal
  dan menuntut keterangan *"pengganti wudhu"* benar-benar ada di berkasnya.
- **Label dan rujukan layar sholat mayit kini dibaca dari bundel, bukan diketik di layar**: tiga
  fakta yang berkasnya sudah mencatat dipaksakan ulang sebagai literal di kode, masing-masing
  dengan salinan yang menyimpang. **Pertama**, `sholat_ghaib.json` dan `sholat_jenazah.json`
  memuat `tanpa_ruku_sujud: true` yang tak pernah dibaca — judul layar selalu menambahkan
  ", tanpa ruku/sujud" apa pun isi berkasnya, sehingga modul sholat khusus yang **dengan**
  ruku/sujud akan tetap dijuduli begitu. **Kedua**, `hukum` (`fardhu_kifayah`) juga tak pernah
  dibaca: layar Ghaib mengetik sendiri *"— fardhu kifayah"* di judul langkah pertamanya, padahal
  kartu bacaan takbir 1 sudah menampilkan `sumber` bundelnya yang lengkap. Ketiganya kini satu
  tempat: `TampilanSholatKhusus.judul(nama, takbir, tanpaRukuSujud)` mengikuti bendera berkasnya,
  `TampilanSholatKhusus.hukum(kode)` memetakan kode bundel ke labelnya, dan judul takbir 1 tak lagi
  mengutip hadisnya sendiri — kartu di bawahnya sudah menampilkan kutipan yang bersumber lengkap
  (*"HR Bukhari 756, Muslim 394 (la sholata liman lam yaqra bi fatihatil kitab) — sunnah.com"*),
  sehingga layar tak lagi memuat **dua** kutipan berbeda untuk bacaan yang sama. Dijaga
  `TampilanSholatKhususSatuTempatTest`, yang juga memaku bahwa `langkah` di bundel sepanjang
  urutan takbir bersama.
- **Gate higiene komentar Kotlin berhenti menuduh berkas yang sebenarnya bersih**:
  `check_kotlin_lex.py` melewati literal string mentah dengan berhenti pada tiga kutipan
  **pertama** yang ditemukannya. Bentuk yang dipakai delapan berkas uji —
  `Regex("""[^"]+"""").…trim('"')` — berakhir dengan kutip, jadi penutupnya adalah tiga kutipan
  **terakhir** dari rentetan di ujungnya; sisa kutipan itu terbaca sebagai awal literal biasa,
  apostrof di dalam kode sesudahnya (mis. `ta'awudz` di dalam sebuah KDoc) membuka literal
  karakter palsu yang menelan `/*` berikutnya, dan gate melaporkan `*/` tanpa pembuka pada berkas
  yang tidak cacat. Pemindainya kini mengikuti aturan Kotlin, dan `--uji-diri` — dijalankan CI
  bersama pemindaian biasa — memeriksanya terhadap lima kasus: tiga yang harus lolos (termasuk
  bentuk di atas) dan dua berkas cacat yang harus tetap tertangkap.
- **Provenans modul yang tertulis di bundel kini benar-benar tampil — dan layar tak lagi menyatakan
  lebih daripada sumbernya**: `SOURCES.md` §6 mencatat `edisi` dan `catatan_mazhab` sebagai
  satu-satunya metadata provenans yang **tidak** diperiksa gerbang konten, sehingga kelengkapannya
  hanya terjaga bila kode membacanya. Ternyata tidak: dua di antaranya ditulis di bundel, lalu tak
  pernah sampai ke layar, dan layar mencetak parafrase yang menyimpang sebagai gantinya.
  `sholat_daftar.json#catatan_mazhab` menyatakan qunut Subuh termasuk ketentuan yang *"memiliki
  perbedaan pendapat"*, sedangkan layar rincian langkah sholat menulis *"Indonesia umumnya Syafi'i
  (qunut Subuh sunnah)"* — menyatakan sebagai mapan hal yang sumbernya sendiri catat sebagai
  diperselisihkan. `wudhu.json#edisi` menyebut kerangka *"wudhu & tayamum … Fasolatan/Ngaji
  Fasolatan"*, sedangkan layar Wudhu menulis parafrase yang lebih pendek dan menghilangkan tayamum
  serta "Ngaji Fasolatan". Keduanya kini dibaca lewat `ContentRepo.sholatCatatanMazhab()` dan
  `PanduanBersuci.edisi` lalu ditampilkan apa adanya, dan `AtribusiModulTest` menolak layar yang
  kembali mengarang versinya sendiri.
- **Nomor urut lafaz iqomah kini satu aturan — lafaz yang sama tak lagi tersimpan dengan dua id**:
  lafaz iqomah diberi id kartu dari nomor urutnya (`iqomah:1`, `iqomah:2`, …) karena beberapa
  lafaznya memang berulang dan id yang diambil dari teks Arab membuat favorit satu lafaz menandai
  lafaz lain. Tetapi nomor urut itu dihitung di **dua** tempat dengan dua hasil: layar Iqomah
  memakai `i + 1` sedangkan indeks pencarian memakai indeks mentah `i`. Lafaz yang sama karena itu
  tersimpan sebagai `iqomah:1` di kartunya dan `iqomah:0` di dokumen pencariannya — pengguna yang
  menandai lafaz pertama sebagai favorit lalu menemukannya lewat pencarian melihat dua bacaan
  berbeda untuk lafaz yang sama, tanpa satu pun pesan galat. Aturannya kini tinggal di
  `JenisBacaan.idLafazIqomah` (bernomor urut mulai 1), dipakai kedua tempat, dan
  `JenisBacaanSatuTempatTest` menolak tempat pemakaian mana pun yang menyusun id iqomah sendiri.
- **Jatah tampil daftar riwayat memakai batas bersama, bukan angka di layar**: penjaga
  `BatasRiwayatSatuTempatTest` dahulu hanya menangkap batas **baca** yang dieja
  (`recentHistory(<angka>)`), sehingga jatah **tampil** yang ditulis sendiri lolos. Sudah terjadi:
  Pencarian memotong daftar "pencarian terbaru" dengan `take(10)` sementara
  `BatasRiwayat.DITAMPILKAN` menyatakan `12`, jadi layar itu menampilkan jumlah baris yang berbeda
  dari daftar riwayat lain — daftar yang lebih pendek dari yang seharusnya, tanpa satu pun pesan
  galat. Penjaganya kini juga menolak `take(<angka>)` di layar-layar daftar riwayat.
- **Satu lafaz, satu bacaan — lafaz yang sama tidak lagi diterjemahkan berbeda di dua berkas**:
  bundel konten sengaja tidak menyatukan lafaz yang dipakai berulang, supaya tiap modul dapat
  diperbarui sendiri. Harga dari kemandirian itu adalah salinan, dan salinan yang tak dibandingkan
  pasti menyimpang. **Sudah terjadi**: doa untuk mayit ditulis dua kali — `sholat_mayit.json`
  `bacaan[0]` dan `tahlil_full.json` `bagian[13]`, keduanya ber-`id` `doa_mayit` dan bersumber sama
  (HR Muslim — sunnah.com), dengan lafaz Arab yang identik sampai harakatnya — tetapi terjemahan
  Indonesianya berbeda satu klausa: *"…, rahmatilah dia, …"* di satu berkas dan *"…, berilah dia
  rahmat, …"* di berkas lain. Pengguna membaca doa yang sama di dua layar dan mendapat dua kalimat
  yang tidak persis sama, tanpa satu pun pesan galat. Lebih lebar lagi, `adzan.json` menulis **enam
  lafaz adzan dua kali** — sekali di `adzan.daftar` dan sekali lagi di `iqomah.daftar`, hanya
  berbeda jumlah ulangan — dan keduanya tampil di layar Adzan; sampai hari ini sejalan, tetapi tak
  ada apa pun yang menjaganya. Kedua terjemahan doa mayit kini sejalan (ejaan yang dipakai adalah
  milik modul sholat mayit, karena klausanya memetakan satu-satu ke lafaz Arabnya:
  *ighfir* / *irham* / *'aafi* / *wa'fu*), aturannya tinggal di satu tempat
  (`LafazSama.penyimpangan`, murni tanpa Android), dan `LafazSamaSatuTerjemahanTest` menuntut
  **setiap** lafaz yang muncul di lebih dari satu tempat dibaca dan diterjemahkan dengan kata yang
  sama — salinan baru yang menyimpang tertangkap tanpa perlu didaftar di uji. Aturannya sengaja
  **tidak** disalin ke `tools/validate_content.py` yang memeriksa berkas yang sama: gate itu
  membaca *konstanta* dari Kotlin, bukan logika, sehingga menaruh pemeriksaan ini di sana berarti
  menulis ulang logikanya — persis kekeliruan yang sedang ditutup. Dibuktikan `mutate57.py`:
  **10/10 mutasi tertangkap**, berkas tidak ada yang tertinggal dalam keadaan termutasi.
- **Mode baca dari jauh kini menaikkan ukuran Arab di semua layar yang punya mode itu**: aturan
  `UkuranBacaan.arabBacaJauh` (mode layar penuh, mode fokus, atau mode jamaah menaikkan ukuran Arab
  `+ 8` sp sampai batas `44f`) sudah tinggal di satu tempat dan dijaga agar tak ada layar
  menuliskannya kembali — tetapi **pemakaiannya** tidak dijaga, dan tiga layar yang jelas punya mode
  itu tidak pernah memanggilnya: mode fokus Yasin, layar penuh Dzikir, dan layar penuh Tahlil sendiri
  (Tahlil hanya menaikkannya di mode jamaah). Ketiganya menyembunyikan bilah bawah dan meminta bacaan
  dibaca dari jauh, tetapi teks Arabnya tetap seukuran bacaan biasa — sedangkan di layar Ghaib,
  Jenazah, Iqomah, dan mode jamaah Tahlil teksnya membesar. Pengguna yang menekan "Layar penuh" di
  Yasin atau Dzikir karena itu tidak mendapat apa yang ia dapat di layar lain, tanpa satu pun pesan
  galat. Ketiga layar kini menyalurkan ukurannya lewat aturan bersama (`TahlilScreen` menyatukan
  kedua modenya lebih dahulu lewat `val bacaJauh = jamaah || fullscreen`), dan
  `UkuranBacaanModeBacaTest` menjaga agar setiap layar bermode baca jarak jauh tetap memanggilnya —
  layarnya **ditemukan dari sumber** (`FullscreenEffect(...)` yang juga menampilkan `BacaanCard(`/
  `ArabText(`), bukan didaftar di uji, sehingga layar baru ikut terjaga; kompas Kiblat yang juga
  bermode layar penuh tetapi tak menampilkan teks Arab sengaja tidak dituntut.
- **Bentuk berkas cadangan tinggal di satu tempat, dan pemulihan tak menghapus bagian yang tak ada
  di berkasnya**: berkas cadangan punya dua sisi yang tak pernah bertemu — penulis
  (`SettingsScreen` + `RoomUserDataRepository.exportJson`) dan pembaca (`restoreJson` + layar
  Pengaturan lagi) — dan keduanya mengeja **enam belas** nama kunci JSON secara terpisah
  (`"userData"`, `"favorites"`, `"createdAt"`, …), tanpa satu pun pemeriksaan. Bedanya sunyi, dan
  akibatnya lebih besar daripada kehilangan satu pengaturan: `restoreJson` mengosongkan keempat
  tabel **lebih dahulu**, baru mengisi ulang dari berkas, sehingga satu nama kunci yang meleset
  berakhir dengan seluruh favorit, bookmark, riwayat, dan progres terhapus, nol baris dimasukkan,
  dan tak satu pun pesan galat — pengguna menekan "Pulihkan" dan kehilangan seluruh datanya,
  termasuk data yang tidak diminta diganti. Bentuknya kini tinggal di `FormatCadangan`, dan
  pemulihan hanya menyentuh bagian yang **benar-benar ada** di berkas: berkas yang memuat
  preferensi tanpa `userData` — atau versi lain, atau berkas separuh — tak lagi mengosongkan apa
  pun. Dijaga `FormatCadanganSatuTempatTest` (penulis dan pembaca harus memakai kunci yang sama
  **beserta jumlah kemunculannya**, tiap pengosongan harus membaca lariknya lebih dahulu dan
  bergantung pada keberadaannya, dan tak ada kunci yang dieja kembali di tempat pemakaian), dengan
  uji instrumented `UserDataPersistenceTest` membuktikan berkas sebagian tak menghapus bagian lain.
  Nama keempat larik yang kebetulan sama dengan nama tabel Room sengaja **tidak** disatukan: nama
  tabel adalah urusan skema penyimpanan, nama kunci adalah urusan berkas yang keluar dari aplikasi.
- **Jumlah riwayat di beranda bukan jumlah riwayat, dan batas daftar riwayat kini satu rumah**:
  kartu ringkasan beranda menulis *"Favorit: 12 • Riwayat: 50"*, tetapi kedua angka di baris yang
  sama itu dihitung dengan cara berbeda — favorit dari daftar **penuh** (`favorites()`), sedangkan
  riwayat dari `recentHistory(50).size`, yaitu ukuran daftar yang sudah **dipotong** jatah bacanya.
  Pengguna dengan lebih dari 50 riwayat diberi tahu "Riwayat: 50", sementara layar "Manajemen data
  offline" menyebut angka yang sebenarnya karena membacanya dari `ringkasan()` (`COUNT(*)`): satu
  fakta, dua jawaban, tanpa satu pun pesan galat. Beranda kini memakai `jumlahRiwayat()` — `COUNT(*)`
  sebagai aliran — sehingga angkanya benar **dan** ikut berubah saat riwayat bertambah. Angka
  batasnya sendiri tak lagi dieja di tempat pemakaian: `recentHistory(50)` di beranda dan Pencarian,
  `recentHistory(60)` di Favorit, lalu jatah tampil dipotong `20` di ViewModel Favorit dan `12` lagi
  di layarnya — hubungan "baca longgar → saring → potong" tak terlihat dari mana pun, dan
  membalikkannya tidak berbunyi apa pun. Semuanya kini tinggal di `BatasRiwayat` (`DIBACA_DAFTAR`,
  `DIBACA_RINGKAS`, `DITAMPILKAN`), dengan hubungan antarangka itu dipaku sebagai aturan. Bawaan
  `recentHistory(limit = 50)` yang **tak satu pun** pemanggil pakai ikut dihapus, supaya tak ada lagi
  kebijakan yang tampak berlaku padahal bukan. Dijaga `BatasRiwayatSatuTempatTest`; uji instrumented
  `UserDataPersistenceTest` membuktikan `jumlahRiwayat()` menghitung seluruh riwayat sementara daftar
  terbaru tetap dipotong jatah bacanya.
- **Cadangan teks bacaan tinggal di satu tempat**: bacaan pada bundel konten boleh menunjuk teksnya
  ke entri lain (`rujukanFile`, mis. `surah_001.json#1`), dan rujukan itu boleh gagal — berkasnya
  hilang, id-nya berganti, atau bundelnya lebih tua daripada kodenya.
  `ContentRepo.resolveArabLatinTerjemah` mengembalikan teks **kosong** untuk rujukan yang tak dapat
  ditelusuri, bukan melempar, sehingga tiap layar harus tahu apa yang ditampilkan bila rujukannya
  kosong: teks milik entri itu sendiri. Aturan cadangan itu dulu hidup di **lima** tempat — dua
  layar sholat mayit (Ghaib, Jenazah) memanggil salinannya lewat `TampilanSholatKhusus.teksBacaan`,
  sementara layar Panduan Sholat, rincian langkah sholat, dan layar Tahlil masing-masing mengeja
  `Triple(it.first.ifBlank { b.arab }, …)` sendiri. Kelimanya hari ini menghasilkan hal yang sama —
  dan justru itulah yang membuatnya berbahaya: satu perubahan aturan (mis. ikut memangkas spasi,
  atau memakai judul entri sebagai cadangan) yang dikenakan pada satu salinan saja tidak berbunyi
  apa pun, dan pengguna membaca teks yang berbeda dari layar yang menampilkan entri yang sama.
  Aturannya kini satu rumah, `core/data/TeksBacaan`, dengan dua bentuk entri (`Bacaan` dan
  `TahlilItem`) dan ketiga medan dipilih **sendiri-sendiri** — sebab satu rujukan boleh memuat
  Arabnya tetapi tidak terjemahannya, dan memilih ketiganya sekaligus akan membuang terjemahan entri
  yang justru ada. Dijaga `TeksBacaanSatuTempatTest`, yang memaku aturannya sekaligus menuntut
  kelima layar memakainya dan tak satu pun mengeja `ifBlank { … .arab|latin|terjemahan }` kembali;
  penjaga lama `TampilanSholatKhususSatuTempatTest` kini menyebut rumah barunya, bukan lagi
  `teksBacaan` yang sudah tidak ada.
- **Hitung mundur *"Berikutnya: …"* tinggal di satu tempat**: jeda ke waktu sholat berikutnya
  dahulu **dieja tiap layar sendiri-sendiri** meski waktu berikutnya sudah lama datang dari satu
  tempat (`JadwalHariIni.berikutnya`). Beranda menulis `$sisaMenit / 60` lalu `j` dan
  `$sisaMenit % 60` lalu `m lagi` (`2j 15m lagi`); layar Jadwal menulis pembagian yang sama dengan
  satuan `jam` dan `mnt` (`dalam 2 jam 15 mnt`) — dua pembagian yang sama, dua tulisan yang berbeda
  untuk satu jeda. Keduanya juga **selalu menyebut jamnya**, sehingga jeda sepuluh menit terbaca
  *"0 jam 10 mnt"*: jam yang tidak ada, disebut. Ejaannya kini satu, `FormatWaktu.durasiJamMenit`,
  yang memilih satuannya menurut nilainya — jamnya hilang bila nol, menitnya hilang bila pas,
  `kurang dari 1 mnt` bila jedanya nol — seperti orang mengucapkannya. Aritmetika menit dindingnya
  juga kembali ke aturan bersama: `HomeScreen` dan `JadwalViewModel.recompute` menulis
  `h * 60 + m` sendiri, padahal penjadwal pengingat sudah memakai `PrayerCalc.menitHari`; salinan
  itu dapat menyimpang tanpa satu pun pesan galat, dan yang dipertaruhkan bukan kerapian — jam yang
  dihitung layar harus sama dengan jam yang dijadwalkan. Yang paling sunyi: `JadwalViewModel` mengisi
  `nowMin` **hanya saat layar dimuat** (`recompute`), sehingga baris *"Berikutnya: …"* membeku pada
  menit pengguna membuka layar sementara hitung mundur beranda berdetak tiap detik — dua perilaku
  untuk satu baris yang sama. Kini `JadwalViewModel` punya detak jam sendiri (`detak()`) yang
  menyegarkan `nowMin` tiap detik lewat `delay(1_000)` dan menghitung ulang jadwalnya saat tanggal
  berganti, dan `recompute` menulis lewat `update` agar detak itu tidak menimpa pilihan kota yang
  dibaca sebelum pengguna memilihnya. Dijaga `HitungMundurBerikutnyaSatuTempatTest` (ejaan, pemakaian
  oleh kedua layar, dan detak jamnya) dan `MenitHariSatuTempatTest.layarMemakaiMenitHariBersama`
  (tak ada `h * 60 + m` yang dieja sendiri di luar `PrayerCalc.menitHari`).
- **"Tampil Latin" dan "Tampil terjemahan" berlaku di setiap layar bacaan**: ketiga kunci
  `SHOW_ARAB`/`SHOW_LATIN`/`SHOW_TRANS` menjawab satu pertanyaan yang sama — bagian mana dari
  bacaan yang ditampilkan — tetapi hanya `showArab` yang dihormati semua layar. Tujuh layar
  (Sholat, SholatDetail, Ghaib, Jenazah, Adzan, Iqomah, Doa adzan) menuliskan `true` langsung di
  setiap pemanggilan `BacaanCard`, sementara Yasin, Tahlil, dan Dzikir membacanya dari preferensi.
  Akibatnya pengguna yang mematikan "Tampil terjemahan" di Pengaturan **masih membaca terjemahan**
  di ketujuh layar itu — dan di sana tombolnya pun tak pernah muncul di "Pengaturan bacaan", sebab
  `BacaanSettingsSheet` menerima keduanya sebagai parameter **opsional** dengan alasan "layar yang
  tak punya bacaan Latin/terjemahan tidak menampilkan chip yang tak berefek"; alasan itu keliru,
  ketujuh layar itu memang menampilkan keduanya. Kini ketujuh layar memegang `showLatin`/`showTrans`
  sebagai keadaan yang dimuat dari `Store.SHOW_LATIN`/`SHOW_TRANS` (bawaan
  `BawaanPreferensi.TAMPIL_LATIN`/`TAMPIL_TERJEMAHAN`), mengopernya ke setiap `BacaanCard`, dan
  menyediakan sakelarnya di sheet — bentuk opsionalnya dihapus sehingga layar tak punya cara lagi
  menghilangkannya tanpa jejak. Dijaga `ReadingDisplayPrefsTest`, yang kini memaku aturan yang sama
  untuk ketiga kunci sekaligus (termasuk bentuk **wajib** parameter sheet, dan jumlah pemanggilan
  yang harus ditemukan agar penjaganya tidak hijau tanpa memeriksa apa pun). Satu jalur pelanggaran
  lolos dari pencarian pemanggilan dan baru ketahuan di runner: layar Doa Setelah Adzan merender
  kartunya lewat fungsi pembantu `KartuDoa`, dan fungsi itu menerima `showArab` saja — pemanggilan
  `BacaanCard` di dalamnya tetap memuat `showLatin`/`showTrans`, jadi penjaganya hijau, tetapi
  nama-nama itu di luar jangkauan dan layarnya gagal dikompilasi. Parameter fungsi pembantu karena
  itu ikut dipaku: fungsi di layar fitur yang menerima `showArab: Boolean` harus menerima
  `showLatin: Boolean` dan `showTrans: Boolean` juga.
- **Rentang volume suara adzan punya satu rumah**: rentangnya dahulu tidak dinyatakan di mana pun —
  ia hidup sebagai `coerceIn(0f, 1f)` yang ditulis **tiga kali**, sekali di `AdzanPlayer.playOnce`
  dan dua kali di `AdzanPreview` (`play` dan `setVolume`), sementara slider di layar Adzan bahkan
  tidak punya `valueRange` sehingga batas yang dapat dipilih pengguna hanya **kebetulan** cocok
  dengan bawaan Compose. Yang membuatnya berbahaya bukan panjangnya, melainkan **jalur baca yang
  tidak menjepit sama sekali**: `Store.ADZAN_VOL` dibaca mentah oleh layar Adzan dan oleh pekerja
  latar. Selama nilainya selalu datang dari slider, ketiga salinan itu tampak sepakat; begitu nilai
  datang dari luar slider — backup yang disunting, atau pemulihan dari versi lain — layar
  menampilkan `"Volume: 500%"` sementara pemutarnya membunyikan 100%, dua angka untuk satu
  pengaturan tanpa satu pun galat yang menyebut sebabnya. Pola ini sama persis dengan rentang jeda
  pra-adzan yang sudah lebih dahulu dipusatkan ke `PengingatAdzan.preMenit`. Kini `VOL_MIN`/
  `VOL_MAKS`/`volume(nilai)` tinggal di `PengingatAdzan`, dan **seluruh** jalur memakainya:
  `AdzanPlayer`, kedua metode `AdzanPreview`, `valueRange` slider, nilai awal layar, serta kedua
  pembacaan nilai tersimpan (layar Adzan dan `ReminderWorker`). Dijaga `VolumeAdzanSatuRentangTest`
  — yang juga memaku bahwa `coerceIn(0f, 1f)` milik **progress bar dan alpha** tidak ikut tertarik
  ke aturan ini, sebab aturannya lain.
- **Nilai awal state preferensi di layar sama dengan bawaannya**: setiap layar memegang pengaturan
  dalam `remember` dan mengisinya dari `store.get(Store.K, BAKU)` di dalam `LaunchedEffect`. Ada
  **dua** nilai yang menjawab pertanyaan yang sama ("apa isi pengaturan ini bagi pengguna yang belum
  menyentuhnya?") — `BAKU`, dan nilai awal `mutableStateOf(...)` yang tampil selama pemuatan belum
  selesai. Empat belas pasangan di tujuh layar menjawabnya dengan **literal**, bukan dengan bawaannya.
  Kerusakannya sunyi berupa kedipan: layar sempat menampilkan pengaturan lain lalu berubah. Dua di
  antaranya sudah pernah menjadi kenyataan: layar Adzan menulis `PrayerCalc.Method.KEMENAG` sebagai
  nilai awal `metode` — tepat hardcode "selalu Kemenag/SIHAT" yang komentar di atasnya sendiri
  menyebut sudah diperbaiki, sehingga layar itu masih sempat berbohong kepada pengguna yang memilih
  metode lain — dan `showArab` ditulis `true` di tujuh layar padahal Pengaturan memakai
  `BawaanPreferensi.TAMPIL_ARAB`, sehingga mengubah konstanta itu menyembunyikan tulisan Arab di
  Pengaturan sementara tujuh layar lain masih sempat menampilkannya. Kini setiap nilai awal diambil
  dari bentuk yang **sama persis** dengan pemuatannya — `BawaanPreferensi.TAMPIL_ARAB`,
  `PengingatAdzan.parseOn(PengingatAdzan.ON_DEFAULT)`, `PrayerCalc.Method.from(JadwalHariIni.METODE_DEFAULT)`,
  `DaftarSuaraAdzan.parse(BawaanPreferensi.DAFTAR_SUARA_ADZAN)`, dan seterusnya. Penjaga
  `NilaiAwalPreferensiTest` menuntut, untuk setiap `var N by remember… { mutableStateOf(AWAL) }` yang
  dimuat dari `store.get(Store.K, BAKU)`, bahwa `AWAL` adalah `BAKU` itu sendiri atau seluruh bentuk
  pemuatannya dengan `store.get(...)` diganti `BAKU`; sisi pemuatan pun dijaga, sehingga bawaan yang
  ditulis ulang sebagai literal di sana (`store.get(Store.SHOW_ARAB, true)`) ikut tertangkap. Nilai
  awal state yang bukan berasal dari `store.get` (state murni tampilan) dan state ViewModel yang
  dibaca lewat `Store.flow` sengaja di luar cakupan, sebab di sana tak ada sepasang pun untuk
  dibandingkan — batas itu dinyatakan di KDoc kelasnya.
- **Daftar izin lokasi tinggal di satu tempat**: layar Kiblat dan Jadwal masing-masing mengetik
  `arrayOf(ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION)` **dua kali** — empat salinan untuk satu
  keputusan. Yang membuat salinan itu berbahaya bukan panjangnya, melainkan pasangannya:
  `LocationProvider.hasPermission` menilai "izin sudah ada" dari daftar yang sama, sementara
  Android 12+ membiarkan pengguna menyetujui **perkiraan saja** (hanya izin kasar). Bila satu layar
  berhenti meminta salah satu izin, layar itu tak pernah lagi dianggap berizin meski pengguna sudah
  menyetujui dialognya — tombol GPS-nya diam, tanpa satu pun pesan galat. Daftarnya kini tinggal di
  `LocationProvider.IZIN` (bentuk `List`, bukan `Array`, supaya tak ada pemanggil yang dapat
  mengubahnya diam-diam) dan diserahkan ke peluncur izin lewat `toTypedArray()`; `hasPermission`
  diturunkan darinya lewat `IZIN.any`. Penjaganya memaku tiga hal sekaligus: daftar itu hanya
  dieja di `LocationProvider.kt`, kedua layar benar-benar memakainya di **kedua** tempat
  permintaannya, dan `AndroidManifest.xml` menyatakan izin lokasi yang sama — `uses-permission`
  yang hilang membuat permintaannya ditolak sistem tanpa suara. Penjaga "satu tempat" itu sengaja
  dibatasi pada izin **lokasi** (`Manifest.permission.ACCESS_*`); izin lain seperti notifikasi
  punya aturannya sendiri.
- **Judul langkah takbir yang sama tinggal di satu tempat**: layar Sholat Ghaib dan Sholat Jenazah
  menyebut takbir 2–4 dengan **judul yang sama persis** — *"Takbir 2 → Sholawat Ibrahimiyah"*,
  *"Takbir 3 → Doa untuk mayit"*, *"Takbir 4 → Doa tambahan"* — tetapi ketiganya diketik di kedua
  layar. Dua salinan berarti satu perbaikan ejaan harus dikenakan dua kali, dan bila hanya satu
  yang dikenai, dua layar menyebut langkah yang sama dengan dua nama berbeda tanpa galat apa pun.
  Ketiganya kini tinggal di `TampilanSholatKhusus.judulTakbirBersama`, dan tiap layar
  menggabungkannya dengan judul yang **benar-benar khas** baginya lewat
  `TampilanSholatKhusus.judulLangkah` — Ghaib menambahkan ta'awudz pada takbir 1 dan arah toleh
  pada salam, Jenazah tidak. Entri khas yang menimpa entri bersama **ditolak**, bukan dibiarkan
  menang diam-diam, supaya perbedaan yang disengaja tetap disengaja. Penjaga lamanya hanya
  membandingkan kedua peta, sehingga satu perubahan yang dikenakan pada **kedua** salinan lolos;
  penjaga barunya memaku cakupan seluruh urutan takbir (satu id tanpa judul menjatuhkan layarnya,
  bukan sekadar menghilangkan kartunya), menolak salinan yang hidup lagi di layar, dan memaku
  ejaan ketiga judul bersama itu.
- **Gerbang kesiapan emulator diukur dengan perintah yang sama dengan pembacanya**: E2E `main`
  `38366620795` merah tanpa menjalankan satu uji pun, dan sebabnya bukan uji yang gagal. Gerbang
  kesiapan menunggu sampai **satu** properti terbaca (`adb shell getprop ro.build.version.sdk`),
  sementara ddmlib — lewat AGP — membaca **seluruh** tabel properti (`adb shell getprop` tanpa
  argumen) dengan batas waktu 2 detik (`PropertyFetcher.GETPROP_TIMEOUT_SEC`). Perintah yang kedua
  jauh lebih berat, jadi gerbangnya bisa lulus sementara pembacaan penuh masih kehabisan waktu:
  lognya melaporkan `API='29'` **dua kali**, lalu AGP tetap berkata *"Unknown API Level"* **dua
  kali** dan melewati perangkat. Kini keduanya memakai satu perintah (`perintah_siap`), dibatasi
  `BATAS_PROPERTI` yang dipaku pada bawaan ddmlib.
  Jalur ulangan pun berhenti menunggu dengan angka tetap (`sleep 15` — lama tunggu yang tak
  berhubungan dengan apa pun yang diperiksa) dan menunggu **bukti**: tiga pembacaan penuh
  berturut-turut yang semuanya selesai dalam batas itu. Sebab sebenarnya kegagalan itu juga
  ditemukan dan ditutup: runner menyediakan `/dev/kvm` tetapi tidak membukanya untuk pengguna
  `runner` (`ProbeKVM: This user doesn't have permissions to use KVM (/dev/kvm)`), dan aksi
  emulator memutuskan lewat `accessSync('/dev/kvm', R_OK | W_OK)` — sehingga ia memaksa
  `-accel off` dan emulator berjalan dengan emulasi perangkat lunak yang begitu lambat sampai
  pembacaan properti kehabisan waktu. Izinnya kini dibuka **sebelum** aksi emulator dipanggil
  (dijaga `|| true`, supaya `/dev/kvm` yang memang tak ada tidak menjatuhkan job). Dijaga
  `SkripE2eSiapPerangkatTest`, yang juga menolak gerbang kembali membaca satu properti, menolak
  batas waktunya dilonggarkan, menolak `sleep 15` di jalur ulangan, dan menuntut izin `/dev/kvm`
  dibuka sebelum aksi emulator.
- **Aritmetika "menit ke hari" tinggal di satu tempat**: angka `1440` diketik telanjang di **tiga**
  berkas — `PrayerCalc.compute` melipat hasil hisab dengannya, `JadwalHariIni.geser`/`berikutnya`
  memutar jam melewati tengah malam dengannya, dan `PrayerScheduler.enqueueNext` menghitung jeda
  pengingat dengannya (`if (d <= 0) d += 1440`, ditulis **dua kali** dalam satu fungsi). Yang
  dipertaruhkan bukan kerapian: jeda itulah yang menentukan **kapan pengingat berbunyi**, sementara
  jam yang sama menentukan **apa yang terbaca pengguna** — satu salah ketik (`1439`, atau lipatan
  yang lupa menangani sisa bagi negatif) membuat pengingat berbunyi pada menit yang tidak sama
  dengan jam di layar, tanpa satu pun pesan galat. Kini angkanya satu (`PrayerCalc.MENIT_SEHARI`),
  lipatannya satu (`PrayerCalc.putaranMenit`), menit dindingnya satu (`PrayerCalc.menitHari`, yang
  juga dipakai `toMinutes`), dan aturan jeda ke kemunculan berikutnya satu
  (`JadwalHariIni.sisaMenit`). Yang terakhir memuat kasus tepi yang dahulu tak terdokumentasi: jam
  yang **tepat** sekarang dibulatkan ke **depan**, bukan menjadi jeda nol — pekerja pengingat
  menjadwalkan ulang dirinya sesudah berbunyi, sehingga jeda nol berarti pengingat yang berbunyi
  berulang tanpa henti. Jeda pra-adzan kini dihitung dari **jam yang ditampilkan layar**
  (`JadwalHariIni.geser(jam, -preMin)`) alih-alih dari `delta - preMin` yang ditulis ulang
  penjadwal. Dijaga `MenitHariSatuTempatTest`, yang juga menolak `1440` diketik di berkas lain.
- **Ejaan angka waktu tinggal di satu tempat**: format `"%02d:%02d"` ditulis ulang di **tiga**
  berkas — `PrayerCalc.compute` saat menyusun waktu sholat, `JadwalHariIni.geser` saat menggesernya,
  dan layar Iqomah saat menghitung mundur — sehingga tak ada satu pun tempat yang tahu ejaan mana
  yang benar. Dua yang pertama menghasilkan **jam** yang sama, jadi salinan yang menyimpang membuat
  jam yang dihitung dan jam yang digeser disebut dengan tulisan berbeda (mis. `%d:%02d` menjadikan
  "05:07" terbaca "5:07" hanya di satu layar). Yang ketiga menghasilkan **durasi**, sehingga
  menyalin ejaannya begitu saja menyembunyikan bahwa angkanya berarti lain: "01:30" pada hitungan
  mundur iqomah adalah satu menit tiga puluh detik, bukan pukul satu lewat tiga puluh menit. Ejaannya
  kini satu di `FormatWaktu` — `pasanganAngka` satu-satunya format string, `jamMenit` untuk jam
  (kebalikan `PrayerCalc.toMinutes`, sengaja **tidak** melipat melewati tengah malam karena lipatan
  adalah urusan pemanggil), dan `menitDetik` untuk durasi yang **sengaja bernama beda** supaya kedua
  makna tak pernah tertukar tanpa ketahuan. Dijaga `FormatWaktuSatuTempatTest`, yang juga menolak
  format string waktu ditulis di berkas lain.
- **Aturan teks dua layar sholat mayit tinggal di satu tempat**: layar Sholat Ghaib dan Sholat
  Jenazah menampilkan **medan yang sama** dari berkas kontennya (`sholat_ghaib.json` /
  `sholat_jenazah.json`) — judul, jumlah takbir, syarat, dalil, catatan mazhab, niat, dan langkah
  takbir — tetapi tiap layar merangkainya sendiri, dan salinannya sudah menyimpang **tanpa satu pun
  perbedaan tercatat sebagai pilihan**: syarat yang sama dipisah `"; "` di Ghaib tetapi `", "` lalu
  diberi titik di Jenazah, sehingga satu daftar tampak seperti dua aturan berbeda; dalil yang
  dimuat `sholat_jenazah.json` **tak pernah tampil** di layarnya, padahal Ghaib menampilkan medan
  yang sama — konten yang ditulis, divalidasi gerbang konten, lalu tak sampai ke pengguna; judul
  layar menyebut *"tanpa ruku/sujud"* di Ghaib saja, padahal dalil kedua entri menyatakan hal yang
  sama; dan terjemahan niat ditampilkan di Jenazah tetapi disembunyikan di Ghaib
  (`showTrans = false`) padahal kedua berkas memuat terjemahannya. Perangkaian teksnya kini satu
  tempat di `TampilanSholatKhusus` (`judul`, `langkah`, `syarat`, `dalil`, `catatanMazhab`,
  `teksBacaan`) dan dipakai kedua layar. Yang **khas tiap layar** tetap tinggal di layarnya: peta
  judul langkah takbir (Ghaib membaca ta'awudz sebelum Al-Fatihah dan salamnya menoleh dua sisi,
  Jenazah tidak) dan label chip layar penuh (`LAYAR_PENUH_IMAM` vs `LAYAR_PENUH`) — perbedaan yang
  disengaja, dan `TampilanSholatKhususSatuTempatTest` memakunya supaya tidak "dirapikan" menjadi
  salinan.
- **Kata tindakan baku tinggal di satu tempat**: empat kata yang dipakai beberapa layar — *"Batal"*
  (tombol dialog di Adzan, Pembaruan konten, dan Pengaturan, serta pembatal timer Iqomah),
  *"Hapus"* (jenis suara adzan, baris favorit/bookmark, dan satu bagian data di Pengaturan),
  *"Reset"* (penghitung di `UiKit` dan timer Iqomah), dan *"Buka"* (kartu bacaan di `UiKit`, baris
  tersimpan di Favorit, dan hasil Pencarian) — masing-masing dieja sendiri di tiap tempatnya.
  Karena singkat dan umum, salinannya mudah menyimpang tanpa ketahuan: mengganti kata di satu layar
  meninggalkan layar lain menyebut tindakan yang sama dengan kata lain. Keempatbelas pemakaian kini
  lahir dari `NamaAntarmuka` (`BATAL`, `HAPUS`, `RESET`, `BUKA`) — *"Batal"* sengaja tetap terpisah
  dari `BATALKAN_TANDA` karena yang dijanjikan tombolnya berbeda (menutup dialog vs membatalkan
  tanda progres). Dijaga `NamaAntarmukaSatuTempatTest`, yang memastikan tiap layar tetap memuat
  kendalinya **dan** memakai nama bersama. Dua penjaga lama yang mencari **kata** itu sendiri —
  `ManajemenDataOfflineTest` (`layar.contains("\"Batal\"")`) dan `JenisSuaraAdzanTest`
  (`s.contains("Hapus")`) — kini menunjuk `NamaAntarmuka.BATAL`/`NamaAntarmuka.HAPUS`: yang pertama
  gagal begitu katanya pindah ke satu tempat (justru karena ia mencari ejaan, bukan pemakaiannya),
  dan yang kedua tetap hijau walau layarnya mengeja ulang kata itu sehingga tak lagi membuktikan
  apa pun. `kataTindakanTidakDiejaUlangDiUji` (**baru**) menutup celah itu: tak satu pun uji boleh
  mengeja ulang keempat kata sebagai literal, karena penjaga seperti itu kehilangan tepat hal yang
  seharusnya dijaganya.
- **Penyiapan emulator E2E tinggal di satu tempat**: skrip uji instrumented menyusun urutan
  penyiapan perangkat — menunggu perangkat, menunggu boot selesai, memastikan properti API terbaca
  — di **dua** jalur, dan salinan keduanya menyimpang. Jalur pertama memanggil ketiganya; jalur
  **ulangan** (yang dipakai saat emulator tak responsif) hanya menunggu boot. Bila boot sudah
  selesai sementara adb belum bisa membaca properti, `tunggu_boot` langsung lewat, AGP membaca API
  level sebagai `1`, dan pemasangan APK ditolak — *"Cannot install split APKs with API level < 21"*.
  Run `main` `38352153888` merah karena itu: **0 uji berjalan**, dan yang menunggu hanya
  menyimpulkan ujinya merah padahal tidak ada uji yang dijalankan. Urutannya kini hidup di satu
  fungsi `siapkan_perangkat()` yang dipanggil kedua jalur, dan API level diperiksa harus berupa
  angka sebelum diteruskan ke AGP. Dijaga `SkripE2eSiapPerangkatTest`.
- **Kendali langkah dan tindakan tinggal di satu tempat**: enam kata yang dipakai bersama beberapa
  layar — *"← Sebelumnya"* dan *"Berikutnya →"* (panduan sholat dan susunan Tahlil), *"Batalkan
  tanda"* (rincian sholat dan Wudhu), *"Kosongkan"* (penyaring Panduan Sholat dan Dzikir),
  *"Lanjutkan"* (beranda dan daftar favorit), serta awalan *"Terakhir dibaca: …"* (beranda,
  favorit, dan Yasin) — masing-masing dieja sendiri di tiap layar yang memakainya. Tiap pasangan
  menamai **satu** tindakan, jadi kata yang berbeda di salah satunya membuat pengguna mengira ada
  dua tombol berbeda untuk hal yang sama; mengganti kata di satu layar meninggalkan layar lain
  menyebut tindakan itu dengan kata lama. Ketigabelas pemakaian kini lahir dari `NamaAntarmuka`,
  sehingga judul tombol dan tindakan yang dijanjikannya tak dapat berbeda pendapat. Dijaga
  `NamaAntarmukaSatuTempatTest`, yang memastikan tiap layar tetap memuat kendalinya **dan**
  memakai nama bersama — bukan menyelesaikan salinan dengan menghapus salah satu tombol.
- **Nama layar yang dibuka dari Pengaturan tinggal di satu tempat**: berkas `NamaLayar` menyebut
  Pembaruan konten dan Tentang sebagai pengecualian, dengan alasan bahwa tombolnya menyebut
  **tindakannya** ("Buka pembaruan konten"), bukan nama layarnya. Alasan itu tidak bertahan begitu
  diperiksa: tiap bagian di Pengaturan diawali **judul bagian** yang menyebut layar tujuannya, jadi
  namanya memang muncul lebih dari sekali — dan sudah menyimpang. Layar Tentang ditulis **tiga**
  cara sekaligus (judul layarnya *"Tentang aplikasi"*, judul bagian di Pengaturan *"Tentang &
  sumber"*, tombolnya *"Buka Tentang & privasi"*), sementara Pembaruan konten memakai huruf
  besar-kecil yang berbeda antara judul bagian dan tombolnya. Dua uji bahkan **memaku** kedua ejaan
  Tentang itu — satu menuntut layarnya memuat *"Tentang aplikasi"*, satu lagi menuntut Pengaturan
  memuat *"Tentang & sumber"* — masing-masing hijau, dan bersama-sama menjaga agar satu layar tetap
  punya dua nama. Keduanya kini memakai nama bersama `NamaLayar.TENTANG` (*"Tentang aplikasi"*) dan
  `NamaLayar.PEMBARUAN_KONTEN`, judul bagian dan label tombolnya ikut lahir dari sana
  (`"Buka ${NamaLayar.TENTANG}"`), dan uji instrumented yang menggulir ke judul bagian itu pun
  menunjuk lewat nama bersama. Dijaga `NamaLayarSatuTempatTest`, yang kini memeriksa pula kedua
  layar Pengaturan itu beserta judul bagian dan tombolnya.
- **Id entri daftar sholat khusus tinggal di satu tempat**: layar Panduan Sholat mengenali entri yang
  punya modul sendiri (Ghaib, Jenazah) dengan mengeja id-nya sendiri — `s.id == "ghaib"`,
  `s.id == "jenazah"` — padahal id itu datang dari `sholat_daftar.json`. Tak ada apa pun yang
  menyandingkan kedua ejaan itu, sehingga mengganti id di bundel (entri itu dinamai ulang, misalnya)
  **diam-diam** menghapus tombol "Buka" bagi entri tersebut: ia jatuh ke tombol "Tata cara" yang
  membuka halaman rincian tanpa isi, dan tak satu pun uji gagal. Menambah modul khusus baru pun tak
  menolong — yang baru tidak pernah dikenali betapa pun lengkapnya barisnya di
  `BerkasKonten.SHOLAT_KHUSUS`. Daftar bersama itu kini menyimpan pula **id entri daftarnya** dan
  **nama layarnya** (`BerkasKonten.Modul`), layar membacanya lewat
  `BerkasKonten.SHOLAT_KHUSUS.firstOrNull { it.idDaftar == s.id }`, dan nama tombolnya ikut lahir dari
  sana (`"Buka ${modul.nama}"`) alih-alih ditulis ulang. Dijaga dari dua sisi: id itu harus benar-benar
  ada di `sholat_daftar.json` (dan tak kembar), sedangkan namanya harus sama dengan yang diberikan
  peta bersama `RuteKonten` untuk rute itu — modul yang menulis *"Ghaib"* untuk rute Jenazah ditolak.
- **Angka konten di dua dokumen ikut dijaga**: jumlah ayat Yasin dinyatakan **dua** dokumen — tabel
  provenans di `docs/CONTENT_SOURCES.md` dan §1 `SOURCES.md` (*"Edisi terjemah: Kemenag 2019. Yasin =
  83 ayat"*) — tetapi hanya yang pertama dibandingkan dengan bundel yang benar-benar dikirim. Justru
  `SOURCES.md`, dokumen yang dibaca penulis konten sebagai rujukan resmi, bebas menua sendiri:
  bundelnya kehilangan beberapa ayat, tabelnya ikut diperbarui, sedangkan angka di sana tetap lama —
  dan pembaca menyimpulkan ada isi yang tak pernah ikut terkirim, atau menganggap berkas yang lebih
  lengkap sebagai yang benar. `HitungKontenDiDokumenTest` kini membaca klaim itu dari `SOURCES.md`
  pula dan membandingkannya dengan `ayat_count` bundel; menghapus klaimnya dari dokumen pun membuat
  penjaganya gagal keras, bukan lolos dalam diam.
- **Uji instrumented berhenti menyalin nama layar — dan `e2e` kembali berarti**: ketika nama layar
  disatukan ke `NamaLayar`, menu Ibadah berhenti menulis *"Yasin"* dan mulai memakai
  `NamaLayar.YASIN` (*"Surat Yasin"*). `NavSmokeTest` tidak ikut berubah: ia masih menekan
  `onNodeWithText("Yasin")`, pencocokan **tepat**, sehingga tak ada simpul yang cocok. Uji itu gagal
  bukan karena aplikasinya salah, dan sejak commit itu **setiap penggabungan ke `main` meninggalkan
  job `e2e` merah** — sinyalnya berhenti berarti, kegagalan sungguhan tak lagi dapat dibedakan dari
  yang sudah biasa. Kini `NavSmokeTest` menavigasi lewat `NamaLayar.*` (tab, judul menu, dan tombol
  Yasin), dan penjaga `NamaLayarDiUjiInstrumentedTest` memaku dua hal: argumen pencocok simpul
  (`onNodeWithText`, `hasText`, …) di seluruh `src/androidTest` tidak boleh memuat nama layar
  **maupun menjadi penggalan salah satunya** (`"Yasin"` adalah penggalan *"Surat Yasin"* — bentuk
  kegagalan yang sesungguhnya), dan `NavSmokeTest` benar-benar memakai nama bersama. Yang diperiksa
  hanya argumen pencocok, bukan setiap literal: pesan kegagalan seperti *"Surat Yasin tidak menyebut
  sumber teks Arab"* memang menyebut nama layar — dan itu wajar, sebab ia menjelaskan.
- **Label preferensi bacaan tinggal di satu tempat**: enam kendali — tiga sakelar (Arab, Latin,
  Terjemahan) dan tiga pengukur (Ukuran Arab, Ukuran Latin, Jarak antarbaris) — ada di **dua**
  berkas, sheet *Pengaturan bacaan* dan layar Pengaturan, dan masing-masing mengeja namanya sendiri.
  Keduanya menulis kunci `Store` yang **sama** (`SHOW_ARAB`/`SHOW_LATIN`/`SHOW_TRANS`,
  `ARAB_SIZE`/`LATIN_SIZE`/`LINE_HEIGHT`), jadi keduanya memang mengatur satu preferensi yang sama:
  mengganti nama satu sakelar di sheet akan meninggalkan layar Pengaturan menyebut preferensi yang
  sama dengan kata lama, dan pengguna mengira ada dua pengaturan — persis yang dicegah aturan mazhab
  Asar di layar itu. Enam nama itu kini tinggal di `NamaAntarmuka`, dan layar Pengaturan menurunkan
  teks pengukurnya (`"${NamaAntarmuka.UKURAN_ARAB}: 24"`). Penjaga
  `NamaAntarmukaSatuTempatTest.labelTidakDisalinKeLuarNamaAntarmuka` kini membaca **isi literal
  string**, bukan potongan berkutip utuh — sehingga label yang disisipkan ke dalam kalimat panjang
  (`"Ukuran Arab: ${…}"`) ikut tertangkap — dengan pembeda `memakaiLabel` yang membedakan label
  kendali dari kata biasa di dalam prosa (kalimat seperti *"Teks Arab wajib berharakat"* bukan
  salinan kendali). Satu pengecualian beralasan: `AtribusiTeks.kt` memakai kata *"Terjemahan"* untuk
  label **asal-usul** teks, bukan sakelar tampilan — pengecualian itu dipaku uji tersendiri supaya
  tidak berubah menjadi celah.
- **Daftar domain resmi benar-benar tinggal di satu tempat**: kalimat *"dari mana konten aplikasi
  berasal"* ditulis di **empat** layar sekaligus, dan tiap layar mengejanya sendiri. Pengaturan
  menulis satu kalimat panjang yang mendaftar sumbernya sendiri — tiga host, dari lima domain yang
  benar-benar diterima gerbang konten — sehingga domain yang ditambahkan kelak tak akan pernah
  muncul di sana; layar Jadwal dan Kiblat masing-masing mengeja `sihat.kemenag.dev` untuk menunjuk
  tempat memverifikasi hasil hitungan; dan kartu info harian mengeja `sunnah.com` sebagai asal
  hadisnya. Penjaganya sebenarnya sudah ada, tetapi menuntut hostnya menjadi potongan berkutip
  **utuh** (`"sunnah.com"`) — dan host di dalam kalimat panjang bukan potongan berkutip utuh,
  sehingga keempat layar itu lolos tanpa ketahuan. Kini pemindaiannya membaca **isi literal string**
  (termasuk bentuk mentah `"""…"""`), dan keempatnya memakai sumber bersama: Pengaturan menurunkan
  daftarnya dari `ContentValidator.allowedHosts` — pola yang sudah dipakai layar Pembaruan konten —
  sedangkan situs SIHAT dan situs teks hadis yang **disebut nama** layar datang dari
  `ContentValidator.SITUS_SIHAT`/`SITUS_HADIS`, nama pada daftar yang sama, bukan salinan yang
  dapat basi. Dijaga `SumberResmiSatuTempatTest`: tak satu berkas Kotlin di luar
  `ContentValidator.kt` dan `DokumenLegal.kt` boleh memuat host resmi di dalam string mana pun, dan
  kedua situs yang disebut layar wajib benar-benar diterima `isOfficialSource`.
- **Data warisan yang hilang tanpa galat kini dipindahkan di kedua pintunya**: v1.0.0 menyimpan
  **tiga** hal di DataStore — favorit, riwayat bacaan, dan posisi Tahlil — sedangkan ketiganya kini
  ada di Room. Pemindahnya dahulu hanya memindahkan favorit; `Store.HIST` dan `Store.TAHLIL_PROG`
  tetap tertulis di perangkat pengguna tetapi **tak satu pun** layar membacanya lagi, sehingga
  pengguna yang memperbarui aplikasi melihat riwayatnya kosong dan Tahlil-nya kembali ke bagian
  pertama — tanpa galat, tanpa cara mengetahui bahwa datanya sebenarnya belum hilang. Ketiga kunci
  warisan kini dipindahkan dengan aturan yang sama (hanya bila sisi Room masih kosong, lalu kuncinya
  dikosongkan agar tidak dipindahkan dua kali): riwayat dipindahkan **beserta waktu kejadiannya**
  (`pushHistory` menerima `openedAt`) supaya urutan "terakhir dibaca" tidak berubah hanya karena
  pemindahannya berjalan belakangan, dan posisi Tahlil dipindahkan satu lawan satu ke dua baris
  progresnya. Bentuk nilai warisan Tahlil (`posisi:hitungan`) dibaca lewat
  `KunciProgres.bacaWarisan` — satu tempat, sehingga pemisahnya tidak pernah berbeda dari yang dulu
  menuliskannya, dan nilai yang rusak dilewati alih-alih ditebak separuh.
- **Pemulihan backup lama ikut memindahkan data warisan**: data warisan masuk ke DataStore lewat
  **dua** pintu, dan yang kedua juga terbuka. Berkas cadangan v1.0.0 hanya memuat preferensi
  (`prefs`), sehingga `Store.importJson` menuliskan `fav`, `hist`, dan `tahlil_prog` kembali ke
  DataStore — dan karena tak ada yang membacanya lagi, menekan "Pulihkan" **tampak berhasil**
  sementara favorit, riwayat, dan posisi Tahlil pengguna tak pernah muncul. Pemindahnya dahulu
  berupa fungsi privat di `YasinApp`, jadi pintu kedua tak dapat memakainya. Kini pemindahnya
  tinggal di `MigrasiWarisan` (dipanggil saat `onCreate` **dan** sesudah pemulihan), aman dipanggil
  berulang kali, dan dijaga `PemakaianKunciTest`: setiap kunci yang dideklarasikan wajib dipakai
  kode aplikasi, setiap kunci bertanda warisan wajib dibaca **dan** dikosongkan pemindahnya, rantai
  pemanggilannya diperiksa dari `onCreate` sampai ketiga fungsi pemindahnya, dan pemulihan backup
  wajib menjalankan pemindah **setelah** preferensinya dipulihkan.
- **Aturan menerangkan metode hisab tinggal di satu tempat**: kalimat *"bagaimana metode yang
  sedang berlaku diterangkan ke pengguna"* ditulis ulang di tiap layar yang menyebutnya, dan
  ketiganya berbeda. Kepala layar Jadwal menuliskan `Magrib+…mnt`, penjelasan di menu Adzan
  menuliskan `Isya Magrib+… menit` — dua ejaan untuk satu aturan — sedangkan layar Pengaturan
  menuliskan **Kemenag/SIHAT** secara tetap. Yang terakhir paling berbahaya: pemilih metode ada di
  menu Jadwal (MWL, Umm al-Qura, Egyptian, Makkah), tetapi siapa pun yang memilihnya membaca di
  Pengaturan bahwa jadwalnya dihitung dengan Kemenag/SIHAT — keterangan yang berbohong tanpa satu
  pun pesan galat, dan layar Pengaturan bahkan tak pernah membaca `Store.METHOD`. Kini aturannya
  tinggal di `JadwalHariIni.metodeRingkas`, dibaca dari `PrayerCalc.Method` yang sedang aktif;
  ketiga layar memanggilnya, dan Pengaturan membaca metode aktif untuk menyebut namanya. Dijaga
  `AturanMetodeSatuTempatTest` — ringkasannya diperiksa **terhadap definisi setiap metode** (jadi
  mengubah sudut sebuah metode tidak membuat uji hijau secara palsu), setiap layar yang menerangkan
  metode wajib memanggil aturan bersama, tak satu pun boleh mengetik sudut/selang/nama metode
  sendiri, dan format `Magrib+…mnt` dibuktikan hanya hidup di satu berkas kode produksi.
  `PenjelasanMetodeAdzanTest` disesuaikan: yang diperiksa kini bahwa layar Adzan **memakai** aturan
  bersama, bukan menyalinnya lagi.
- **Dokumen berhenti menjanjikan pemeriksaan yang tidak ada**: lima klaim di dokumentasi tidak
  sesuai kenyataan, dan tak satu pun diperiksa — kelas yang sama dengan bug-bug sebelumnya, hanya
  kini dokumennya yang berbohong kepada pembaca, bukan kode kepada dirinya sendiri. (1) `SOURCES.md`
  menyatakan *"Setiap entri JSON wajib: `arab, latin, terjemahan, sumber_url, edisi, catatan_mazhab`"*,
  padahal `tools/validate_content.py` tak pernah menyebut `edisi`/`catatan_mazhab` dan kontennya
  sendiri hanya memuatnya di sebagian berkas (keduanya metadata tingkat berkas/bagian, bukan
  per-entri). (2) `docs/PERMISSIONS.md` menunjuk `OfflineManifestTest.izin_alarm_tepat_waktu_sejalan_dengan_pemakaian`
  sebagai penjaga aturan *"izin hanya dideklarasikan bila benar-benar dipakai"*, padahal uji itu
  hanya mengawasi pasangan `AlarmManager` ↔ izin alarm — akibatnya `WAKE_LOCK` duduk di manifes
  tanpa satu pun pemakaian di kode aplikasi. (3) `docs/CONTENT_SOURCES.md` mengutip *"Muslim 963"*
  untuk `sholat_mayit.json`, padahal berkasnya tak memuat angka 963 sama sekali. (4) Bagian
  *"Sisi CI"* `docs/CONTENT_UPDATE.md` menulis "dua fixture" dan tak menyebut fixture konten
  maupun `bundel/bacaan-cacat.json`. (5) Nama `e2e.yml` menjanjikan pemicu *"label e2e"* yang tidak
  pernah ada. Perbaikannya: aturan di `SOURCES.md` kini menyatakan apa yang benar-benar diperiksa
  **dan** apa yang tidak; `WAKE_LOCK` dihapus dari manifes (WorkManager mencantumkannya sendiri di
  manifesnya, jadi manifes gabungan tetap memuatnya tanpa aplikasi ikut meminta); tabel provenans
  menyebut sumber yang benar-benar dikutip berkasnya; dokumen CI menyebut kelima fixture; dan nama
  `e2e.yml` hanya menyebut pemicu yang ada. Masing-masing dikunci penjaga baru —
  `KlaimAturanKontenTest`, `PemakaianIzinTest`, `FixtureCiTerdokumentasiTest`, `NamaAlurKerjaJujurTest`,
  dan `TabelProvenansKontenTest.nomorHadisYangDikutipBenarBenarAdaDiBerkasnya`.
- **Gerbang konten akhirnya punya bukti bahwa ia menolak**: gerbang bundel sudah lama memiliki
  fixture — `tools/fixtures/bundel/sah.json` yang wajib lolos dan dua `*cacat.json` yang wajib
  ditolak, ketiganya dijalankan `ci.yml`. Gerbang konten (`tools/validate_content.py`) tidak punya
  satu pun, sehingga satu-satunya cara membuktikan ia menolak adalah menyunting aset yang
  sesungguhnya — dan tak ada apa pun di repo yang menjaganya tetap menggigit. Yang lebih buruk,
  skripnya dahulu **melaporkan sukses tanpa memeriksa satu entri pun**: bila penelusuran entri
  berhenti mengumpulkan apa pun, keluarannya "0 galat" dan CI tetap hijau untuk berkas yang tak
  pernah dibuka — persis kegagalan yang oleh aturan proyek ini disebut lebih buruk daripada gate
  yang tidak ada, sebab ia menjanjikan pemeriksaan yang tidak pernah berjalan. Kini gate menerima
  berkas/direktori sebagai argumen (tanpa argumen tetap seluruh `assets/content`), mengenal mode
  `--harus-gagal`, dan **gagal keras** bila tidak satu pun entri ditemukan — alasan yang sama
  dengan `load_allowed_hosts()` yang sudah lebih dulu menolak daftar host kosong. Fixture baru
  `tools/fixtures/konten/sah.json` dan `cacat.json` dijalankan `ci.yml`; keduanya berbeda **hanya**
  pada `sumber_url` yang hilang, sehingga kegagalannya menunjuk tepat satu aturan.
  `FixtureGateKontenTest` menjaga tiga hal yang tidak dapat dilihat CI: fixture-nya ada, ia masih
  hanya berbeda pada satu aturan, dan CI benar-benar menjalankannya dengan `--harus-gagal`. Sepuluh
  mutasi terverifikasi tertangkap, termasuk menghilangkan fixture dan mencabut penjaga nol-entri.
- **Rujukan pada konten bawaan akhirnya diperiksa**: sebuah entri konten dapat menunjuk berkas lain
  (`rujukan_file`, `rujukanFile`, larik `rujukan`) alih-alih menyalin lafaznya, supaya satu teks
  terverifikasi dipakai beberapa modul tanpa salinan yang bisa menyimpang. Aturan bahwa rujukan itu
  harus menunjuk berkas dan entri yang benar-benar ada sudah lama ditulis di
  `BundelKonten.periksaRujukan` — dan dijalankan aplikasi **saat memasang** bundel yang dipilih
  pengguna. Yang tidak pernah dijalankan atas berkas yang benar-benar dikirim adalah aturan yang
  sama: `DzikirRujukanTest` memeriksa rujukan `dzikir.json` saja, dan hanya yang berbentuk
  `berkas#id`, sehingga dari **dua puluh** nilai rujukan di `assets/content` hanya **lima** yang
  diperiksa; `tools/validate_content.py` tidak mengenal kunci rujukan sama sekali. Rujukan yang
  mati pun tidak memunculkan galat: `resolveArabLatinTerjemah` membaca sasarannya lewat
  `docAtauNull`, mengembalikan teks kosong, lalu pemanggilnya jatuh ke teks milik entrinya sendiri
  yang juga kosong — entri tampil **tanpa lafaz, tanpa satu pun pesan**. Pada `tahlil_full.json`
  seluruh lafaz Qur'annya datang lewat rujukan seperti itu, dan kelompok "Doa memohon ampunan" pada
  `dzikir.json` dibangun seluruhnya dari larik `rujukan` yang tak pernah diperiksa. Kini
  `RujukanKontenBawaanTest` **memanggil pemeriksa yang sama** dengan seluruh berkas bawaan sebagai
  dokumen sekaligus daftar sasaran yang sah — menambah rujukan baru berarti ikut diperiksa tanpa
  menyunting uji. Uji itu juga memaku jumlah kunci rujukan per berkas, sebab menghapus satu rujukan
  tidak menggagalkan pemeriksaan sasaran (yang hilang justru lafaznya), dan mencari kuncinya
  sebagai **kunci JSON**, bukan sebagai kata — `catatan_tradisi` pada `tahlil_full.json` memuat
  kata "rujukan" di dalam prosa, sehingga pencarian kata biasa hijau meski berkasnya tidak merujuk
  apa pun. Sebelas mutasi terverifikasi tertangkap, termasuk merusak rujukan pada berkas aset yang
  sesungguhnya dan nilai yang dahulu tak diperiksa siapa pun. Dua klaim pada KDoc `periksaRujukan`
  yang sudah tidak benar ikut diperbaiki: rujukan mati tidak lagi menaikkan `FileNotFoundException`,
  dan "gerbang konten di CI" yang disebut memeriksa berkas bawaan ternyata tidak memeriksanya.
- **Nama berkas konten akhirnya satu ejaan**: `ContentRepo` mengeja sebelas nama berkas di dalam
  badannya sendiri (`"dzikir.json"`, `"adzan.json"`, `"kota.json"`, …), sementara `BerkasKonten`
  hanya menyimpan dua nama modul sholat khusus. Nama berkas bukan sekadar label: ia kunci ke tiga
  tempat sekaligus — `assets/content`, `filesDir/content_update/` tempat bundel pembaruan dipasang,
  dan peta `berkas` di dalam bundel itu sendiri. Yang lebih buruk, **tidak ada apa pun** yang
  membandingkan nama yang dibaca Kotlin dengan berkas yang benar-benar dikirim: mengganti nama
  sebuah berkas di aset, atau salah mengejanya di Kotlin, tetap lolos seluruh uji dan lolos CI, lalu
  gagal di perangkat saat layar itu dibuka (`FileNotFoundException` dari `assets.open`) — atau, pada
  lapisan pembaruan, sebagai penimpaan yang **diam-diam diabaikan** sehingga pembaruan yang
  dilaporkan "terpasang" tidak mengubah apa pun. Kini ketiga belas nama tinggal di `BerkasKonten`
  beserta daftar `SEMUA`, dan `BerkasKontenSatuTempatTest` menutup tiga arah: nama hanya dieja di
  sana (contoh bundel di layar Pembaruan Konten pun kini memakai konstanta, bukan teks yang bisa
  tertinggal), setiap nama benar-benar ada di `assets/content`, dan setiap berkas aset yang tidak
  dibaca langsung Kotlin (`surah_001/112/113/114.json`, `ayat_kursi.json`) benar-benar dirujuk
  berkas konten lain — sehingga tidak ada konten yang ikut terkirim tanpa pernah tampil. Enam belas
  mutasi terverifikasi tertangkap, termasuk mengganti nama berkas aset yang sesungguhnya.
- **Bentuk wadah `bacaan` akhirnya diperiksa gate**: dari tiga bentuk dokumen konten yang dibaca
  aplikasi, hanya dua yang pernah diperiksa gate CI — `bagian` (Tahlil) dan `kelompok[].items[]`
  (Dzikir). Bentuk ketiga, `bacaan` (`sholat_bacaan.json`, `sholat_mayit.json`), tak diperiksa sama
  sekali. Bedanya menentukan: `ContentRepo` membacanya dengan akses yang **melempar**
  (`getJSONArray`, `getString`), bukan `opt…`, jadi entri yang kehilangan kunci `id` atau `judul`
  tidak menampilkan teks kosong — ia **menghentikan seluruh layar** yang membacanya (Panduan
  Sholat, Jenazah, Ghaib) tanpa satu pun petunjuk sebabnya, dan itu berlaku baik untuk berkas
  bawaan maupun berkas dari bundel pembaruan yang dipasang pengguna. Kedua bentuk tingkat dokumen
  kini diperiksa bersama lewat satu aturan yang sama, memakai nama wadah yang dibaca dari
  `BentukKonten` — sama seperti yang dibaca aplikasi. Pemeriksaannya pun tidak lagi melempar bila
  isi wadah ternyata bukan objek (dahulu gate berhenti dengan jejak galat, bukan laporan). Sebuah
  fixture baru (`tools/fixtures/bundel/bacaan-cacat.json`) yang **satu-satunya** cacatnya adalah
  entri `bacaan` tanpa `id` kini dijalankan CI dengan `--harus-gagal`, sehingga pemeriksaan itu
  terbukti benar-benar berjalan; `BentukKontenTest` menuntut setiap fixture `*cacat.json` benar-benar
  dijalankan CI. Sepuluh mutasi terverifikasi tertangkap, dan satu mutasi perilaku terverifikasi
  membuat fixture itu lolos — bukti bahwa gate inilah yang menahannya.
- **Gate CI membaca bentuk dokumen konten dari satu tempat**: `tools/validate_content.py` mengeja
  sendiri nama wadah entri konten (`bagian`, `kelompok`, `items`) dan kunci `id`-nya, padahal
  aplikasi membacanya dari `BentukKonten`. Salinan itu paling sunyi penyimpangannya dari semua
  salinan sejenis: pemeriksaan bentuk tahlil dimulai dengan pertanyaan *"apakah berkas ini punya
  wadah itu"*, jadi salinan yang tertinggal **tidak pernah cocok lagi** — seluruh pemeriksaan
  berkas tahlil dilewati, dan berkas yang kehilangan `id`/`judul` di tiap bagiannya lolos CI tanpa
  satu pun galat, sementara aplikasi tetap membaca wadah itu lewat `BentukKonten`. Nama wadah dan
  kunci `id` kini dibaca gate dari `BentukKonten.kt` lewat pola pengambil yang ditulis persis sama
  di penjaganya, dan `tools/validate_bundle.py` — yang memanggil pemeriksa yang sama — ikut memakai
  kunci bersama itu alih-alih mengeja labelnya sendiri. `BentukKontenTest` menuntut gate benar-benar
  menunjuk berkas itu, memakai pola pengambil yang sama, dan tidak menyimpan satu pun nama wadah;
  uji itu juga membuktikan polanya menghasilkan nilai aplikasi, bukan sekadar cocok. Lima belas
  mutasi terverifikasi tertangkap.
- **Bentuk dokumen konten tak lagi dieja di dua pembaca**: berkas konten menyimpan entri yang dapat
  dirujuk dalam tiga bentuk — `bagian`, `bacaan`, dan `kelompok[].items[]` — beserta kunci `id`
  entrinya. Bentuk itu dibaca **dua peran yang tak pernah saling melihat**: `ContentRepo`, yang
  membangun daftar bacaan dari dokumennya, dan `entriRujukan`, yang mengikuti rujukan
  `berkas.json#id` dari dokumen lain (dan karena itu juga menentukan apakah pemeriksa bundel
  menyebut sebuah rujukan sah atau mati). Dahulu keduanya menuliskan nama wadah dan kunci `id`
  sendiri-sendiri — sebelas tempat di satu sisi, empat di sisi lain — dan salinan yang menyimpang
  menyesatkan ke arah mana pun ia bergeser: pembaca menampilkan entri **kosong tanpa galat**, atau
  pemeriksa menolak bundel yang sah dengan alasan "menunjuk entri yang tidak ada" sehingga
  kesalahannya dituduhkan ke konten, bukan ke kode. Nama wadah, kunci `id`, dan daftar bentuk
  tingkat dokumen kini tinggal di `BentukKonten`; `ContentRepo` dan `entriRujukan` sama-sama
  memakainya, sehingga menambah atau mengganti satu bentuk memindahkan keduanya sekaligus.
  `BentukKontenTest` menutup dua hal sekaligus: perilakunya (penelusuran benar-benar menemukan entri
  di ketiga bentuk, dan bentuk pertama pada daftar yang menang bila dokumen keliru memuat dua) dan
  sumbernya (kedua berkas tak boleh mengeja satu pun nama wadah itu lagi). Dua puluh mutasi
  terverifikasi tertangkap.
- **Kunci data masukan pekerja pengingat tak lagi dieja di dua sisi**: `PrayerScheduler` menulis
  `workDataOf("nama" to …, "jenis" to …)` dan `ReminderWorker` membacanya dengan ejaan sendiri —
  dua kelas yang tak pernah saling melihat, sehingga tak ada yang membandingkan keduanya. Salinan
  yang menyimpang gagal dengan sunyi: pekerja membaca `nama` sebagai null lalu **langsung**
  mengembalikan `Result.success()`, jadi pengingat adzan tak pernah berbunyi dan tak ada satu pun
  galat yang menyebut sebabnya. Kuncinya kini tinggal di `PengingatAdzan` (`KUNCI_NAMA`,
  `KUNCI_JENIS`, `KUNCI_ADZAN_LAMA`) dan dipakai kedua sisi. `PengingatAdzanTest` memindai seluruh
  kode utama agar tak ada `workDataOf`/`inputData` yang mengeja kunci langsung, memaku nilainya
  (data masukan yang terantre bertahan melintasi pemutakhiran aplikasi), dan menuntut penulis serta
  pembacanya benar-benar memakai kosakata bersama itu. Sebelas mutasi terverifikasi tertangkap.
- **Kunci `_meta.json` tak lagi dieja dua kali**: berkas metadata pembaruan ditulis oleh `metaJson`
  dan dibaca oleh `status()` di `ContentUpdateManager` — tujuh kunci, dua kali, tanpa apa pun yang
  membandingkannya. Mengganti nama kunci di satu sisi saja membuat layar **"Pembaruan konten"**
  melaporkan *tidak ada pembaruan terpasang* padahal berkasnya sudah ada dan sedang dipakai; karena
  tombol **"Kembalikan ke konten bawaan"** hanya muncul saat ada yang terpasang, pengguna kehilangan
  satu-satunya jalan kembali ke konten bawaan — tanpa satu pun pesan galat. Penulis dan pembacanya
  kini tinggal bersama di `MetaPembaruan` sebagai fungsi murni (dapat diuji tanpa `Context`) dan
  memakai konstanta kunci yang sama; `MetaPembaruanTest` menuntut `ContentUpdateManager` tidak lagi
  mengeja satu pun kunci itu sendiri. Waktu pemasangan pun kini diformat pada zona yang diberikan,
  sehingga ujinya sama di mesin mana pun. Tiga belas mutasi terverifikasi tertangkap.
- **Aturan prosa penunjuk di dokumen kedua ikut dijaga**: `docs/CONTENT_SOURCES.md` mengulang aturan
  yang sama dalam bentuk **prosa** — *"menolak **placeholder** di field `arab`/`latin`"* beserta
  contohnya (`"— lihat rujukan file —"`) — dan tak ada apa pun yang membandingkannya dengan kode.
  Prosa lebih mudah menyimpang daripada tabel karena tak ada bentuk yang memaksa: `FIELD_TEKS` yang
  bertambah field membuat dokumen mengecilkan cakupan pemeriksaan, dan contoh prosa yang sudah tidak
  ditolak lagi mengajarkan gaya penulisan yang justru lolos ke layar. Dua uji baru di
  `AturanBundelSatuTempatTest` menuntut dokumen menyebut field yang persis dibaca gate (dengan
  lookahead, supaya *"`arab`/`latin`"* tidak lolos hanya karena menjadi awalan dari daftar yang lebih
  panjang) dan contoh prosanya benar-benar ada di daftar yang ditolak. Tujuh mutasi terverifikasi
  tertangkap.
- **Field tempat prosa penunjuk dicari tidak lagi dapat menyimpang dari gate dan dokumen**: aturan
  *"prosa penunjuk di `arab`/`latin`"* hidup di tiga tempat — badan `fieldTeks` di `BundelKonten`,
  pemeriksa `check_placeholders` di `tools/validate_content.py` yang menyimpan `("arab", "latin")`
  tersendiri, dan baris aturan `docs/CONTENT_UPDATE.md` yang menyebut field yang sama kepada
  pembaca. Menambah satu field di satu sisi saja menyempitkan pemeriksaan **tanpa galat apa pun**:
  prosa penunjuk di field baru lolos ke layar sebagai bacaan, atau dokumen menjanjikan pemeriksaan
  yang tak pernah dijalankan. Daftar field kini dinyatakan sebagai data (`BundelKonten.FIELD_TEKS`)
  dan **dibaca** gate dari sana, sama seperti daftar prosanya; `AturanBundelSatuTempatTest` menuntut
  gate tidak mengeja ulang daftarnya, `fieldTeks` benar-benar memakainya, dan baris dokumen menyebut
  field yang persis sama — sekaligus memastikan tiap prosa yang dicontohkan dokumen masih benar-benar
  ditolak aplikasi (daftarnya boleh tetap disingkat dengan *"…"*, tetapi begitu berhenti menyingkat
  ia justru harus lengkap). Sembilan mutasi terverifikasi tertangkap.
- **Angka isi konten di dokumen tidak lagi dapat menua sendiri**: tabel provenans
  `docs/CONTENT_SOURCES.md` menyatakan **banyaknya** isi tiap berkas — *"Yasin 83 ayat"*,
  *"15 bagian susunan tahlil"*, *"5 kelompok"* dzikir — dan angka itulah yang dibaca orang untuk
  menilai apakah sebuah berkas masih lengkap. Tak ada apa pun yang membandingkannya dengan berkas
  yang benar-benar dikirim: gate konten menjaga konsistensi **di dalam** bundel (`ayat_count` vs
  jumlah `verses`) tetapi tidak pernah membaca dokumennya, sehingga berkas yang kehilangan beberapa
  ayat tetap ditulis *"83 ayat"* dan pembaca menyimpulkan ada isi yang tidak pernah ikut terkirim.
  `HitungKontenDiDokumenTest` membandingkan angka-angka itu dengan bundelnya, sekaligus menuntut
  tiap nama kelompok dzikir yang disebut dokumen masih menunjuk kelompok yang ada — tanpa memaksa
  dokumen melepas gaya ringkasnya (`*setelah sholat*` untuk *"Dzikir setelah sholat"*). Tujuh
  mutasi terverifikasi tertangkap.
- **Patokan toolchain di README tidak lagi dapat menua diam-diam**: `README.md` menyatakan satu
  baris yang justru dibaca lebih dulu oleh siapa pun yang hendak membangun — *"Toolchain dipatok
  (AGP 8.5.x, Kotlin 2.0.20, `compileSdk`/`targetSdk` 34)"* — dan "Butuh Android Studio + JDK 17".
  Nilainya hidup di berkas lain (`gradle/libs.versions.toml` untuk AGP dan Kotlin,
  `app/build.gradle.kts` untuk tingkat SDK dan Java), dan tak ada apa pun yang membandingkannya.
  Setelah toolchain naik, baris itu tetap menuliskan versi lama, dan kontributor yang membangun
  dengan toolchain berbeda mengejar galat yang tak ada di proyek. Kini `ReadmeToolchainTest`
  membandingkan keduanya: major.minor AGP (patch-nya bebas naik, sebab `README` memang menulis
  `8.5.x`), versi Kotlin, angka `compileSdk`/`targetSdk`, dan tingkat JDK. Satu angka SDK di README
  juga dituntut hanya sah selama `compileSdk` dan `targetSdk` benar-benar sama. Sepuluh mutasi
  terverifikasi tertangkap.
- **Kosakata mazhab Asar tidak lagi dapat lepas dari kosakata mazhab panduan**: kunci mazhab
  (`syafii`, `hanafi`) dan namanya (`Syafi'i`, `Hanafi`) hidup di dua tempat — `Mazhab` untuk
  pilihan mazhab panduan sholat, dan `JadwalHariIni.ASAR_*` untuk perhitungan jam Asar. Layar
  Pengaturan menampilkan **kedua daftar itu berdampingan** di halaman yang sama, tetapi tak ada
  apa pun yang membandingkannya: mengubah nama di `Mazhab` tak menyentuh `JadwalHariIni`, sehingga
  satu layar dapat menawarkan *"Syafi'i"* untuk mazhab panduan dan nama lain untuk mazhab Asar —
  dua sebutan untuk satu mazhab, bersebelahan, tanpa satu pun galat. Kini `JadwalHariIni` **tidak
  mengeja ulang** kosakata itu: `ASAR_SYAFII`/`ASAR_HANAFI` meminjam konstanta `Mazhab`, dan
  `ASAR_SEMUA` diturunkan dari `Mazhab.SEMUA` — hanya nama yang sudah dikenal panduan yang dapat
  muncul, dan ejaannya dijamin sama. `SebutanSatuTempatTest` menjaga dua arah: daftar Asar harus
  tetap bagian dari daftar panduan (dan tepat dua, sebab hanya dua mazhab yang jam Asarnya
  berbeda), dan `JadwalHariIni` tidak boleh mengeja kembali kunci maupun namanya. Enam mutasi
  terverifikasi tertangkap.
- **Kunci entri bacaan adzan tidak lagi dapat menyimpang dari bundel, pembaca, dan gate**: tiga
  bacaan setelah adzan — menjawab adzan, sholawat, dan doa setelah adzan — punya kunci yang ditulis
  di **empat** tempat: `adzan.json`, pembaca `ContentRepo.adzanDoa("…")`, daftar kunci di gate
  `tools/validate_content.py` (yang menuntut tiap entri menyatakan **kapan dibaca**), dan daftar di
  dalam ujinya sendiri. Tiap salinan bergerak sendiri-sendiri, dan yang paling sunyi adalah gate:
  `data.get(k)` mengembalikan `None` untuk kunci yang salah tulis, syarat `isinstance(entri, dict)`
  tak terpenuhi, dan pemeriksaan "kapan dibaca" **dilewati tanpa satu pun galat** — padahal justru
  itu yang diminta `plan.txt`. Kini `WaktuBacaanAdzanTest` mengikat keempatnya: daftar uji harus
  sama dengan entri ber-`waktu` di bundel, daftar gate harus sama dengan bundel, dan pembaca di
  `ContentRepo` harus sama dengan daftar gate — sehingga kunci yang berubah di sisi mana pun
  sendirian akan tertangkap. Sekaligus dua pemeriksaan render diperketat: pencarian biasa
  `"KartuDoa("` juga cocok dengan **definisi** fungsinya, dan `"entri.catatan"` juga cocok dengan
  `entri.catatanKaki`, sehingga entri yang diam-diam dirender lewat helper lain — atau catatannya
  tak pernah tampil — tetap hijau. Sembilan mutasi terverifikasi tertangkap.
- **Kosakata kategori bacaan di dokumen tidak lagi dapat menyimpang dari yang tampil di layar**:
  `docs/CONTENT_SOURCES.md` memuat tabel kategori (kunci, arti, **label di layar**) sebagai
  penjelasan kategori yang wajib dinyatakan tiap berkas ber-Arab, dan `docs/CONTENT_UPDATE.md`
  menyebut daftar kategori yang sah di baris aturan bundel. Keduanya salinan dari
  `SumberKategori.SEMUA` dan `SumberKategori.label()` — dan tak ada apa pun yang membandingkannya,
  sebab penjaga yang ada hanya menelusuri berkas Kotlin dan gate Python. Akibatnya sunyi dua arah:
  kategori yang ditambahkan di kode membuat dokumen berbohong tentang apa yang dapat dilihat
  pengguna, dan label yang diubah di kode tanpa ikut disunting membuat dokumen menuliskan tulisan
  layar yang tak pernah muncul. Kini `SumberKategoriTest` menuntut kesamaan kunci **dan** label
  antara tabel dokumen dengan `SumberKategori`, serta kesamaan daftar di `docs/CONTENT_UPDATE.md`.
  Tujuh mutasi terverifikasi tertangkap, termasuk kategori yang ditambahkan serentak di kode dan
  gate konten (sehingga hanya dokumen yang tertinggal).
- **Tabel provenans konten tidak lagi dapat ketinggalan berkas**: `docs/CONTENT_SOURCES.md`
  menyatakan dirinya mencatat *"asal setiap file konten"*, tetapi tabelnya ditulis tangan dan
  terpisah dari berkas yang benar-benar dikirim di dalam APK — tak ada apa pun yang membandingkan
  keduanya. Berkas konten yang tak tercatat justru yang paling sulit ditemukan: ia ikut terkirim,
  terbaca aplikasi, dan asalnya tak pernah diperiksa siapa pun karena tabel itu satu-satunya daftar
  yang ada. Arah sebaliknya juga sunyi: baris yang menunjuk berkas yang sudah dihapus membuat tabel
  tampak lebih lengkap daripada kenyataan. Kini `TabelProvenansKontenTest` menuntut kesamaan
  **dua arah** antara tabel dan `assets/content/*.json` — termasuk menguraikan bentuk singkat
  (`surah_001/112/113/114.json`) menjadi keempat namanya, sehingga penulisan tabel yang ringkas pun
  tetap terbaca lengkap. Lima mutasi terverifikasi tertangkap.
- **Dokumen yang mengulang aturan kode tidak lagi dapat menyimpang diam-diam**: dua dokumen
  manusia menyalin ulang aturan yang sudah hidup di kode, dan tak ada apa pun yang membandingkan
  keduanya. Pertama, **daftar izin**: `docs/PERMISSIONS.md` — yang ikut dibundel ke aset dan
  ditampilkan apa adanya di bagian *"Izin aplikasi dan alasannya"* pada layar Tentang — menyalin
  daftar `<uses-permission>` dari `AndroidManifest.xml`; pemeriksaan yang ada hanya satu arah
  (setiap izin di dokumen harus ada di manifes), sehingga izin baru yang ditambahkan ke manifes
  akan membuat aplikasi meminta akses yang **tak pernah diterangkan** kepada pengguna maupun
  peninjau toko aplikasi. Kedua, **daftar host resmi**: `SOURCES.md` §6 dan
  `docs/CONTENT_SOURCES.md` sama-sama menuliskan daftar host yang diizinkan gate, padahal daftar
  yang sebenarnya dipakai aplikasi ada di `ContentValidator.allowedHosts`; penjaga yang ada hanya
  menelusuri berkas `.kt`, sehingga kedua dokumen itu luput. Akibatnya mengenai penulis konten:
  host yang ditambahkan di kode membuat dokumen berbohong, dan orang yang mengikuti dokumen
  menambahkan entri dengan domain yang justru **ditolak** aplikasi — berkasnya tampak terpasang,
  lalu pembaca diam-diam kembali ke konten bawaan. Kini arah manifes→dokumen diperiksa
  (`MarkdownRingkasTest.setiapIzinDiManifestDijelaskanDiDokumen`) dan kesepadanan kedua dokumen
  dengan `ContentValidator.allowedHosts` dijaga
  (`SumberResmiSatuTempatTest.dokumenMengulangDaftarHostYangSama`). Enam mutasi terverifikasi
  tertangkap, dua arah.
- **Kunci preferensi baru tidak lagi luput dari pemulihan backup**: `Store.exportJson` menulis
  seluruh isi DataStore apa adanya (`d.asMap()`), sehingga ia lengkap dengan sendirinya; `importJson`
  tidak — ia menyebut satu per satu kunci yang dipulihkan. Dua daftar itu — deklarasi kunci di
  `Store` dan daftar di `importJson` — ditulis terpisah, dan tak ada apa pun yang membandingkannya.
  Bedanya sunyi dan datang pada saat paling buruk: pengguna mencadangkan pengaturannya, memasang
  ulang aplikasi, lalu memulihkan backup — dan pemulihannya **tampak berhasil**, berkasnya terbaca,
  tak ada galat, layar menampilkan pesan sukses, sementara satu pengaturan diam-diam kembali ke
  bawaan tanpa cara mengetahui yang mana kecuali mencoba satu per satu. Itulah yang membuat tiap
  kunci baru menambahkan pemeriksaannya sendiri: tema halaman, tampilan kompas, susunan tahlil, jenis
  suara adzan, pengingat iqomah, pengingat doa adzan, dan jadwal-ikut-lokasi masing-masing punya satu
  di berkas uji fiturnya — sehingga aturan "kunci baru wajib ikut dipulihkan" tinggal tersebar di
  **tujuh** tempat, dan kunci berikutnya tetap akan tertinggal. Pemeriksaan itu pun tidak utuh:
  `substringAfter("fun importJson")` mengembalikan seluruh berkas bila penandanya tidak ada, jadi
  mengganti nama fungsinya membuat semuanya lolos tanpa memeriksa apa pun. Kini ada satu penjaga
  untuk seluruh kelasnya, `StoreBackupLengkapTest`: daftar kunci diambil dari deklarasi `Store`,
  daftar pemulihan dari badan `importJson`, dan keduanya harus memuat nama yang **sama persis** —
  nama yang hilang maupun nama yang tidak pernah dideklarasikan sama-sama gagal, penanda fungsinya
  wajib ada, dan tipe kunci yang belum dikenal penjaga itu ikut dilaporkan. Pemeriksaan per-fitur
  yang tergantikan dihapus; yang tersisa di sana hanya pembekuan nama kunci tersimpannya. Sembilan
  mutasi terverifikasi tertangkap.
- **Keterangan batas timer iqomah kini satu kalimat**: batas tanggung jawab aplikasi atas timer
  iqomah — bahwa waktu iqomah **berbeda tiap masjid** dan karena itu hanya perkiraan pribadi, bukan
  ketentuan syariat — ditulis di **empat** tempat dengan empat kata yang berbeda: dua kali di layar
  Iqomah dan sekali di notifikasi yang berbunyi saat perkiraan waktunya habis. Salinan di notifikasi
  justru versi yang paling pendek — *"Waktu iqomah tiap masjid berbeda — ini pengingat pribadi"* —
  tanpa menyebut bahwa ini bukan ketentuan syariat, padahal itulah batas yang sesungguhnya;
  sedangkan layar menyebut *"jadi ini perkiraan pribadi — bukan ketentuan syariat"*. Pengguna yang
  membuka layar setelah notifikasi berbunyi membaca dua keterangan berbeda untuk keadaan yang sama,
  dan perbaikan pada satu salinan tidak sampai ke salinan lain. Kini satu kalimat di
  `PengingatAdzan.IQOMAH_PERKIRAAN`, dipakai layar Iqomah (di bawah timer **dan** pada penjelasan
  saklarnya) maupun notifikasi. Dijaga `PengingatAdzanTest`: ejaan kalimatnya dipaku, potongan
  khasnya (*"masjid berbeda"*, *"pengingat pribadi"*, *"perkiraan pribadi"*, *"bukan ketentuan
  syariat"*) tidak boleh muncul di berkas lain, dan kedua tempat itu harus benar-benar membaca
  kalimat bersama — bukan menggantinya dengan versi yang dieja sedikit berbeda. Delapan mutasi
  terverifikasi tertangkap.
- **Id bacaan sholat kini satu kosakata**: id yang menghubungkan bundel konten (`sholat_bacaan.json`,
  `sholat_mayit.json`) dengan layar yang menampilkannya dahulu dieja sendiri-sendiri di **empat**
  tempat — peta posisi tubuh (14 id), daftar langkah mode ringkas (8 id), dan daftar langkah takbir
  layar Sholat Ghaib serta Sholat Jenazah (masing-masing 5 id). Keempatnya tidak pernah dibandingkan
  satu sama lain, sehingga satu salah eja pada salah satunya tidak berbunyi apa pun: `cari(id)`
  mengembalikan `null` dan kartu bacaan langkah itu **hilang** sementara judul bernomor di atasnya
  tetap tampil — pengguna melihat *"Takbir 3 → Doa untuk mayit"* tanpa isi dan menyangka doanya memang
  tidak ada; `it.id in listOf(…)` pada mode ringkas sekadar tidak cocok, sehingga satu langkah pokok
  diam-diam terlewat dari panduan yang justru dipakai pemula; dan `Postures.of(id)` mengembalikan
  `null` sehingga ilustrasi posisi tubuhnya hilang tanpa keterangan. Seluruh id kini tinggal di
  `core/sholat/BacaanSholat.kt` (`SEMUA`, `MAYIT`, `RINGKAS`, `TAKBIR_MAYIT`), dan layar sholat tidak
  lagi mengeja id apa pun — urutan takbir sholat mayit pun datang dari satu daftar bersama, sementara
  tiap layar hanya menyimpan judulnya sendiri yang khas, dipetakan lewat id bersama sehingga satu id
  tanpa judul gagal keras alih-alih menghilang diam-diam. Dijaga `BacaanSholatTest`: ejaan keempat
  daftar dipaku, id pada kosakata harus sejajar urut dengan bundel konten, urutan takbir bersama harus
  diakhiri salam pada takbir keempat, dan tidak satu pun berkas `src/main` boleh menuliskan id bacaan
  sebagai literal — kecuali dua kata yang sekaligus kunci skema konten (`niat`, `takbir`), yang
  berkas pemakainya dipaku hanya `ContentRepo.kt` dan `JenisBacaan.kt` supaya pengecualiannya tidak
  melebar. Empat belas mutasi terverifikasi tertangkap.
- **Daftar host sumber resmi kini satu daftar**: aplikasi menolak berkas konten yang `sumber_url`-nya
  di luar daftar host resmi saat runtime, sementara gate CI menilai berkas yang sama saat dibangun —
  tetapi keduanya menyimpan **salinan** daftar itu sendiri-sendiri, satu di Kotlin
  (`ContentValidator.allowedHosts`) dan satu di Python (`tools/validate_content.py`), tanpa apa pun
  yang membandingkannya. Dua salinan berarti dua kebijakan: berkas dengan domain yang hanya ada di
  daftar Python **lolos gate**, tampak *"terpasang"* bagi pengguna, lalu setiap berkasnya ditolak
  pembaca dan aplikasi diam-diam kembali memakai konten bawaan — persis kegagalan sunyi yang sudah
  pernah terjadi pada ejaan kunci `sumber_url`. Sebaliknya, host yang ditambahkan di Kotlin tanpa ikut
  di gate membuat CI gagal pada berkas yang justru sah. Gate kini **membaca** daftarnya dari
  `ContentValidator.kt` — dan gagal keras bila tidak terbaca, supaya gate yang kehilangan daftarnya
  tidak diam-diam meloloskan segalanya; `tools/validate_bundle.py` memakai modul gate itu, jadi ikut
  terbawa. Dijaga `SumberResmiSatuTempatTest`: gate harus menyebut `ContentValidator.kt`, tidak boleh
  memuat salinan daftar, harus memakai pola pengambil yang **sama persis** dengan yang dipaku di uji,
  pola itu harus benar-benar menghasilkan daftar aplikasi, dan berkas Kotlin ketiga yang mulai
  mengeja host resmi harus ketahuan. Tujuh mutasi terverifikasi tertangkap. e50ca26 (fix(konten): daftar host sumber resmi satu daftar)
- **Nama rentang waktu sholat sunnah kini satu tempat**: pengelompokan sholat sunnah menuliskan
  keenam nama rentangnya **dua kali** — sekali sebagai literal pada cabang `KelompokSholat.waktu`,
  sekali lagi pada daftar urutan tampilnya. Keduanya adalah daftar teks yang sama, jadi tak ada yang
  menjaga keduanya tetap sejalan: mengubah nama di salah satu sisi sudah cukup membuat kelompok itu
  **terlempar diam-diam ke urutan paling akhir**, karena `indexOf` yang gagal mengembalikan −1 dan
  tak ada satu pun pesan galat — kelompok "Peristiwa tertentu" yang seharusnya tampil sebelum "Waktu
  lain" mendadak muncul di bawahnya. Kini `waktu` mengembalikan konstanta (`PAGI`, `MALAM`,
  `MENGIRINGI`, `KAPAN_SAJA`, `PERISTIWA`, `LAIN`), dan `URUTAN_WAKTU` menyusun dirinya dari
  konstanta yang sama. Dijaga `KelompokSholatTest`, yang menambah empat uji: setiap nama rentang
  ditulis **sekali** saja di kode, setiap rentang yang dihasilkan punya tempat di urutan, tak ada
  nama mati di urutan, dan rentang tak terbaca selalu terakhir. Dua belas mutasi terverifikasi
  tertangkap.
- **Nama layar kini satu tempat**: nama sebuah layar ditulis ulang di tiap tempat yang menunjuknya,
  dan salinan-salinannya sudah menyimpang — layar yang sama disebut *"Yasin"* di kartu beranda tetapi
  *"Surat Yasin"* di label tujuan tombol "Buka"; *"Adzan"* di kartu beranda tetapi *"Adzan &
  Pengingat"* di menu Alat; *"Kiblat"*, *"Kompas Kiblat"*, dan *"Arah Kiblat"* untuk satu layar yang
  sama; *"Cari"* untuk layar Pencarian; *"Sholat Wajib & Sunnah"* untuk Panduan Sholat; *"Tahlil +
  counter"* dan *"Iqomah + timer"* untuk layar yang counter dan timer-nya memang ada di dalamnya.
  Pengguna menekan *"Kompas Kiblat"* lalu tiba di layar berjudul *"Arah Kiblat"* — tidak ada pesan
  galat, karena aplikasinya memang berjalan benar; yang berbeda hanya **nama**-nya. Kini tinggal di
  `NamaLayar` (`core/util`), dan setiap tempat yang menyebut sebuah layar — kartu beranda, menu
  Ibadah/Alat, pintasan di layar sholat, tab bawah, `RuteKonten.namaTujuan`, dan judul layarnya
  sendiri — membaca nama dari sana. Dijaga `NamaLayarSatuTempatTest` (11 uji), yang menuntut dua hal
  terpisah: tidak ada salinan nama di luar `NamaLayar`, **dan** tidak ada nama yang tertukar — tiap
  tempat yang menunjuk sebuah layar harus memakai nama layar itu, bukan nama layar lain. Judul menu
  Ibadah dan Alat sekaligus memakai tipografi judul yang sama dengan layar lain. Dua belas mutasi
  terverifikasi tertangkap.
- **Nama kendali antarmuka kini satu tempat**: tiga nama yang muncul di lebih dari satu tempat
  masih dieja ulang di tiap pemakaian. *"Pengaturan bacaan"* adalah judul sheet `BacaanSettingsSheet`
  **dan** label tombol yang membukanya di sepuluh layar — sebelas tulisan untuk satu nama, sehingga
  mengganti nama sheet-nya meninggalkan sepuluh tombol yang menyebut nama lama: tombol tidak lagi
  menyebut apa yang dibukanya. *"Layar penuh"* adalah label chip di enam layar bacaan, dengan satu
  varian yang memang berbeda (`LAYAR_PENUH_IMAM` — pada Sholat Ghaib layar penuh sekaligus menampilkan
  panduan mode imam). *"Coba lagi"* bahkan ditulis dua kali **di dalam berkas yang sama**: sebagai
  bawaan `labelTombol` pada `EmptyState` dan sebagai literal tombol pada `ErrorState`. Ketiganya kini
  tinggal di `NamaAntarmuka`, sehingga nama kendali dan komponen yang memakainya tidak dapat berbeda
  pendapat. Dijaga `NamaAntarmukaSatuTempatTest` (10 uji baru), yang juga menuntut varian imam tetap
  terbaca sebagai varian dari nama dasarnya dan tiap layar memakai varian yang benar — bukan sekadar
  "ada konstanta". Sepuluh mutasi terverifikasi, termasuk pemindai komentar yang diuji agar tidak
  menuduh KDoc yang justru menjelaskan perbaikannya.
- **Nama saklar pengingat kini satu tempat**: satu saklar dapat dinyalakan/dimatikan dari beberapa
  layar, dan tiap layar menuliskan namanya sendiri. Kalimat penjelasnya sudah lama disatukan di
  `PengingatAdzan`, tetapi **namanya** belum — dan salah satunya sudah berkembang menjadi dua:
  saklar utama `Store.NOTIF` bernama *"Pengingat waktu sholat"* di beranda tetapi *"Pengingat
  ibadah"* di Pengaturan. Pengguna yang mematikan pengingat di beranda lalu membuka Pengaturan
  menemukan saklar yang sama dengan nama lain, atau mengira keduanya pengaturan yang berbeda.
  Nama saklar *"Pengingat membaca doa setelah adzan"* (`Store.DOA_ADZAN_REMINDER`) juga ditulis
  lengkap di dua layar (Adzan dan Iqomah) yang sama-sama mengaturnya. Keduanya kini tinggal di
  `PengingatAdzan` (`NAMA_PENGINGAT_WAKTU`, `NAMA_PENGINGAT_DOA`), dan ujinya menuntut lebih dari
  sekadar "memakai konstanta": tiap tempat saklar harus menyebut nama miliknya **dan tidak
  menyebut nama saklar yang lain**, karena nama yang tertukar sama menyesatkannya dengan saklar
  tanpa nama. Dijaga `PengingatAdzanTest` (4 uji baru), dengan enam mutasi terverifikasi.
- **Rujukan baris progres kini satu tempat**: baris progres bacaan disimpan sebagai pasangan
  `(jenis, rujukan)`. Jenisnya sudah lama datang dari `JenisBacaan`, tetapi **rujukannya** masih
  diketik ulang di tempat pemakaian: `"idx"` dan `"count"` muncul sepuluh kali di
  `TahlilViewModel` — penulis sekaligus pembacanya — lalu diketik ulang lagi di `SettingsScreen`,
  yang mengosongkan progres Tahlil saat pengguna mengganti susunan; `"wudhu"` diketik di tiga
  tempat di `WudhuScreen` padahal jenisnya sudah dari kosakata bersama. Karena penulis dan pembaca
  baris yang sama tinggal di berkas berbeda, satu ejaan yang berubah di salah satu sisi tidak
  menghasilkan galat apa pun: pengguna menekan "mulai dari awal" dan penghitungnya tidak bergerak
  (baris baru ditulis, baris lama tetap terbaca), atau tanda "sudah dipelajari" di panduan wudhu
  hilang sendiri. Semuanya kini membaca `KunciProgres` di `core/util/`, dan aturannya dibuat lebih
  tegas: **tidak ada satu pun pemanggilan `progress`/`setProgress` yang boleh memberi rujukan berupa
  literal** — rujukan yang berupa id konten (mis. id sholat) tetap boleh karena ia variabel, bukan
  ejaan yang disalin. Nilainya dibekukan karena baris itu sudah ada di perangkat pengguna. Dijaga
  `KunciProgresSatuTempatTest` (6 uji), dengan enam mutasi terverifikasi.
- **Jenis bacaan tersimpan kini satu tempat**: bagian sebelum `:` pada id bacaan — `yasin`, `tahlil`,
  `dzikir`, `adzan`, `iqomah`, `doa`, `ghaib`, `jenazah`, `bacaan`, `niat`, `langkah`, `search` —
  adalah **kunci sambung** antara penulis dan pembaca: layar menulisnya sebagai awalan id kartu yang
  disimpan `BacaanCard` ke favorit, riwayat, dan progres, lalu `RuteKonten` membacanya kembali untuk
  menentukan layar yang dibuka tombol "Buka". Keduanya dahulu mengeja jenisnya sendiri-sendiri —
  `"yasin"` di layar Yasin **dan** di `RuteKonten`, `"adzan"` di layar Adzan dan di `RuteKonten` —
  sehingga satu huruf yang berubah di salah satu sisi membuat favorit terbuka ke layar yang salah
  atau berakhir *"Layar tujuan tidak dikenal"*, **tanpa satu pun pesan galat**; `PreferensiSusunan`
  bahkan menyimpan ejaan ketiga untuk `"tahlil"`. Kini semuanya membaca kosakata bersama
  `JenisBacaan` di `core/util/`, lengkap dengan pemisah id dan aturan membacanya
  (`id`/`pisah`/`jenisDari`) — begitu pula `splitContentId` dan migrasi favorit warisan di
  `YasinApp`, yang dahulu menyalin pemisah `':'` sendiri. Id yang tersimpan **tidak berubah satu
  byte pun** (`yasin:58`, `ghaib:niat:syafii`, `langkah:<id sholat>:<id bacaan>`), sehingga favorit,
  riwayat, dan progres lama tetap menunjuk bacaan yang sama. Dijaga `JenisBacaanSatuTempatTest`,
  yang sekaligus mengunci ejaan tiap jenis: string itu tersimpan di perangkat dan bertahan melintasi
  pembaruan aplikasi, jadi menggantinya harus disengaja dan disertai migrasi.
- **Sebutan untuk hal yang sama kini satu ejaan**: tiga sebutan ditulis di beberapa tempat
  sekaligus. **Nama berkas modul sholat khusus** (`sholat_ghaib.json`, `sholat_jenazah.json`) ada di
  layar Sholat Ghaib, layar Sholat Jenazah, dan indeks pencarian; nama berkas adalah kunci ke bundel
  konten, jadi salah ketik di satu tempat membuat layar menampilkan "konten tidak tersedia"
  sementara pencarian tetap mendaftarkannya. Kini keduanya tinggal di `BerkasKonten` — bersama
  layar tujuannya, sebab pencarian harus menunjuk ke mana hasilnya membuka — dan sebuah uji
  memastikan berkas yang disebutnya benar-benar ada di `assets/content`. **Judul satu ayat Yasin**
  (`Yasin ayat 58`) ditulis di `YasinViewModel` (riwayat & favorit) dan di indeks pencarian,
  sehingga ayat yang sama dapat muncul dengan dua nama; kini `JudulBacaan.yasinAyat(nomor)`.
  **Nama mazhab Asar** beserta faktor bayangannya (`Syafi'i (1)`) ditulis di menu Jadwal dan menu
  Pengaturan yang keduanya mengatur `Store.ASAR` — angkanya bahkan diketik langsung di kepala layar
  Jadwal padahal faktor itu dipakai perhitungan; kini `JadwalHariIni.ASAR_SEMUA`/`asarLabel`/
  `asarLabelFaktor` membacanya dari `asarFactor`. Sekalian: mengubah mazhab Asar dari menu
  Pengaturan dahulu hanya menyimpan nilainya — pengingat yang sudah terjadwal tetap memakai mazhab
  lama sampai ada hal lain memicu penjadwalan ulang; kini layar itu menyusun ulang pengingat seperti
  menu Jadwal. Dijaga `SebutanSatuTempatTest`.
- **Kalimat penjelas keadaan yang sama kini tinggal di satu tempat**: tiga kalimat yang dilihat
  pengguna ditulis berulang, dan tiap salinan dapat berbeda sendiri. *"Belum ada perbaikan lokasi
  GPS…"* ada di `JadwalViewModel` **dan** `KiblatViewModel` — penjelasan atas satu kegagalan yang
  sama, sehingga pengguna yang berpindah layar membaca dua sebab berbeda; kini sebabnya satu di
  `PesanLokasi`, sedangkan **saran**nya tetap berbeda karena memang berbeda jalan keluarnya (Jadwal
  punya pemilih kotanya sendiri, Kiblat tidak). Saran *"Berkas … tidak ditemukan di aplikasi.
  Pasang ulang aplikasi bila ini terus terjadi."* ada di empat layar (Tahlil, Pengaturan, Dzikir,
  Adzan), masing-masing menuliskan sebabnya sendiri; kini kalimatnya disusun `PesanKonten.berkasTidakAda(nama)`
  dan pemanggil hanya menyebut **berkas mana** yang hilang. Penjelasan pengingat "baca doa setelah
  adzan" ada di layar Adzan **dan** layar Doa Adzan dengan kata-kata masing-masing, padahal
  keduanya mengatur saklar yang sama — sebab, ikut-saklar, dan batas syariatnya kini dari
  `PengingatAdzan` (`DOA_SEBAB`/`DOA_IKUT_SAKLAR`/`DOA_BUKAN_SYARIAT`), dan jeda 5 menitnya
  (`DOA_DELAY_MIN`) dibaca penjadwal dari konstanta yang sama dengan yang disebut penjelasan itu —
  dahulu penjadwal menyimpan angkanya sendiri sehingga penjelasan di layar dapat menyebut angka
  yang tidak pernah dipakai notifikasi. Dijaga `PesanKeadaanSatuTempatTest`.
- **Urutan nama waktu sholat punya satu tempat**: pasangan nama→jam sholat (`"Subuh"` ↔
  `t.subuh`, …) ditulis di **tiga** tempat. `JadwalHariIni` adalah pemiliknya, tetapi
  `PrayerCalc.next` menyalinnya sendiri lalu mengembalikan **nama saja**, dan baris jam beranda
  menyalinnya sekali lagi. Ketiganya harus sepakat tanpa apa pun yang menjaganya: bila salah satu
  bergeser, hitung mundur beranda menunjuk satu waktu sementara baris jam di bawahnya menampilkan
  jam waktu lain — tanpa satu pun pesan galat. Pemanggil `next` pun harus mencarikan jamnya
  sendiri lewat `JadwalHariIni.jam(...)` dengan cabang cadangan `?: times.isya`, cabang yang
  diam-diam menampilkan jam sholat lain daripada tak ada. `PrayerCalc.next` kini dihapus;
  `JadwalHariIni.berikutnya()` mengembalikan **nama, jam, dan sisa menitnya sekaligus** (tipe
  `JadwalHariIni.Berikutnya`) dengan urutan dari `ENAM_WAKTU` yang sama dengan `jam()`, `semua()`,
  dan `adzan()` — sehingga nama dan jamnya tak dapat dipisahkan lagi, dan tak ada cabang cadangan
  yang perlu ditebak. Baris jam beranda memakai `LIMA_WAKTU.zip(adzan(times))`. Penjaga
  `pasanganNamaJamHanyaDitulisDiJadwalHariIni` gagal bila medan `PrayerTimes` diakses langsung dari
  berkas lain, dan `PrayerCalcTest` kini mengambil urutan field dari `JadwalHariIni.semua()`.
- **Zona waktu tampilan punya satu aturan, dan tak ada layar yang menyusunnya sendiri**: `Store.TZ`
  menyimpan id zona waktu pilihan pengguna, dan dua bentuk zona dipakai di seluruh aplikasi —
  `TimeZone` untuk jam beranda, penjadwal pengingat, menu Adzan, dan layar Jadwal; `ZoneId` untuk
  tanggal butir info harian. Keduanya punya aturan sendiri-sendiri untuk id yang **tak dikenal**:
  `TimeZone.getTimeZone` mengembalikan **GMT** diam-diam, sedangkan `ZoneId.of` melempar. Id yang
  rusak — bukan kasus teoretis, sebab `Store.TZ` ikut backup/pemulihan sehingga nilai dari versi
  lain dapat masuk tanpa melewati daftar pilihan layar Pengaturan — karena itu membuat jam beranda
  dan penjadwal pengingat memakai GMT sementara kartu info harian memakai zona perangkat: dua waktu
  berbeda untuk hari yang sama. Beranda pun menyusun zonanya sendiri langsung di composable
  (`if (tzId.isBlank()) TimeZone.getDefault() else TimeZone.getTimeZone(tzId)`), salinan aturan yang
  ketiga. Aturannya kini satu — `JadwalHariIni.zonaId`, jatuh ke zona perangkat untuk id kosong
  **maupun** tak dikenal — dan `JadwalHariIni.zona` hanya bentuk `TimeZone`-nya, `InfoHarian.zona`
  memakainya, dan beranda memanggil `JadwalHariIni.zona()`. Dijaga `JadwalHariIniTest`, termasuk
  penjaga bahwa tidak ada berkas di `feature/` yang menyusun zona waktunya sendiri.
- **Ejaan kunci konten dibaca sama oleh pemeriksa dan pembaca**: skema menerima dua ejaan untuk
  sumber tingkat berkas (`sumber_url`/`sumberUrl`) dan untuk rujukan berkas
  (`rujukan_file`/`rujukanFile`, ditambah larik `rujukan`). `BundelKonten` dan gerbang CI bundel
  mengenal keduanya, tetapi **pembaca** kontenlah yang tertinggal: `ContentRepo` hanya membaca
  `sumber_url` (kecuali `dzikir()`, satu-satunya yang mengenal `rujukanFile`), sedangkan Tahlil dan
  bacaan sholat membaca `rujukan_file` saja. Bundel ber-`sumberUrl` karena itu **lolos pemasangan**
  dan dilaporkan *"terpasang"*, lalu setiap berkasnya ditolak pembaca saat dibuka — tanpa sumber
  resmi, berkas pembaruan dianggap tak bersumber — sehingga aplikasi diam-diam kembali ke konten
  bawaan: pembaruan yang tampak berhasil tanpa mengubah apa pun, tanpa satu pun pesan yang menyebut
  sebabnya. Pada Tahlil dan bacaan sholat hasilnya teks **kosong tanpa galat**, sebab rujukan
  ber-`rujukanFile` sudah "diperiksa" sebagai sah tetapi tidak pernah dibaca. Daftar ejaan kini
  hidup di satu tempat — `ContentValidator.KUNCI_SUMBER`/`sumberBerkas()` untuk sumber,
  `Rujukan.KUNCI_RUJUKAN`/`rujukanTeks()`/`rujukanTeksSemua()` untuk rujukan — dan seluruh pemeriksa
  maupun pembaca memakainya lewat fungsi bersama, termasuk `ContentUpdateManager` saat membaca
  kembali metadata yang ditulisnya sendiri. `rujukanTeksSemua` mengembalikan **setiap** ejaan yang
  ada, bukan hanya yang pertama: pemeriksa menelusuri tiap kemunculan kunci rujukan, jadi pembaca
  yang hanya mengambil satu akan memeriksa sesuatu yang tidak pernah ia baca. Dijaga
  `KunciKontenSatuTempatTest`, `RujukanTest`, dan `ContentValidatorTest`.
- **Rujukan berkas pada bundel pembaruan diperiksa saat dipasang, bukan saat layarnya dibuka**:
  entri konten dapat **menunjuk** lafaz yang sudah terverifikasi di berkas lain
  (`rujukan_file` = `berkas.json#id`, larik `rujukan`) alih-alih menyalinnya. Tetapi
  `BundelKonten` hanya memeriksa sumber resmi, kategori, harakat, dan placeholder — tidak pernah
  sasarannya. Bundel dengan rujukan mati karena itu **diterima sebagai sah**, lalu
  `ContentRepo.doc` melempar `FileNotFoundException` di dalam `remember { repo.dzikir() }` pada
  layar, sehingga satu rujukan mati menghentikan **seluruh** layar Dzikir/Tahlil/Panduan Sholat
  tanpa satu pun petunjuk sebabnya — jauh dari tempat yang dapat diperbaiki pengguna. Kini
  `BundelKonten.periksaRujukan` menolak bundel yang merujuk berkas tak ada (di dalam bundel
  maupun di antara berkas bawaan), entri `#id` yang tidak ada di berkas target, bentuk yang salah
  (`"rujukan"` berupa teks padahal pembacanya memakai `getJSONArray`), dan rujukan kosong.
  Rujukan yang tetap lolos — mis. berkas bawaan yang sasarannya hilang karena satu berkas dihapus —
  tidak lagi menjatuhkan layar: `resolveArabLatinTerjemah` mengembalikan teks kosong sehingga jalan
  mundur ke teks milik entri sendiri (`o.optString("arab", a)`) yang sudah ada tetap bekerja.
  Dijaga `BundelKontenTest`.
- **Beranda dan layar Favorit tidak lagi membaca aturan tujuan dengan cara berbeda**: `RuteKonten`
  memutuskan layar tujuan sebuah bacaan tersimpan, tetapi beranda memanggil `ruteTerakhir` **tanpa**
  id kelompok dzikir lalu `namaTujuan` tanpa argumen apa pun, sementara layar Favorit menyertakan
  keduanya. Jenis yang sama karena itu dapat terbaca berbeda di dua layar: bacaan dzikir terakhir
  tampil sebagai *"Layar tujuan tidak dikenal"* di beranda walau layar Favorit mengenalinya, dan nama
  tujuan yang kosong membuat baris tersimpan tampak seperti tautan rusak. Rute dan namanya kini
  diputuskan bersama lewat `RuteKonten.tujuan(kind, grupDzikir)` / `tujuanTerakhir(last, grupDzikir)`,
  dan beranda menerima id kelompok dzikir dari `HomeViewModel` — dari **pembacaan bundel yang sama**
  dengan butir info harian, sehingga satu pembacaan menghasilkan satu sebab kegagalan. Kalimat
  *"Layar tujuan tidak dikenal"* kini satu konstanta (`RuteKonten.TIDAK_DIKENAL`): dahulu ia disalin
  ke `FavoritScreen` dua kali sehingga satu baris tanpa tujuan menampilkannya **dua kali
  berturut-turut**, dan `HomeScreen` menyimpannya sekali lagi. Dijaga `RuteKontenTest`.
- **Berkas konten yang gagal dibaca tidak lagi menyembunyikan domainnya dari layar Tentang**:
  layar Tentang menjanjikan bahwa daftar sumbernya *"tidak dapat bertambah diam-diam"*, tetapi
  `ContentRepo.sumberDipakai()` melewati berkas konten yang gagal diurai
  (`mapNotNull { runCatching { doc(f) }.getOrNull() }`) dan tetap mengembalikan daftar yang tampak
  utuh — sehingga daftar itu justru dapat **menyusut** tanpa satu pun tanda, dan bagi pengguna
  daftar yang kehilangan satu domain tidak dapat dibedakan dari daftar yang memang lengkap.
  Kegagalannya kini dibawa keluar sebagai `SumberBundel(host, gagal)`: berkas yang tak terbaca
  beserta sebabnya dicatat, dan layar Tentang menampilkannya di atas daftar agar janji
  "tidak bertambah diam-diam" tidak berhenti pada satu arah saja. Kegagalan membaca direktori
  aset pun tidak lagi menyamar sebagai "tidak ada sumber". Dijaga `TentangTest`.
- **Kegagalan membaca kelompok dzikir tidak lagi menyamar sebagai "Layar tujuan tidak dikenal"**:
  `FavoritScreen` membaca id kelompok dzikir dari bundel konten dengan
  `runCatching { repo.dzikir() … }.getOrDefault(emptySet())`. Kegagalan membaca bundel karena itu
  menjadi himpunan kosong, dan setiap baris favorit/riwayat **dzikir** — yang `kind`-nya adalah id
  kelompok, bukan `"dzikir"` — jatuh ke keterangan *"Layar tujuan tidak dikenal"*. Padahal tujuannya
  memang dikenal (layar Dzikir & Doa); yang gagal adalah mengenali id kelompoknya, sehingga pengguna
  menyimpulkan bacaannya hilang dan menandainya ulang. Id kelompok kini dibaca `FavoritViewModel`
  dan sebab kegagalannya dibawa ke layar lewat `dzikirGagal` — ditampilkan di atas daftar, sama
  seperti `kotaGagal` pada layar Jadwal — bukan disamarkan. Dijaga `RuteKontenTest`.
- **URL sumber di dalam daftar JSON tidak lagi luput dari pemeriksaan**: aturan `SOURCES.md`
  mengharuskan setiap URL yang dinyatakan sebagai **sumber** berasal dari domain resmi, dan layar
  Tentang menjanjikan kepada pengguna bahwa *"berkas konten yang menyebut domain lain ditolak saat
  dibangun maupun saat diperbarui"*. Kenyataannya penelusurnya hanya menangani objek: elemen di
  dalam **daftar** tidak pernah diperiksa, sehingga `sumber_tambahan` — yang berbentuk daftar URL
  pada `sholat_ghaib.json` dan `sholat_jenazah.json` — dapat memuat domain mana pun tanpa satu pun
  pemeriksaan gagal. Lubangnya dibuktikan dengan menyisipkan domain non-resmi ke elemen pertama
  `sumber_tambahan`: gate tetap melaporkan `0 galat`. Kini kunci induk dibawa turun ke elemen daftar
  di **ketiga** jalur yang memakainya — gate `tools/validate_content.py`, penelusur bersama
  `ContentValidator.sumberUrl`, dan daftar sumber layar Tentang (lewat `ContentRepo.sumberDipakai`)
  — supaya ketiganya tidak dapat berbeda. Karena URL di `sumber_tambahan` kebetulan semuanya resmi,
  kehilangan kemampuan menelusuri daftar **tidak terlihat** dari hasil hijau; uji karenanya menuntut
  penelusur benar-benar membaca isi daftar pada bundel nyata, bukan sekadar tidak menemukan
  pelanggaran. Dijaga `ContentSourceTest` dan `TentangTest`.
- **"Info Islami harian" di beranda kini benar-benar harian**: kartu itu memuat **satu kalimat
  tetap** — *"Perbanyak sholawat di hari Jumat (HR Abu Dawud). Sumber: sunnah.com"* — yang
  ditampilkan setiap hari. Judulnya "harian", isinya hari Jumat: pada hari Senin pengguna membaca
  anjuran yang menyebut hari Jumat, dan sejak hari kedua kartu itu berhenti memberi apa pun yang
  baru — padahal `plan.txt` §"Beranda Utama" meminta *"kartu informasi Islami harian"*. Isinya kini
  berganti mengikuti tanggal, dan **tidak satu pun teks baru dikarang**: butir harian diambil dari
  pustaka dzikir yang sudah terverifikasi di bundel konten (lafaz berharakat, terjemahan, dan
  sumbernya ikut ditampilkan), sedangkan hari Jumat memakai anjuran sholawat yang memang khusus hari
  itu. Tanggalnya diikuti dari zona waktu tampilan, sama seperti jam di atasnya, sehingga kartu tidak
  menyebut hari yang berbeda dari tanggal yang tertera. Bundel konten yang tidak terbaca menyisakan
  kartu tanpa butir **beserta sebabnya** — bukan butir milik hari lain. Aturannya murni (tanpa
  Android) di `InfoHarian` dan dijaga `InfoHarianTest`.
- **Kegagalan memutar adzan tidak lagi ditelan**: aplikasi tidak menyertakan berkas adzan (lisensi),
  sehingga berkasnya dipilih pengguna sendiri dan **berkas yang dipindah atau dicabut izinnya adalah
  keadaan yang wajar**. Dahulu dua kegagalan pada jalur itu dibuang begitu saja: nilai balik
  `AdzanPlayer.playOnce` diabaikan, dan kegagalan `setForeground` ditelan `runCatching`. Akibatnya
  yang terdengar adalah **hening**: notifikasi senyap sudah tampil, tidak ada suara, dan tidak ada
  satu pun jejak untuk menelusuri sebabnya — pengguna yang kehilangan suara adzan juga kehilangan
  cara mengetahuinya. Kini penolakan layanan latar oleh sistem (mungkin sejak Android 12) mematikan
  audio **sebelum** notifikasi dipilih, sehingga kanal bersuara yang dipakai — pengguna tetap
  dikejutkan tepat waktu meski berkasnya bermasalah; dan bila berkasnya sendiri gagal diputar,
  sebabnya dicatat ke `logcat` (`Log.w(TAG)`) **dan** notifikasi senyap tadi **diganti** (id sama,
  bukan ditumpuk) oleh notifikasi yang menyebut berkas adzan tidak dapat diputar beserta jalan
  keluarnya. Kanal notifikasi kini dipilih dari audio yang **benar-benar** diputar
  (`notifyAdzan(nama, audio, metode)`), bukan dari niat memutarnya. Dijaga `LapisanAudioTest`.
- **Daftar langkah sholat yang kosong tidak lagi menghentikan aplikasi**: bundel konten dapat
  diperbarui pengguna lewat layar "Pembaruan konten", sehingga id sholat yang dahulu ada bisa hilang
  dari `sholat_bacaan.json` dan daftar langkahnya menjadi kosong. Dahulu baris
  `steps[step.coerceIn(0, steps.size - 1)]` menghitung `coerceIn(0, -1)` — **rentang kosong** — dan
  aplikasi berhenti begitu layar ini dibuka, sementara bilah kemajuan membagi dengan `steps.size`.
  Kekosongan itu kini ditangani lebih dahulu dan **diberitahukan** (sebabnya serta cara memuat ulang
  bundel), dan bagian sesudahnya — tautan dzikir setelah sholat dan catatan mazhab — tetap
  ditampilkan karena tetap berguna. Dijaga `LangkahSholatTest`.
- **Daftar kota yang gagal dibaca tidak lagi menjadi daftar kosong tanpa keterangan**:
  `JadwalViewModel` membaca daftar kota dengan `runCatching { repo.kota() }.getOrDefault(emptyList())`,
  sehingga bundel konten yang bermasalah membuat tombol "Kota: …" membuka **daftar kosong tanpa satu
  pun penjelasan** — pengguna menyimpulkan tombolnya rusak, padahal bundelnya yang bermasalah.
  Sebabnya kini dibawa ke layar lewat `kotaGagal`, sejalan dengan `gagalMuat` untuk preferensi, dan
  layar menampilkannya saat daftarnya kosong. Dijaga `JadwalLokasiTest`.
- **Konversi satuan azimut tidak lagi ditulis ulang di layar**: layar Kiblat menghitung sendiri
  `kiblat * MIL_PER_DEG` dengan konstanta `17.7778` miliknya sendiri, sedangkan aturan satuan
  (`TampilanKompas`) sudah memutuskan satuan mana yang sah dan bagaimana ia dinamai. Satuan yang
  ditambahkan kelak harus tahu cara mengonversi agar tidak tampil sebagai derajat — persis kerusakan
  yang pernah terjadi pada kunci satuannya (dahulu ditulis di tiga berkas). Konversinya kini tinggal
  di `TampilanKompas.formatAzimut`, dengan perilaku yang sama seperti `labelSatuan`: satuan tak
  dikenal diperlakukan sebagai derajat, sehingga pilihan yang rusak tidak mengubah angkanya. Dijaga
  `TampilanKompasTest`.
- **Penjaga "isi berkas" tidak lagi tertipu oleh komentarnya sendiri**: beberapa uji di repositori
  ini bekerja dengan mencari potongan kode di dalam berkas lain ("layar ini tidak boleh lagi
  menghitung tujuannya sendiri"). KDoc yang menjelaskan pola lama memuat tulisan yang **sama persis**
  dengan yang dilarang, sehingga penjaganya gagal justru karena penjelasannya bagus — keliru tiga
  kali dalam satu rangkaian perubahan. Pemindai yang membuang komentar lebih dahulu kini tinggal di
  satu tempat (`KodeSumber`), bukan salinan yang berbeda-beda di tiap berkas uji — persis kekeliruan
  yang sedang dihindari penjaga yang memakainya.
- **"Terakhir dibaca" di beranda membuka layar yang benar**: beranda memutuskan tujuannya sendiri
  dengan `if (last.startsWith("yasin")) YASIN else FAVORIT`, sedangkan `Store.LAST` hanya pernah
  berisi `yasin:…` dan `tahlil:…` — jadi membaca Tahlil lalu menekan **"Lanjutkan"** membuka layar
  **Favorit**, bukan Tahlil. Layar Favorit sendiri sudah memetakan nilai yang sama dengan benar,
  sehingga satu nilai punya dua jawaban berbeda. Kini keduanya memakai satu aturan di `RuteKonten`
  (`ruteTerakhir`), tombol menampilkan nama layar tujuannya, dan jenis yang tidak punya layar
  sendiri ditampilkan sebagai keterangan — bukan diarahkan ke layar lain. Dijaga `RuteKontenTest`.
- **Bawaan preferensi kini satu rumah** (`BawaanPreferensi`): nilai bawaan ditulis ulang sebagai
  literal di setiap tempat yang membaca preferensinya — `store.get(Store.SHOW_ARAB, true)` di
  sebelas layar, `store.get(Store.NOTIF, true)` di empat berkas, batas koreksi Hijriah `-2`/`2` di
  dua tombol. Preferensinya satu kunci, tetapi bawaannya bercabang: begitu satu layar mengubah
  bawaannya, layar lain diam-diam tidak ikut berubah, dan pengguna yang belum pernah menyentuh
  pengaturannya melihat perilaku berbeda di tiap layar — kerusakan yang pernah benar-benar terjadi
  pada ukuran bacaan (`UkuranBacaan`). Seluruh bawaan kini ada di satu objek murni-tanpa-Android,
  termasuk pembatas koreksi Hijriah (`koreksiHijriah`), dan **tidak satu pun nilai berubah** — ini
  penggabungan salinan, bukan perubahan perilaku. `BawaanPreferensiTest` memindai seluruh
  `app/src/main` dan gagal bila ada pembacaan preferensi yang membawa bawaannya sendiri sebagai
  literal.
- **`workflow_dispatch` pada alur rilis tidak lagi menerbitkan rilis palsu**: `release.yml`
  mendeklarasikan `workflow_dispatch`, tetapi langkah `softprops/action-gh-release` tidak punya
  pembatas ref — dan action itu menormalkan `github.ref_name` menjadi nama tag. Akibatnya menjalankan
  alur rilis dari sebuah cabang (mis. untuk menguji build rilis) akan mencoba menerbitkan rilis
  bernama cabang itu. Kini langkah rilis dijaga `github.ref_type == 'tag' || inputs.tag != ''`, dan
  dispatch mendapat masukan **`tag`**: diisi → menerbitkan rilis untuk tag itu, dikosongkan → sekadar
  menguji build rilis tanpa menerbitkan apa pun. Alur tag (`v*.*.*`) tidak berubah.
- **Higiene berkas teks**: 13 berkas konten JSON (`adzan`, `ayat_kursi`, `dzikir`, `kota`,
  `sholat_bacaan`, `sholat_daftar`, `surah_001/112/113/114`, `tahlil`, `tahlil_full`,
  `yasin_full`) tidak diakhiri baris baru, dan `YasinApp.kt` menyisakan satu baris kosong di
  akhir — keduanya menimbulkan "\\ No newline at end of file" pada `git diff` dan derau pada tiap
  suntingan berikutnya. Dirapikan `tools/format_teks.py`; diff-nya murni spasi/baris baru (tidak
  satu karakter bermakna berubah, dibuktikan `git diff -w --ignore-blank-lines` yang kosong), dan
  ke-18 berkas JSON tetap sah dibaca. Dijaga gate `format_teks.py` di `ci.yml`.
- **Pilihan tampilan tidak lagi lenyap saat perangkat diputar**: `MainActivity` tidak mengunci
  orientasi (`android:screenOrientation` tidak ada di manifest), jadi memutar perangkat membangun
  ulang Activity beserta seluruh komposisinya — dan apa pun yang disimpan di `remember` biasa ikut
  hilang. Yang paling merugikan adalah posisi **langkah panduan sholat**: pengguna yang sedang di
  langkah ketujuh terlempar kembali ke langkah pertama hanya karena memutar ponsel. Hal yang sama
  terjadi pada tab panduan sholat dan kelompok dzikir, cara pengelompokan, mode layar penuh
  (Yasin, Tahlil, Kiblat, Dzikir, Ghaib, Jenazah, Iqomah), mode jamaah dan panel susunan Tahlil,
  mode ringkas dan tanda selesai panduan sholat, mode baca fokus dan layar tetap menyala Yasin,
  daftar bookmark, serta kata kunci yang sedang diketik di Yasin dan Pencarian — semuanya kini
  `rememberSaveable`. Keadaan yang **sengaja** tetap `remember` (panel pengaturan modal, indeks
  pencarian dan pesan galat yang dibangun ulang oleh efek, penghitung percobaan ulang) dinyatakan
  terang-terangan di `KeadaanLayarSaatDiputarTest`, supaya tidak ada yang "memperbaikinya" keliru.
- **Bilah sistem tidak lagi memakan tepi layar**: `plan.txt` §"UI/UX dan Navigasi" meminta *"Layout
  responsif untuk berbagai ukuran layar"*, tetapi yang dijaga baru **lebarnya** — inset bilah sistem
  sama sekali tidak dihitung. Jendela memakai bilah berlatar warna, sehingga pita di sekitar poni
  (notch) dan di belakang bilah gestur menjadi ruang mati, dan ikon bilah sistem mengikuti tema
  **perangkat** — bukan tema yang dipilih pengguna, sehingga memilih tema yang berlawanan dengan
  perangkatnya meninggalkan ikon status bar terang di atas latar terang. Kini `MainActivity`
  memanggil `enableEdgeToEdge()` **sebelum** `setContent` (jendela harus diatur sebelum bingkai
  pertama digambar), warna ikon bilah status dan navigasi disinkronkan dari nilai `dark` yang sama
  dengan tema aplikasi lewat `SideEffect`, dan inset-nya ditambahkan sekali di `AppNav` oleh
  `Scaffold` — yang bawaannya memang `WindowInsets.systemBars` — sehingga setiap layar ikut tanpa
  pengkabelan per layar. Warna bilah di `themes.xml` sengaja **dibiarkan**: itu nilai untuk jendela
  pembuka sebelum Compose menggambar, dan zamrud `#0B7A55` memang butuh ikon terang. Ini juga
  menyiapkan aplikasi bila `targetSdk` kelak dinaikkan: mulai API 35 tepi-ke-tepi diberlakukan
  sistem, dan tata letak yang tak menghitung inset akan tertutup bilah. Dijaga
  `TataLetakResponsifTest` (`aplikasiMenggambarTepiKeTepi`, `insetSistemDitambahkanDiNavigasi`,
  `ikonBilahSistemMengikutiTemaAplikasi`), yang juga menolak `Scaffold` yang mematikan insetnya
  sendiri dengan `WindowInsets(0)`.
- **Bawaan konfigurasi jadwal dan pengingat kini punya satu rumah, bukan sembilan salinan**: kuncinya
  memang satu, tetapi **bawaannya** bercabang di mana-mana. Koordinat Jakarta (`-6.2`/`106.8`) ditulis
  sembilan kali di `PrayerScheduler`, `HomeViewModel`, `JadwalViewModel`, `KiblatViewModel`, dan layar
  Adzan; `"KEMENAG"` lima kali, `"syafii"` lima kali (termasuk `JadwalViewModel.setAsarHanafi` yang
  memetakannya sendiri dari boolean), `"Jakarta"` tiga kali, `"0,0,0,0,0,0"` empat kali, zona waktu
  `""` empat kali, `"derajat"`/`"mil"` tiga kali, dan CSV saklar `"1,1,1,1,1"` dua kali. Tak ada satu
  pun tempat yang tahu berapa bawaannya seharusnya: bila salah satunya berbeda, layar Jadwal, arah
  Kiblat, layar Adzan, dan pengingat latar menghitung untuk tempat yang berlainan **tanpa satu pun
  pesan galat** — pengguna hanya melihat dua jam yang tidak sama untuk sholat yang sama. Semuanya kini
  tinggal di rumah masing-masing: `JadwalHariIni` (`LAT_DEFAULT`, `LON_DEFAULT`, `KOTA_DEFAULT`,
  `METODE_DEFAULT`, `ASAR_SYAFII`/`ASAR_HANAFI`/`ASAR_DEFAULT`, `CORR_DEFAULT`, `TZ_DEFAULT`),
  `PengingatAdzan` (`ON_DEFAULT`, `PRE_MIN_DEFAULT` beserta rentangnya), `TampilanKompas`
  (`SATUAN`/`SATUAN_DEFAULT`/`satuanSah`/`labelSatuan`), dan `Mazhab` yang baru (`core/sholat/Mazhab.kt`,
  menggantikan daftar yang dahulu disalin di layar panduan dan layar Pengaturan). Dijaga
  `JadwalHariIniTest`, `PengingatAdzanTest`, `TampilanKompasTest`, dan `MazhabTest`, yang masing-masing
  menolak bawaannya ditulis ulang di luar rumahnya.
- **Rentang yang dahulu hanya ada di slider kini juga menjepit jalur baca**: batas koreksi menit
  (`±30`) hidup hanya sebagai `valueRange` slider di layar Jadwal, dan batas jeda pengingat sebelum
  adzan (`0..30`) hanya sebagai `valueRange` di layar Adzan — nilai tersimpan di luar rentang itu (mis.
  dari backup yang disunting) dihormati apa adanya oleh seluruh layar **dan** penjadwal, sehingga
  jadwal dapat bergeser jauh lebih banyak daripada yang dapat dipilih pengguna. Keduanya kini dijepit
  saat dibaca (`JadwalHariIni.parseCorr` dan `PengingatAdzan.preMenit`), dengan rentang dari satu
  sumber yang sama dengan slidernya.
- **Arah kiblat bawaan dihitung, bukan angka tetap**: `KiblatUiState` memulai dengan `295.0` yang
  ditulis tetap — benar untuk Jakarta dan **hanya** Jakarta. Angka itu harus disunting sendiri setiap
  kali lokasi bawaan berubah, dan bila terlewat layar sempat menampilkan arah kiblat kota lain. Kini
  ia dihitung `QiblaCalc.bearing(LAT_DEFAULT, LON_DEFAULT)` dengan rumus yang sama dengan nilai
  sesungguhnya.
- **Mode tema kini punya satu daftar, satu bawaan, dan satu pemetaan**: nilai `"terang"`, `"gelap"`,
  dan `"sistem"` beserta artinya dahulu tinggal di **tiga** berkas — `MainViewModel` menulis bawaan
  `"sistem"`, `MainActivity` memetakan `"terang"`/`"gelap"` ke `dark: Boolean` lewat rantai `when`,
  dan layar Pengaturan menyusun sendiri daftar chip `listOf("terang", "gelap", "sistem")`. Kuncinya
  memang satu (`Store.DARK`), tetapi daftarnya tiga; menambah satu mode berarti harus ingat
  menyunting ketiganya, dan mode yang lolos dari pemetaan diam-diam jatuh ke "ikut sistem" —
  pilihan pengguna tampak tersimpan, chip-nya terlihat aktif, tetapi tema tidak berubah. Ketiganya
  kini di `TemaAplikasi` (murni, tanpa Android, dapat diuji di JVM), termasuk pemetaannya
  (`gelap(v, sistemGelap)`), sehingga mode yang tak dikenal pun jatuh dengan cara yang sama di mana
  pun. Dijaga `TemaAplikasiTest`.
- **Ukuran bacaan kini punya satu bawaan dan satu rentang**: `Store.ARAB_SIZE` dibaca di **sebelas**
  tempat dengan bawaan yang bercabang — enam memakai `22f`, lima `24f` — ditambah tiga nilai awal di
  ViewModel (22/24/24). Kuncinya memang satu, tetapi selama pengguna belum pernah menyentuh
  slidernya bacaan yang sama dirender 22 sp di layar Sholat dan 24 sp di layar Yasin, sementara layar
  Pengaturan menyebut 24: tiga angka untuk satu pengaturan, tanpa satu pun pesan galat. Rentang
  slidernya pun tinggal di `UiKit` sementara bawaannya tersebar, sehingga tak ada satu tempat yang
  dapat memastikan bawaannya masuk rentang. Keduanya kini di `UkuranBacaan` (murni, tanpa Android,
  dapat diuji di JVM), termasuk angka `+ 8`/`44f` untuk bacaan jarak jauh yang dahulu ditulis ulang
  di empat layar (Ghaib, Jenazah, Iqomah, Tahlil) — tiga di antaranya bahkan tanpa batas atas,
  sehingga ukuran maksimum 40 melompat ke 48 dan melewati lebar kartu. Dijaga `UkuranBacaanTest`,
  yang juga menolak bawaan maupun angka jarak jauh itu ditulis ulang di luar `UkuranBacaan`.
  Bawaan jarak antarbaris yang sama (`1.9f`) pun masih tertulis di tanda tangan `ArabText` — satu
  salinan lagi yang tak terlihat oleh layar Pengaturan; kini diambil dari
  `UkuranBacaan.JARAK_DEFAULT`.
- **Aturan preferensi pengingat adzan kini juga tunggal**: CSV saklar per waktu (`Store.ADZAN_ON`)
  diurai di dua tempat — `PrayerScheduler` (pembaca) dan layar Adzan (penulis) — dengan panjang dan
  padding yang ditulis ulang masing-masing; bila keduanya berbeda, menyalakan satu waktu di layar
  mematikan waktu lain di penjadwal. Batas panjang timer iqomah (1–60 menit) pun ditulis di **tiga**
  tempat: dua tombol di layar Iqomah, penjadwal pengingat, dan pekerja latar — sehingga layar dapat
  menampilkan angka yang tidak pernah dipakai notifikasi. Keduanya kini tinggal di `PengingatAdzan`
  (murni, tanpa Android): `parseOn`/`serializeOn` dan `iqomahMenit`, dipakai keempat berkas itu.
  Dijaga `PengingatAdzanTest`, dan `AdzanJadwalTest` menolak salinan barunya muncul lagi. Hal yang
  sama berlaku untuk volume suara: bawaan `0.8f` ditulis di **dua** tempat — pekerja latar yang
  benar-benar memutar suaranya dan layar Adzan yang menampilkan slidernya — sehingga angka di layar
  bisa berbeda dari volume yang berbunyi; kini satu, `PengingatAdzan.VOL_DEFAULT`.
- **Urutan nama waktu sholat kini juga tunggal**: nama lima waktu beradzan (`Subuh, Zuhur, Asar,
  Magrib, Isya`) dan enam waktu berkoreksi (dengan `Terbit`) dahulu ditulis ulang di **empat**
  tempat — `PrayerScheduler`, layar Adzan, layar Jadwal, dan beranda. Urutan itu bukan hiasan:
  `Store.ADZAN_ON` adalah CSV lima angka yang indeksnya berarti waktu ke-`i`, dan `Store.CORR` CSV
  enam angka dengan arti yang sama. Daftar yang berbeda urutan membuat mematikan "Magrib"
  mematikan waktu lain, atau koreksi Asar diterapkan pada Zuhur — tanpa satu pun pesan galat.
  Keduanya kini tinggal di `JadwalHariIni` (`LIMA_WAKTU`, `ENAM_WAKTU`), dan jam tiap waktu
  diambil dari nama yang sama (`adzan`, `semua`, `jam`) sehingga nama dan jamnya tak dapat
  tertukar. Beranda juga berhenti memetakan nama ke jam lewat rangkaian `when` yang menutup dengan
  `else -> isya` — cabang cadangan yang diam-diam menampilkan jam sholat lain lebih buruk daripada
  tak ada. Dijaga `JadwalHariIniTest` dan `AdzanJadwalTest`.
- **Aturan jadwal sholat kini tunggal, tidak lagi disalin ke tiga tempat**: `parseCorr`, pemetaan
  mazhab Asar ke faktor bayangan, dan pemilihan zona waktu dahulu identik di **tiga** berkas —
  `PrayerScheduler` (penjadwal pengingat), `JadwalViewModel` (menu Jadwal), dan `HomeViewModel`
  (beranda) — masing-masing menyalin ulang aturan yang sama. Tiga salinan berarti tiga kesempatan
  untuk berbeda: satu koma yang salah ketik, atau mazhab Asar yang diubah di layar tetapi tidak di
  penjadwal, membuat **pengingat berbunyi pada menit yang tidak sama dengan jam yang ditampilkan
  layar** — persis kegagalan yang paling sulit terlihat pengguna. Aturannya kini hidup di satu
  tempat, `JadwalHariIni` (murni, tanpa Android, sehingga dapat diuji langsung di JVM), dan keempat
  pemakainya — termasuk layar Adzan — menyusun `PrayerCalc.Params` lewat fungsi yang sama.
  Dijaga `JadwalHariIniTest` (termasuk kasus tepi: CSV cacat, koreksi melewati tengah malam) dan
  `AdzanJadwalTest` yang menolak salinan `parseCorr` maupun pemetaan mazhab Asar baru muncul lagi.
- **Layar Adzan kini menjawab "jam berapa adzan berbunyi"** (`plan.txt` §"Fitur Adzan" membuka
  daftar fitur wajibnya dengan *"Jadwal adzan untuk Subuh, Zuhur, Asar, Magrib, dan Isya"*): layar
  yang mengatur kapan adzan berbunyi dahulu hanya menampilkan **saklar** per waktu beserta namanya,
  sehingga untuk mengetahui jamnya pengguna harus membuka menu lain. Kini setiap waktu menampilkan
  jam adzan **dan** jam pengingatnya (bila diaktifkan), dihitung di perangkat dari lokasi, metode,
  mazhab Asar, koreksi menit, dan zona waktu yang **sama persis** dengan penjadwal pengingat.
- **Keterangan sumber tingkat modul kini dibaca, bukan disalin ke kode**: tiga berkas mencatat
  keterangan yang berlaku untuk seluruh isinya, dan ketiganya tidak pernah dibaca kode — jadi layar
  mengarang versi yang lebih pendek atau tidak menyebut asal-usulnya sama sekali. Layar Tahlil
  menulis *"susunan dapat berbeda menurut tradisi"* padahal `tahlil.json` memuat kalimat yang lebih
  lengkap (*"…; bukan satu-satunya versi yang benar"*); sebagian besar bagian tahlil tidak menyebut
  sumbernya sendiri sehingga `tahlil_full.json` menyediakan `sumber_umum` yang tak pernah tampil;
  dan layar Panduan Sholat menulis "(Fasolatan Kemenag)" sementara `sholat_daftar.json` mencatat
  keterangan yang lebih tepat, termasuk bahwa hadisnya diverifikasi lewat sunnah.com. Ketiganya kini
  dibaca dari berkasnya (dengan kalimat cadangan bila berkasnya kehilangan kuncinya) dan ditampilkan
  sebagai baris atribusi. Dijaga `AtribusiModulTest`.
- **Teks Surat Yasin kini menyebut asal teks Arab, transliterasi, dan terjemahannya**: berkas Qur'an
  di `assets/content` mencatat **tiga** sumber secara terpisah — `sumber_arab` (Mushaf Standar
  Indonesia LPMQ Kemenag), `sumber_latin` (transliterasi resmi Kemenag), dan `sumber_terjemahan`
  (terjemah edisi 2019) — tetapi `Surah` hanya membawa yang terakhir, dan **tidak satu pun**
  ditampilkan di layar: judul Yasin hanya menulis "(MSI Kemenag)" sebagai teks hardcode yang tak
  menyebut asal transliterasi maupun terjemahan, dan tidak ikut berubah bila bundelnya diperbarui.
  `Surah` kini membawa `sumberArab`/`sumberLatin`, dan baris atribusi disusun `AtribusiTeks` (murni,
  tanpa Android, sehingga dapat diuji langsung): hanya bagian yang benar-benar diklaim yang tampil,
  dan bila tidak ada keterangan sama sekali hasilnya kosong — bukan kalimat karangan. Dijaga
  `AtribusiTeksQuranTest`.
- **Lafaz adzan & iqomah kini menyebut sumbernya, dan urutannya bernomor**: `assets/content/adzan.json`
  sudah mencatat rujukan tiap bagian (`adzan.sumber` = *"HR Bukhari-Muslim — sunnah.com"*,
  `iqomah.sumber` = *"HR Abu Dawud, Tirmidzi — sunnah.com"*), tetapi `AdzanLafaz` tidak punya kolom
  sumber sehingga keterangan itu tak pernah dibaca kode — layar Adzan dan Iqomah menampilkan lafaz
  telanjang tanpa asal-usulnya, padahal permintaan tetapnya adalah *"pastikan semuanya berasal dari
  sumber resmi"*. Kini rujukan dibaca per-entri dengan cadangan keterangan tingkat bagian (tidak ada
  teks baru yang dikarang) dan ditampilkan di kartu tiap lafaz. Sekalian, tiap lafaz diberi nomor
  urut: sebelumnya judulnya sama-sama "Adzan"/"Iqomah" dan id kartunya memakai 10 huruf Arab pertama
  — yang **berulang** untuk lafaz yang sama (`اللهُ أَكْبَرُ`, `أَشْهَدُ أَنْ …`, `حَيَّ عَلَى …`), jadi
  dua lafaz berbeda berbagi satu id dan menandai satu lafaz sebagai favorit ikut menandai lafaz
  lainnya. Dijaga `AtribusiLafazAdzanTest`.
- **Susunan Tahlil kini menyebut sumbernya di layar** (`plan.txt` §"Fitur Tahlil Lengkap":
  *"Sediakan beberapa susunan Tahlil berdasarkan sumber atau tradisi yang jelas"*): layar Tahlil
  hanya mencetak **nama** susunan (*"Susunan tahlil lazim Indonesia; susunan dapat berbeda menurut
  tradisi"*), dan Pengaturan hanya *"Susunan aktif: …"*. Nama bukan sumber — berkas
  `assets/content/tahlil.json` sudah memuat keterangan asal-usulnya (`edisi` tingkat modul), tetapi
  keterangan itu **tidak pernah sampai ke layar mana pun**, sehingga pengguna tidak dapat memeriksa
  dari mana rangkaian itu berasal. `TahlilSusunan` kini membawa `sumber`, diisi dari `sumber`
  per-susunan bila ada dan jatuh ke `edisi` tingkat modul bila tidak (jadi tidak ada teks baru yang
  dikarang di bundel), lalu ditampilkan di modul Tahlil **dan** di Pengaturan. "Susunan saya" sengaja
  bersumber kosong dan layar mengatakannya terus terang — susunan buatan pengguna tidak boleh tampil
  seolah berasal dari rujukan atau tradisi tertentu. Dijaga `AtribusiSusunanTahlilTest` dan uji
  instrumented `OfflineContentTest.susunanDariBundelMenyebutSumbernya`.
- **Riwayat "terakhir dibaca" akhirnya terisi oleh bacaan yang benar-benar dibaca** (`plan.txt`
  §"Pencarian, Favorit, dan Riwayat": *"Sediakan favorit, riwayat terakhir dibaca, bookmark, dan
  pencarian terbaru"*): satu-satunya penulis riwayat adalah tombol **"Salin"** pada kartu bacaan
  (serta riwayat pencarian), sedangkan modul **Yasin** dan **Tahlil** — dua layar baca utama —
  **tidak pernah menulisnya sama sekali**. Daftar "Riwayat terbaru" karena itu memuat bacaan yang
  *disalin*, bukan yang *dibaca*, dan membaca Yasin dari ayat 1 sampai 83 tidak meninggalkan jejak
  apa pun. Kini `markRead` di Yasin dan perpindahan bagian di Tahlil (Berikutnya/Sebelumnya/lompat)
  mencatat posisinya. Pencatatan **tidak** ditempelkan pada `persist()` Tahlil maupun pada
  penghitung dzikir: menghitung tasbih juga memanggil keduanya, dan mencatat tiap ketukan akan
  membanjiri riwayat dengan satu bagian yang sama. Karena pengulangan kini jauh lebih mungkin,
  satu bacaan disaring agar hanya menempati satu baris — dan pengambilan riwayat dilakukan lebih
  longgar (60) sebelum disaring, sebab bila 20 baris terbaru semuanya bacaan yang sama,
  penyaringan setelah batas akan menyembunyikan bacaan lain yang sebenarnya ada.
- **Doa qunut terletak setelah i'tidal pada daftar langkah**: entri qunut berdiri di antara sholawat
  Ibrahimiyah dan salam — bertentangan dengan keterangan waktunya sendiri ("Rakaat kedua Subuh
  setelah i'tidal"), sehingga pembaca yang menekan "Berikutnya" sampai ke qunut justru setelah
  tasyahud. Daftar langkah dibaca berurutan, jadi letaknya kini mengikuti gerakannya.
- **Pengingat setelah waktu masuk tidak lagi membatalkan dirinya sendiri**: pekerja adzan, begitu
  berbunyi, menjadwalkan ulang dirinya untuk kemunculan berikutnya — dan penjadwalan ulang itu
  ikut mengantrekan pekerjaan susulan (pengingat doa, dan kini iqomah) dengan **nama unik yang
  sama**. Karena `ExistingWorkPolicy.REPLACE` membatalkan pekerjaan bernama sama yang masih
  menunggu, susulan hari itu yang tinggal beberapa menit lagi berbunyi ikut terhapus, sehingga
  **pengingat membaca doa setelah adzan tidak pernah terdengar sama sekali** sejak fitur itu ada.
  Pekerjaan susulan kini memakai kunci bertanggal (tanggal kemunculan di zona waktu pengguna),
  sehingga susulan hari ini tetap berjalan dan susulan besok memakai nama lain. Uji unit menolak
  setiap pekerjaan susulan yang kembali memakai nama tetap.
- **Layar Sunnah gagal dikompilasi**: baris pilihan pengelompokan mengoper `modifier` sebagai
  argumen posisi sekaligus bernama, sehingga build berhenti sebelum satu pun uji berjalan.

### Diubah
- **Beranda dipindahkan ke `HomeViewModel`** (`plan.txt` §"Teknologi dan Arsitektur" meminta
  *"ViewModel dan StateFlow"* dan *"state management yang terstruktur"*): beranda adalah satu-satunya
  layar inti tanpa ViewModel — belasan `remember { mutableStateOf(...) }` diisi sekali lewat satu
  `LaunchedEffect(Unit)`. Akibatnya nilai Store tidak reaktif (mengubah lokasi atau metode hisab di
  layar Jadwal baru terlihat setelah beranda dibuka ulang) dan seluruh keadaan hilang saat
  konfigurasi berubah (rotasi). Kini setiap preferensi dibaca `HomeViewModel` sebagai aliran dari
  `Store`, ringkasan favorit/riwayat mengikuti aliran Room, saklar pengingat menjadwalkan ulang
  pekerja latar dari ViewModel, dan jam beranda berdetak di sana — bukan membangun ulang layar tiap
  detik. Layar hanya menggambar `HomeUiState`. Dijaga `BerandaViewModelTest`, yang juga menolak
  kembalinya `mutableStateOf`/`rememberStore()` di layar beranda.
- **Layar Pengaturan kini memuat keempat preferensi bacaan** (`plan.txt` §"Fitur Surat Yasin":
  *"Pengaturan jarak antarbaris dan tema halaman"*, dan §"Pengaturan Aplikasi": *"Ukuran teks Arab
  dan Latin"*): layar Pengaturan menyediakan "Ukuran Arab" dan "Ukuran Latin", tetapi **tidak**
  "jarak antarbaris" maupun "tema halaman" — keduanya hanya ada di bottom sheet pengaturan bacaan.
  Jadi pengguna yang mencarinya di Pengaturan tidak menemukannya, meski keempatnya preferensi
  global yang sama-sama dipakai setiap kartu bacaan. Kini keduanya ada di Pengaturan, menulis kunci
  `Store.LINE_HEIGHT`/`Store.PAGE_THEME` yang **sama** dengan sheet (bukan salinan kedua) dan
  memakai rentang bersama `LINE_HEIGHT_RANGE` serta daftar `TemaHalaman.SEMUA`. Dijaga
  `PengaturanBacaanTest`.
- **"Ukuran Latin" dan "Jarak antarbaris" kini benar-benar global** (`plan.txt` §"Pengaturan
  Aplikasi" meminta pengaturan *"Ukuran teks Arab dan Latin"*, dan §"Pustaka Doa dan Dzikir"
  meminta setiap bacaan mendukung transliterasi): hanya layar Yasin yang membaca
  `Store.LATIN_SIZE`/`Store.LINE_HEIGHT`; seluruh layar bacaan lain — Dzikir & Doa, Panduan Sholat,
  detail sholat, Ghaib, Jenazah, Adzan, Iqomah, dan Tahlil — menuliskan angka tetap (`15f`/`16f`)
  pada panggilan `BacaanCard`. Jadi slider "Ukuran Latin" di Pengaturan hanya mengubah satu layar,
  dan label sheet "berlaku untuk semua bacaan" tidak benar. Kini `BacaanCard` membaca kedua
  preferensi itu sendiri (nilai yang dioper layar, bila ada, tetap menang), dan slider-nya
  ditulis langsung oleh `BacaanSettingsSheet` — sama seperti "tema halaman" — sehingga tersedia di
  semua layar bacaan tanpa dioper satu per satu. `YasinViewModel` tidak lagi menyimpan salinannya,
  supaya hanya ada satu sumber kebenaran. Dijaga `UkuranBacaanGlobalTest`, yang juga menolak angka
  tetap pada panggilan `BacaanCard` mana pun.
- **Lapisan audio dipisahkan dari penjadwalan dan dari UI** (`plan.txt` §"Teknologi dan Arsitektur":
  *"Terapkan arsitektur modular yang memisahkan UI, domain, data, penjadwalan, audio, lokasi, dan
  sensor"*): pemutaran adzan sebelumnya tinggal di `core/scheduling/AdzanPlayer.kt` — satu paket
  dengan penjadwalan yang mengubah *kapan* berbunyi — dan layar Adzan membuat `ExoPlayer` sendiri
  untuk pratinjaunya. Akibatnya perubahan lisensi berkas adzan menyentuh kode penjadwalan, dan
  lapisan UI memegang pemutar media. Kini ada paket **`core/audio`** berisi `AdzanPlayer`
  (pemutaran latar oleh pekerja pengingat) dan `AdzanPreview` (pratinjau dengan pelaporan galat
  yang sama); layar hanya memanggil play/stop/volume. `LapisanAudioTest` menolak `AdzanPlayer`
  kembali ke `core/scheduling` dan menolak pemakaian `androidx.media3` langsung di `feature/`.
- **Tombol "Buka" di Favorit & Riwayat kini membuka layar yang benar** (`plan.txt`: *"Pastikan setiap
  tombol memiliki fungsi nyata"*): pemetaan jenis konten ke rute ada di dalam layar Favorit dan
  ditutup `else -> HOME`, sehingga tombolnya **membuka layar yang salah tanpa memberi tahu siapa
  pun** — favorit dzikir membuka Beranda (karena `kind`-nya adalah id kelompok, `pagi_petang` dan
  sejenisnya, bukan `"dzikir"`), favorit doa adzan membuka Dzikir, favorit iqomah membuka layar
  Adzan, dan baris riwayat pencarian juga membuka Beranda. Pengguna yang melihat isinya "hilang"
  akan menandai ulang hal yang sama. Pemetaannya kini dikumpulkan di `RuteKonten` dan jenis yang
  memang tidak punya layar sendiri menghasilkan **keterangan**, bukan tombol yang menyesatkan; tiap
  tombol juga menyebut nama layar tujuannya. Id kelompok dzikir **dibaca dari bundel konten**, bukan
  ditulis tetap — daftar tetap akan kembali salah begitu bundel menambah kelompok baru. `RuteKontenTest`
  memeriksa setiap `kind` yang benar-benar ditulis aplikasi, membuktikan id kelompok berasal dari
  parameter (bukan daftar tetap), dan menjaga agar layar Favorit tidak lagi menyimpan fallback sendiri.
- **Keterangan cara menjawab adzan kembali utuh** (`plan.txt`: *"Jangan menghasilkan teks Arab
  secara acak"* dan §"Akurasi Konten Keagamaan"): `adzan.json` menulis kunci `catatan` **dua kali**
  pada entri "Menjawab adzan". JSON tidak melarangnya, tetapi setiap parser — termasuk `org.json`
  yang dipakai aplikasi — hanya menyimpan yang terakhir, sehingga penjelasan lengkapnya (menjawab
  setiap lafaz dengan lafaz yang sama, **kecuali** dua seruan *hayya* yang dijawab dengan lafaz
  lain) tertimpa versi pendek yang tertinggal. Yang dibaca pengguna adalah versi yang lebih sedikit
  menjelaskan, dan tak ada satu pun galat atau peringatan yang menandainya. Nilai yang benar kini
  dipertahankan, dan **kerusakan sunyi seperti ini ditolak oleh gate**: `tools/validate_content.py`
  (serta `tools/validate_bundle.py` atas teks mentah bundel) menolak kunci yang ditulis dua kali di
  objek mana pun, fixture `cacat.json` ikut memuat contohnya agar aturannya benar-benar dijalankan
  CI, dan `KontenTanpaKunciGandaTest` memindai teks mentah berkas konten karena jejaknya sudah
  hilang begitu JSON di-parse.
- **Preferensi susunan Tahlil kini ada di Pengaturan — dan tidak lagi berbohong** (`plan.txt`
  §"Pengaturan Aplikasi": *"Preferensi susunan Tahlil"*): Pengaturan dulu hanya mencetak satu baris
  tetap, *"Susunan Tahlil: lazim Indonesia (lihat modul Tahlil)"*, yang menyebut nama susunan tanpa
  pernah membacanya — sehingga tetap menyebut "lazim Indonesia" meski pengguna sudah menyusun
  "Susunan saya" sendiri. Kini Pengaturan **menampilkan susunan yang benar-benar aktif** dan,
  begitu ada lebih dari satu pilihan, menyediakan pemilihnya langsung di sana. Pilihannya memakai
  kunci preferensi yang sama dengan modul Tahlil (satu sumber kebenaran), jadi mengubahnya di mana
  pun berlaku di keduanya. Mengganti susunan **mengosongkan penanda posisi baca**: urutan bagiannya
  berbeda, sehingga posisi lama akan menunjuk bagian yang bukan bagian yang sedang dibaca pengguna.
  Saat hanya ada satu susunan di bundel konten, pemilihnya sengaja tidak ditawarkan — satu chip
  tunggal hanyalah hiasan — dan teksnya jujur menyebut bahwa susunan lain menunggu rujukan tradisi
  yang jelas, bukan disusun sendiri. Aturan "susunan mana yang aktif" (termasuk nilai tersimpan yang
  sudah tidak ada di bundel, yang harus jatuh ke susunan pertama alih-alih mengosongkan layar)
  dikumpulkan di `PreferensiSusunan` dan dipakai bersama oleh layar Pengaturan dan modul Tahlil.
- **Penjelasan metode hisab di layar Adzan kini benar** (`plan.txt`: *"Penjelasan metode
  perhitungan yang sedang digunakan"*): layar Adzan selalu menulis *"Metode jadwal: Kemenag/SIHAT"*
  dan menyuruh mencari koreksi serta zona waktu *di Pengaturan* — padahal metode, koreksi menit,
  dan zona waktu diatur di menu **Jadwal**, dan pengguna bebas memilih metode lain (MWL, Umm
  al-Qura, Egyptian, Makkah). Teks yang menyebut metode yang salah lebih buruk daripada tidak
  menyebut sama sekali, karena pengguna memercayai jadwal yang bukan jadwalnya. Kini nama metode,
  sudut Fajr, dan jeda Isya dibaca dari definisi metode yang sama dengan yang dipakai menghitung
  (`PrayerCalc.Method`), termasuk metode berjeda seperti Umm al-Qura, dan pengguna diarahkan ke
  layar yang benar-benar memuat pengaturan itu. Klaim yang sama di **notifikasi adzan** ("Jadwal
  dihitung di perangkat (metode Kemenag/SIHAT).") juga diperbaiki — notifikasi itu muncul justru
  saat pengguna paling mungkin memercayainya, dan kini menyebut metode yang benar-benar dipakai.
- **Dua gate cepat sebelum kompilasi**, keduanya menangkap galat yang tadinya baru ketahuan setelah
  satu siklus CI terbuang:
  - `tools/check_workflows.py` — GitHub tidak melaporkan berkas workflow yang salah parse sebagai
    kesalahan yang jelas: ia langsung menggagalkan run **tanpa membuat satu pun job**, sehingga
    pemeriksaan yang seharusnya menjaga PR hilang tanpa jejak di daftar check. Itu nyata terjadi:
    satu nama langkah yang memuat `": "` tanpa tanda kutip membuat seluruh `ci.yml` tidak sah dan
    PR tidak punya check sama sekali. Gate ini memvalidasi setiap berkas di `.github/workflows/`
    (YAML terbaca, ada `jobs`, tiap job punya `runs-on` + `steps`) dan menyebut baris/kolom
    galatnya; ia dijalankan workflow **terpisah** (`workflow-lint.yml`) karena `ci.yml` yang rusak
    tidak bisa memberi tahu siapa pun, dan sekali lagi dari job `lint` agar tetap terjaga bila
    berkas terpisah itu sendiri hilang.
  - `tools/check_kotlin_lex.py` — blok komentar Kotlin berakhir pada `*/` **pertama**, jadi
    menuliskan `*/` di dalam komentar (mis. saat menyebut pola MIME `` `*/*` ``) menutup komentar
    lebih awal dan sisa teksnya menjadi kode; itu pun nyata terjadi dan menggagalkan kompilasi
    seluruh modul. Gate ini menolak baris ber-`*/` ganda, `/*` ganda, `*/` tanpa pembuka, dan
    komentar yang tidak tertutup — tanpa perlu membangun proyek.
- **Pengaturan tampilan bacaan kini satu bottom sheet** (`plan.txt`: *"Gunakan bottom sheet untuk
  pengaturan singkat"*): chip Arab/Latin/Terjemahan dan slider ukuran yang tadinya berserakan di
  badan sepuluh layar bacaan (Yasin, Tahlil, Dzikir, Adzan, Iqomah, Doa Adzan, Sholat, Tata Cara,
  Ghaib, Jenazah) dipindahkan ke `BacaanSettingsSheet` yang dibuka dari satu tombol. Rentang ukuran
  yang sah (`ARAB_SIZE_RANGE`, `LATIN_SIZE_RANGE`, `LINE_HEIGHT_RANGE`) kini ditulis sekali di
  komponen bersama dan dipakai juga oleh Pengaturan, sehingga keduanya tak bisa berbeda diam-diam.
  Layar yang tak punya bacaan Latin/terjemahan tidak menampilkan chip yang tak berefek.
- **Keadaan kosong/gagal/memuat yang tadinya diam** (`plan.txt`: *"Sediakan tampilan kosong, pesan
  kesalahan, dan tombol mencoba kembali"*, *"Berikan skeleton loading atau indikator proses saat
  memuat data"*). Tiga jalan buntu diperbaiki sekaligus:
  - **Jadwal** — tombol "Pakai lokasi GPS" dulu mengembalikan `false` tanpa penjelasan saat belum
    ada perbaikan lokasi; kini layar menampilkan sebabnya + tombol coba lagi, memuat preferensi
    ditampilkan sebagai kerangka (`SkeletonCard`), dan kegagalan membaca penyimpanan ditampilkan
    sebagai pesan kesalahan yang bisa diulang.
  - **Kiblat** — saat aliran lokasi berakhir tanpa satu pun perbaikan (mis. GPS perangkat mati),
    layar dulu membeku tanpa keterangan; kini ada indikator proses selama menunggu dan penjelasan
    setelah 20 detik tanpa perbaikan, keduanya dengan tombol coba lagi.
  - **Adzan** — berkas audio pilihan pengguna yang tak terbaca membuat pratinjau diam saja; kini
    sebabnya ditampilkan (`PlaybackException`) dengan tombol coba lagi.
- **Hitungan dzikir selalu tampil**, bukan hanya untuk bacaan yang diulang lebih dari satu kali —
  progresnya tersimpan di Room, jadi pengguna bisa melihat dan mengulang meski targetnya sekali.
- **Tombol dekoratif dihapus**: penanda jumlah ulangan di kartu bacaan dulu `AssistChip` dengan
  `onClick` kosong — tombol yang tampak bisa ditekan tetapi tak melakukan apa pun; kini teks biasa.
  Invariannya dijaga `UxStateTest` (komponen keadaan harus dipakai, layar bacaan wajib membuka
  bottom sheet-nya, dan `onClick = {}` hanya boleh pada kontrol yang memang `enabled = false`).
- **Bacaan kini dibedakan menurut sumbernya** (`plan.txt`: *"Bedakan bacaan yang bersumber dari
  Al-Qur'an, hadis, dzikir umum, dan tradisi lokal"*): setiap berkas konten ber-Arab menyatakan
  `kategori` — di tingkat berkas, atau per entri bila berkasnya bercampur (`sholat_bacaan.json`
  mayoritas hadis, tetapi lafaz niatnya tradisi; `tahlil_full.json` mayoritas dzikir, doa jenazah
  hadis, dan ayat Qur'annya quran). Layar menampilkan labelnya di kartu bacaan
  (`SumberKategoriLabel`), dan kunci yang tak dikenal **tidak** ditampilkan sama sekali agar tidak
  ada klaim yang belum diverifikasi. Nilai sah hanya `quran`, `hadis`, `dzikir`, `tradisi`;
  invariannya dijaga di dua sisi yang harus tetap sepakat — gate CI
  (`tools/validate_content.py`: berkas ber-Arab tanpa `kategori` = galat) dan uji
  `SumberKategoriTest` (membandingkan `SumberKategori.SEMUA` dengan konstanta `KATEGORI` di gate).
- **Plafon Dependabot diperbaiki**: batas versi kini diambil dari catatan rilis resmi, bukan
  tebakan. Rilis **Dagger/Hilt 2.59** adalah yang pertama mewajibkan AGP >= 9.0.0, jadi plafon
  dipasang di 2.59 (sebelumnya 2.60 — akibatnya PR dependabot mengusulkan Hilt 2.60.1 dan
  gagal dengan "only compatible with AGP version 9.0.0 or higher"). Keluarga `androidx.hilt:*`,
  `androidx.test*`, espresso, dan uiautomator (dibangun terhadap SDK 35) ikut diabaikan.
  **Toolchain** (AGP, Kotlin, KSP, `kotlinx-coroutines`, Compose BOM) juga dipagari: keempatnya
  hanya boleh diabaikan **sampai minor berikutnya**, sehingga bump patch tetap mengalir sementara
  bump minor yang mustahil hijau (PR #22 mengusulkan Kotlin 2.4 + KSP 2.3 + Hilt 2.59 sekaligus)
  tidak lagi dibuat. Alasan tiap plafon ditulis di komentar agar tidak perlu ditebak lagi, dan
  `DependabotConfigTest` menolak plafon basi, plafon di atas minor berikutnya, atau pola tanpa
  pasangan kunci versi di `libs.versions.toml`.
- **Provenans per-entri dzikir**: setiap entri di `dzikir.json` kini mencantumkan sumbernya sendiri
  — Istighfar (HR Muslim 591), tasbih/tahmid/takbir (HR Bukhari 843 & Muslim 597), Ayat Kursi
  (QS Al-Baqarah 255), doa masuk masjid (HR Muslim 713), doa keluar rumah (HR Abu Dawud 5095,
  sahih), doa sebelum makan (Muwatta Malik 49/34 — atsar), dan doa sesudah makan (HR Abu Dawud
  3850 & Ibn Majah 3283 — derajat **daif** dinyatakan terbuka). Sebelumnya sumber hanya ada di
  tingkat berkas (`sumber_url`), sehingga pengguna tak dapat membedakan ayat Qur'an, hadis sahih,
  dan hadis daif. Entri "Ayat Kursi + Al-Ikhlas/Al-Falaq/An-Nas" yang menyimpan prosa penunjuk di
  field `arab`/`latin` (`"(dibaca penuh dari mushaf)"`, `"— lihat rujukan file —"`) kini bersih:
  teksnya diambil sepenuhnya dari `rujukan`. Invarian baru dijaga gate konten
  (`tools/validate_content.py`: sumber per-entri + deteksi placeholder) dan uji
  `ContentSourceTest.everyDzikirItemDeclaresItsOwnSource`.
- **Teks Al-Qur'an kini 100% dari sumber resmi**: seluruh ayat (`yasin_full.json`,
  `surah_001/112/113/114.json`, `ayat_kursi.json`, serta ayat Qur'an di `tahlil_full.json`)
  memakai **Mushaf Standar Indonesia (MSI) LPMQ Kemenag** beserta **transliterasi Latin resmi
  Kemenag** dan terjemah Kemenag edisi 2019 — menggantikan teks Utsmani (Tanzil) dan
  transliterasi Inggris dari `api.quran.com` yang non-resmi. Pengambilan data dapat diaudit dan
  diulang lewat `tools/fetch_quran_kemenag.py` (alat pengembang, tidak dijalankan di CI);
  invarian sumber dijaga `ContentSourceTest`. Perbaikan sampingan: BOM tersembunyi di ayat
  pertama Al-Fatihah ikut hilang.
- **Semua teks Arab kini berharakat**: dua lafaz di `adzan.json` sebelumnya tertulis tanpa baris
  (`الصلاة خير من النوم` pada catatan adzan Subuh, dan `حي على الصلاة`/`حي على الفلاح` pada
  catatan menjawab adzan) sehingga sulit dibaca pemula; keduanya kini lengkap harakatnya
  (`الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ`). Prosa penjelas yang tadinya diselipkan ke field `arab`
  pada "Menjawab adzan" dipindahkan ke field `catatan`, dan layar "Doa sebelum & sesudah adzan"
  membaca lafaznya dari assets (`ContentRepo.menjawabAdzan()`) — tidak ada lagi teks Arab
  hardcoded di kode Kotlin. Invariant dijaga gate `tools/validate_content.py` (kata Arab tanpa
  harakat = galat) dan uji `ArabicTextTest`.
- **Kontrol tampilan bacaan kini benar-benar bekerja di semua layar**: preferensi
  "Arab / Latin / Terjemahan" sebelumnya hanya tersimpan tanpa mengubah apa pun di Yasin,
  Tahlil, Dzikir, Adzan, dan panduan sholat. Kini `BacaanCard` menerima `showArab` dan setiap
  layar bacaan (Yasin, Tahlil, Dzikir, Adzan, Iqomah, Doa adzan, Sholat Wajib/Sunnah, Tata cara
  sholat, Ghaib, Jenazah) menghormatinya — dengan chip **Arab** di masing-masing layar dan
  penjelasan cakupannya di Pengaturan. Ukuran Arab di layar Iqomah, Ghaib, dan Jenazah juga
  ikut tersimpan (sebelumnya pengatur A+/A− hanya mengubah nilai di memori).
- **Kontrol yang menyesatkan dibersihkan**: `DND_OVERRIDE` (kunci preferensi yang tak pernah
  dibaca) dihapus; tombol "Kartu info di beranda" di Pengaturan kini benar-benar mengubah
  beranda (reaktif lewat `Store.flow`); catatan mazhab iqomah (`catatan_mazhab` dari
  `adzan.json`) akhirnya ditampilkan; dan teks di layar "Doa sebelum & sesudah adzan" yang
  menyuruh mengaktifkan pengingat di menu Adzan (kontrol yang tidak ada) diganti penjelasan
  yang benar. Kartu "Menjawab muadzin" tidak lagi menaruh kalimat instruksi di dalam kolom
  teks Arab.
- **`e2e.yml`**: grup `concurrency` kini per-ref (`e2e-${{ github.ref }}`), bukan global
  `e2e-main`. Sebelumnya `workflow_dispatch` pada branch membatalkan run `main` yang sedang
  berjalan, sehingga verifikasi `main` bisa hilang tanpa disadari.
- **Gate konten diperketat**: `ci.yml` kini menjalankan `tools/validate_content.py --strict`
  pada **setiap PR** (sebelumnya hanya di rilis), sehingga entri tanpa sumber resmi tidak dapat
  masuk ke `main`. Pemeriksaan dependensi dilakukan Dependabot (Gradle + GitHub Actions), jadi
  tidak ada job CI tambahan yang perlu dijalankan berulang.
- **`e2e.yml`**: APK uji dibangun **sebelum** emulator menyala (kompilasi Gradle yang berjalan
  bersamaan dengan emulator di runner 2-vCPU membuat emulator tak responsif →
  "Unknown API Level" → 0 perangkat, dan seluruh uji dilewati). Emulator diberi `-memory 4096`,
  dan uji diulang **sekali** hanya bila log memuat tanda-tangan kegagalan infrastruktur —
  uji yang benar-benar gagal tetap langsung dinyatakan gagal. Logikanya diletakkan di
  `.github/scripts/e2e-instrumented.sh` karena aksi emulator menjalankan setiap baris `script`
  sebagai `sh -c` terpisah, sehingga loop/fungsi multi-baris tidak akan utuh. Setelah uji hijau,
  buffer crash/ANR diperiksa agar proses yang sempat mati tidak lolos diam-diam.
- **Kejujuran izin**: izin `SCHEDULE_EXACT_ALARM` dihapus dari manifes karena pengingat memakai
  WorkManager dan tidak ada pemakaian `AlarmManager` sama sekali; tombol "Alarm tepat waktu"
  (yang membuka pengaturan izin tak terpakai) ikut dihapus, dan teks di menu Adzan kini
  menjelaskan bahwa waktu pengingat dapat bergeser saat perangkat masuk Doze. Invarian
  "izin alarm tepat waktu hanya bila `AlarmManager` dipakai" dijaga uji.
- **Pengaturan bahasa**: baris "Bahasa aplikasi" kini menjelaskan bahwa antarmuka hanya
  tersedia dalam bahasa Indonesia (sesuai `plan.txt`), alih-alih menyimpan kunci `lang`
  yang tidak pernah dibaca kode mana pun.
- **Perhitungan jadwal** memakai algoritma Meeus (deklinasi matahari + *equation of time*)
  dan terverifikasi terhadap acuan SIHAT Bimas Islam.
- Beranda menampilkan hitung mundur sholat berikutnya secara *live*.
- Favorit, bookmark, riwayat, dan progres dipindahkan dari DataStore ke Room; DataStore
  tetap dipakai untuk preferensi.
- **Aksesibilitas warna**: tema gelap memakai varian terang untuk `primary`/`secondary`
  dengan teks gelap di atas tombol, dan warna teks Latin (emas) digelapkan — semuanya agar
  lolos ambang kontras WCAG AA. Ditambah uji kontras otomatis (`ContrastTest`).
- **Sholat Ghaib & Jenazah**: niat dan doa mayit dipindahkan dari kode Kotlin ke assets
  (`sholat_ghaib.json`, `sholat_jenazah.json`, `sholat_mayit.json`) agar tervalidasi gate
  konten; tidak ada lagi teks Arab hardcoded di layar.

### Dihapus
- Kunci preferensi `Store.SOURCE` beserta dua penulis DataStore lama `Store.toggleFav` dan
  `Store.pushHist` yang tidak dipakai apa pun. `SOURCE` — sisa fitur "sumber online" yang tak pernah
  diaktifkan — ikut dideklarasikan, ikut disebut `importJson`, dan ikut dipulihkan dari backup
  padahal tak satu layar pun membacanya; kunci seperti itu lebih sunyi daripada izin yang tak
  dipakai, karena izin masih terlihat di peninjau toko aplikasi sedangkan kunci preferensi tidak
  terlihat siapa pun.
- Dependensi uji instrumentasi yang **tidak dipakai** — `espresso-core`, `uiautomator`, dan
  `kotlinx-coroutines-test` — beserta plafon Dependabot untuk dua yang terakhir. Ketiganya
  dideklarasikan di `androidTestImplementation` padahal tidak satu pun kelasnya diimpor berkas di
  `src/androidTest` (uji UI memakai `compose-ui-test-junit4`; uji yang ada memakai `runBlocking`,
  bukan `runTest`). `espresso-core` dan `kotlinx-coroutines-test` tetap ada di classpath karena
  `androidx.compose.ui:ui-test-junit4` menariknya sendiri — diperiksa pada POM-nya — sedangkan
  `uiautomator` tidak dipakai apa pun, sehingga deklarasinya hanya memperbesar APK uji dan
  memperlambat `e2e.yml` tanpa menambah satu pun kemampuan. Aturan barunya satu untuk semua:
  `DependensiUjiTerpakaiTest` menolak alias `libs.*` pada `androidTestImplementation` yang tidak
  diimpor uji instrumentasi, dan menolak alias baru yang belum punya padanan paket.
- Berkas `assets/content/yasin.json` yang yatim (metadata Yasin tak dibaca kode mana pun —
  aplikasi memakai `yasin_full.json`, yang juga sudah memuat metadata surat). Rujukan di
  `SOURCES.md` dan `docs/CONTENT_SOURCES.md` disesuaikan.
- Alur kerja `autofix.yml` versi lama yang hanya menjalankan `./gradlew tasks` (tanpa formatter
  nyata). Diganti alur kerja bernama sama yang menjalankan pemasang sesungguhnya
  (`tools/format_teks.py --fix`) — lihat bagian **Ditambahkan**.
- Izin `INTERNET` dan `ACCESS_NETWORK_STATE` dari manifes: tidak ada kode jaringan sama sekali,
  sehingga deklarasi izin kini jujur sejalan dengan sifat aplikasi yang 100% offline.

### Catatan
- Sumber jadwal/kalender **online resmi** belum diaktifkan karena SIHAT Bimas Islam tidak
  menyediakan API publik untuk aplikasi pihak ketiga; perhitungan lokal tetap akurat dan
  bekerja tanpa internet.

## [1.0.0] - 2026-10-10
- Rilis awal: Yasin, Tahlil, panduan sholat, dzikir & doa, kiblat, jadwal sholat, adzan,
  pencarian, favorit & riwayat.
