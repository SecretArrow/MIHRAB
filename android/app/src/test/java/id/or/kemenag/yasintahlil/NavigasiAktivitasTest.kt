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
 * `Dialog(...)` apa pun. Uji ini menjaga agar tidak ada satu pun yang kembali lahir di `src/main`.
 *
 * Konfirmasi destruktif (hapus bagian data, kosongkan riwayat, kembalikan konten bawaan) kini
 * inline di badan layar; isian data (nomor ayat, target tasbih, catatan almarhum, nama suara)
 * dan pemilihan opsi (mazhab, susunan saya, mode layar penuh) membuka layarnya sendiri.
 */
class NavigasiAktivitasTest {

    private fun berkasMain(): List<File> =
        File(KodeSumber.root(), "src/main/java/id/or/kemenag/yasintahlil")
            .walkTopDown().filter { it.isFile && it.extension == "kt" }.toList()

    private fun kode(f: File): String = kodeTanpaKomentar(f.readText())

    @Test
    fun tidakAdaDialogAtauBottomSheetDiKodeAplikasi() {
        val pelanggar = mutableListOf<String>()
        berkasMain().forEach { f ->
            val k = kode(f)
            listOf(
                "AlertDialog(",
                "ModalBottomSheet(",
                "BottomSheetDialog(",
                "Dialog(",
                "android.app.Dialog",
                "DialogFragment",
            ).forEach { tanda ->
                if (k.contains(tanda)) pelanggar += "${f.name}: $tanda"
            }
        }
        assertTrue("komponen popup kembali dipakai — seluruh interaksi harus membuka layar/halaman: $pelanggar",
            pelanggar.isEmpty())
    }

    /**
     * Kendali tambahan di kepala layar konten berupa **ikon di kiri ikon Info** (permintaan
     * pengguna, 2026-12-31: *"beri icon disamping kiri icon ⓘ"*). Susunan kepala layar Yasin —
     * satu-satunya layar dengan dua kendali tambahan — dijaga urutannya: ikon "Ke ayat" dan ikon
     * layar penuh sebelum `TombolInfo`, dan isian nomor ayatnya tidak kembali menumpuk di badan
     * layar karena rumahnya layar "Ke ayat".
     */
    @Test
    fun kendaliKepalaLayarYasinBerupaIkonDiKiriInfo() {
        val yasin = kode(File(
            KodeSumber.root(),
            "src/main/java/id/or/kemenag/yasintahlil/feature/yasin/YasinScreen.kt"))
        val keAyat = yasin.indexOf("Routes.keAyat(")
        val layarPenuh = yasin.indexOf("Routes.layarPenuh(")
        val info = yasin.indexOf("TombolInfo")
        assertTrue("ikon Ke ayat hilang dari kepala layar Yasin", keAyat >= 0)
        assertTrue("ikon layar penuh hilang dari kepala layar Yasin", layarPenuh >= 0)
        assertTrue("urutan kepala layar Yasin bukan Ke ayat → Layar penuh → Info",
            keAyat < layarPenuh && layarPenuh < info)
        assertFalse("isian nomor ayat kembali menumpuk di badan layar Yasin",
            yasin.contains("OutlinedTextField"))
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
     * Hasil layar kendali dibawa holder lintas-layar, bukan lewat argumen rute ke layar yang ada
     * di bawah tumpukan — dan setiap penerima mengabaikan permintaan yang bukan miliknya.
     */
    @Test
    fun hasilLayarKendaliDibawaHolderLintasLayar() {
        val holder = kode(File(
            KodeSumber.root(),
            "src/main/java/id/or/kemenag/yasintahlil/navigation/KeadaanLintasLayar.kt"))
        assertTrue("holder lompatan ayat hilang", holder.contains("object KeadaanYasin"))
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
