package id.or.kemenag.yasintahlil.feature.sholat

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Groups
import androidx.compose.material.icons.filled.PersonOff
import androidx.compose.material.icons.filled.Schedule
import androidx.compose.material.icons.filled.SelfImprovement
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import id.or.kemenag.yasintahlil.core.data.BerkasKonten
import id.or.kemenag.yasintahlil.core.designsystem.*
import id.or.kemenag.yasintahlil.core.sholat.CaraKelompok
import id.or.kemenag.yasintahlil.core.sholat.KelompokSholat
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.navigation.Routes

/**
 * Menu Panduan Sholat — bentuknya sama dengan menu Ibadah: deretan baris berikon yang
 * dikelompokkan menurut maksud kunjungannya (sholat wajib, sholat sunnah).
 *
 * Dahulu layar ini memilah isinya lewat tiga tab ("Wajib"/"Sunnah"/"Bacaan") berikut kotak
 * penyaringnya. Permintaan pengguna (2026-10-15): tampilan setelah menu dibuka harus sama
 * seperti menu Ibadah, bukan tabs — maka ketiga tab itu menjadi bagian pada satu halaman
 * yang dapat digulir. Bagian "Bacaan sholat" sendiri kemudian dihapus seluruhnya (permintaan
 * pengguna, 2026-12-29: *"Bacaan sholat harusnya kan didalam konten masing2 sholat bukan
 * malah jadi sub menu???"*) — seluruh lafaznya memang sudah tampil sebagai langkah di layar
 * rinci tiap sholat ([SholatDetailScreen], "Langkah 1 — Niat" dst.), sehingga deretan baris
 * bacaan di menu ini hanya menggandakan tempat yang sama. Mencari entri tertentu bukan tugas
 * layar ini: layar Pencarian menelusuri seluruh daftar sholat dan bacaannya sekaligus.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun SholatScreen(go: (String) -> Unit) {
    val repo = rememberRepo()
    val wajib = remember { repo.sholatWajib() }
    val sunnah = remember { repo.sholatSunnah() }
    // rememberSaveable: cara pengelompokan pilihan pengguna tidak hilang saat diputar ulang.
    var cara by rememberSaveable { mutableStateOf(CaraKelompok.WAKTU) }
    // Sumber panduan dipadatkan ke kartu keterangan: barisnya tetap dibaca dari bundel
    // (`sholat_daftar.json` → `panduan`) dan tetap tampil sekilas, sementara catatan mazhab
    // modul dan penjelas isi panduan dibuka lewat ikon Info.
    val panduan = remember { repo.sholatPanduan() }
    val kelompokSunnah = remember(sunnah, cara) { KelompokSholat.kelompok(sunnah, cara) }

    Column(
        Modifier.fillMaxSize().padding(16.dp).verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(6.dp),
    ) {
        Row(
            Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text(NamaLayar.SHOLAT, style = MaterialTheme.typography.titleLarge,
                modifier = Modifier.weight(1f))
            TombolInfo { go(Routes.keterangan("sholat")) }
        }
        if (panduan.isNotBlank()) {
            KartuKeterangan(
                onInfo = { go(Routes.keterangan("sholat")) },
                modifier = Modifier.padding(top = 6.dp),
            ) {
                Text("Sumber panduan: $panduan", style = MaterialTheme.typography.labelMedium)
            }
        }

        BagianJudul("Sholat wajib")
        wajib.forEach { s ->
            // Entri yang punya modul sendiri (Ghaib, Jenazah) dikenali dari daftar bersama
            // `BerkasKonten.SHOLAT_KHUSUS` — daftar itu memuat id entrinya di `sholat_daftar.json`,
            // rutenya, dan nama layarnya. Sebelumnya id-nya dieja di sini (`s.id == "ghaib"`), dan
            // tak ada apa pun yang membandingkannya dengan bundel: mengganti id di sana menghapus
            // pintu ini diam-diam, dan entri itu jatuh ke halaman rincian tanpa isi.
            val modul = BerkasKonten.SHOLAT_KHUSUS.firstOrNull { it.idDaftar == s.id }
            MenuBaris(
                s.nama,
                // Ikonya tetap dari rute modulnya, bukan dari id entrinya: rute sudah dibaca dari
                // daftar bersama, jadi ikon tidak menambah ejaan id yang dapat basi.
                when (modul?.rute) {
                    Routes.GHAIB -> Icons.Filled.PersonOff
                    Routes.JENAZAH -> Icons.Filled.Groups
                    else -> Icons.Filled.Schedule
                },
                onClick = { go(if (modul != null) modul.rute else "${Routes.SHOLAT_DETAIL}/${s.id}") },
                keterangan = daftarKeterangan(s.rakaat, s.waktu),
            )
        }

        BagianJudul("Sholat sunnah")
        // `plan.txt` §"Sholat Sunnah": "Kelompokkan sholat berdasarkan waktu pelaksanaan, jumlah
        // rakaat, dan tujuan." Ketiganya ditawarkan karena satu cara pengelompokan tidak menjawab
        // semua pertanyaan: "mana yang dikerjakan malam ini" berbeda dari "mana yang tujuannya
        // memohon ampunan".
        BarisChip {
            Text("Kelompok:", style = MaterialTheme.typography.labelMedium,
                modifier = Modifier.align(Alignment.CenterVertically))
            CaraKelompok.entries.forEach { c ->
                FilterChip(cara == c, { cara = c }, { Text(c.label) })
            }
        }
        kelompokSunnah.forEach { (nama, isi) ->
            Text("$nama (${isi.size})", style = MaterialTheme.typography.titleSmall,
                modifier = Modifier.padding(top = 8.dp))
            isi.forEach { s ->
                MenuBaris(
                    s.nama,
                    Icons.Filled.SelfImprovement,
                    onClick = { go("${Routes.SHOLAT_DETAIL}/${s.id}") },
                    // Tujuan tetap dibawa barisnya: tanpa label, teks tujuan tak berbeda dari
                    // keterangan bebas — pembaca tak tahu sedang membaca tujuan sholat itu,
                    // bukan catatan lain (aturan yang sama dengan lencana KartuEntri yang lama).
                    keterangan = listOfNotNull(
                        s.rakaat.takeIf { it.isNotBlank() },
                        s.waktu.takeIf { it.isNotBlank() },
                        s.tujuan.takeIf { it.isNotBlank() }?.let { "Tujuan: $it" },
                    ).joinToString(" • ").ifBlank { null },
                )
            }
        }
    }
}

/** Baris keterangan singkat untuk menu: "2 rakaat • Subuh" — kosong bila keduanya tak terisi. */
private fun daftarKeterangan(rakaat: String, waktu: String): String? =
    listOf(rakaat.takeIf { it.isNotBlank() }, waktu.takeIf { it.isNotBlank() })
        .filterNotNull().joinToString(" • ").ifBlank { null }
