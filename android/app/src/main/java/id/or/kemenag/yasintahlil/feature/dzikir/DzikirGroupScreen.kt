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
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.Campaign
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.Groups
import androidx.compose.material.icons.filled.Schedule
import androidx.compose.material.icons.filled.SelfImprovement
import androidx.compose.material.icons.filled.Star
import androidx.compose.material.icons.filled.VolunteerActivism
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel
import id.or.kemenag.yasintahlil.core.designsystem.EmptyState
import id.or.kemenag.yasintahlil.core.designsystem.MenuBaris
import id.or.kemenag.yasintahlil.core.designsystem.TombolInfo
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.navigation.Routes

/**
 * Satu kelompok dzikir: daftar nama doanya — bukan lagi seluruh bacaan mengalir bersambung.
 *
 * Dahulu layar ini mengalirkan semua bacaan kelompoknya dalam satu gulir. Permintaan pengguna
 * (2026-12-28): *"doa setiap aksi seperti Keluar WC, Memakai pakaian ditampilkan masing-masing
 * sub menu … nama doanya > konten doa"* — maka tiap entri kini menjadi baris menu ([MenuBaris])
 * yang membuka isi doanya di [DzikirBacaanScreen]; penghitung ulangan dan mode layar penuh ikut
 * pindah ke layar itu, karena keduanya menempel pada bacaan, bukan pada daftar namanya.
 *
 * Keterangan tiap baris memakai sumber entri (mis. *"HR Bukhari 6398"*) bila ada — sama seperti
 * BacaanCard dulu menampilkannya — sehingga asal-usul lafaz terlihat sebelum doanya dibuka.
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
