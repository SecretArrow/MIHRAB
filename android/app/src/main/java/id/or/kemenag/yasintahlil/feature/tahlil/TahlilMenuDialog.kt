package id.or.kemenag.yasintahlil.feature.tahlil

import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import id.or.kemenag.yasintahlil.core.designsystem.MenuTile
import id.or.kemenag.yasintahlil.core.designsystem.NamaAntarmuka
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.navigation.Routes

/**
 * Ubin "Tahlil" di Aksi cepat Beranda — ketukannya membuka menu Ringkas/Lengkap, bukan
 * langsung melompat ke layar bacaan (permintaan pengguna, 2026-12-13).
 *
 * Sengaja berkas sendiri (bukan badan `HomeScreen`): beranda dilarang memegang keadaan
 * sendiri (`BerandaViewModelTest.layarTidakLagiMenyimpanKeadaanStoreDenganRemember`) —
 * keadaan sesaat milik menu ini tidak boleh memaksa pengecualian pada aturan itu. Di sini
 * ia hanya `remember` biasa: hidup selama layar beranda hidup, hilang bersamanya.
 *
 * Memilih susunan membuka layar bacaan lewat rute berargumen `tahlil/{susunan}`; tombol
 * luar ([NamaAntarmuka.BATAL]) menutup tanpa membuka apa pun.
 */
@Composable
fun UbinTahlilBeranda(ikon: ImageVector, buka: (String) -> Unit, modifier: Modifier = Modifier) {
    var tampil by remember { mutableStateOf(false) }
    MenuTile(NamaLayar.TAHLIL, ikon, { tampil = true }, modifier)
    MenuTahlil(
        tampilkan = tampil,
        tutup = { tampil = false },
        buka = { rute -> buka(rute) },
    )
}

/**
 * Dialog pilihan susunan — badannya dipisah dari [UbinTahlilBeranda] agar dapat dilihat
 * sebagai satu kesatuan sendiri dan, bila kelak perlu, dipakai tempat lain.
 */
@Composable
fun MenuTahlil(tampilkan: Boolean, tutup: () -> Unit, buka: (String) -> Unit) {
    if (!tampilkan) return
    AlertDialog(
        onDismissRequest = tutup,
        title = { Text(NamaLayar.TAHLIL) },
        text = {
            Text("Pilih susunan bacaan — keduanya dari Kitab Tahlil Lengkap (Malam Jumat) via Tahlil-App.")
        },
        confirmButton = {
            TextButton(onClick = { tutup(); buka(Routes.tahlil("ta_ringkas")) }) {
                Text("Ringkas — 16 bagian")
            }
            TextButton(onClick = { tutup(); buka(Routes.tahlil("ta_lengkap")) }) {
                Text("Lengkap — 32 bagian")
            }
        },
        dismissButton = {
            TextButton(onClick = tutup) { Text(NamaAntarmuka.BATAL) }
        },
    )
}
