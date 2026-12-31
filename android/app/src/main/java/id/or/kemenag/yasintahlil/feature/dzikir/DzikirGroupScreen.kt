package id.or.kemenag.yasintahlil.feature.dzikir

import android.net.Uri
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.Campaign
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.Fullscreen
import androidx.compose.material.icons.filled.FullscreenExit
import androidx.compose.material.icons.filled.Groups
import androidx.compose.material.icons.filled.Schedule
import androidx.compose.material.icons.filled.SelfImprovement
import androidx.compose.material.icons.filled.Star
import androidx.compose.material.icons.filled.VolunteerActivism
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
import id.or.kemenag.yasintahlil.core.data.DzikirGroup
import id.or.kemenag.yasintahlil.core.data.Store
import id.or.kemenag.yasintahlil.core.designsystem.BacaanCard
import id.or.kemenag.yasintahlil.core.designsystem.CounterRow
import id.or.kemenag.yasintahlil.core.designsystem.EmptyState
import id.or.kemenag.yasintahlil.core.designsystem.MenuBaris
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
 * Satu kelompok dzikir — dua bentuk, ditentukan bundelnya:
 *
 * 1. **Submenu nama doa** (bentuk bawaan, permintaan pengguna 2026-12-28: *"doa setiap aksi
 *    seperti Keluar WC, Memakai pakaian ditampilkan masing-masing sub menu … nama doanya >
 *    konten doa"*): tiap entri menjadi baris menu ([MenuBaris]) yang membuka isi doanya di
 *    [DzikirBacaanScreen]; penghitung ulangan dan mode layar penuh tinggal di layar itu,
 *    karena keduanya menempel pada bacaan, bukan pada daftar namanya.
 * 2. **Satu konten utuh mengalir** (`"tampil": "gabung"` pada bundel — kelompok *"Dzikir
 *    setelah sholat"*, permintaan pengguna 2026-12-29: *"Doa sesudah sholat bukannya malah
 *    yang bener digabung jadi 1 konten itu?? bukan malah submenu???"*): seluruh bacaan
 *    kelompoknya mengalir bersambung dalam satu halaman gulir — urutan wiridnya utuh, tanpa
 *    submenu di antaranya. Penghitung ulangan (opt-in) dan layar penuh menempel di sini lagi,
 *    sama seperti ketika seluruh kelompok dahulu mengalir.
 *
 * Keterangan tiap baris submenu memakai sumber entri (mis. *"HR Bukhari 6398"*) bila ada —
 * sama seperti BacaanCard menampilkannya — sehingga asal-usul lafaz terlihat sebelum doanya
 * dibuka.
 *
 * Judulnya dibaca dari bundel konten (kelompok dinamai berkasnya), sama seperti rincian
 * per-sholat yang dinamai daftarnya — karena itu layar ini sengaja tidak punya konstanta di
 * [id.or.kemenag.yasintahlil.core.util.NamaLayar]: tidak ada nama yang bisa menyimpang,
 * sebab tidak ada yang dieja di kode.
 */
@Composable
fun DzikirGroupScreen(id: String, go: (String) -> Unit = {}, vm: DzikirViewModel = hiltViewModel()) {
    val group = remember(id) { vm.groups.firstOrNull { it.id == id } }
    if (group == null) {
        EmptyState(
            "Kelompok dzikir tidak tersedia",
            "Kelompok ini mungkin sudah diganti atau dibuang oleh bundel konten yang terpasang. " +
                "Buka kembali menu ${NamaLayar.DZIKIR} lalu pilih kelompok yang tersedia.",
        )
        return
    }
    if (group.gabung) DzikirGroupGabung(group, go, vm) else DzikirGroupSubmenu(group, go)
}

/** Bentuk bawaan: daftar nama doa — tiap nama membuka layar rincinya di [DzikirBacaanScreen]. */
@Composable
private fun DzikirGroupSubmenu(
    group: DzikirGroup,
    go: (String) -> Unit,
) {
    Column(
        Modifier.fillMaxSize().padding(16.dp).verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(6.dp),
    ) {
        Row(
            Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text(group.judul, style = MaterialTheme.typography.titleLarge,
                modifier = Modifier.weight(1f))
            TombolInfo { go(Routes.keterangan("dzikir")) }
        }
        // Ikon entri berputar dari daftar kecil yang terverifikasi ada di pustaka ikon — gaya yang
        // sama dengan menu kelompoknya di DzikirScreen, karena isinya juga datang dari bundel.
        val ikon = listOf(
            Icons.Filled.AutoAwesome, Icons.Filled.Favorite, Icons.Filled.Campaign,
            Icons.Filled.Schedule, Icons.Filled.SelfImprovement, Icons.Filled.VolunteerActivism,
            Icons.Filled.Star, Icons.Filled.Groups,
        )
        group.items.forEachIndexed { i, it ->
            MenuBaris(
                it.judul,
                ikon[i % ikon.size],
                onClick = {
                    // Kuncinya id entri bundel; bundel lama yang belum ber-id dicadangkan dengan
                    // judul yang di-encode (lihat [Routes.dzikirBacaan]).
                    go(Routes.dzikirBacaan(group.id, Uri.encode(it.id.ifBlank { it.judul })))
                },
                keterangan = it.sumber.ifBlank { null },
            )
        }
    }
}

/**
 * Bentuk `"tampil": "gabung"`: seluruh bacaan kelompok mengalir bersambung dalam satu gulir —
 * satu konten utuh untuk wirid berurutan seperti setelah sholat (istighfar → doa keselamatan →
 * …), bukan submenu. Kunci kartu dan penghitungnya sama dengan layar rinci per-doa
 * (`id kelompok:judul`), sehingga hitungan lama tidak terpisah dari pemiliknya.
 */
@Composable
private fun DzikirGroupGabung(
    group: DzikirGroup,
    go: (String) -> Unit,
    vm: DzikirViewModel,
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
        if (minta?.first == KeadaanLayarPenuh.DZIKIR_GRUP) fullscreen = minta.second
        KeadaanLayarPenuh.permintaan = null
    }

    Column(Modifier.fillMaxSize().padding(12.dp)) {
        if (!fullscreen) {
            Row(
                Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                Text(group.judul, style = MaterialTheme.typography.titleLarge,
                    modifier = Modifier.weight(1f))
                IconButton(onClick = { go(Routes.layarPenuh(KeadaanLayarPenuh.DZIKIR_GRUP, fullscreen)) }) {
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
        LazyColumn(Modifier.fillMaxSize()) {
            items(group.items, key = { "${group.id}:${it.id.ifBlank { it.judul }}" }) { it ->
                // Id kartu dzikir memakai id kelompoknya sebagai jenis — daftar kelompok datang dari
                // bundel konten, jadi jenisnya tidak dapat ditulis tetap di sini.
                val key = JenisBacaan.id(group.id, it.judul)
                val c = s.counts[key] ?: 0
                // Mode layar penuh berarti bacaan dibaca dari jauh — aturan yang sama dipakai
                // layar Ghaib, Jenazah, Iqomah, Tahlil, dan Yasin; lihat `UkuranBacaan.arabBacaJauh`.
                BacaanCard(key, it.judul, it.arab, it.latin, it.terjemahan,
                    s.showLatin, s.showTrans, UkuranBacaan.arabBacaJauh(s.arabSize, fullscreen),
                    ulangi = it.ulangi, sumber = it.sumber,
                    showArab = s.showArab, kategori = it.kategori)
                // Hitungan tiap bacaan tetap tersimpan di Room untuk semua entri, bukan hanya yang
                // ulangi > 1 — penghitungnya sendiri hanya tampil bila dinyalakan di Pengaturan,
                // sehingga layar berpuluhan bacaan ini tidak dipenuhi deretan tombol tambah/kurang.
                if (tampilPenghitung) CounterRow(c, it.ulangi,
                    onPlus = { vm.setCount(key, c + 1) },
                    onMinus = { vm.setCount(key, c - 1) },
                    onReset = { vm.reset(key) })
            }
        }
    }
}
