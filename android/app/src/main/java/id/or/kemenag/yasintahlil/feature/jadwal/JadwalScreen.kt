package id.or.kemenag.yasintahlil.feature.jadwal

import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import id.or.kemenag.yasintahlil.core.designsystem.*
import id.or.kemenag.yasintahlil.core.location.LocationProvider
import id.or.kemenag.yasintahlil.core.util.FormatWaktu
import id.or.kemenag.yasintahlil.core.util.JadwalHariIni
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.core.util.PrayerCalc
import id.or.kemenag.yasintahlil.navigation.Routes

@Composable
fun JadwalScreen(go: (String) -> Unit = {}, vm: JadwalViewModel = hiltViewModel()) {
    val s by vm.state.collectAsStateWithLifecycle()
    var drop by remember { mutableStateOf(false) }
    var methodDrop by remember { mutableStateOf(false) }
    var tzDrop by remember { mutableStateOf(false) }
    var needPermission by remember { mutableStateOf(false) }
    // Izin bisa diminta dari dua tombol berbeda (ambil sekali vs ikuti perubahan); yang terakhir
    // ditekan menentukan tindakan setelah izin diberikan.
    var mintaIkuti by remember { mutableStateOf(false) }

    val permLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions()
    ) { result ->
        needPermission = false
        // Setelah izin diberikan, langsung coba ambil perbaikan; bila belum ada, useGps() mengisi
        // pesanLokasi sehingga layar menampilkan penjelasan + tombol coba lagi.
        if (result.values.any { it }) {
            if (mintaIkuti) vm.setFollowGps(true) else vm.useGps()
        }
        mintaIkuti = false
    }

    Column(Modifier.fillMaxSize().padding(12.dp).verticalScroll(rememberScrollState())) {
        Row(
            Modifier.fillMaxWidth(),
            verticalAlignment = androidx.compose.ui.Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            Text(NamaLayar.JADWAL, style = MaterialTheme.typography.titleLarge,
                modifier = Modifier.weight(1f))
            TombolInfo { go(Routes.keterangan("jadwal")) }
        }

        // ---- Pengaturan lokasi & waktu — satu kartu ringkas ---------------------------------------
        // (permintaan pengguna, 2026-12-31: *"perbaiki layout Jadwal sholat agar lebih menarik dan
        // minimalis"*): label di kiri, nilai pilihan di kanan, dan daftar pilihannya mengembang di
        // tempatnya — bukan deretan tombol penuh-lebar bertumpuk dengan keterangan panjang.
        // Sudut Fajr/Isya tiap metode tetap tampil sebagai keterangan kecil saat memilih, sebab
        // informasi itu justru berguna saat menentukan pilihan.
        Card(
            Modifier.fillMaxWidth().padding(vertical = 4.dp),
            shape = MaterialTheme.shapes.large,
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
        ) {
            Column(Modifier.padding(horizontal = 14.dp, vertical = 6.dp)) {
                // Metode perhitungan.
                BarisPilihan("Metode", s.method.label, methodDrop,
                    { methodDrop = !methodDrop; tzDrop = false; drop = false })
                if (methodDrop) PrayerCalc.Method.entries.forEach { m ->
                    TextButton(onClick = { vm.setMethod(m); methodDrop = false }) {
                        Column(Modifier.padding(vertical = 2.dp).fillMaxWidth()) {
                            Text(m.label, style = MaterialTheme.typography.bodyLarge)
                            Text(JadwalHariIni.metodeRingkas(m),
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                    }
                }

                HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)

                // Kota (31 dari bundel) — GPS menggantikan kota.
                BarisPilihan("Kota", s.city, drop, { drop = !drop; methodDrop = false; tzDrop = false })
                if (drop && vm.kota.isEmpty()) {
                    Text(vm.kotaGagal ?: "Daftar kota pada bundel konten kosong.",
                        style = MaterialTheme.typography.labelSmall)
                }
                if (drop) vm.kota.forEach { k ->
                    TextButton(onClick = { vm.selectCity(k); drop = false }) { Text(k.nama) }
                }

                HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)

                // GPS sekali ambil + ikuti perubahan: dua aksi berdampingan, keterangannya satu
                // baris pendek — bukan dua paragraf yang memenuhi kartu.
                Row(
                    Modifier.fillMaxWidth().padding(vertical = 4.dp),
                    verticalAlignment = androidx.compose.ui.Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                ) {
                    OutlinedButton(
                        onClick = {
                            if (!vm.hasLocationPermission()) {
                                mintaIkuti = false
                                needPermission = true
                                permLauncher.launch(LocationProvider.IZIN.toTypedArray())
                            } else {
                                vm.useGps()
                            }
                        },
                    ) { Text("Pakai GPS", style = MaterialTheme.typography.labelMedium) }
                    // `plan.txt`: "Pembaruan jadwal saat lokasi berubah" — tanpa saklar ini jadwal
                    // hanya diperbarui saat tombol GPS ditekan, bukan saat pengguna berpindah.
                    Text("Ikuti perubahan lokasi",
                        style = MaterialTheme.typography.labelMedium,
                        modifier = Modifier.weight(1f))
                    Switch(s.followGps, { on ->
                        if (on && !vm.hasLocationPermission()) {
                            mintaIkuti = true
                            needPermission = true
                            permLauncher.launch(LocationProvider.IZIN.toTypedArray())
                        } else {
                            vm.setFollowGps(on)
                        }
                    })
                }
                Text(
                    if (s.followGps) "Hitung ulang saat berpindah ≥ " +
                        "${(JadwalViewModel.AMBANG_PINDAH_METER / 1000).toInt()} km (Android)."
                    else "Jadwal diperbarui saat GPS ditekan atau kota dipilih.",
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
                if (needPermission) Text(
                    "Izinkan lokasi agar jadwal memakai koordinat GPS perangkat; bila tidak, pilih kota secara manual.",
                    style = MaterialTheme.typography.labelSmall,
                )

                HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)

                // Zona waktu.
                val tzLabel = JadwalViewModel.TZ_OPTIONS.firstOrNull { it.first == s.tzId }?.second ?: s.tzId
                BarisPilihan("Zona waktu", tzLabel, tzDrop, { tzDrop = !tzDrop; methodDrop = false; drop = false })
                if (tzDrop) JadwalViewModel.TZ_OPTIONS.forEach { (id, label) ->
                    TextButton(onClick = { vm.setTimezone(id); tzDrop = false }) { Text(label) }
                }
            }
        }
        s.pesanLokasi?.let { pesan ->
            ErrorState(pesan, onRetry = { vm.useGps() })
        }

        // Mazhab Asar dan koreksi menit per waktu dahulu menempel di sini sebagai chip dan deretan
        // tombol − / +. Kendali keduanya kini terpusat di tab Pengaturan (bagian "Jadwal & pengingat")
        // — layar ini cukup membaca dan menampilkan hasilnya: jam yang tercetak di bawah tetap
        // memakai mazhab dan koreksi yang dipilih. Satu pengaturan, satu rumah.

        HorizontalDivider(Modifier.padding(vertical = 8.dp))
        when {
            s.memuat -> {
                Text("Jadwal hari ini", style = MaterialTheme.typography.titleSmall)
                SkeletonCard(baris = 6)
            }

            s.gagalMuat != null -> ErrorState(
                "Jadwal gagal dimuat: ${s.gagalMuat}. Jadwal dihitung di perangkat, jadi ini bukan " +
                    "masalah jaringan — coba muat ulang.",
                onRetry = { vm.muatUlang() },
            )

            s.times != null -> {
                val t = s.times!!
                // Dipasangkan dari aturan bersama, sehingga nama dan jamnya tak dapat tertukar.
                val rows = JadwalHariIni.ENAM_WAKTU.zip(JadwalHariIni.semua(t))
                rows.forEach { (n, j) ->
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text(n, style = MaterialTheme.typography.titleMedium)
                        Text(j, style = MaterialTheme.typography.titleMedium)
                    }
                }
                // Nama dan jamnya datang bersama dari aturan bersama — sama dengan hitung mundur di
                // beranda, sehingga kedua layar tak dapat menunjuk waktu yang berlainan.
                val berikut = JadwalHariIni.berikutnya(s.nowMin, t)
                // Jedanya dieja aturan bersama `FormatWaktu` — sama dengan hitung mundur beranda.
                // Sebelumnya kedua layar menuliskan pembagiannya sendiri dan hasilnya berbeda
                // (`2j 15m lagi` vs `dalam 2 jam 15 mnt`), keduanya selalu menyebut jamnya
                // sehingga jeda sepuluh menit terbaca `0 jam 10 mnt`.
                Text("Berikutnya: ${berikut.nama} dalam " +
                    FormatWaktu.durasiJamMenit(berikut.sisaMenit),
                    color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.titleMedium)
            }

            else -> EmptyState(
                "Jadwal belum tersedia",
                "Waktu sholat belum terhitung untuk lokasi ini.",
                labelTombol = "Hitung ulang",
                onTombol = { vm.muatUlang() },
            )
        }
    }
}

/**
 * Satu baris pilihan pada kartu pengaturan Jadwal: label di kiri, nilai terpilih + tanda ▾ di
 * kanan sebagai tombol teks — penuh lebar barisnya supaya seluruh baris dapat diketuk, bukan
 * hanya teks nilainya. Daftar pilihannya (mengembang di bawah baris ini) disediakan pemanggilnya,
 * sehingga bentuk tiap pilihan (keterangan sudut metode, dsb.) tetap milik bagiannya masing-masing.
 */
@Composable
private fun BarisPilihan(label: String, nilai: String, terbuka: Boolean, buka: () -> Unit) {
    Row(
        Modifier.fillMaxWidth(),
        verticalAlignment = androidx.compose.ui.Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        Text(label, style = MaterialTheme.typography.labelLarge,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
            modifier = Modifier.weight(1f))
        TextButton(onClick = buka) {
            Text(nilai + if (terbuka) " ▴" else " ▾",
                style = MaterialTheme.typography.labelLarge,
                fontWeight = androidx.compose.ui.text.font.FontWeight.SemiBold)
        }
    }
}
