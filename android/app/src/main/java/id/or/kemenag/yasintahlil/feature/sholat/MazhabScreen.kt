package id.or.kemenag.yasintahlil.feature.sholat

import androidx.compose.foundation.BorderStroke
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
import androidx.compose.material.icons.filled.Check
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import id.or.kemenag.yasintahlil.core.data.Store
import id.or.kemenag.yasintahlil.core.designsystem.NamaAntarmuka
import id.or.kemenag.yasintahlil.core.designsystem.rememberStore
import id.or.kemenag.yasintahlil.core.sholat.Mazhab
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import kotlinx.coroutines.launch

/**
 * Layar pilihan mazhab panduan ibadah (permintaan pengguna, 2026-12-31): pilihan yang dahulu
 * selalu menumpuk sebagai chip di badan layar rincian sholat kini halaman sendiri — dibuka dari
 * ikon di kiri ikon Info, tanpa popup.
 *
 * **Satu preferensi, satu rumah.** Nilainya adalah kunci `Store.MADHAB` yang sama dengan yang
 * dibaca-tulis layar Pengaturan (bagian "Ibadah & mazhab") — bukan pengaturan terpisah: pilihan
 * bawaan mengikuti nilai Settings yang tersimpan, dan setiap penggantian di sini tersimpan
 * persisten lalu dipakai sebagai acuan seluruh konten, panduan, dan ketentuan sholat yang
 * relevan (mis. qunut hanya mazhab Syafi'i). Mazhab yang sedang aktif ditandai jelas di halaman
 * ini supaya pilihan berjalan selalu terlihat.
 */
@Composable
fun MazhabScreen(kembali: () -> Unit) {
    val store = rememberStore()
    val scope = rememberCoroutineScope()
    // Keadaan awalnya bawaan bersama; nilai tersimpan dibaca setelahnya — sama polanya dengan
    // layar Pengaturan, sehingga layar tak sempat menampilkan pilihan lain sebelum DataStore
    // selesai dibaca.
    var mazhab by remember { mutableStateOf(Mazhab.DEFAULT) }
    LaunchedEffect(Unit) { mazhab = store.get(Store.MADHAB, Mazhab.DEFAULT) }

    Column(Modifier.fillMaxSize().padding(16.dp).verticalScroll(rememberScrollState())) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = kembali) {
                Icon(
                    Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = NamaAntarmuka.KEMBALI,
                )
            }
            Spacer(Modifier.width(4.dp))
            Text(NamaLayar.MAZHAB, style = MaterialTheme.typography.titleLarge)
        }
        Text(
            "Menentukan bacaan di panduan sholat — mis. doa qunut hanya untuk mazhab Syafi'i. " +
                "Pilihannya tersimpan dan menjadi acuan panduan sholat di seluruh aplikasi; " +
                "pilihan yang sama juga ada di tab Pengaturan, dan keduanya menyimpan satu " +
                "nilai yang sama.",
            style = MaterialTheme.typography.bodyMedium,
            modifier = Modifier.padding(top = 8.dp),
        )
        Mazhab.SEMUA.forEach { (kunci, label) ->
            val aktif = mazhab == kunci
            Surface(
                onClick = {
                    mazhab = kunci
                    scope.launch { store.set(Store.MADHAB, kunci) }
                },
                shape = MaterialTheme.shapes.large,
                color = MaterialTheme.colorScheme.surface,
                border = BorderStroke(
                    1.dp,
                    if (aktif) MaterialTheme.colorScheme.primary
                    else MaterialTheme.colorScheme.outlineVariant,
                ),
                modifier = Modifier.fillMaxWidth().padding(top = 8.dp),
            ) {
                Row(
                    Modifier.padding(horizontal = 14.dp, vertical = 12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(Modifier.weight(1f)) {
                        Text(
                            label,
                            style = MaterialTheme.typography.bodyLarge,
                            color = if (aktif) MaterialTheme.colorScheme.primary
                            else MaterialTheme.colorScheme.onSurface,
                        )
                        if (aktif) {
                            Text(
                                "Aktif",
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.primary,
                            )
                        }
                    }
                    if (aktif) {
                        Icon(
                            Icons.Filled.Check,
                            contentDescription = null,
                            tint = MaterialTheme.colorScheme.primary,
                        )
                    }
                }
            }
        }
    }
}
