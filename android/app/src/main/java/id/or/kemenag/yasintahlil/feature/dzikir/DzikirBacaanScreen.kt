package id.or.kemenag.yasintahlil.feature.dzikir

import android.net.Uri
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Fullscreen
import androidx.compose.material.icons.filled.FullscreenExit
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import id.or.kemenag.yasintahlil.core.data.BawaanPreferensi
import id.or.kemenag.yasintahlil.core.data.Store
import id.or.kemenag.yasintahlil.core.designsystem.BacaanCard
import id.or.kemenag.yasintahlil.core.designsystem.CounterRow
import id.or.kemenag.yasintahlil.core.designsystem.EmptyState
import id.or.kemenag.yasintahlil.core.designsystem.NamaAntarmuka
import id.or.kemenag.yasintahlil.core.designsystem.TombolInfo
import id.or.kemenag.yasintahlil.core.designsystem.rememberStore
import id.or.kemenag.yasintahlil.core.util.JenisBacaan
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.core.util.UkuranBacaan
import id.or.kemenag.yasintahlil.navigation.FullscreenEffect
import id.or.kemenag.yasintahlil.navigation.KeadaanLayarPenuh
import id.or.kemenag.yasintahlil.navigation.Routes

/**
 * Isi satu doa — layar rinci yang dibuka dari daftar nama di [DzikirGroupScreen].
 *
 * Permintaan pengguna (2026-12-28): *"doa setiap aksi seperti Keluar WC, Memakai pakaian
 * ditampilkan masing-masing sub menu … nama doanya > konten doa"* — isi lengkap satu doa
 * (Arab, latin, terjemahan, sumber) kini satu layar, dengan penghitung ulangan opt-in dan
 * mode layar penuh yang pindah ke sini dari layar kelompok.
 *
 * Kunci rutenya id entri bundel; cadangan bundel lama yang belum ber-id: judul yang
 * ter-encode (lihat [Routes.dzikirBacaan]). Kunci kartu favorit/penghitung **tetap**
 * `id kelompok:judul` (lihat [JenisBacaan.id]) — hitungan lama tidak boleh terpisah dari
 * pemiliknya hanya karena layarnya berpindah.
 */
@Composable
fun DzikirBacaanScreen(
    grupId: String,
    kunci: String,
    go: (String) -> Unit = {},
    vm: DzikirViewModel = hiltViewModel(),
) {
    val s by vm.state.collectAsStateWithLifecycle()
    val store = rememberStore()
    // rememberSaveable: mode layar penuh tidak hilang saat layar diputar ulang.
    var fullscreen by rememberSaveable { mutableStateOf(false) }
    val tampilPenghitung by store.flow(Store.SHOW_COUNTER, BawaanPreferensi.TAMPIL_PENGHITUNG)
        .collectAsStateWithLifecycle(BawaanPreferensi.TAMPIL_PENGHITUNG)
    FullscreenEffect(fullscreen)
    // Hasil layar "Mode layar penuh": saklarnya diterapkan begitu layar ini muncul kembali.
    LaunchedEffect(KeadaanLayarPenuh.permintaan) {
        val minta = KeadaanLayarPenuh.permintaan
        if (minta?.first == KeadaanLayarPenuh.DZIKIR_BACAAN) fullscreen = minta.second
        KeadaanLayarPenuh.permintaan = null
    }

    val grup = remember(grupId) { vm.groups.firstOrNull { it.id == grupId } }
    val item = remember(grup, kunci) {
        grup?.items?.firstOrNull { it.id == kunci || Uri.decode(kunci) == it.judul }
    }
    if (grup == null || item == null) {
        EmptyState(
            "Doa tidak tersedia",
            "Entri ini mungkin sudah diganti atau dibuang oleh bundel konten yang terpasang. " +
                "Buka kembali menu ${NamaLayar.DZIKIR} lalu pilih doa yang tersedia.",
        )
        return
    }

    Column(Modifier.fillMaxSize().padding(12.dp)) {
        if (!fullscreen) {
            Row(
                Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                Text(item.judul, style = MaterialTheme.typography.titleLarge,
                    modifier = Modifier.weight(1f))
                IconButton(onClick = { go(Routes.layarPenuh(KeadaanLayarPenuh.DZIKIR_BACAAN, fullscreen)) }) {
                    Icon(Icons.Filled.Fullscreen, contentDescription = NamaAntarmuka.LAYAR_PENUH)
                }
                TombolInfo { go(Routes.keterangan("dzikir")) }
            }
        } else {
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                IconButton(onClick = { fullscreen = false }) {
                    Icon(Icons.Filled.FullscreenExit, contentDescription = "Keluar layar penuh")
                }
            }
        }
        Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState())) {
            val key = JenisBacaan.id(grup.id, item.judul)
            val c = s.counts[key] ?: 0
            // Mode layar penuh berarti bacaan dibaca dari jauh — aturan yang sama dipakai
            // layar Ghaib, Jenazah, Iqomah, Tahlil, dan Yasin; lihat `UkuranBacaan.arabBacaJauh`.
            BacaanCard(key, item.judul, item.arab, item.latin, item.terjemahan,
                s.showLatin, s.showTrans, UkuranBacaan.arabBacaJauh(s.arabSize, fullscreen),
                ulangi = item.ulangi, sumber = item.sumber,
                showArab = s.showArab, kategori = item.kategori)
            // Penghitung hanya tampil bila dinyalakan di Pengaturan; hitungannya tersimpan
            // di Room dengan kunci yang sama seperti ketika bacaan masih mengalir di layar
            // kelompok — riwayat hitungan pengguna tidak ikut pindah layar.
            if (tampilPenghitung) CounterRow(c, item.ulangi,
                onPlus = { vm.setCount(key, c + 1) },
                onMinus = { vm.setCount(key, c - 1) },
                onReset = { vm.reset(key) })
        }
    }
}
