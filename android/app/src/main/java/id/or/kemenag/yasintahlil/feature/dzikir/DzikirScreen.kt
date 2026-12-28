package id.or.kemenag.yasintahlil.feature.dzikir

import android.net.Uri
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.Campaign
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.Groups
import androidx.compose.material.icons.filled.Schedule
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.SelfImprovement
import androidx.compose.material.icons.filled.Star
import androidx.compose.material.icons.filled.VolunteerActivism
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel
import id.or.kemenag.yasintahlil.core.designsystem.MenuBaris
import id.or.kemenag.yasintahlil.core.designsystem.NamaAntarmuka
import id.or.kemenag.yasintahlil.core.designsystem.TombolInfo
import id.or.kemenag.yasintahlil.core.designsystem.EmptyState
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.core.util.PesanKonten
import id.or.kemenag.yasintahlil.navigation.Routes

/**
 * Menu Dzikir & Doa — deretan kelompoknya, bentuknya sama dengan menu Ibadah.
 *
 * Dahulu layar ini membuka isinya lewat deretan tab kelompok. Permintaan pengguna (2026-10-15):
 * *"setelah klik dzikir dan doa tampilannya adalah sama seperti menu Ibadah bukan tabs"* — maka
 * tiap kelompok kini menjadi baris menu ([MenuBaris]) yang membuka daftar nama doanya di
 * [DzikirGroupScreen], dan tiap nama membuka isi doanya di [DzikirBacaanScreen] (2026-12-28).
 *
 * Kotak cari kembali di layar ini (permintaan pengguna 2026-12-28: *"juga di Doa beri kolom
 * Search"*): ketikan menyaring entri **lintas kelompok** — nama, latin, terjemahan, Arab — dan
 * hasilnya membuka doanya langsung, bukan kelompoknya. Layar Pencarian tetap mencakup seluruh
 * modul (sholat, Yasin, Tahlil); kotak ini spesifik mencari satu doa untuk dibuka.
 */
@Composable
fun DzikirScreen(go: (String) -> Unit = {}, vm: DzikirViewModel = hiltViewModel()) {
    val groups = vm.groups
    var kueri by rememberSaveable { mutableStateOf("") }
    val dicari = kueri.trim()

    // Hasil cari lintas kelompok — medannya sama dengan indeks layar Pencarian, sehingga
    // kotak kecil ini tidak mengejanya berbeda dari pencarian terpadu.
    val hasil = remember(dicari, groups) {
        if (dicari.isEmpty()) emptyList()
        else groups.flatMap { g ->
            g.items.filter { d ->
                listOf(d.judul, d.latin, d.terjemahan, d.arab)
                    .any { it.contains(dicari, ignoreCase = true) }
            }.map { g to it }
        }
    }

    if (groups.isEmpty()) {
        EmptyState("Konten dzikir tidak tersedia",
            PesanKonten.berkasTidakAda("kumpulan dzikir"))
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
            Text(NamaLayar.DZIKIR, style = MaterialTheme.typography.titleLarge,
                modifier = Modifier.weight(1f))
            TombolInfo { go(Routes.keterangan("dzikir")) }
        }
        OutlinedTextField(
            value = kueri,
            onValueChange = { kueri = it },
            singleLine = true,
            modifier = Modifier.fillMaxWidth(),
            placeholder = { Text("Cari nama doa…") },
            leadingIcon = { Icon(Icons.Filled.Search, contentDescription = null) },
            trailingIcon = {
                if (kueri.isNotEmpty()) {
                    IconButton(onClick = { kueri = "" }) {
                        Icon(Icons.Filled.Close, contentDescription = NamaAntarmuka.KOSONGKAN)
                    }
                }
            },
            keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
            keyboardActions = KeyboardActions(onSearch = { /* hasilnya sudah tampil langsung */ }),
        )
        if (dicari.isNotEmpty()) {
            if (hasil.isEmpty()) {
                Text(
                    "Tidak ada doa yang cocok dengan \"$dicari\".",
                    style = MaterialTheme.typography.bodyMedium,
                    modifier = Modifier.padding(vertical = 12.dp),
                )
            } else {
                // Ikon hasil berputar dari daftar kecil yang terverifikasi — gaya yang sama
                // dengan baris kelompok di bawah.
                val ikon = listOf(
                    Icons.Filled.AutoAwesome, Icons.Filled.Favorite, Icons.Filled.Campaign,
                    Icons.Filled.Schedule, Icons.Filled.SelfImprovement, Icons.Filled.VolunteerActivism,
                    Icons.Filled.Star, Icons.Filled.Groups,
                )
                hasil.forEachIndexed { i, (g, d) ->
                    MenuBaris(
                        d.judul,
                        ikon[i % ikon.size],
                        onClick = {
                            go(Routes.dzikirBacaan(g.id, Uri.encode(d.id.ifBlank { d.judul })))
                        },
                        keterangan = g.judul,
                    )
                }
            }
        } else {
            // Ikon kelompok berputar dari daftar kecil yang terverifikasi ada di pustaka ikon.
            // Kelompoknya datang dari bundel konten, jadi ikonnya tidak dapat dipetakan per kelompok
            // tanpa menulis daftar tetap yang akan basi begitu bundel menambah kelompok baru.
            val ikon = listOf(
                Icons.Filled.AutoAwesome, Icons.Filled.Favorite, Icons.Filled.Campaign,
                Icons.Filled.Schedule, Icons.Filled.SelfImprovement, Icons.Filled.VolunteerActivism,
                Icons.Filled.Star, Icons.Filled.Groups,
            )
            groups.forEachIndexed { i, g ->
                MenuBaris(
                    g.judul,
                    ikon[i % ikon.size],
                    onClick = { go(Routes.dzikirGrup(g.id)) },
                    keterangan = "${g.items.size} bacaan",
                )
            }
        }
    }
}
