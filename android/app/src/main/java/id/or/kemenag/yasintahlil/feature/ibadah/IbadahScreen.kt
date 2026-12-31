package id.or.kemenag.yasintahlil.feature.ibadah

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.MenuBook
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.AutoStories
import androidx.compose.material.icons.filled.Campaign
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.Flag
import androidx.compose.material.icons.filled.Hearing
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.SelfImprovement
import androidx.compose.material.icons.filled.Timer
import androidx.compose.material.icons.filled.VolunteerActivism
import androidx.compose.material.icons.filled.WaterDrop
import androidx.compose.material.icons.filled.WavingHand
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import id.or.kemenag.yasintahlil.core.designsystem.BagianJudul
import id.or.kemenag.yasintahlil.core.designsystem.MenuBaris
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.navigation.Routes

/**
 * Menu Ibadah: pintu ke seluruh bacaan dan panduan ibadah, dikelompokkan menurut maksud
 * kunjungannya — bacaan utama, panduan tata cara, referensi, lalu simpanan pribadi. Tiap tujuan
 * adalah baris berikon dari satu komponen bersama ([MenuBaris]) supaya bentuknya seragam dengan
 * menu Alat; labelnya tetap dari [NamaLayar], satu nama untuk satu layar.
 *
 * Tasbih Digital, Kalkulator Zakat, dan Tahlil Almarhum bukan lagi anggota menu ini — ketiganya
 * pindah ke tab Alat (permintaan pengguna, 2026-10-16): yang tersisa di sini benar-benar bacaan
 * dan panduan ibadah, sementara penghitung dan hitungan tinggal satu rumah di Alat.
 *
 * Restrukturisasi lanjutan hari yang sama (permintaan pengguna): "Panduan Sholat" kini cukup
 * "Sholat", Sholat Ghaib & Jenazah tidak lagi berbaris sendiri — keduanya entri di dalam layar
 * Sholat — dan bacaan seputar adzan dikumpulkan pada bagiannya sendiri, satu layar per waktu
 * bacaannya (dahulu satu layar "Doa Adzan" memuat ketiganya sekaligus).
 */
@Composable
fun IbadahScreen(go: (String) -> Unit) {
    Column(
        Modifier.fillMaxSize().padding(16.dp).verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(6.dp),
    ) {
        Text("Menu ${NamaLayar.IBADAH}", style = MaterialTheme.typography.titleLarge)

        // Judul menu bukan tempat mengarang asal-usul teks. Dahulu tombol ini menulis
        // "(83 ayat, MSI Kemenag)": jumlah ayat dan nama sumbernya dipatok di kode, sehingga tidak
        // dapat ikut berubah bila bundelnya diperbarui — dan layar Yasin sendiri sudah menolak
        // hardcode serupa (`AtribusiTeksQuranTest`). Atribusi teks Arab, transliterasi, dan
        // terjemahan kini tampil di layar Yasin, dibaca dari bundelnya.
        BagianJudul("Bacaan utama")
        // Tahlil dari menu ini TIDAK langsung membuka susunan tersimpan: sama seperti ubin
        // Aksi cepat Beranda, ketukan tampil di layar pilihan susunan dulu (permintaan
        // pengguna, 2026-12-23: *"menu di ibadah itu juga tampil sub menu seperti aksi cepat
        // menu di klik, ga langsung ke last yang dipilih"*). Rute `tahlil` polos tetap sah
        // untuk RuteKonten (notifikasi/widget) dan favorit — yang memang menyasar satu susunan.
        listOf(
            Triple(Routes.YASIN, NamaLayar.YASIN, Icons.AutoMirrored.Filled.MenuBook),
            Triple(Routes.TAHLIL_PILIH, NamaLayar.TAHLIL, Icons.Filled.VolunteerActivism),
            Triple(Routes.DZIKIR, NamaLayar.DZIKIR, Icons.Filled.AutoAwesome),
        ).forEach { (rute, label, ikon) -> MenuBaris(label, ikon, { go(rute) }) }

        BagianJudul("Panduan ibadah")
        // Sholat Ghaib & Jenazah tidak lagi berbaris di sini (permintaan pengguna, 2026-10-16):
        // keduanya entri di dalam layar Sholat — satu pintu untuk seluruh panduan sholat.
        listOf(
            Triple(Routes.SHOLAT, NamaLayar.SHOLAT, Icons.Filled.SelfImprovement),
            Triple(Routes.WUDHU, NamaLayar.WUDHU, Icons.Filled.WaterDrop),
        ).forEach { (rute, label, ikon) -> MenuBaris(label, ikon, { go(rute) }) }

        // Bagian "Adzan": judulnya dibaca dari nama layar lafaz adzannya, bukan literal di sini —
        // nama itu milik `NamaLayar`, dan satu tempat itulah satu-satunya yang mengejanya. Iqomah
        // hidup di sini sejak 2026-12-31 (permintaan pengguna: *"Iqomah pindahkan ke Ibadah (bukankah
        // begini yang benar)???"*) — lafaznya bacaan ibadah dan rumahnya bersama bacaan seputar adzan,
        // bukan lagi di menu Alat bersama kompas dan kalkulator.
        BagianJudul(NamaLayar.LAFAZ_ADZAN)
        listOf(
            Triple(Routes.DOA_SEBELUM_ADZAN, NamaLayar.MENJAWAB_ADZAN, Icons.Filled.Hearing),
            Triple(Routes.LAFAZ_ADZAN, NamaLayar.LAFAZ_ADZAN, Icons.Filled.Campaign),
            Triple(Routes.DOA_SETELAH_ADZAN, NamaLayar.DOA_SETELAH_ADZAN, Icons.Filled.WavingHand),
            Triple(Routes.IQOMAH, NamaLayar.IQOMAH, Icons.Filled.Timer),
        ).forEach { (rute, label, ikon) -> MenuBaris(label, ikon, { go(rute) }) }

        // Referensi ringan: Asmaul Husna dan khataman. Tasbih, zakat, dan tahlil almarhum pindah
        // ke tab Alat — sama bentuknya dengan bagian lain, satu keluarga `MenuBaris`.
        BagianJudul("Referensi")
        listOf(
            Triple(Routes.ASMAUL, NamaLayar.ASMAUL, Icons.Filled.AutoStories),
            Triple(Routes.KHATAMAN, NamaLayar.KHATAMAN, Icons.Filled.Flag),
        ).forEach { (rute, label, ikon) -> MenuBaris(label, ikon, { go(rute) }) }

        BagianJudul("Simpanan")
        listOf(
            Triple(Routes.SEARCH, NamaLayar.SEARCH, Icons.Filled.Search),
            Triple(Routes.FAVORIT, NamaLayar.FAVORIT, Icons.Filled.Favorite),
        ).forEach { (rute, label, ikon) -> MenuBaris(label, ikon, { go(rute) }) }
    }
}
