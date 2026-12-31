package id.or.kemenag.yasintahlil.feature.asmaul

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import id.or.kemenag.yasintahlil.core.designsystem.*
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

/**
 * Asmaul Husna: sembilan puluh sembilan nama Allah berikut artinya — leksikon yang digulir,
 * bukan bacaan ritual. Karena itu tulisan Arabnya memakai ukuran tetap (bukan preferensi ukuran
 * bacaan di Pengaturan): pengguna menaikkan ukuran bacaan Yasin/Tahlil untuk membaca di waktu
 * panjang, sedangkan di sini ia cukup sekali lihat, dan 99 kartu yang ikut membesar justru
 * memakan ruang daftarnya sendiri. Arab juga tidak tunduk pada sakelar "tampilkan Arab" di
 * Pengaturan — sakelar itu mengatur bacaan; pada daftar nama, justru Arabnya-lah isi utamanya.
 *
 * Daftarnya dibaca dari aset sekali saat layar terbuka (di benang IO); selama itu layar
 * menampilkan keadaan memuat, dan bila berkasnya gagal dibaca, keadaan gagal dengan tombol
 * coba lagi — bukan daftar kosong yang tampak seperti "99 nama hilang tiga".
 *
 * Kotak cari hidup di layar ini sejak permintaan pengguna (2026-12-31: *"di Asmaul Husna beri
 * kolom search"*) — menggantikan isian "Nama ke-" + tombol "Ke nama": satu isian yang sama
 * menampung dua maksud (angka = nomor nama, selain itu nama/artinya), dan daftarnya menyaring
 * langsung ketika pengguna mengetik, bukan menunggu tombol ditekan.
 *
 * [go] dipertahankan di tanda tangan karena `AppNav` memanggilnya seragam untuk seluruh layar;
 * layar ini belum punya tujuan lain yang perlu dibuka dari sini (pola yang sama dengan layar
 * Kalkulator Zakat).
 */
@Composable
fun AsmaulHusnaScreen(go: (String) -> Unit) {
    val ctx = LocalContext.current
    // Isian cari: tahan putar layar supaya pengguna tidak mengetik ulang kriterianya hanya
    // karena perangkat diputar (penjaga KeadaanLayarSaatDiputarTest).
    var cari by rememberSaveable { mutableStateOf("") }
    val listState = rememberLazyListState()

    var daftar by remember { mutableStateOf<AsmaulData.Daftar?>(null) }
    var gagal by remember { mutableStateOf(false) }
    // Keadaan kosong (belum selesai membaca) dan galat dipisah: pengguna yang menunggu diberi
    // penanda proses, sedangkan galat diberi tombol coba lagi — `ulang` menandai percobaan baru.
    var ulang by remember { mutableStateOf(0) }
    LaunchedEffect(ulang) {
        val hasil = withContext(Dispatchers.IO) { AsmaulData.muat(ctx) }
        if (hasil == null) gagal = true else { gagal = false; daftar = hasil }
    }

    Column(
        Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        Text(NamaLayar.ASMAUL, style = MaterialTheme.typography.titleLarge)

        val d = daftar
        when {
            gagal -> ErrorState(
                pesan = "Daftar Asmaul Husna tidak dapat dibaca dari penyimpanan aplikasi.",
                onRetry = { ulang++ },
                modifier = Modifier.fillMaxWidth(),
            )
            d == null -> LoadingState(modifier = Modifier.fillMaxWidth())
            else -> {
                if (d.keterangan.isNotBlank()) {
                    Text(
                        d.keterangan,
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                }
                OutlinedTextField(
                    cari,
                    { cari = it },
                    label = { Text("Cari nama / arti / nomor") },
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth(),
                )

                // Satu isian untuk dua maksud: angka menyaring nomor namanya ("1" → Ar-Rahman),
                // selain itu mencocokkan nama Latin dan artinya. Arab tidak ikut dicocokkan —
                // pengguna yang mengetik Latin tidak mengharapkan kecocokan huruf Arab, dan
                // sebaliknya pengguna yang menyalin Arab dari tempat lain tetap tertolong oleh
                // layar Pencarian yang memang menelusuri Arab.
                val kueri = cari.trim().lowercase()
                val hasil = d.nama.filter { n ->
                    kueri.isEmpty() ||
                        (kueri.toIntOrNull()?.let { it == n.no } ?: false) ||
                        n.latin.lowercase().contains(kueri) ||
                        n.arti.lowercase().contains(kueri)
                }
                if (hasil.isEmpty()) {
                    EmptyState(
                        "Tidak ada nama yang cocok",
                        "Coba kata lain — mis. nama, artinya, atau nomornya.",
                    )
                } else LazyColumn(state = listState) {
                    items(hasil, key = { it.no }) { n ->
                        KartuNamaAsmaul(n)
                    }
                }
            }
        }
    }
}

/** Satu kartu nama — dipisah agar jalur render normal dan hasil cari memakai kartu yang sama. */
@Composable
private fun KartuNamaAsmaul(n: AsmaulData.Nama) {
    // `isi` disebut bernama: parameter terakhir KartuEntri adalah `aksi`, dan lambda ekor tanpa
    // nama akan mendarat di sana.
    KartuEntri(judul = n.latin, lencana = listOf("${n.no}"), isi = {
        ArabText(n.arab, 28f, modifier = Modifier.padding(top = 8.dp))
        Text(
            n.arti,
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
            modifier = Modifier.padding(top = 6.dp),
        )
    })
}
