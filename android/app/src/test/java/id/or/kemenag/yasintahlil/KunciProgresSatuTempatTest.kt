package id.or.kemenag.yasintahlil

import id.or.kemenag.yasintahlil.core.util.JenisBacaan
import id.or.kemenag.yasintahlil.core.util.KunciProgres
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

/**
 * Rujukan baris progres — bagian kedua pada pasangan `(jenis, rujukan)` — tidak boleh diketik ulang
 * di tempat pemakaian.
 *
 * Baris progres ditulis dan dibaca oleh berkas yang berbeda: `TahlilViewModel` menyimpan posisi dan
 * hitungan tasbih, sementara `SettingsScreen` mengosongkan keduanya saat pengguna mengganti susunan.
 * Keduanya harus menyebut baris yang **sama**; mengetik `"idx"` di satu sisi dan `"index"` di sisi
 * lain membuat "mulai dari awal" menulis baris baru yang tidak dibaca siapa pun, sementara posisi
 * lama tetap utuh — pengguna menekan tombolnya dan penghitung tidak bergerak, tanpa galat apa pun.
 * Hal yang sama berlaku pada tanda "sudah dipelajari" di panduan wudhu, yang jenisnya sudah datang
 * dari `JenisBacaan` tetapi rujukannya dahulu literal di tiga tempat.
 *
 * Karena itu aturannya bukan "ketiga nilai ini sama di mana-mana" melainkan lebih tegas: **tidak ada
 * satu pun pemanggilan `progress`/`setProgress` yang boleh memberi rujukan berupa literal**. Rujukan
 * yang berupa id konten (mis. id sholat) tetap boleh — ia variabel, bukan ejaan yang disalin.
 */
class KunciProgresSatuTempatTest {

    private val akar = File(KodeSumber.root(), "src/main/java/id/or/kemenag/yasintahlil")

    private fun berkasMain(): List<File> =
        akar.walkTopDown().filter { it.isFile && it.extension == "kt" }.toList()

    private fun kode(f: File): String = KodeSumber.kodeTanpaKomentar(f.readText())

    private fun kodeLayar(relatif: String): String =
        KodeSumber.kodeTanpaKomentar(KodeSumber.sumber("src/main/java/id/or/kemenag/yasintahlil/$relatif"))

    // ---- Pemindai pemanggilan ----------------------------------------------------------------

    /** Argumen tiap pemanggilan `nama(` di dalam [kode], dipisah pada koma teratas. */
    private fun argumen(kode: String, nama: String): List<List<String>> {
        val hasil = mutableListOf<List<String>>()
        var i = 0
        while (true) {
            val m = kode.indexOf("$nama(", i)
            if (m < 0) break
            val mulai = m + nama.length + 1
            var j = mulai
            var depth = 1
            while (j < kode.length && depth > 0) {
                when (kode[j]) {
                    '(' -> depth++
                    ')' -> depth--
                }
                j++
            }
            hasil += pisahArgumen(kode.substring(mulai, (j - 1).coerceAtLeast(mulai)))
            i = j
        }
        return hasil
    }

    private fun pisahArgumen(isi: String): List<String> {
        val out = mutableListOf<String>()
        var depth = 0
        var awal = 0
        isi.forEachIndexed { i, c ->
            when (c) {
                '(', '[', '{' -> depth++
                ')', ']', '}' -> depth--
                ',' -> if (depth == 0) {
                    out += isi.substring(awal, i)
                    awal = i + 1
                }
            }
        }
        out += isi.substring(awal)
        return out.map { it.trim() }
    }

    /** `(berkas, rujukan)` untuk setiap pemanggilan `progress`/`setProgress` yang rujukannya literal. */
    private fun rujukanLiteral(): List<Pair<String, String>> =
        berkasMain().flatMap { f ->
            val k = kode(f)
            listOf("progress", "setProgress").flatMap { nama ->
                argumen(k, nama)
                    .filter { it.size >= 2 && it[1].startsWith("\"") }
                    .map { f.name to it[1] }
            }
        }

    // ---- Nilainya dibekukan ------------------------------------------------------------------

    /**
     * Rujukan ini tersimpan di perangkat dan bertahan melintasi pembaruan aplikasi. Mengubahnya
     * membuat baris lama tak terbaca: posisi baca Tahlil kembali ke nol dan tanda wudhu hilang.
     */
    @Test
    fun ejaanKunciProgresTidakBerubah() {
        assertEquals(mapOf("TAHLIL_POSISI" to "idx", "TAHLIL_HITUNGAN" to "count", "WUDHU" to "wudhu", "TAYAMUM" to "tayamum"),
            mapOf(
                "TAHLIL_POSISI" to KunciProgres.TAHLIL_POSISI,
                "TAHLIL_HITUNGAN" to KunciProgres.TAHLIL_HITUNGAN,
                "WUDHU" to KunciProgres.WUDHU,
                "TAYAMUM" to KunciProgres.TAYAMUM,
            ))
        assertEquals("kunci progres tidak unik",
            4, setOf(KunciProgres.TAHLIL_POSISI, KunciProgres.TAHLIL_HITUNGAN, KunciProgres.WUDHU,
                KunciProgres.TAYAMUM).size)
    }

    // ---- Tidak ada rujukan literal ------------------------------------------------------------

    @Test
    fun rujukanProgresTidakPernahBerupaLiteral() {
        val pelanggar = rujukanLiteral()
        assertTrue("rujukan baris progres ditulis sebagai literal, bukan dari `KunciProgres`: $pelanggar",
            pelanggar.isEmpty())
    }

    /** Pemindainya sendiri harus benar-benar menemukan pemanggilan; kalau tidak, penjaganya kosong. */
    @Test
    fun pemindaiMenemukanPemanggilanProgresYangAda() {
        val tahlil = kodeLayar("feature/tahlil/TahlilViewModel.kt")
        val rujukan = argumen(tahlil, "setProgress").mapNotNull { it.getOrNull(1) }
        assertTrue("pemindai tidak menemukan `setProgress` di TahlilViewModel", rujukan.size >= 4)
        assertTrue("pemindai salah membaca argumen `setProgress`",
            rujukan.all { it == "KunciProgres.TAHLIL_POSISI" || it == "KunciProgres.TAHLIL_HITUNGAN" })
    }

    // ---- Penulis dan pembaca memakai kunci yang sama ------------------------------------------

    @Test
    fun penulisDanPembacaProgresTahlilMemakaiKunciYangSama() {
        val vm = kodeLayar("feature/tahlil/TahlilViewModel.kt")
        assertTrue("TahlilViewModel tidak membaca posisi lewat `KunciProgres`",
            vm.contains("progress(KIND, KunciProgres.TAHLIL_POSISI)"))
        assertTrue("TahlilViewModel tidak membaca hitungan lewat `KunciProgres`",
            vm.contains("progress(KIND, KunciProgres.TAHLIL_HITUNGAN)"))
        assertTrue("TahlilViewModel tidak menyimpan posisi lewat `KunciProgres`",
            vm.contains("setProgress(KIND, KunciProgres.TAHLIL_POSISI,"))
        assertTrue("TahlilViewModel tidak menyimpan hitungan lewat `KunciProgres`",
            vm.contains("setProgress(KIND, KunciProgres.TAHLIL_HITUNGAN,"))

        // Pengaturan mengosongkan baris yang sama, jadi kuncinya pun harus sama persis.
        val set = kodeLayar("feature/settings/SettingsScreen.kt")
        assertTrue("Pengaturan tidak mengosongkan posisi lewat `KunciProgres`",
            set.contains("setProgress(JenisBacaan.TAHLIL, KunciProgres.TAHLIL_POSISI, 0)"))
        assertTrue("Pengaturan tidak mengosongkan hitungan lewat `KunciProgres`",
            set.contains("setProgress(JenisBacaan.TAHLIL, KunciProgres.TAHLIL_HITUNGAN, 0)"))
    }

    /**
     * Dua layar bersuci (wudhu & tayamum, berpisah konten masing-masing 2026-12-31) memakai kunci
     * bersama melalui satu kerangka `BersuciLayar`: jenisnya tetap `JenisBacaan.WUDHU` (panduan
     * bersuci), barisnya dibedakan rujukan yang dioper tiap layar — `KunciProgres.WUDHU` dan
     * `KunciProgres.TAYAMUM` — sehingga tanda belajar keduanya tak saling menimpa.
     */
    @Test
    fun panduanBersuciMemakaiKunciBersama() {
        val wudhu = kodeLayar("feature/sholat/WudhuScreen.kt")
        assertTrue("layar bersuci tidak membaca tanda selesai lewat jenis `JenisBacaan`",
            wudhu.contains("progress(JenisBacaan.WUDHU, rujukanProgres)"))
        assertTrue("layar bersuci tidak menyimpan tanda selesai lewat jenis `JenisBacaan`",
            wudhu.contains("setProgress(JenisBacaan.WUDHU, rujukanProgres,"))
        assertTrue("layar wudhu tidak memakai rujukan `KunciProgres.WUDHU`",
            wudhu.contains("rujukanProgres = KunciProgres.WUDHU"))
        assertTrue("layar tayamum tidak memakai rujukan `KunciProgres.TAYAMUM`",
            wudhu.contains("rujukanProgres = KunciProgres.TAYAMUM"))
    }

    /**
     * Rujukan wudhu **sengaja** berbunyi sama dengan jenisnya: panduan wudhu hanya menyimpan satu
     * tanda untuk seluruh layar, jadi barisnya dinamai menurut bacaannya sendiri. Kesamaan itu
     * dikunci di sini — bukan salinan yang boleh berbeda, melainkan bentuk baris yang sudah ada di
     * perangkat pengguna. Progres Tahlil tidak boleh diperlakukan begitu: dua baris hidup di dalam
     * satu jenis, jadi rujukannya justru harus berbeda dari jenisnya.
     */
    @Test
    fun rujukanWudhuSamaDenganJenisnyaSecaraSengaja() {
        assertEquals("rujukan wudhu harus tetap sama dengan jenisnya supaya baris lama terbaca",
            JenisBacaan.WUDHU, KunciProgres.WUDHU)
        assertTrue("rujukan posisi Tahlil menyalin jenisnya",
            KunciProgres.TAHLIL_POSISI != JenisBacaan.TAHLIL)
        assertTrue("rujukan hitungan Tahlil menyalin jenisnya",
            KunciProgres.TAHLIL_HITUNGAN != JenisBacaan.TAHLIL)
    }

    // ---- Bentuk warisan `Store.TAHLIL_PROG` ---------------------------------------------------

    /**
     * Nilai warisan Tahlil (`posisi:hitungan`) dibaca di satu tempat saja. Pemisahnya bukan
     * [JenisBacaan.PEMISAH] meski bunyinya sama: satu memisahkan jenis dari rujukan pada id bacaan,
     * yang lain memisahkan dua angka pada satu nilai. Menumpangkannya pada `JenisBacaan` berarti
     * mengubah pemisah id bacaan ikut mengubah bentuk nilai warisan di perangkat pengguna.
     */
    @Test
    fun nilaiWarisanTahlilDibacaUtuh() {
        assertEquals(3 to 12, KunciProgres.bacaWarisan("3:12"))
        assertEquals(0 to 0, KunciProgres.bacaWarisan("0:0"))
        assertEquals(58 to 0, KunciProgres.bacaWarisan("58:0"))
    }

    /** Pemisahnya ikut tersimpan di perangkat versi lama; mengubahnya membuat nilai itu tak terbaca. */
    @Test
    fun pemisahNilaiWarisanTidakBerubah() {
        assertEquals("pemisah nilai warisan Tahlil dibekukan seperti kunci progresnya",
            ':', KunciProgres.PEMISAH_WARISAN)
    }

    /** Nilai yang tak berbentuk `posisi:hitungan` **dilewati**, bukan ditebak separuh. */
    @Test
    fun nilaiWarisanRusakTidakDitebak() {
        listOf("", "5", "a:1", ":3", "2:", "1:2:3", "-").forEach {
            assertEquals("nilai warisan '$it' seharusnya dilewati", null, KunciProgres.bacaWarisan(it))
        }
    }

    @Test
    fun pemindahWarisanMemakaiPembacaBersama() {
        val migrasi = kodeLayar("core/data/local/MigrasiWarisan.kt")
        assertTrue("pemindah posisi Tahlil tidak memakai pembaca bentuk warisan bersama",
            migrasi.contains("KunciProgres.bacaWarisan("))
        assertTrue("pemindah posisi Tahlil mengurai pemisahnya sendiri",
            !migrasi.contains("substringBefore(':')") && !migrasi.contains("indexOf(':')"))
    }
}
