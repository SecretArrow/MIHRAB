package id.or.kemenag.yasintahlil.feature.yasin

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import id.or.kemenag.yasintahlil.core.designsystem.NamaAntarmuka
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.navigation.KeadaanYasin

/**
 * Layar "Ke ayat" (permintaan pengguna, 2026-12-31): isian nomor ayat yang dahulu menumpuk di
 * badan layar Surat Yasin kini halaman sendiri — dibuka dari ikon di kiri ikon Info, tanpa popup.
 *
 * Hasilnya tidak dikirim lewat argumen rute: penerimanya adalah Surat Yasin yang ada **di bawah**
 * layar ini di tumpukan, sehingga nomor ayatnya diletakkan di [KeadaanYasin] dan dikonsumsi layar
 * tersebut begitu muncul kembali. Lompatannya (beserta penanda terakhir dibaca) tetap lewat satu
 * fungsi bersama di layar Yasin — layar ini hanya memvalidasi dan melapor.
 *
 * Total ayat datang sebagai **argumen rute** (bukan dari [KeadaanYasin]) supaya batas validasinya
 * tetap ada bahkan bila proses aplikasi mati selagi layar ini terbuka dan dibangun ulang.
 */
@Composable
fun KeAyatScreen(total: Int, kembali: () -> Unit) {
    // Isian yang sedang diketik disimpan — mengetik ulang nomor hanya karena memutar layar
    // adalah kehilangan yang tak dapat dipulihkan sendiri (aturan `KeadaanLayarSaatDiputarTest`).
    var isian by rememberSaveable { mutableStateOf("") }
    val angka = isian.toIntOrNull()
    // Rentangnya dari argumen rute — satu-satunya sumber yang tetap hidup melewati process-death.
    val sah = angka != null && angka in 1..total
    val galat = angka != null && !sah

    Column(Modifier.fillMaxSize().padding(16.dp).verticalScroll(rememberScrollState())) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = kembali) {
                Icon(
                    Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = NamaAntarmuka.KEMBALI,
                )
            }
            Spacer(Modifier.width(4.dp))
            Text(
                NamaLayar.KE_AYAT,
                style = MaterialTheme.typography.titleLarge,
            )
        }
        Text(
            "Lompat ke nomor ayat tertentu pada Surat Yasin. Layar akan menggulir ke ayatnya dan " +
                "menandainya sebagai posisi terakhir dibaca Anda.",
            style = MaterialTheme.typography.bodyMedium,
            modifier = Modifier.padding(top = 8.dp),
        )
        OutlinedTextField(
            isian,
            { isian = it.filter(Char::isDigit).take(3) },
            label = { Text(NamaLayar.KE_AYAT) },
            supportingText = {
                Text(
                    when {
                        galat -> "Nomor ayat 1–$total"
                        total <= 0 -> "Surat belum tersedia"
                        else -> "1–$total"
                    },
                    color = if (galat) MaterialTheme.colorScheme.error
                    else MaterialTheme.colorScheme.onSurfaceVariant,
                )
            },
            isError = galat,
            singleLine = true,
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            modifier = Modifier.fillMaxWidth().padding(top = 12.dp),
        )
        Button(
            // Di luar rentang yang sah, ketukan "Lompat" diabaikan — isian salah tetap di layar
            // supaya dapat langsung diperbaiki, bukan memulai dari awal.
            onClick = {
                val n = angka ?: return@Button
                if (n in 1..total) {
                    KeadaanYasin.lompatAyat = n
                    kembali()
                }
            },
            enabled = sah,
            modifier = Modifier.padding(top = 12.dp),
        ) { Text("Lompat ke ayat") }
    }
}
