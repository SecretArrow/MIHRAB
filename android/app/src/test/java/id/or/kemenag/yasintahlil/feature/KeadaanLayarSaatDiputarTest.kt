package id.or.kemenag.yasintahlil.feature

import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

/**
 * `plan.txt` §"Kualitas Kode dan Pengujian" meminta pengujian untuk *"berbagai ukuran layar"*, dan
 * §"UI/UX dan Navigasi" meminta tata letak yang menyesuaikan ukuran layar. Memutar perangkat adalah
 * cara paling umum pengguna berpindah ukuran layar — dan karena `MainActivity` **tidak** mengunci
 * orientasi (`android:screenOrientation` tidak ada di manifest), rotasi membangun ulang Activity
 * beserta seluruh komposisinya.
 *
 * Apa pun yang disimpan di `remember` biasa lenyap saat itu. Untuk sebagian keadaan itu tidak
 * apa-apa: `settings` adalah panel modal yang memang wajar tertutup, dan `indeks`/`galat`/`ulang`
 * dibangun ulang oleh efek. Yang **tidak** boleh lenyap adalah keadaan yang dipilih pengguna dan
 * tak dapat dipulihkan sendiri: mode layar penuh dan mode baca, cara pengelompokan yang dipilih,
 * kata kunci yang sedang diketik, isian angka Kalkulator Zakat, dialog target tasbih yang
 * sedang terbuka beserta angkanya, dialog tambah catatan almarhum beserta seluruh isiannya,
 * serta halaman pengantar yang sedang terbuka. (Tab dan langkah panduan tidak lagi punya
 * keadaan tersimpan —
 * layar Tahlil, kelompok dzikir, dan langkah sholat kini bersambung, tanpa tombol next/prev.)
 * Kehilangan `q` berarti pengguna mengetik ulang kata kuncinya; kehilangan `ringkas` berarti
 * ia terlempar kembali ke tampilan pemula hanya karena memutar perangkat.
 *
 * Uji ini menjaga daftar itu tetap di `rememberSaveable`. Isinya sengaja **disebut satu per satu**,
 * bukan "semua `remember` harus `rememberSaveable`" — aturan yang lebih luas itu akan memaksa
 * keadaan turunan dan modal ikut disimpan, dan itu bukan yang diinginkan.
 */
class KeadaanLayarSaatDiputarTest {

    private fun root(): File = listOf(File("."), File("app")).first { File(it, "src/main").isDirectory }

    private fun sumber(relatif: String): String = File(root(), relatif).readText()

    /** Keadaan yang harus bertahan: berkas → nama variabel → alasan singkat. */
    private val wajibBertahan: List<Triple<String, String, String>> = listOf(
        // Layar rinci doa (2026-12-28): mode layar penuh pindah ke sini dari layar kelompok.
        Triple("feature/dzikir/DzikirBacaanScreen.kt", "fullscreen", "mode layar penuh"),
        // Kelompok gabung "Dzikir setelah sholat" (2026-12-29): satu konten utuh mengalir kembali
        // membawa mode layar penuhnya — sama seperti ketika seluruh kelompok dahulu mengalir.
        Triple("feature/dzikir/DzikirGroupScreen.kt", "fullscreen", "mode layar penuh kelompok gabung"),
        Triple("feature/dzikir/DzikirScreen.kt", "kueri", "kata kunci cari doa yang sedang diketik"),
        Triple("feature/sholat/SholatScreen.kt", "cara", "cara pengelompokan yang dipilih"),
        Triple("feature/sholat/SholatDetailScreen.kt", "selesai", "tanda sudah selesai"),
        Triple("feature/sholat/GhaibScreen.kt", "fullscreen", "mode layar penuh"),
        Triple("feature/sholat/JenazahScreen.kt", "fullscreen", "mode layar penuh"),
        Triple("feature/adzan/IqomahDoaScreen.kt", "fullscreen", "mode layar penuh"),
        // Chip "Teks besar" Tahlil (keadaan `jamaah`) dihapus (2026-10-16) — barisnya pun hilang
        // dari daftar ini; ukuran bacaan kini cukup dari Pengaturan dan layar penuh.
        Triple("feature/tahlil/TahlilScreen.kt", "fullscreen", "mode layar penuh"),
        Triple("feature/kiblat/KiblatScreen.kt", "fullscreen", "mode layar penuh"),
        Triple("feature/yasin/YasinScreen.kt", "focus", "mode baca fokus"),
        // Keadaan `jump` Yasin, `ringkas`/`syaratTerbuka` rincian sholat, dan isian nomor ayat
        // kini hidup di tempat lain — lebih awet daripada rememberSaveable biasa atau pindah
        // rumah: mode panduan langkah di Store (dibaca reaktif), daftar syarat di layar Syarat
        // & persiapan sholat (`syaratTerbuka` di bawah), dan isian nomor ayat kini dialog di
        // layar Yasin itu sendiri (revisi 2026-12-31 — dialognya beserta isian angkanya
        // dijaga dua baris di bawah).
        Triple("feature/yasin/YasinScreen.kt", "bukaIsianAyat", "dialog isian nomor ayat yang sedang terbuka"),
        Triple("feature/yasin/YasinScreen.kt", "isianAyat", "nomor ayat yang sedang diketik di dialog Ke ayat"),
        Triple("feature/sholat/SyaratSholatScreen.kt", "syaratTerbuka", "daftar syarat yang dibuka di layar syarat"),
        Triple("feature/bacaan/LayarPenuhScreen.kt", "aktif", "saklar mode layar penuh yang sedang disetel"),
        // Kalkulator Zakat: jenis yang dipilih dan seluruh isian angkanya — mengetik ulang
        // harga emas hanya karena memutar layar adalah kehilangan yang tak dipulihkan sendiri.
        Triple("feature/zakat/ZakatScreen.kt", "jenis", "jenis zakat yang dipilih"),
        Triple("feature/zakat/ZakatScreen.kt", "inputJiwa", "jumlah jiwa yang sedang diketik"),
        Triple("feature/zakat/ZakatScreen.kt", "inputBeras", "harga beras yang sedang diketik"),
        Triple("feature/zakat/ZakatScreen.kt", "inputHarta", "harta terzakati yang sedang diketik"),
        Triple("feature/zakat/ZakatScreen.kt", "inputEmas", "harga emas yang sedang diketik"),
        Triple("feature/zakat/ZakatScreen.kt", "inputGaji", "penghasilan yang sedang diketik"),
        Triple("feature/search/SearchScreen.kt", "q", "kata kunci yang sedang diketik"),
        // Isian target kustom Tasbih kini di layarnya sendiri (2026-12-31).
        Triple("feature/tasbih/TasbihScreen.kt", "konfirmasi", "konfirmasi kosongkan riwayat yang sedang terbuka"),
        Triple("feature/tasbih/TasbihScreen.kt", "targetKustom", "angka target yang sedang diketik di layar Target Tasbih"),
        // Tahlil Almarhum: isian catatan kini di layarnya sendiri (2026-12-31).
        Triple("feature/almarhum/AlmarhumScreen.kt", "namaBaru", "nama almarhum yang sedang diketik di layar tambahnya"),
        Triple("feature/almarhum/AlmarhumScreen.kt", "tanggalBaru", "tanggal wafat yang sedang diketik di layar tambahnya"),
        Triple("feature/almarhum/AlmarhumScreen.kt", "catatanBaru", "catatan almarhum yang sedang diketik di layar tambahnya"),
        // Onboarding: halaman pengantar yang sedang terbuka — pengguna baru yang memutar
        // perangkat di tengah pengantar tidak dilempar ke halaman pertama.
        Triple("feature/onboarding/OnboardingScreen.kt", "halaman", "halaman pengantar yang sedang terbuka"),
        // Asmaul Husna: isian cari — mengetik ulang kriterianya hanya karena memutar
        // perangkat adalah kehilangan yang tak dipulihkan sendiri.
        Triple("feature/asmaul/AsmaulHusnaScreen.kt", "cari", "kata kunci cari nama yang sedang diketik"),
        // Kalender: bulan yang sedang dilihat + hari yang dipilih pengguna.
        Triple("feature/kalender/KalenderScreen.kt", "bulanGeser", "bulan kalender yang sedang dilihat"),
        Triple("feature/kalender/KalenderScreen.kt", "hariPilih", "tanggal yang dipilih pengguna di kisi"),
    )

    /**
         * Keadaan Yasin yang dahulu dijaga di sini dan kini hidup di tempat lain — lebih awet
         * daripada `rememberSaveable`:
         *
         * - `keepOn` ("tetap menyala") kini preferensi global `Store.KEEP_ON` yang diatur di tab
         *   Pengaturan dan dibaca reaktif oleh layar Yasin — ia bertahan bahkan saat proses mati;
         * - `query` (pencarian ayat di layar Yasin) sudah dipindahkan ke layar Pencarian terpadu
         *   (kata kuncinya dijaga sebagai `q` di berkas itu); dan
         * - `showBookmarks` (panel daftar bookmark) sudah tidak ada — daftarnya tinggal di layar
         *   Favorit, dan aksi bookmarknya ada pada lembar aksi tekan-lama kartu ayat.
         */

    @Test
    fun keadaanPilihanPenggunaBertahanSaatDiputar() {
        val hilang = mutableListOf<String>()
        wajibBertahan.forEach { (berkas, nama, alasan) ->
            val src = sumber("src/main/java/id/or/kemenag/yasintahlil/$berkas")
            // Deklarasinya harus `var <nama> by rememberSaveable { … }` — bukan `remember` biasa.
            val pola = Regex("""var\s+$nama\s+by\s+rememberSaveable\s*\{""")
            if (!pola.containsMatchIn(src)) {
                val apa = if (Regex("""var\s+$nama\s+by\s+remember\s*\{""").containsMatchIn(src)) {
                    "masih `remember` biasa"
                } else {
                    "tidak ditemukan"
                }
                hilang += "$berkas: `$nama` ($alasan) $apa"
            }
        }
        assertTrue(
            "Keadaan ini lenyap saat perangkat diputar karena tak disimpan di rememberSaveable:\n" +
                hilang.joinToString("\n"),
            hilang.isEmpty(),
        )
    }

    /** Keadaan yang sengaja tetap `remember` — didokumentasikan supaya tak "diperbaiki" keliru. */
    @Test
    fun keadaanSementaraSengajaTidakDisimpan() {
        val salah = mutableListOf<String>()
        listOf(
            Triple("feature/search/SearchScreen.kt", "indeks", "dibangun ulang oleh LaunchedEffect"),
            Triple("feature/search/SearchScreen.kt", "galat", "dibangun ulang oleh LaunchedEffect"),
            Triple("feature/search/SearchScreen.kt", "ulang", "penghitung percobaan ulang, bukan pilihan"),
            Triple("feature/adzan/AdzanScreen.kt", "putarGagal", "pesan galat pemutaran sementara"),
        ).forEach { (berkas, nama, alasan) ->
            val src = sumber("src/main/java/id/or/kemenag/yasintahlil/$berkas")
            if (Regex("""var\s+$nama\s+by\s+rememberSaveable\s*\{""").containsMatchIn(src)) {
                salah += "$berkas: `$nama` ($alasan) — sengaja bukan keadaan pilihan pengguna"
            }
        }
        assertTrue(salah.joinToString("\n"), salah.isEmpty())
    }

    /**
     * `rememberSaveable` berasal dari paket `runtime.saveable`, **bukan** `runtime`. Layar yang
     * mengimpor `androidx.compose.runtime.*` saja tidak mendapatkannya, sehingga penambahan ini
     * mudah terlewat dan baru ketahuan saat kompilasi.
     */
    @Test
    fun berkasYangMemakainyaMengimporPaketYangBenar() {
        val kurang = mutableListOf<String>()
        wajibBertahan.map { it.first }.distinct().forEach { berkas ->
            val src = sumber("src/main/java/id/or/kemenag/yasintahlil/$berkas")
            if (!src.contains("import androidx.compose.runtime.saveable.rememberSaveable")) {
                kurang += berkas
            }
        }
        assertTrue("Berkas memakai rememberSaveable tanpa mengimpor paketnya: $kurang", kurang.isEmpty())
    }
}
