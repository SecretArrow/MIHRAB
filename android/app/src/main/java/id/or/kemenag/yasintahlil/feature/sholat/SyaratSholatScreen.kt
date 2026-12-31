package id.or.kemenag.yasintahlil.feature.sholat

import androidx.compose.animation.AnimatedVisibility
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
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import id.or.kemenag.yasintahlil.core.designsystem.BagianJudul
import id.or.kemenag.yasintahlil.core.designsystem.NamaAntarmuka
import id.or.kemenag.yasintahlil.core.designsystem.rememberRepo
import id.or.kemenag.yasintahlil.core.util.NamaLayar

/**
 * Layar Syarat & persiapan sholat (permintaan pengguna, 2026-12-31): materi "Sebelum sholat" —
 * syarat wajib, syarat sah, persiapan, penutup aurat, dan kebersihan tempat — yang dahulu
 * menggulung-turun di badan layar rincian sholat kini halaman sendiri, dibuka dari keterangan
 * rincian sholat (ikon Info). Badan layar rincian pun kembali murni urutan langkahnya.
 *
 * `plan.txt` §"Tata Cara Sholat Langkah demi Langkah" mendaftar "Syarat wajib dan syarat sah",
 * "Persiapan sebelum sholat", "Wudhu dan hal yang membatalkannya", "Penutup aurat dan kebersihan
 * tempat sholat", serta "Penentuan arah kiblat" sebagai bagian panduan ini — Wudhu dan Kiblat
 * punya layarnya sendiri (ditautkan dari keterangan rincian), kontennya tidak disalin ke sini.
 *
 * Seluruh isinya dibaca ulang dari bundel (`ContentRepo.sholatSyarat`) dengan aturan yang sama
 * seperti ketika ia tampil di layar rincian — memperbarui `sholat_syarat.json` ikut memperbarui
 * layar ini tanpa perubahan kode.
 */
@Composable
fun SyaratSholatScreen(kembali: () -> Unit) {
    val repo = rememberRepo()
    val syarat = remember { repo.sholatSyarat() }
    // rememberSaveable: daftar syarat yang sedang dibuka tidak hilang saat layar diputar ulang.
    var syaratTerbuka by rememberSaveable { mutableStateOf(true) }

    Column(Modifier.fillMaxSize().padding(16.dp).verticalScroll(rememberScrollState())) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = kembali) {
                Icon(
                    Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = NamaAntarmuka.KEMBALI,
                )
            }
            Spacer(Modifier.width(4.dp))
            Text(NamaLayar.SYARAT_SHOLAT, style = MaterialTheme.typography.titleLarge)
        }
        if (syarat.jumlah > 0) {
            Text(
                "Syarat dan persiapan yang dipenuhi sebelum takbiratul ihram. Wudhu & Tayamum " +
                    "dan Arah Kiblat punya layarnya sendiri — keduanya ditautkan dari keterangan " +
                    "rincian sholat.",
                style = MaterialTheme.typography.bodyMedium,
                modifier = Modifier.padding(top = 8.dp),
            )
            Button(onClick = { syaratTerbuka = !syaratTerbuka },
                modifier = Modifier.padding(top = 8.dp)) {
                Text(if (syaratTerbuka) "Sembunyikan syarat & persiapan"
                else "Syarat & persiapan sholat (${syarat.jumlah} butir)")
            }
            // Dibuka-tutup dengan transisi ringan agar kemunculan daftar yang panjang tidak
            // mengagetkan (`plan.txt`: "Gunakan animasi secukupnya dan hindari efek berlebihan").
            AnimatedVisibility(visible = syaratTerbuka) {
                Column {
                    BagianDaftar("Syarat wajib", syarat.syaratWajib)
                    BagianDaftar("Syarat sah", syarat.syaratSah)
                    BagianDaftar("Persiapan sebelum sholat", syarat.persiapan)
                    val aurat = syarat.penutupAurat
                    if (aurat.lakiLaki.isNotBlank() || aurat.perempuan.isNotBlank()) {
                        Text(aurat.judul.ifBlank { "Penutup aurat" },
                            style = MaterialTheme.typography.titleSmall,
                            modifier = Modifier.padding(top = 8.dp))
                        if (aurat.lakiLaki.isNotBlank()) Text("• ${aurat.lakiLaki}",
                            style = MaterialTheme.typography.bodySmall,
                            modifier = Modifier.padding(start = 4.dp))
                        if (aurat.perempuan.isNotBlank()) Text("• ${aurat.perempuan}",
                            style = MaterialTheme.typography.bodySmall,
                            modifier = Modifier.padding(start = 4.dp))
                        if (aurat.catatan.isNotBlank()) Text(aurat.catatan,
                            style = MaterialTheme.typography.labelSmall,
                            modifier = Modifier.padding(start = 4.dp, top = 2.dp))
                    }
                    BagianDaftar("Kebersihan tempat sholat", syarat.kebersihanTempat)
                    if (syarat.catatanMazhab.isNotBlank()) {
                        Text(syarat.catatanMazhab, style = MaterialTheme.typography.labelSmall,
                            modifier = Modifier.padding(top = 8.dp))
                    }
                    // Status sumber dinyatakan terbuka, bukan disembunyikan: daftar ini kerangka
                    // berbahasa Indonesia, dan pengguna berhak tahu bahwa rinciannya belum
                    // dicocokkan kata-per-kata dengan modul resmi.
                    if (syarat.catatanVerifikasi.isNotBlank()) {
                        Card(Modifier.fillMaxWidth().padding(top = 8.dp)) {
                            Text(syarat.catatanVerifikasi, style = MaterialTheme.typography.labelSmall,
                                modifier = Modifier.padding(12.dp))
                        }
                    }
                }
            }
        } else {
            Text(
                "Daftar syarat belum ada di bundel konten — muat ulang bundel di Pengaturan → Konten.",
                style = MaterialTheme.typography.bodyMedium,
                modifier = Modifier.padding(top = 8.dp),
            )
        }
    }
}

/**
 * Satu bagian daftar syarat/persiapan. Bagian kosong tidak digambar sama sekali — judul tanpa isi
 * hanya menambah tinggi layar tanpa memberi tahu apa pun. Bentuknya disalin dari layar rincian
 * sholat yang dahulu menggambar daftar yang sama.
 */
@Composable
private fun BagianDaftar(judul: String, butir: List<String>) {
    if (butir.isEmpty()) return
    Text(judul, style = MaterialTheme.typography.titleSmall, modifier = Modifier.padding(top = 8.dp))
    butir.forEach { b ->
        Text("• $b", style = MaterialTheme.typography.bodySmall, modifier = Modifier.padding(start = 4.dp))
    }
}
