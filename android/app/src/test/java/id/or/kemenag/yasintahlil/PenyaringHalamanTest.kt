package id.or.kemenag.yasintahlil

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

/**
 * `plan.txt` §"UI/UX dan Navigasi" meminta *"Sediakan pencarian dan akses cepat pada halaman yang
 * memiliki banyak konten"*.
 *
 * Dua halaman terpadat — Pustaka Dzikir (ratusan entri dalam beberapa kelompok) dan Panduan
 * Sholat (puluhan entri) — dahulu menjawabnya dengan kotak penyaring sendiri di tiap tab. Tab-tab
 * itu kini dibubarkan (permintaan pengguna, 2026-10-15: tampilan setelah menu dibuka harus seperti
 * menu Ibadah, bukan tabs), sehingga kotak penyaring per-tab ikut hilang bersama tabnya — dan uji
 * ini menjaga penggantinya:
 *
 * 1. **Pencarian terpadu** menelusuri seluruh entri dzikir lintas kelompok dan seluruh daftar +
 *    bacaan sholat — lebih luas daripada penyaring per-tab yang hanya melihat satu kelompok/tab
 *    pada satu waktu. Hasil dzikirnya membuka **doanya langsung** sejak layar rinci per-doa ada.
 * 2. **Kotak cari di menu Dzikir** kembali ada (permintaan pengguna, 2026-12-28: *"juga di Doa
 *    beri kolom Search"*) — menyaring entri lintas kelompok di menu itu sendiri, hasilnya membuka
 *    doanya langsung.
 * 3. **Akses cepat** dijaga bentuk menunya: kelompok dzikir menjadi baris menu yang membuka
 *    **submenu nama doa** (2026-12-28: *"nama doanya > konten doa"*) — KECUALI kelompok
 *    ber-flag `"tampil": "gabung"` pada bundel ("Dzikir setelah sholat") yang membuka **satu
 *    konten utuh mengalir** (2026-12-29: *"Doa sesudah sholat bukannya malah yang bener
 *    digabung jadi 1 konten itu?? bukan malah submenu???"*); sholat wajib dan sunnah
 *    dikelompokkan pada satu halaman — tidak ada isi yang tersembunyi di balik tab. Bacaan
 *    sholat tidak berbaris di menu Sholat lagi (2026-12-29: *"Bacaan sholat harusnya kan
 *    didalam konten masing2 sholat bukan malah jadi sub menu???"*) — seluruh lafaznya tampil
 *    sebagai langkah di layar rinci tiap sholat.
 * 4. Keadaan kosong tetap dijelaskan: kelompok dzikir yang tak dikenal (id-nya bisa hilang bila
 *    bundel konten diganti) diberitahukan, bukan dibiarkan sebagai layar buntu.
 */
class PenyaringHalamanTest {

    private fun sumber(relatif: String): String {
        val root = listOf(File("."), File("app")).first { File(it, "src/main").isDirectory }
        // Komentar dibuang dahulu (aturan yang sama dengan penjaga lain, lihat `KodeSumber`):
        // KDoc yang mengutip permintaan pengguna memuat persis tulisan yang dijaga — kutipan yang
        // bagus tidak boleh membuat penjaganya gagal.
        return KodeSumber.kodeTanpaKomentar(File(root, relatif).readText())
    }

    private fun layar(paket: String, nama: String): String =
        sumber("src/main/java/id/or/kemenag/yasintahlil/feature/$paket/$nama.kt")

    /** Pencarian terpadu menutup kedua pustaka itu: dzikir dan sholat masuk indeksnya. */
    @Test
    fun pencarianTerpaduMenutupDzikirDanSholat() {
        val s = layar("search", "SearchScreen")
        assertTrue("indeks Pencarian tidak membaca pustaka dzikir", s.contains("repo.dzikir()"))
        assertTrue("indeks Pencarian tidak membaca daftar sholat", s.contains("repo.sholatWajib()"))
        assertTrue("indeks Pencarian tidak membaca bacaan sholat", s.contains("repo.sholatBacaan()"))
        // Hasil dzikir membuka doanya langsung — nama doanya > konten doa (2026-12-28).
        assertTrue("hasil dzikir tidak membuka doanya",
            s.contains("Routes.dzikirBacaan(grup.id"))
    }

    /**
     * Tab yang dibubarkan tidak boleh tersembunyi isinya: keduanya kini menu terbuka.
     *
     * Menu Dzikir memakai baris menu bersama ([MenuBaris]) — bentuk yang sama dengan menu
     * Ibadah — dan Panduan Sholat menyusun kedua bagiannya pada satu halaman yang digulir.
     * Bacaan sholat tidak lagi menjadi bagian ketiga (permintaan pengguna 2026-12-29: ia
     * milik konten tiap sholat, bukan sub menu) — keberadaannya dijaga di layar rinci.
     */
    @Test
    fun bekasTabKiniMenuTerbukaTanpaTab() {
        val dzikir = layar("dzikir", "DzikirScreen")
        assertTrue("menu Dzikir tidak memakai baris menu bersama", dzikir.contains("MenuBaris("))
        assertFalse("menu Dzikir masih memakai tab", dzikir.contains("TabRow"))

        val sholat = layar("sholat", "SholatScreen")
        assertTrue("menu Sholat tidak memakai baris menu bersama", sholat.contains("MenuBaris("))
        assertFalse("menu Sholat masih memakai tab", sholat.contains("TabRow"))
        listOf("Sholat wajib", "Sholat sunnah").forEach { bagian ->
            assertTrue("bagian \"$bagian\" hilang dari menu Sholat", sholat.contains(bagian))
        }
        // Bacaan sholat tidak berbaris sebagai sub menu di menu Sholat (permintaan pengguna
        // 2026-12-29) — seluruh lafaznya tampil sebagai langkah di layar rinci tiap sholat.
        assertFalse("menu Sholat masih berbaris Bacaan sholat", sholat.contains("Bacaan sholat"))
        val rinci = layar("sholat", "SholatDetailScreen")
        assertTrue("layar rinci sholat tidak menyusun bacaan sebagai langkah",
            rinci.contains("Langkah ${'$'}{i + 1}"))
    }

    /** Kelompok dzikir yang tak dikenal harus dijelaskan, bukan layar buntu tanpa sebab. */
    @Test
    fun kelompokDzikirTakDikenalDijelaskan() {
        val s = layar("dzikir", "DzikirGroupScreen")
        assertTrue("layar kelompok dzikir tidak menampilkan keadaan kosong",
            s.contains("EmptyState("))
    }

    /**
     * Submenu nama doa + kotak cari di menu Dzikir (permintaan pengguna 2026-12-28: *"doa setiap
     * aksi … ditampilkan masing-masing sub menu … nama doanya > konten doa, juga di Doa beri
     * kolom Search"*) — dengan pengecualian kelompok gabung (2026-12-29).
     *
     * Bentuknya dijaga di tempat yang sama dengan bentuk yang dijaga uji di atas: menu tetap
     * memakai baris menu bersama, kotak carinya komponen teks biasa (bukan layar terpisah), dan
     * setiap jalur — hasil cari maupun baris nama doa — berakhir di layar rinci per-doa.
     * Kelompok ber-flag `"tampil": "gabung"` pada bundel ("Dzikir setelah sholat") adalah
     * pengecualiannya (permintaan pengguna 2026-12-29: *"Doa sesudah sholat bukannya malah yang
     * bener digabung jadi 1 konten itu?? bukan malah submenu???"*): layar kelompok bercabang
     * pada `group.gabung` dan mengalirkan seluruh bacaannya sebagai satu konten utuh —
     * BacaanCard hanya hidup di cabang gabung itu, bukan di submenu nama doa.
     */
    @Test
    fun menuDzikirPunyaKotakCariDanKelompoknyaSubmenuNamaDoa() {
        val menu = layar("dzikir", "DzikirScreen")
        assertTrue("menu Dzikir tidak punya kotak cari", menu.contains("OutlinedTextField"))
        assertTrue("hasil cari menu Dzikir tidak membuka doanya",
            menu.contains("Routes.dzikirBacaan("))
        assertTrue("hasil cari menu Dzikir tidak menyebut kelompoknya",
            menu.contains("keterangan = g.judul"))

        val grup = layar("dzikir", "DzikirGroupScreen")
        assertTrue("kelompok dzikir tidak menampilkan nama doa lewat baris menu",
            grup.contains("MenuBaris("))
        assertTrue("baris nama doa tidak membuka layar rinci doa",
            grup.contains("Routes.dzikirBacaan("))
        // Cabang kelompok gabung (satu konten utuh) dijaga di layar yang sama — bercabang pada
        // flag bundel, dan isinya mengalir lewat BacaanCard (permintaan pengguna 2026-12-29).
        assertTrue("layar kelompok tidak bercabang pada flag gabung bundel",
            grup.contains("group.gabung"))
        assertTrue("kelompok gabung tidak mengalirkan isi bacaannya",
            grup.contains("BacaanCard("))
        // Submenu nama doa tetap bentuk bawaan: percabangannya menutup BacaanCard dari jalur itu.
        assertTrue("cabang submenu nama doa tidak dipisah sebagai bentuknya sendiri",
            grup.contains("DzikirGroupSubmenu"))
    }

    /** Layar rinci per-doa ada dan mengunci isi bacaannya pada kartu yang sama dengan dahulu. */
    @Test
    fun layarRinciDoaAda() {
        val s = layar("dzikir", "DzikirBacaanScreen")
        assertTrue("layar rinci doa tidak menampilkan keadaan kosong", s.contains("EmptyState("))
        // Kunci kartu tetap `id kelompok:judul` — hitungan dan favorit lama tidak boleh terpisah.
        assertTrue("kunci kartu layar rinci tidak memakai JenisBacaan.id(grup, judul)",
            s.contains("JenisBacaan.id(grup.id, item.judul)"))
        assertTrue("layar rinci doa tidak punya penghitung ulangan", s.contains("CounterRow("))
    }
}
