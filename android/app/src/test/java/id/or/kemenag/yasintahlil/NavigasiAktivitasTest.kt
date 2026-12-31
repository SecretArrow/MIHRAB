package id.or.kemenag.yasintahlil

import id.or.kemenag.yasintahlil.KodeSumber.kodeTanpaKomentar
import id.or.kemenag.yasintahlil.KodeSumber.sumber
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

/**
 * Permintaan pengguna (2026-12-31): *"Semua halaman, pengaturan, pemilihan opsi, informasi
 * tambahan, dan input harus menggunakan Activity. Jangan menggunakan Dialog, AlertDialog,
 * BottomSheet, atau popup dialog untuk navigasi maupun interaksi."*
 *
 * Seluruh aplikasi satu Activity (Jetpack Compose + Navigation), dan "activity terpisah" di
 * kosakata proyek ini berarti **layar NavHost tersendiri** atau **halaman penuh** yang digambar
 * di atasnya — semuanya dengan tombol kembali. Yang dilarang pengguna adalah komponen popup-nya:
 * [androidx.compose.material3.AlertDialog], [androidx.compose.material3.ModalBottomSheet], dan
 * `Dialog(...)` apa pun. Uji ini menjaga agar tidak ada satu pun yang kembali lahir di `src/main`
 * — dengan **satu pengecualian yang diminta eksplisit pengguna** (revisi 2026-12-31: *"'Ke ayat'
 * ini buatkan icon saja samping kiri ⓘ nanti kalau di klik tampilkan dialog input no ayat yang
 * dituju"*): dialog isian nomor ayat Surat Yasin. Pengecualiannya dijaga ketat oleh
 * [kendaliKepalaLayarYasinBerupaIkonDiKiriInfo] — satu dialog, satu isian, tanpa pembuka lain.
 *
 * Konfirmasi destruktif (hapus bagian data, kosongkan riwayat, kembalikan konten bawaan) kini
 * inline di badan layar; isian data (target tasbih, catatan almarhum, nama suara) dan pemilihan
 * opsi (mazhab, susunan saya, mode layar penuh) membuka layarnya sendiri.
 */
class NavigasiAktivitasTest {

    private fun berkasMain(): List<File> =
        File(KodeSumber.root(), "src/main/java/id/or/kemenag/yasintahlil")
            .walkTopDown().filter { it.isFile && it.extension == "kt" }.toList()

    private fun kode(f: File): String = kodeTanpaKomentar(f.readText())

    @Test
    fun tidakAdaDialogAtauBottomSheetDiKodeAplikasi() {
        val pelanggar = mutableListOf<String>()
        // Pengecualian tunggal (permintaan pengguna, revisi 2026-12-31): dialog isian nomor
        // ayat Surat Yasin — hanya `AlertDialog`-nya yang dikecualikan, bukan berkasnya.
        val pengecualian = "YasinScreen.kt"
        berkasMain().forEach { f ->
            val k = kode(f)
            listOf(
                "ModalBottomSheet(",
                "BottomSheetDialog(",
                "android.app.Dialog",
                "DialogFragment",
            ).forEach { tanda ->
                if (k.contains(tanda)) pelanggar += "${f.name}: $tanda"
            }
            // `Dialog(` polos (compose/ui.window) — batas katanya menutup kemunculan di dalam
            // `AlertDialog(` milik pengecualian di atas.
            if (Regex("(?<!Alert)\\bDialog\\(").containsMatchIn(k)) pelanggar += "${f.name}: Dialog("
            if (f.name != pengecualian && k.contains("AlertDialog(")) pelanggar += "${f.name}: AlertDialog("
        }
        assertTrue("komponen popup kembali dipakai — seluruh interaksi selain dialog isian ayat " +
                "harus membuka layar/halaman: $pelanggar",
            pelanggar.isEmpty())
    }

    /**
     * Kendali tambahan di kepala layar konten berupa **ikon di kiri ikon Info** (permintaan
     * pengguna, 2026-12-31; revisi hari yang sama: *"'Ke ayat' ini buatkan icon saja samping kiri ⓘ
     * … samping kirinya lagi icon Layar Penuh"*). Susunan kepala layar Yasin — satu-satunya layar
     * dengan dua kendali tambahan — dijaga urutannya: ikon layar penuh paling kiri, ikon "Ke ayat"
     * tepat di kiri `TombolInfo`. Ketukan "Ke ayat" membuka **dialog isian nomor ayatnya** —
     * satu-satunya dialog di aplikasi: keadaan bukaannya terjaga, isian angkanya terjaga, dan
     * lompatannya lewat fungsi bersama yang sama dengan baris "Terakhir dibaca".
     */
    @Test
    fun kendaliKepalaLayarYasinBerupaIkonDiKiriInfo() {
        val yasin = kode(File(
            KodeSumber.root(),
            "src/main/java/id/or/kemenag/yasintahlil/feature/yasin/YasinScreen.kt"))
        val layarPenuh = yasin.indexOf("Routes.layarPenuh(")
        val keAyat = yasin.indexOf("contentDescription = NamaLayar.KE_AYAT")
        val info = yasin.indexOf("TombolInfo")
        assertTrue("ikon layar penuh hilang dari kepala layar Yasin", layarPenuh >= 0)
        assertTrue("ikon Ke ayat hilang dari kepala layar Yasin", keAyat >= 0)
        assertTrue("urutan kepala layar Yasin bukan Layar penuh → Ke ayat → Info",
            layarPenuh < keAyat && keAyat < info)
        assertTrue("dialog isian nomor ayat hilang dari layar Yasin",
            yasin.contains("AlertDialog(") && yasin.contains("if (bukaIsianAyat)"))
        assertTrue("isian dialognya bukan papan angka",
            yasin.contains("KeyboardType.Number"))
        assertTrue("lompatan dialog tidak menandai terakhir dibaca lewat fungsi bersama",
            yasin.contains("lompatKe(it, tandai = true)"))
    }

    /**
     * Ikon mazhab rincian sholat berada di kepala layar — di kiri ikon Info — dan membuka layar
     * pilihannya; pilihan mazhab tidak boleh kembali menumpuk sebagai chip di badan layar
     * (permintaan pengguna, 2026-12-31), dan pilihannya tetap satu kunci `Store.MADHAB` dengan
     * layar Pengaturan.
     */
    @Test
    fun mazhabRincianSholatBerupaIkonYangMembukaLayar() {
        val rincian = kode(File(
            KodeSumber.root(),
            "src/main/java/id/or/kemenag/yasintahlil/feature/sholat/SholatDetailScreen.kt"))
        val mazhab = rincian.indexOf("go(Routes.MAZHAB)")
        val info = rincian.indexOf("TombolInfo")
        assertTrue("ikon mazhab hilang dari kepala layar rincian sholat", mazhab >= 0)
        assertTrue("ikon mazhab tidak berada di kiri ikon Info", mazhab < info)
        assertFalse("pilihan mazhab kembali menumpuk sebagai chip di badan layar",
            rincian.contains("Mazhab.SEMUA.forEach"))
        val layarMazhab = kode(File(
            KodeSumber.root(),
            "src/main/java/id/or/kemenag/yasintahlil/feature/sholat/MazhabScreen.kt"))
        assertTrue("layar mazhab tidak menyimpan pilihannya ke kunci Settings",
            layarMazhab.contains("store.set(Store.MADHAB"))
        assertTrue("layar mazhab tidak membaca bawaannya dari Settings",
            layarMazhab.contains("store.get(Store.MADHAB"))
        assertTrue("layar mazhab tidak menandai pilihan yang sedang aktif",
            layarMazhab.contains("Aktif"))
    }

    /**
     * Ikon penanda kiblat menempel **di ujung garis penunjuknya** (permintaan pengguna,
     * 2026-12-31) — bukan di pusat kompas: koordinat gambar ikonnya dihitung dari `ujung` yang
     * sama dengan ujung garis emasnya, sehingga ikon, garis, sudut azimut, dan rotasi sensor
     * selalu sinkron.
     */
    @Test
    fun ikonKabahMenempelDiUjungGarisPenunjuk() {
        val kiblat = kode(File(
            KodeSumber.root(),
            "src/main/java/id/or/kemenag/yasintahlil/feature/kiblat/KiblatScreen.kt"))
        assertTrue("ujung jarum tidak lagi dihitung sebagai Offset tersendiri",
            kiblat.contains("val ujung = Offset(sin(rel).toFloat() * jarak, (-cos(rel)).toFloat() * jarak)"))
        assertTrue("ikon Ka'bah tidak digambar pada ujung jarum",
            kiblat.contains("(c.x + ujung.x - sisiKabah / 2).toInt()") &&
                kiblat.contains("(c.y + ujung.y - sisiKabah / 2).toInt()"))
        assertFalse("ikon Ka'bah kembali digambar di pusat kompas",
            kiblat.contains("(c.x - sisiKabah / 2).toInt(), (c.y - sisiKabah / 2).toInt()"))
        assertTrue("keterangan layar tidak lagi menyebut ujung jarumnya",
            kiblat.contains("Ikon Ka'bah menempel di ujung jarum emas"))
    }

    /**
     * Hasil layar kendali "Mode layar penuh" dibawa holder lintas-layar, bukan lewat argumen
     * rute ke layar yang ada di bawah tumpukan — dan setiap penerima mengabaikan permintaan yang
     * bukan miliknya. (Hasil dialog isian nomor ayat tidak butuh holder: dialognya hidup di
     * layar Yasin itu sendiri, jadi lompatannya langsung.)
     */
    @Test
    fun hasilLayarKendaliDibawaHolderLintasLayar() {
        val holder = kode(File(
            KodeSumber.root(),
            "src/main/java/id/or/kemenag/yasintahlil/navigation/KeadaanLintasLayar.kt"))
        assertTrue("holder layar penuh kehilangan kunci tujuannya",
            listOf("YASIN", "TAHLIL", "DZIKIR_GRUP", "DZIKIR_BACAAN", "GHAIB", "JENAZAH", "IQOMAH", "KIBLAT")
                .all { holder.contains("const val $it =") })
        // Layar pembukanya mengosongkan permintaan setelah membacanya — ketukan lama tidak
        // boleh diterapkan dua kali.
        berkasMain().filter { it.name !in setOf("KeadaanLintasLayar.kt", "LayarPenuhScreen.kt") }
            .map { kode(it) }
            .filter { it.contains("KeadaanLayarPenuh.permintaan") }
            .forEach { assertTrue("penerima hasil layar penuh tidak mengosongkan permintaannya",
                it.contains("KeadaanLayarPenuh.permintaan = null")) }
    }
}
