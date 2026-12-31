package id.or.kemenag.yasintahlil.feature.bacaan

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import id.or.kemenag.yasintahlil.core.designsystem.NamaAntarmuka
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.navigation.KeadaanLayarPenuh

/**
 * Layar "Mode layar penuh" (permintaan pengguna, 2026-12-31): kendali layar penuh yang dahulu
 * berupa chip/tombol terpisah di tiap layar bacaan kini halaman sendiri — dibuka dari ikon di
 * kiri ikon Info, tanpa popup, dan isinya pengaturan tampilan layar sesuai kebutuhan pembacaan.
 *
 * Satu layar untuk semua layar bacaan: yang membedakan hanyalah **tujuannya** (argumen rute) dan
 * keadaan awalnya. Pilihannya dibawa [KeadaanLayarPenuh] kembali — layar pembuka menerapkannya
 * begitu muncul lagi, sehingga pengguna melihat hasilnya di tempat yang sama dengan yang dibaca.
 *
 * Ukuran teks, tema halaman, dan "tetap menyala" sengaja tidak diulang di sini: keduanya
 * preferensi global yang rumahnya layar Pengaturan (aturan "satu pengaturan, satu rumah") —
 * layar ini hanya menunjuk tempatnya, bukan menyedupi kendali kembar.
 */
@Composable
fun LayarPenuhScreen(tujuan: String, aktifAwal: Boolean, kembali: () -> Unit) {
    // Keadaan saklarnya tersimpan — ketukan yang dilakukan sebelum perangkat diputar tidak boleh
    // lenyap diam-diam; nilainya ikut diterapkan ke layar pembuka saat kembali.
    var aktif by rememberSaveable { mutableStateOf(aktifAwal) }
    // Satu-satunya varian label: pada Sholat Ghaib layar penuh sekaligus menyalakan panduan mode
    // imam — nama kendalinya menyebut itu, sama seperti chip yang dahulu ada di layarnya.
    val label = if (tujuan == KeadaanLayarPenuh.GHAIB) NamaAntarmuka.LAYAR_PENUH_IMAM
    else NamaAntarmuka.LAYAR_PENUH

    Column(Modifier.fillMaxSize().padding(16.dp).verticalScroll(rememberScrollState())) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = kembali) {
                Icon(
                    Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = NamaAntarmuka.KEMBALI,
                )
            }
            Spacer(Modifier.width(4.dp))
            Text(NamaLayar.LAYAR_PENUH_PANDUAN, style = MaterialTheme.typography.titleLarge)
        }
        Row(
            Modifier.fillMaxWidth().padding(top = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Column(Modifier.weight(1f)) {
                Text(label, style = MaterialTheme.typography.titleSmall)
                Text(
                    "Bilah navigasi bawah disembunyikan dan teks Arabnya diperbesar, agar bacaan " +
                        "nyaman diikuti dari jarak jauh. Keluar dari mode ini dengan ikon di " +
                        "kepala layar bacaan.",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
            }
            Switch(aktif, {
                aktif = it
                KeadaanLayarPenuh.permintaan = tujuan to it
            })
        }
        Text(
            "Ukuran teks, tema halaman bacaan, dan saklar \"Tetap menyala\" diatur di tab " +
                "Pengaturan — satu pengaturan, satu rumah.",
            style = MaterialTheme.typography.labelSmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
            modifier = Modifier.padding(top = 12.dp),
        )
        if (tujuan == KeadaanLayarPenuh.GHAIB) {
            Text(
                "Pada Sholat Ghaib, mode ini sekaligus menampilkan panduan dalam mode imam: " +
                    "bagian yang dibaca imam dan yang dijawab makmum dipisah pada tiap kartunya.",
                style = MaterialTheme.typography.labelSmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.padding(top = 8.dp),
            )
        }
    }
}
