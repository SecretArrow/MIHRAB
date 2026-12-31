package id.or.kemenag.yasintahlil.feature.keterangan

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import id.or.kemenag.yasintahlil.core.data.AtribusiTeks
import id.or.kemenag.yasintahlil.core.data.BawaanPreferensi
import id.or.kemenag.yasintahlil.core.data.BerkasKonten
import id.or.kemenag.yasintahlil.core.data.ContentRepo
import id.or.kemenag.yasintahlil.core.data.Store
import id.or.kemenag.yasintahlil.core.designsystem.BagianJudul
import id.or.kemenag.yasintahlil.core.designsystem.BarisChip
import id.or.kemenag.yasintahlil.core.designsystem.EmptyState
import id.or.kemenag.yasintahlil.core.designsystem.NamaAntarmuka
import id.or.kemenag.yasintahlil.core.designsystem.rememberRepo
import id.or.kemenag.yasintahlil.core.designsystem.rememberStore
import id.or.kemenag.yasintahlil.core.sholat.TampilanSholatKhusus
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.core.util.PengingatAdzan
import id.or.kemenag.yasintahlil.navigation.Routes
import kotlinx.coroutines.launch

/**
 * Layar keterangan (activity terpisah) — rumah baru bagi keterangan panjang yang dahulu menumpuk
 * di badan layar konten.
 *
 * Keterangannya **dibaca ulang dari sumber yang sama** dengan layar asalnya (`ContentRepo` beserta
 * aturan bersamanya), bukan disalin atau dikirim dari layar pembukanya: satu fakta tetap satu
 * rumah, dan memperbarui berkas kontennya ikut memperbarui layar ini tanpa perubahan kode.
 * Yang dioper hanya `asal` — id layar yang keterangannya diminta.
 *
 * Untuk keterangan rincian sholat (`sholat:<id>`), layar ini juga menjadi rumah materi "Sebelum
 * sholat" (permintaan pengguna, 2026-12-31): tautan Wudhu & Tayamum, Arah Kiblat, Syarat &
 * persiapan sholat (layarnya sendiri), plus pemilih mode panduan langkah (Pemula/Ringkas) —
 * semuanya yang dahulu menumpuk di badan layar rincian. [go] dipakai membuka layar-layar itu.
 *
 * Layar ini tidak dibuka langsung dari notifikasi (`Routes.KETERANGAN` bukan anggota
 * `Routes.LANGSUNG`): keterangan hanya bermakna bersama layar asalnya, dan ketukan notifikasi
 * tidak pernah dimaksudkan mendarat di sini.
 */
@Composable
fun KeteranganScreen(asal: String, go: (String) -> Unit, kembali: () -> Unit) {
    val repo = rememberRepo()
    val store = rememberStore()
    val scope = rememberCoroutineScope()
    val nama = remember(asal) { namaAsal(repo, asal) }
    val bagian = remember(asal) { bagian(repo, asal) }
    // Mode panduan langkah sholat (Pemula/Ringkas) — preferensi tersimpan yang dibaca reaktif
    // layar rincian sholat; kendalinya di sini untuk keterangan rincian sholat.
    val ringkas by store.flow(Store.SHOLAT_RINGKAS, BawaanPreferensi.SHOLAT_RINGKAS)
        .collectAsStateWithLifecycle(BawaanPreferensi.SHOLAT_RINGKAS)

    Column(Modifier.fillMaxSize().padding(12.dp).verticalScroll(rememberScrollState())) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = kembali) {
                Icon(
                    Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = NamaAntarmuka.KEMBALI,
                )
            }
            Spacer(Modifier.width(4.dp))
            Text(
                "${NamaAntarmuka.KETERANGAN} — $nama",
                style = MaterialTheme.typography.titleLarge,
            )
        }
        if (bagian.isEmpty()) {
            EmptyState(
                "Keterangan tidak tersedia",
                "Buka keterangan dari ikon Info pada layarnya masing-masing.",
            )
        } else {
            bagian.forEach { b ->
                BagianJudul(b.judul)
                Text(
                    b.isi,
                    style = MaterialTheme.typography.bodyMedium,
                    modifier = Modifier.padding(bottom = 4.dp),
                )
            }
        }
        // --- Sebelum sholat (rincian sholat saja) ----------------------------------------------
        // Materi yang dahulu menumpuk di badan layar rincian sholat (permintaan pengguna,
        // 2026-12-31): tautannya tinggal di sini — Wudhu & Kiblat layarnya sudah ada, syarat &
        // persiapan membuka layar khususnya, dan mode panduan langkahnya menjadi chip di bawah.
        if (asal.startsWith(PREFIX_SHOLAT)) {
            BagianJudul("Sebelum sholat")
            Text(
                "Dipenuhi sebelum langkah pertama: bersuci, arah kiblat, dan syarat & " +
                    "persiapannya.",
                style = MaterialTheme.typography.bodyMedium,
            )
            BarisChip(Modifier.padding(top = 8.dp)) {
                OutlinedButton(onClick = { go(Routes.WUDHU) }) { Text(NamaLayar.WUDHU) }
                OutlinedButton(onClick = { go(Routes.KIBLAT) }) { Text(NamaLayar.KIBLAT) }
                OutlinedButton(onClick = { go(Routes.SYARAT_SHOLAT) }) { Text(NamaLayar.SYARAT_SHOLAT) }
            }
            BagianJudul("Mode panduan langkah")
            BarisChip {
                // Chip Pemula/Ringkas yang dahulu menumpuk di badan layar rincian sholat: pilihannya
                // tersimpan dan langsung berlaku di layar rincian — tanpa perlu dibuka ulang.
                FilterChip(!ringkas, {
                    scope.launch { store.set(Store.SHOLAT_RINGKAS, false) }
                }, { Text("Pemula") })
                FilterChip(ringkas, {
                    scope.launch { store.set(Store.SHOLAT_RINGKAS, true) }
                }, { Text("Ringkas") })
            }
            Text(
                "Pemula menampilkan seluruh langkah; Ringkas memuat langkah pokoknya saja. " +
                    "Pilihannya tersimpan dan menjadi tampilan layar rincian sholat.",
                style = MaterialTheme.typography.labelSmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
        }
    }
}

/** Satu bagian keterangan: judul bagian beserta isinya yang utuh. */
private data class BagianKeterangan(val judul: String, val isi: String)

/**
 * Nama layar asal untuk judul — dari kosakata bersama `NamaLayar`, sehingga ejaannya tak dapat
 * berbeda dari nama yang disebut tombol pembukanya. Rincian per-sholat dinamai bundelnya sendiri.
 */
private fun namaAsal(repo: ContentRepo, asal: String): String = when (asal) {
    "yasin" -> NamaLayar.YASIN
    "tahlil" -> NamaLayar.TAHLIL
    "dzikir" -> NamaLayar.DZIKIR
    "sholat" -> NamaLayar.SHOLAT
    "wudhu" -> NamaLayar.WUDHU
    "ghaib" -> NamaLayar.GHAIB
    "jenazah" -> NamaLayar.JENAZAH
    "adzan" -> NamaLayar.ADZAN
    "doa_sebelum_adzan" -> NamaLayar.MENJAWAB_ADZAN
    "lafaz_adzan" -> NamaLayar.LAFAZ_ADZAN
    "doa_sesudah_adzan" -> NamaLayar.DOA_SETELAH_ADZAN
    "iqomah" -> NamaLayar.IQOMAH
    "kiblat" -> NamaLayar.KIBLAT
    "jadwal" -> NamaLayar.JADWAL
    "kalender" -> NamaLayar.KALENDER
    else -> sholatById(repo, asal)?.nama ?: asal
}

/** Entri sholat untuk asal berbentuk `sholat:<id>`, atau null bila bukan bentuk itu. */
private fun sholatById(repo: ContentRepo, asal: String) =
    asal.takeIf { it.startsWith(PREFIX_SHOLAT) }
        ?.removePrefix(PREFIX_SHOLAT)
        ?.let { id -> (repo.sholatWajib() + repo.sholatSunnah()).find { it.id == id } }

private const val PREFIX_SHOLAT = "sholat:"

/**
 * Daftar bagian keterangan untuk satu layar asal — semuanya dibaca dari `repo` (bundel konten dan
 * aturan bersama), sehingga layar ini tidak pernah menyatakan lebih dari yang dicatat sumbernya.
 * Asal yang tak dikenal menghasilkan daftar kosong dan ditangani sebagai keadaan kosong.
 */
private fun bagian(repo: ContentRepo, asal: String): List<BagianKeterangan> = when (asal) {
    "yasin" -> {
        val surah = repo.yasin
        val atribusi = AtribusiTeks.surah(surah)
        buildList {
            if (atribusi.isNotBlank()) add(BagianKeterangan("Asal teks", atribusi))
            add(
                BagianKeterangan(
                    "Cara membaca",
                    "Ikon \"Ke ayat\" dan ikon layar penuh di kepala layar (di kiri ikon Info) " +
                        "membuka layar khususnya masing-masing: lompat ke nomor ayat, dan pengaturan " +
                        "mode layar penuh yang menyembunyikan bilah bawah serta memperbesar teks Arab " +
                        "agar nyaman dibaca dari jauh. Tekan lama kartu ayat untuk salin, " +
                        "bagikan, memfavoritkan, menandai terakhir dibaca, atau mem-bookmarknya. " +
                        "Baris \"Terakhir dibaca\" di atas daftar sekaligus menjadi tombol lompat " +
                        "ke ayat penanda Anda.",
                ),
            )
            add(
                BagianKeterangan(
                    "Mencari ayat",
                    "Mencari ayat atau bacaan lain dilakukan di layar Pencarian (menu Beranda/Ibadah " +
                        "→ Cari), yang menelusuri seluruh konten — nomor ayat, terjemahan, transliterasi, " +
                        "nama doa, hingga panduan ibadah. Pengaturan tampilan bacaan (Arab/Latin/" +
                        "terjemahan, ukuran, tema halaman, tetap menyala) terpusat di tab Pengaturan.",
                ),
            )
        }
    }

    "tahlil" -> {
        buildList {
            // Keterangan susunan (nama, catatan tradisi, sumber bacaannya) tinggal di sini —
            // dibuka lewat ikon Info pada layar Tahlil — bukan lagi menumpuk sebagai kartu teks
            // di atas layar itu. Semuanya dibaca ulang dari bundel yang sama.
            val tradisi = repo.tahlilCatatanTradisi()
            add(BagianKeterangan("Catatan tradisi",
                tradisi.ifBlank { "Susunan dapat berbeda menurut tradisi." }))
            val sumberBacaan = repo.tahlilSumberBacaan()
            if (sumberBacaan.isNotBlank()) add(BagianKeterangan("Sumber bacaan", sumberBacaan))
            val susunan = repo.tahlilSusunan()
            if (susunan.isNotEmpty()) add(
                BagianKeterangan(
                    "Susunan yang tersedia",
                    susunan.joinToString("\n") { s ->
                        "• ${s.nama}" + if (s.sumber.isNotBlank()) " — ${s.sumber}" else ""
                    },
                ),
            )
            // Mode Imam & Buku Imam dihapus (permintaan pengguna, 2026-12-13) — tidak ada
            // lagi kartu keterangannya; keterangan susunan di atas kini hanya dua versi.
            add(
                BagianKeterangan(
                    "Daftar arwah",
                    "Teks menulis titik-titik pada tawassul arwah (\"rûhi…\") — tempat penyebutan " +
                        "nama arwah yang dituju — dan frasa \"orang karena dia kita berkumpul\" " +
                        "pada doa menunjuk orang tertentu tanpa menulis namanya. " +
                        "Nama-namanya memang bukan lafaz baku: tiap majelis membawa daftarnya " +
                        "sendiri. Karena itu Daftar Arwah adalah data Anda sendiri — diisi dan " +
                        "dihapus dari kartu tawassul arwah, disimpan hanya di perangkat, tidak pernah " +
                        "disisipkan ke lafaz bacaan; kartu doa sekadar mengingatkannya.",
                ),
            )
            add(
                BagianKeterangan(
                    "Susunan saya",
                    "Susunan buatan sendiri tidak mengklaim rujukan atau tradisi tertentu — sumbernya " +
                        "memang Anda sendiri. Susunannya diatur dari ikon Atur susunan di layar " +
                        "Tahlil; penghitung ulangannya (bila dipakai) dinyalakan dari tab Pengaturan.",
                ),
            )
        }
    }

    "dzikir" -> {
        val kelompok = repo.dzikir()
        buildList {
            if (kelompok.isNotEmpty()) add(
                BagianKeterangan(
                    "Kelompok dzikir",
                    kelompok.joinToString("\n") { g ->
                        "• ${g.judul} (${g.items.size} bacaan)"
                    },
                ),
            )
            add(
                BagianKeterangan(
                    "Penghitung",
                    "Tiap bacaan menyimpan hitungannya sendiri di perangkat dan progresnya tetap ada " +
                        "setelah layar ditutup. Tombol tambah/kurangnya disembunyikan dari layar demi " +
                        "tampilan yang bersih — nyalakan \"Penghitung ulangan\" di tab Pengaturan untuk " +
                        "memunculkannya kembali; hitungan yang sudah tersimpan tidak ikut hilang.",
                ),
            )
        }
    }

    "sholat" -> {
        buildList {
            // Kartu "Sumber panduan" yang dahulu tampil di layar menu sholat dihapus seluruhnya
            // atas permintaan pengguna (2026-12-31) — tanpa pengganti sumber lain; atribusi
            // seluruh sumber tetap terkumpul di layar Sumber Konten (Pengaturan).
            val mazhab = repo.sholatCatatanMazhab()
            if (mazhab.isNotBlank()) add(BagianKeterangan("Catatan mazhab", mazhab))
            add(
                BagianKeterangan(
                    "Isi panduan",
                    "Bagian Sholat wajib memuat lima sholat wajib, bagian Sholat sunnah " +
                        "mengelompokkan sholat sunnah menurut waktu pelaksanaan, jumlah rakaat, " +
                        "atau tujuannya, dan bagian Bacaan memuat lafaz tiap langkah beserta " +
                        "kapan dibacanya. Tiap entri dapat dibuka ke panduan langkah demi " +
                        "langkahnya.",
                ),
            )
        }
    }

    "wudhu" -> {
        val panduan = repo.panduanBersuci()
        buildList {
            if (panduan.edisi.isNotBlank()) add(BagianKeterangan("Edisi panduan", panduan.edisi))
            if (panduan.catatanMazhab.isNotBlank()) {
                add(BagianKeterangan("Catatan mazhab", panduan.catatanMazhab))
            }
            if (panduan.catatanLafaz.isNotBlank()) {
                add(BagianKeterangan("Catatan lafaz", panduan.catatanLafaz))
            }
        }
    }

    "ghaib", "jenazah" -> bagianSholatKhusus(
        repo,
        if (asal == "ghaib") BerkasKonten.SHOLAT_GHAIB else BerkasKonten.SHOLAT_JENAZAH,
    )

    "adzan" -> {
        buildList {
            add(
                BagianKeterangan(
                    "Jenis suara",
                    "Aplikasi tidak menyertakan audio bawaan karena lisensi: setiap jenis suara " +
                        "adalah berkas pilihan Anda sendiri yang diberi nama. Beberapa boleh " +
                        "disimpan sekaligus dan satu dipilih sebagai yang dipakai pengingat. Nama " +
                        "hanya penanda pilihan Anda.",
                ),
            )
            add(
                BagianKeterangan(
                    "Cara kerja pengingat",
                    "Pengingat dijadwalkan lewat WorkManager (tanpa izin alarm tepat waktu): waktu " +
                        "dapat bergeser beberapa menit saat perangkat tidur (Doze) atau dibatasi " +
                        "optimasi baterai — buka \"Optimasi baterai\" pada layar Adzan agar lebih " +
                        "tepat. Menonaktifkan sebuah waktu mematikan adzan sekaligus pengingatnya.",
                ),
            )
            val catatan = repo.adzanCatatan()
            if (catatan.isNotBlank()) add(BagianKeterangan("Catatan", catatan))
        }
    }

    // Keterangan tiga layar bacaan adzan (2026-10-16) — satu layar per waktu bacaannya, dan
    // keterangannya ikut terbagi: yang menjawab adzan menjelaskan bacaan saat adzan berkumandang,
    // lafaz adzan menjelaskan rujukan dan catatan Subuhnya, doa setelah adzan menjelaskan urutan
    // sekaligus rumah saklar pengingatnya.
    "doa_sebelum_adzan" -> {
        buildList {
            add(
                BagianKeterangan(
                    NamaLayar.MENJAWAB_ADZAN,
                    // Aturannya dibaca dari bundel (`menjawab_adzan.catatan`) — satu sumber dengan
                    // pasangan kartunya di layar, termasuk catatan adzan Subuh yang tidak dibaca
                    // ulang tangan di sini. Badan layarnya sengaja bersih (permintaan pengguna
                    // 2026-12-23: *"saya mau appnya clean"*); penjelasan lengkapnya tinggal di sini.
                    "Tidak ada satu doa khusus yang wajib tepat sebelum adzan. Yang disyariatkan " +
                        "ketika adzan dikumandangkan: " +
                        repo.menjawabAdzanCatatan().ifBlank {
                            "menjawab tiap lafaz muadzin sampai adzan selesai — pasangan tiap " +
                                "lafaznya ada di layarnya."
                        } + " Doa setelah adzan ada di layar ${NamaLayar.DOA_SETELAH_ADZAN}.",
                ),
            )
        }
    }

    "lafaz_adzan" -> {
        buildList {
            val lafaz = repo.adzan()
            val sumber = lafaz.firstOrNull()?.sumber.orEmpty()
            add(
                BagianKeterangan(
                    "Asal lafaz",
                    "Lafaz adzan dibaca dari bundel konten beserta rujukannya" +
                        (if (sumber.isNotBlank()) " ($sumber)" else "") +
                        ". Suara adzan, pengingatnya, dan volumenya diatur di layar " +
                        "${NamaLayar.ADZAN} (menu Alat) — bacaan dan pengaturannya dua layar berbeda.",
                ),
            )
            val catatan = repo.adzanCatatan()
            if (catatan.isNotBlank()) add(BagianKeterangan("Catatan", catatan))
        }
    }

    "doa_sesudah_adzan" -> {
        buildList {
            add(
                BagianKeterangan(
                    "Urutan bacaan",
                    "Setelah adzan selesai: sholawat dahulu, lalu doanya — tiap kartu menyebut " +
                        "kapan dibacanya. Bacaan ketika adzan sedang berkumandang (menjawab adzan) " +
                        "ada di layar ${NamaLayar.MENJAWAB_ADZAN}.",
                ),
            )
            add(
                BagianKeterangan(
                    "Pengingat doa setelah adzan",
                    "Saklarnya ada di menu Adzan (hub pengaturan pengingat adzan); ketukan " +
                        "notifikasinya membuka layar ${NamaLayar.DOA_SETELAH_ADZAN}. " +
                        "${PengingatAdzan.DOA_SEBAB} ${PengingatAdzan.DOA_IKUT_SAKLAR} " +
                        PengingatAdzan.DOA_BUKAN_SYARIAT,
                ),
            )
        }
    }

    "iqomah" -> {
        buildList {
            add(
                BagianKeterangan(
                    "Perkiraan iqomah",
                    "Timer iqomah bersifat perkiraan: ${PengingatAdzan.IQOMAH_PERKIRAAN} Timer di " +
                        "layar hanya berjalan selama layarnya terbuka dan bergetar sekali saat " +
                        "waktunya habis; pengingat yang tetap berbunyi walau layar tertutup " +
                        "dinyalakan dari tab Pengaturan bersama durasinya.",
                ),
            )
            add(
                BagianKeterangan(
                    "Durasi & pengingat",
                    "Panjang hitung mundurnya (menit) dan saklar pengingatnya sama-sama diubah di " +
                        "tab Pengaturan, bagian \"Jadwal & pengingat\" — bersama seluruh pengaturan " +
                        "lain (satu pengaturan, satu rumah). Nilai yang sama dipakai timer di layar " +
                        "ini dan pengingat yang berjalan di latar; saklar per waktunya mengikuti " +
                        "menu Adzan.",
                ),
            )
            val catatan = repo.iqomahCatatan()
            if (catatan.isNotBlank()) add(BagianKeterangan("Catatan", catatan))
        }
    }

    "kiblat" -> {
        buildList {
            add(
                BagianKeterangan(
                    "Azimut kiblat",
                    "Azimut dihitung di perangkat dari koordinat Ka'bah yang diterbitkan SIHAT " +
                        "Bimas Islam (E-Kiblat); aplikasi tidak menghubungi server. Ketelitiannya " +
                        "bergantung pada ketelitian lokasi dan sensor perangkat Anda.",
                ),
            )
            add(
                BagianKeterangan(
                    "Kompas & peta",
                    "Ikon Ka'bah menempel di ujung jarum emas yang menunjuk kiblat, dan garis abu " +
                        "menunjuk utara; akurasinya tidak dijamin dan dipengaruhi casing magnetik, " +
                        "benda logam, serta medan magnet di sekitar. Peta skematik di bawahnya bekerja " +
                        "tanpa internet dan menjadi acuan bila perangkat tak punya magnetometer atau " +
                        "kompasnya belum terkalibrasi.",
                ),
            )
            add(
                BagianKeterangan(
                    "Verifikasi tanpa alat",
                    "Rashdul kiblat — dua kali setahun matahari tepat di atas Ka'bah; bayangan " +
                        "benda tegak menunjuk kiblat saat itu. Jadwalnya diumumkan situs SIHAT " +
                        "Kemenag.",
                ),
            )
        }
    }

    "jadwal" -> {
        buildList {
            add(
                BagianKeterangan(
                    "Perhitungan",
                    "Jadwal dihitung di perangkat (algoritma Meeus), bukan diambil dari server — " +
                        "jadi tidak ada cache daring yang bisa basi dan jadwal tetap tersedia " +
                        "tanpa internet.",
                ),
            )
            add(
                BagianKeterangan(
                    "Lokasi & metode",
                    "Jadwal mengikuti kota pilihan, lokasi GPS, metode hisab, dan zona waktu yang " +
                        "dipilih di layar ini — keempatnya masukan perhitungan jadwalnya. Mazhab " +
                        "Asar dan koreksi menit per waktunya terpusat di tab Pengaturan (bagian " +
                        "\"Jadwal & pengingat\") bersama seluruh pengaturan lain: satu pengaturan, " +
                        "satu rumah. Pengingat imsak — beberapa menit sebelum Subuh — juga " +
                        "dinyalakan dari sana; menitnya dihitung mundur dari jadwal Subuh. Saklar " +
                        "\"Ikuti perubahan lokasi\" menghitung ulang jadwal otomatis saat Anda " +
                        "berpindah tempat.",
                ),
            )
        }
    }

    "kalender" -> {
        buildList {
            add(
                BagianKeterangan(
                    "Sumber tanggal Hijriah",
                    "Tanggal Hijriah adalah perkiraan tabular yang dihitung di perangkat — untuk " +
                        "Ramadan dan hari raya, ikuti penetapan isbat Kemenag. Koreksi ± hari " +
                        "tersedia di tab Pengaturan dan berlaku juga di beranda.",
                ),
            )
            add(
                BagianKeterangan(
                    "Weton & pasaran",
                    "Pasaran (Legi, Pahing, Pon, Wage, Kliwon) berputar dalam siklus lima hari dan " +
                        "berpasangan dengan nama hari menjadi weton. Ia khazanah budaya Jawa yang " +
                        "dipakai luas dalam tradisi — bukan bagian ajaran agama, dan aplikasi " +
                        "menampilkannya sebagai pengetahuan, bukan anjuran ibadah.",
                ),
            )
            add(
                BagianKeterangan(
                    "Bulan & tahun Jawa",
                    "Nama bulan Jawa (Sura sampai Besar) berjalan selaras urutan bulan Hijriah sejak " +
                        "era Sultan Agung; penomoran tahunnya memakai konvensi Hijriah − 78 (era " +
                        "Aji Saka) sebagai penanda sederhana — bukan taraf kalender resmi mana pun.",
                ),
            )
        }
    }

    else -> sholatById(repo, asal)?.let { info ->
        buildList {
            if (info.deskripsi.isNotBlank()) add(BagianKeterangan("Deskripsi", info.deskripsi))
            if (info.tujuan.isNotBlank()) add(BagianKeterangan("Tujuan", info.tujuan))
            if (info.ketentuan.isNotEmpty()) {
                add(BagianKeterangan("Ketentuan", info.ketentuan.joinToString("\n") { "• $it" }))
            }
            if (info.niatCatatan.isNotBlank()) {
                add(BagianKeterangan("Catatan niat", info.niatCatatan))
            }
        }
    } ?: emptyList()
}

/**
 * Bagian keterangan bersama dua layar sholat mayit — perangkaiannya dari `TampilanSholatKhusus`,
 * sama dengan yang dipakai layarnya, sehingga ejaan hukum/dalil/syarat tidak dapat berbeda
 * antara ringkasan di layar dan keterangan lengkapnya di sini.
 */
private fun bagianSholatKhusus(repo: ContentRepo, berkas: String): List<BagianKeterangan> {
    val info = repo.sholatKhusus(berkas)
    return buildList {
        if (info.hukum.isNotBlank()) {
            add(BagianKeterangan("Hukum", TampilanSholatKhusus.hukum(info.hukum)))
        }
        if (info.dalil.isNotBlank()) {
            add(BagianKeterangan("Dalil", TampilanSholatKhusus.dalil(info.dalil, info.catatanRujukan)))
        }
        if (info.syarat.isNotEmpty()) {
            add(BagianKeterangan("Syarat", TampilanSholatKhusus.syarat(info.syarat)))
        }
        if (info.catatanMazhab.isNotBlank()) {
            add(BagianKeterangan("Catatan mazhab", TampilanSholatKhusus.catatanMazhab(info.catatanMazhab)))
        }
    }
}
