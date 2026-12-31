package id.or.kemenag.yasintahlil.feature.sholat

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Grain
import androidx.compose.material.icons.filled.WaterDrop
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import id.or.kemenag.yasintahlil.core.data.AdzanDoa
import id.or.kemenag.yasintahlil.core.data.BawaanPreferensi
import id.or.kemenag.yasintahlil.core.data.Langkah
import id.or.kemenag.yasintahlil.core.data.Store
import id.or.kemenag.yasintahlil.core.designsystem.BacaanCard
import id.or.kemenag.yasintahlil.core.designsystem.BagianJudul
import id.or.kemenag.yasintahlil.core.designsystem.KartuEntri
import id.or.kemenag.yasintahlil.core.designsystem.KartuKeterangan
import id.or.kemenag.yasintahlil.core.designsystem.LangkahNomor
import id.or.kemenag.yasintahlil.core.designsystem.MenuBaris
import id.or.kemenag.yasintahlil.core.designsystem.NamaAntarmuka
import id.or.kemenag.yasintahlil.core.designsystem.TombolInfo
import id.or.kemenag.yasintahlil.core.designsystem.rememberRepo
import id.or.kemenag.yasintahlil.core.designsystem.rememberStore
import id.or.kemenag.yasintahlil.core.designsystem.rememberUserData
import id.or.kemenag.yasintahlil.core.util.JenisBacaan
import id.or.kemenag.yasintahlil.core.util.KunciProgres
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.core.util.UkuranBacaan
import id.or.kemenag.yasintahlil.navigation.Routes
import kotlinx.coroutines.launch

/**
 * Menu Wudhu & Tayamum (permintaan pengguna, 2026-12-31: *"Wudhu & Tayamum di buatkan submenu
 * didalamnya dan di pisah masing2 kontent"*): dua panduan bersuci yang dahulu mengalir di satu
 * layar panjang kini masing-masing konten sendiri — layar Tata cara wudhu dan layar Tata cara
 * tayamum, lengkap dengan lafaz niat dan doanya. Bentuknya baris menu bersama ([MenuBaris])
 * supaya seragam dengan menu Sholat dan menu Ibadah.
 *
 * Provenans kerangkanya (program Fasolatan/Ngaji Fasolatan Ditjen Bimas Islam Kemenag) tetap
 * tampil sebagai kartu keterangan di sini — ia menjelaskan **kedua** tujuan, sehingga rumahnya
 * di pintu masuknya, bukan digandakan di dua layar isinya.
 */
@Composable
fun WudhuScreen(go: (String) -> Unit = {}) {
    val repo = rememberRepo()
    val panduan = remember { repo.panduanBersuci() }
    Column(
        Modifier.fillMaxSize().padding(12.dp).verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        Row(
            Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            Text(NamaLayar.WUDHU, style = MaterialTheme.typography.titleLarge,
                modifier = Modifier.weight(1f))
            TombolInfo { go(Routes.keterangan("wudhu")) }
        }
        if (panduan.edisi.isNotBlank()) {
            KartuKeterangan(onInfo = { go(Routes.keterangan("wudhu")) }) {
                Text(panduan.edisi, style = MaterialTheme.typography.labelMedium)
            }
        }
        MenuBaris(
            panduan.judulWudhu.ifBlank { "Tata cara wudhu" },
            Icons.Filled.WaterDrop,
            { go(Routes.WUDHU_CARA) },
            keterangan = "Niat, langkah, rukun, doa setelah wudhu, dan yang membatalkannya",
        )
        // Judul barisnya pun dibaca dari bundel (`tayamum.judul`) — keterangan pengganti saat
        // tidak ada air / sakit yang tercetak di judul itu adalah bagian dari judulnya sendiri,
        // bukan diketik ulang di sini.
        MenuBaris(
            panduan.judulTayamum.ifBlank { "Tata cara tayamum" },
            Icons.Filled.Grain,
            { go(Routes.TAYAMUM) },
            keterangan = "Niat, langkah-langkah, dan doa setelah tayamum",
        )
    }
}

/**
 * Layar Tata cara wudhu: niat, langkah-langkahnya (kerangka Fasolatan), rukunnya, doa setelah
 * wudhu, dan hal-hal yang membatalkannya. Lafaz niat & doanya dibaca dari bundel `wudhu.json`
 * (NU Online, Seri Doa Wudhu; HR Muslim & Ibnu as-Sunni) dan mengikuti preferensi tampilan
 * bacaan — sama dengan kartu bacaan di layar lain.
 */
@Composable
fun WudhuCaraScreen(go: (String) -> Unit = {}) {
    val repo = rememberRepo()
    val panduan = remember { repo.panduanBersuci() }
    BersuciLayar(
        go = go,
        judulnya = panduan.judulWudhu.ifBlank { "Tata cara wudhu" },
        niat = panduan.niatWudhu,
        langkah = panduan.wudhu,
        doaSetelah = panduan.doaSetelahWudhu,
        rujukanProgres = KunciProgres.WUDHU,
    ) {
        if (panduan.rukun.isNotEmpty()) {
            BagianJudul("Rukun wudhu")
            panduan.rukun.forEachIndexed { i, r ->
                Row(
                    Modifier.fillMaxWidth().padding(vertical = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp),
                ) {
                    LangkahNomor(i + 1)
                    Text(r, style = MaterialTheme.typography.bodyMedium,
                        modifier = Modifier.weight(1f))
                }
            }
        }
        if (panduan.pembatal.isNotEmpty()) {
            BagianJudul("Yang membatalkan wudhu")
            panduan.pembatal.forEach {
                Text("• $it", style = MaterialTheme.typography.bodyMedium,
                    modifier = Modifier.padding(start = 4.dp, top = 2.dp))
            }
        }
    }
}

/**
 * Layar Tata cara tayamum: niat, langkah-langkahnya, dan doa setelahnya. Tayamum pengganti wudhu
 * saat air tidak ada atau ada uzur syar'i — keterangan itu dibawa judulnya dari bundel.
 */
@Composable
fun TayamumScreen(go: (String) -> Unit = {}) {
    val repo = rememberRepo()
    val panduan = remember { repo.panduanBersuci() }
    BersuciLayar(
        go = go,
        judulnya = panduan.judulTayamum.ifBlank { "Tata cara tayamum" },
        niat = panduan.niatTayamum,
        langkah = panduan.tayamum,
        doaSetelah = panduan.doaSetelahTayamum,
        rujukanProgres = KunciProgres.TAYAMUM,
    )
}

/**
 * Kerangka bersama dua layar bersuci (wudhu & tayamum): judul + ikon Info, kartu niat, langkah-
 * langkahnya, doa setelah selesai, isi khas layar ([isiKhusus] — rukun & pembatal milik wudhu),
 * dan tanda "sudah dipelajari" per layar.
 */
@Composable
private fun BersuciLayar(
    go: (String) -> Unit,
    judulnya: String,
    niat: AdzanDoa?,
    langkah: List<Langkah>,
    doaSetelah: AdzanDoa?,
    rujukanProgres: String,
    isiKhusus: @Composable ColumnScope.() -> Unit = {},
) {
    val store = rememberStore()
    val userData = rememberUserData()
    val scope = rememberCoroutineScope()
    var selesai by remember { mutableStateOf(false) }
    var arabSize by remember { mutableStateOf(UkuranBacaan.ARAB_DEFAULT) }
    var showArab by remember { mutableStateOf(BawaanPreferensi.TAMPIL_ARAB) }
    var showLatin by remember { mutableStateOf(BawaanPreferensi.TAMPIL_LATIN) }
    var showTrans by remember { mutableStateOf(BawaanPreferensi.TAMPIL_TERJEMAHAN) }
    // Jenis progresnya sama untuk kedua layar (`JenisBacaan.WUDHU` — panduan bersuci); barisnya
    // dibedakan rujukannya (`wudhu` / `tayamum`) sehingga tanda belajar keduanya tak saling timpa.
    // Dua efek terpisah: `collect` pada aliran progres tidak pernah selesai, jadi bacaan
    // preferensi harus di efeknya sendiri — menaruhnya setelah `collect` membuatnya tak pernah
    // jalan (pola yang sama dengan layar Iqomah/Adzan).
    LaunchedEffect(rujukanProgres) {
        userData.progress(JenisBacaan.WUDHU, rujukanProgres)
            .collect { selesai = (it?.value ?: 0) > 0 }
    }
    LaunchedEffect(Unit) {
        arabSize = store.get(Store.ARAB_SIZE, UkuranBacaan.ARAB_DEFAULT)
        showArab = store.get(Store.SHOW_ARAB, BawaanPreferensi.TAMPIL_ARAB)
        showLatin = store.get(Store.SHOW_LATIN, BawaanPreferensi.TAMPIL_LATIN)
        showTrans = store.get(Store.SHOW_TRANS, BawaanPreferensi.TAMPIL_TERJEMAHAN)
    }

    Column(Modifier.fillMaxSize().padding(12.dp).verticalScroll(rememberScrollState())) {
        Row(
            Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            Text(judulnya, style = MaterialTheme.typography.titleLarge,
                modifier = Modifier.weight(1f))
            TombolInfo { go(Routes.keterangan("wudhu")) }
        }

        // Lafaz niat & doa mengikuti preferensi tampilan bacaan — sama dengan kartu bacaan lain,
        // sebab di layar inilah pengguna membacanya. Id kartu dibedakan per lafaz bersuci
        // (`niat:bersuci_wudhu` / `niat:bersuci_tayamum`) agar favoritnya tak tertukar.
        niat?.let {
            BacaanCard(JenisBacaan.id(JenisBacaan.NIAT, "bersuci_$rujukanProgres"),
                it.judul, it.arab, it.latin, it.terjemahan,
                showLatin, showTrans, arabSize, sumber = it.sumber,
                showArab = showArab, kategori = it.kategori)
        }

        if (langkah.isNotEmpty()) {
            BagianJudul("Langkah-langkah")
            langkah.forEach { l ->
                KartuEntri(
                    judul = l.judul,
                    lencana = listOf("Langkah ${l.no}"),
                ) {
                    if (l.keterangan.isNotBlank()) {
                        Text(l.keterangan, style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            }
        }

        doaSetelah?.let {
            BacaanCard(JenisBacaan.id(JenisBacaan.DOA, "bersuci_$rujukanProgres"),
                it.judul, it.arab, it.latin, it.terjemahan,
                showLatin, showTrans, arabSize, sumber = it.sumber,
                showArab = showArab, kategori = it.kategori)
        }

        isiKhusus()

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(top = 16.dp)) {
            Button(onClick = {
                scope.launch { userData.setProgress(JenisBacaan.WUDHU, rujukanProgres, 1) }
            }, enabled = !selesai) {
                Text(if (selesai) "✓ Sudah ditandai dipelajari" else "Tandai sudah dipelajari")
            }
            if (selesai) OutlinedButton(onClick = {
                scope.launch { userData.setProgress(JenisBacaan.WUDHU, rujukanProgres, 0) }
            }) {
                Text(NamaAntarmuka.BATALKAN_TANDA)
            }
        }
    }
}
