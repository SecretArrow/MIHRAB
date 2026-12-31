package id.or.kemenag.yasintahlil.feature.tahlil

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import id.or.kemenag.yasintahlil.core.designsystem.LoadingState
import id.or.kemenag.yasintahlil.core.designsystem.NamaAntarmuka

/**
 * Layar penyusun "Susunan saya" (permintaan pengguna, 2026-12-31): penyusun yang dahulu
 * bottom sheet kini halaman sendiri — dibuka dari ikon Atur susunan di kepala layar Tahlil,
 * tanpa popup. Isi dan perilakunya sama dengan sheet yang dahulu: memilih bagian mana yang ikut
 * dibaca, mengatur urutannya, menyimpan, atau mengembalikan susunan lazim.
 *
 * `plan.txt`: *"Sediakan susunan bacaan yang dapat dikonfigurasi"*. Yang berubah hanya
 * pilihan dan urutan — teks tiap bagian tetap dibaca dari sumbernya beserta atribusinya,
 * sehingga tidak ada teks keagamaan yang disusun ulang di sini.
 */
@Composable
fun SusunanSayaScreen(kembali: () -> Unit, vm: TahlilViewModel = hiltViewModel()) {
    val s by vm.state.collectAsStateWithLifecycle()
    // Pekerjaan susunan yang sedang disusun. Kuncinya `s.pilihan`: daftar id bagian terpilih
    // dibaca ViewModel dari penyimpanan, dan pekerjaan direset berbarengan dengan pemuatannya —
    // pola yang sama dengan sheet yang dahulu (`remember(awal)`).
    var kerja by rememberSaveable(s.pilihan) { mutableStateOf(s.pilihan) }
    val byId = s.semuaBagian.associateBy { it.id }
    val terpilih = kerja.mapNotNull { byId[it] }
    val belum = s.semuaBagian.filterNot { kerja.contains(it.id) }
    val ada = s.adaSusunanSaya || s.pilihan.isNotEmpty()

    fun tukar(i: Int, j: Int) {
        if (i in kerja.indices && j in kerja.indices) {
            kerja = kerja.toMutableList().also { it[i] = kerja[j]; it[j] = kerja[i] }
        }
    }

    Column(Modifier.fillMaxSize().padding(16.dp).verticalScroll(rememberScrollState())) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = kembali) {
                Icon(
                    Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = NamaAntarmuka.KEMBALI,
                )
            }
            Spacer(Modifier.width(4.dp))
            Text(SusunanSaya.NAMA, style = MaterialTheme.typography.titleLarge)
        }
        Text(
            "Pilih bagian yang dibaca lalu atur urutannya. Teks tiap bagian tetap diambil dari " +
                "sumbernya; susunan ini buatan Anda sendiri, bukan klaim satu-satunya susunan " +
                "yang benar dan bukan pula susunan suatu tradisi.",
            style = MaterialTheme.typography.bodyMedium,
            modifier = Modifier.padding(top = 8.dp),
        )
        if (s.semuaBagian.isEmpty()) {
            LoadingState("Memuat bagian tahlil…")
        } else {
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier.padding(top = 8.dp)) {
                Button(onClick = { vm.simpanSusunanSaya(kerja); kembali() }, enabled = kerja.isNotEmpty()) {
                    Text("Simpan susunan")
                }
                if (ada) OutlinedButton(onClick = { vm.hapusSusunanSaya(); kembali() }) {
                    Text("Kembalikan ke susunan lazim")
                }
            }
            if (kerja.isEmpty()) {
                Text("Belum ada bagian dipilih — tambahkan dari daftar di bawah.",
                    style = MaterialTheme.typography.labelMedium, modifier = Modifier.padding(top = 8.dp))
            }
            LazyColumn(Modifier.fillMaxWidth().heightIn(max = 380.dp).padding(top = 8.dp)) {
                itemsIndexed(terpilih) { i, it ->
                    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                        Text("${i + 1}. ${it.judul}", modifier = Modifier.weight(1f))
                        TextButton(onClick = { tukar(i, i - 1) }, enabled = i > 0) { Text("▲") }
                        TextButton(onClick = { tukar(i, i + 1) }, enabled = i < terpilih.size - 1) { Text("▼") }
                        TextButton(onClick = { kerja = kerja - it.id }) { Text("Buang") }
                    }
                }
                if (belum.isNotEmpty()) {
                    item {
                        Text("Belum dipakai:", style = MaterialTheme.typography.titleSmall,
                            modifier = Modifier.padding(top = 8.dp))
                    }
                    itemsIndexed(belum) { _, it ->
                        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                            Text(it.judul, modifier = Modifier.weight(1f))
                            TextButton(onClick = { kerja = kerja + it.id }) { Text("Tambah") }
                        }
                    }
                }
            }
        }
    }
}
