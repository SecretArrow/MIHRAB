package id.or.kemenag.yasintahlil.feature.tahlil

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.MenuBook
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import id.or.kemenag.yasintahlil.core.designsystem.EmptyState
import id.or.kemenag.yasintahlil.core.designsystem.MenuTile
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.core.util.PesanKonten
import id.or.kemenag.yasintahlil.navigation.Routes

/**
 * Layar pilihan susunan Tahlil (Ringkas/Lengkap) — pengganti dialog popup semula
 * (permintaan pengguna, 2026-12-13 lanjutan: *"hindari popup, pakai new activity; kalau
 * opsinya banyak, tampilkan sebagai kisi seperti Aksi cepat"*). Layar penuh sendiri,
 * bukan bottom sheet atau dialog: pilihan susunan adalah keputusan yang layak diberi
 * halaman dengan keterangannya, dan tombol Back di sana hanya kembali ke Beranda.
 *
 * Daftar susunan dibaca dari `TahlilViewModel` (bundel yang sama dengan layar bacaan).
 * Layar ini tidak mengeja jumlah bagian tiap susunan: label ubin memakai
 * `susunan.bagian.size` dari bundel, sehingga menambah susunan di bundel otomatis
 * menambah opsinya tanpa menyunting layar ini. Id `SusunanSaya` disaring — ia bukan
 * pilihan tetapi racikan pengguna yang dikelola ikon Tune di layar bacaan.
 *
 * Tiap opsi berupa ubin `MenuTile` dalam satu baris rata — bentuk yang sama dengan kisi
 * Aksi cepat Beranda, persis permintaan pengguna. Ikon dibedakan per susunan
 * (buku untuk Lengkap, percik untuk Ringkas) dari kosakata Material yang tersedia.
 */
@Composable
fun TahlilPilihScreen(
    go: (String) -> Unit = {},
    vm: TahlilViewModel = hiltViewModel(),
) {
    val s by vm.state.collectAsStateWithLifecycle()
    val susunan = remember(s.susunan) { s.susunan.filterNot { it.id == SusunanSaya.ID } }

    Column(Modifier.fillMaxWidth().padding(horizontal = 16.dp)) {
        if (susunan.isEmpty()) {
            EmptyState(NamaLayar.TAHLIL, PesanKonten.berkasTidakAda("susunan tahlil"))
            return
        }
        // Judul layar memakai nama layarnya sendiri (pola NamaLayarSatuTempatTest):
        // pengguna yang menekan ubin "Tahlil" tiba di layar yang memang bernama Tahlil.
        Text("${NamaLayar.TAHLIL} — pilih susunan",
            style = MaterialTheme.typography.titleLarge,
            modifier = Modifier.padding(top = 18.dp, bottom = 4.dp))
        Text(
            "Keduanya dari Kitab Tahlil Lengkap (Malam Jumat) via Tahlil-App.",
            style = MaterialTheme.typography.labelMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
        )
        Row(
            Modifier.fillMaxWidth().padding(top = 8.dp),
            horizontalArrangement = Arrangement.spacedBy(10.dp),
        ) {
            susunan.forEach { snya ->
                MenuTile(
                    label = "${snya.nama} · ${snya.bagian.size} bagian",
                    ikon = if (snya.id == "ta_lengkap") Icons.AutoMirrored.Filled.MenuBook
                    else Icons.Filled.AutoAwesome,
                    onClick = { go(Routes.tahlil(snya.id)) },
                    modifier = Modifier.weight(1f),
                )
            }
        }
    }
}
