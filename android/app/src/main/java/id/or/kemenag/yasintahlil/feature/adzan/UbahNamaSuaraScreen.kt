package id.or.kemenag.yasintahlil.feature.adzan

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Arrangement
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
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import id.or.kemenag.yasintahlil.core.data.BawaanPreferensi
import id.or.kemenag.yasintahlil.core.data.DaftarSuaraAdzan
import id.or.kemenag.yasintahlil.core.data.Store
import id.or.kemenag.yasintahlil.core.designsystem.EmptyState
import id.or.kemenag.yasintahlil.core.designsystem.NamaAntarmuka
import id.or.kemenag.yasintahlil.core.designsystem.rememberStore
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import kotlinx.coroutines.launch

/**
 * Layar ubah nama jenis suara adzan (permintaan pengguna, 2026-12-31): isian yang dahulu dialog
 * kini halaman sendiri — dibuka dari tombol "Ubah nama" pada baris jenis suara di layar Adzan,
 * tanpa popup. URI berkas yang namanya diubah datang sebagai argumen rute (ter-encode).
 *
 * Sumber kebenarannya kunci `Store.ADZAN_SOUNDS` yang sama dengan layar Adzan: layar ini
 * membaca daftar suara dari sana, mengubah satu namanya lewat aturan bersama
 * [DaftarSuaraAdzan.ubahNama], dan menulisnya kembali — layar Adzan yang masih hidup di
 * tumpukan belakang membaca ulang saat muncul kembali. Nama dikosongkan berarti kembali ke
 * nama bawaan dari nama berkas, bukan entri tanpa label.
 */
@Composable
fun UbahNamaSuaraScreen(uri: String, kembali: () -> Unit) {
    val store = rememberStore()
    val scope = rememberCoroutineScope()
    var daftar by remember { mutableStateOf(DaftarSuaraAdzan.parse(BawaanPreferensi.DAFTAR_SUARA_ADZAN)) }
    var uriAktif by remember { mutableStateOf(BawaanPreferensi.BERKAS_ADZAN) }
    LaunchedEffect(Unit) {
        daftar = DaftarSuaraAdzan.parse(store.get(Store.ADZAN_SOUNDS, BawaanPreferensi.DAFTAR_SUARA_ADZAN))
        uriAktif = store.get(Store.ADZAN_URI, BawaanPreferensi.BERKAS_ADZAN)
    }
    // Jenis suara yang dituju: dari daftar yang sama dengan layar Adzan. URI yang tak dikenal
    // (berkasnya dihapus dari perangkat lain di tumpukan) jatuh ke keadaan kosong — bukan
    // mengubah suara yang salah.
    val target = remember(daftar, uri) { daftar.firstOrNull { it.uri == uri } }
    // Nama yang sedang diketik — tersimpan: mengetik ulangnya hanya karena memutar layar adalah
    // kehilangan yang tak dapat dipulihkan sendiri.
    var namaBaru by rememberSaveable(target?.nama) { mutableStateOf(target?.nama ?: "") }

    Column(Modifier.fillMaxSize().padding(16.dp).verticalScroll(rememberScrollState())) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = kembali) {
                Icon(
                    Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = NamaAntarmuka.KEMBALI,
                )
            }
            Spacer(Modifier.width(4.dp))
            Text(NamaLayar.UBAH_NAMA_SUARA, style = MaterialTheme.typography.titleLarge)
        }
        if (target == null) {
            EmptyState(
                "Jenis suara tidak ditemukan",
                "Daftar jenis suara mungkin sudah berubah — kembali ke layar Adzan lalu pilih ulang.",
            )
        } else {
            Text(
                "Nama ini hanya penanda pilihan Anda — bukan nama muadzin atau masjid tertentu.",
                style = MaterialTheme.typography.bodyMedium,
                modifier = Modifier.padding(top = 8.dp),
            )
            OutlinedTextField(
                namaBaru,
                { namaBaru = it },
                label = { Text("Nama") },
                singleLine = true,
                modifier = Modifier.fillMaxWidth().padding(top = 12.dp),
            )
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier.padding(top = 12.dp)) {
                Button(onClick = {
                    scope.launch {
                        store.set(Store.ADZAN_SOUNDS, DaftarSuaraAdzan.serialize(
                            DaftarSuaraAdzan.ubahNama(daftar, uri, namaBaru)))
                        store.set(Store.ADZAN_URI, uriAktif)
                        kembali()
                    }
                }) { Text("Simpan") }
                OutlinedButton(onClick = kembali) { Text(NamaAntarmuka.BATAL) }
            }
        }
    }
}
