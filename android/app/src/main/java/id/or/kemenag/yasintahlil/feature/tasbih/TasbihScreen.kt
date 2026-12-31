package id.or.kemenag.yasintahlil.feature.tasbih

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.gestures.detectDragGesturesAfterLongPress
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Notifications
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material3.Button
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.IntOffset
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import id.or.kemenag.yasintahlil.core.audio.BunyiKetukan
import id.or.kemenag.yasintahlil.core.designsystem.BarisChip
import id.or.kemenag.yasintahlil.core.designsystem.NamaAntarmuka
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.core.util.UmpanBalikTasbih
import id.or.kemenag.yasintahlil.navigation.Routes
import kotlinx.coroutines.delay

/**
 * Layar Tasbih Digital: penghitung harian yang diketuk, bukan ditekan tombol − / + (tombol teks
 * semacam itu hanya hidup di Pengaturan). Satu ketukan pada lingkaran besar menimpa baris hari ini
 * di Room, dan tiap ketukan diberi tanda sesuai mode yang dipilih pengguna di Pengaturan —
 * getar singkat, bunyi beep dengan volume yang dapat diatur, atau diam sama sekali. Tanda kedua —
 * diberi jeda agar terasa/terdengar sebagai dua — menandai target tercapai (TANPA teks "Target
 * tercapai" di layar; umpan baliknya cukup dari getar/bunyi dan ganti warna lingkaran).
 *
 * Tata letaknya dirapikan untuk layar sempit (permintaan pengguna, 2026-12-31: *"perbauiki layout
 * untuk mobile view '33 99 100 999 Lainnya ↺ Reset hari ini Riwayat 7 hari'"*): judul dan ikon
 * belnya sekarang satu baris (bukan baris bel sendiri yang menggantung), deretan chip targetnya
 * tetap satu baris geser, dan aksi reset/riwayat menyusul sebagai deretan kecil — bukan tiga baris
 * tombol bertumpuk yang merebut tinggi layar dari tombol ketuknya sendiri.
 *
 * Tombol ketuknya sendiri dibuat menarik (permintaan yang sama: *"buat tombol Tasbih Digital
 * yang menarik"*): lingkaran besar dengan **cincin kemajuan** — bilah emas yang mengitari tombol
 * sesuai hitungan terhadap targetnya — angka besar di tengah, dan warna yang berganti saat target
 * tercapai supaya capaian itu terlihat sekilas dari jauh; pengguna tasbih sering tidak menatap layar
 * saat menghitung.
 *
 * Hitungan teratur ulang tiap ganti hari — satu baris Room per tanggal — dan 7 hari terakhir
 * tetap dapat dibuka dari layar riwayatnya.
 */
@Composable
fun TasbihScreen(go: (String) -> Unit) {
    val vm: TasbihViewModel = hiltViewModel()
    val s by vm.state.collectAsStateWithLifecycle()
    val getar = LocalHapticFeedback.current

    // Isian target kustom kini di layarnya sendiri (permintaan pengguna, 2026-12-31) — chip
    // "Lainnya" membuka layar Target Tasbih, tanpa dialog.
    // Tanda menyeberangi target — sengaja tidak disimpan: hanya berumur selama ketukannya.
    var lewatTarget by remember { mutableStateOf(false) }
    // Pemain beep dibuat malas pada ketukan pertama bila mode Beep, dan dibebaskan saat layar
    // pergi — pola yang sama dengan `MurottalPlayer.lepas` di layar Yasin.
    val bunyi = remember { BunyiKetukan() }
    DisposableEffect(Unit) { onDispose { bunyi.lepas() } }
    LaunchedEffect(lewatTarget) {
        if (lewatTarget) {
            delay(150)
            // Tanda kedua mengikuti mode yang sedang dipilih: getar ganda, atau bunyi ganda —
            // kecuali mode Diam, yang memang tidak pernah menyalakan tandanya sama sekali.
            if (s.umbal == UmpanBalikTasbih.BEEP) bunyi.bunyi(UmpanBalikTasbih.persen(s.volBeep))
            else getar.performHapticFeedback(HapticFeedbackType.LongPress)
            lewatTarget = false
        }
    }
    val targetPilihan = listOf(33, 99, 100, 999)
    // Jumlah putaran penuh: contoh target 33 dan sudah terklik lebih dari 66 → "2x".
    val putaran = if (s.target > 0) s.hitung / s.target else 0

    Column(
        Modifier.fillMaxSize().padding(16.dp).verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        // Judul dan ikon belnya satu baris (permintaan pengguna 2026-12-31: *"perbauiki layout
        // untuk mobile view"*) — bukan baris bel sendiri yang menggantung dan memakan tinggi layar
        // tanpa isi. Teks penjelasan tasbih tinggal di layar keterangan yang dibuka dari bel ini.
        Row(
            Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            Text(NamaLayar.TASBIH, style = MaterialTheme.typography.titleLarge,
                modifier = Modifier.weight(1f))
            IconButton(
                onClick = { go(Routes.TASBIH_INFO) },
                modifier = Modifier
                    .size(34.dp)
                    .clip(CircleShape)
                    .background(MaterialTheme.colorScheme.surfaceVariant),
            ) {
                Icon(
                    Icons.Filled.Notifications,
                    contentDescription = NamaLayar.TASBIH_INFO,
                    tint = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.size(19.dp),
                )
            }
        }

        // ---- Target — di atas ------------------------------------------------------------------------
        BarisChip {
            targetPilihan.forEach { t ->
                FilterChip(s.target == t, { vm.aturTarget(t) }, { Text("$t") })
            }
            // "Lainnya" tampak terpilih saat target hari ini bukan salah satu chip di kirinya,
            // supaya pengguna tidak mengira targetnya hilang dari pilihan. Ketukannya membuka
            // layar isian target kustomnya — bukan dialog (permintaan pengguna, 2026-12-31).
            FilterChip(s.target !in targetPilihan, { go(Routes.TASBIH_TARGET) }, { Text("Lainnya") })
        }

        // ---- Reset + riwayat — deretan aksi kecil, bukan tombol besar bertumpuk -----------------------
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            OutlinedButton(onClick = { vm.reset() }) {
                Icon(Icons.Filled.Refresh, contentDescription = null, modifier = Modifier.size(16.dp))
                Spacer(Modifier.width(4.dp))
                Text("Reset hari ini", style = MaterialTheme.typography.labelMedium)
            }
            OutlinedButton(onClick = { go(Routes.TASBIH_RIWAYAT) }) {
                Text("Riwayat ${TasbihViewModel.RIWAYAT_HARI} hari",
                    style = MaterialTheme.typography.labelMedium)
            }
        }

        // ---- Lingkaran ketuk — di bawah -----------------------------------------------------------------
        // Warna lingkaran berganti saat target tercapai supaya capaian itu terlihat sekilas dari
        // jauh — pengguna tasbih sering tidak menatap layar saat menghitung. Tanda ketukannya
        // mengikuti mode di Pengaturan (diam/getar/beep); getar memakai
        // `HapticFeedbackType.LongPress` karena ia tersedia di seluruh versi Compose yang dipakai
        // aplikasi ini (`HeavyClick` hadir belakangan). Tanda kedua diberi jeda 150 ms agar
        // terasa sebagai penanda tersendiri, bukan tanda pertama yang memanjang. Di bawah angka
        // besarnya tampil hitungan putaran ("2x") setelah target terlewati, atau "dari N" sebelum.
        val tercapai = s.targetTercapai
        val latar = if (tercapai) MaterialTheme.colorScheme.primary
            else MaterialTheme.colorScheme.surfaceVariant
        val warnaIsi = if (tercapai) MaterialTheme.colorScheme.onPrimary
            else MaterialTheme.colorScheme.onSurfaceVariant
        // Arena geser: tombol dapat dipindah dengan tap-hold lalu seret ke posisi yang
        // diinginkan (permintaan pengguna 2026-12-24); ketukan biasa tetap menambah hitungan
        // dan pelepasan setelah menggeser tidak ikut menghitung. Posisi disimpan sebagai
        // pecahan arena (TasbihViewModel.simpanPosisi) agar tetap di tempatnya saat layar
        // dibuka lagi dan masuk akal di lebar layar mana pun.
        var geser by remember { mutableStateOf<Offset?>(null) }
        var sedangGeser by remember { mutableStateOf(false) }
        val kepadatan = LocalDensity.current
        BoxWithConstraints(Modifier.fillMaxWidth().height(440.dp)) {
            val diameter = 220.dp
            val ruangX = (maxWidth - diameter).coerceAtLeast(0.dp)
            val ruangY = (maxHeight - diameter).coerceAtLeast(0.dp)
            val pecahan = geser ?: Offset(s.posX, s.posY)
            Box(
                Modifier
                    .offset {
                        IntOffset(
                            (pecahan.x * with(kepadatan) { ruangX.toPx() }).toInt(),
                            (pecahan.y * with(kepadatan) { ruangY.toPx() }).toInt(),
                        )
                    }
                    .size(diameter)
                    .graphicsLayer {
                        val skala = if (sedangGeser) 1.06f else 1f
                        scaleX = skala; scaleY = skala
                        shadowElevation = if (sedangGeser) 24f else 0f
                        shape = CircleShape; clip = false
                    }
                    .clip(CircleShape)
                    .background(latar)
                    .pointerInput(ruangX, ruangY) {
                        detectDragGesturesAfterLongPress(
                            onDragStart = {
                                sedangGeser = true
                                geser = Offset(s.posX, s.posY)
                                getar.performHapticFeedback(HapticFeedbackType.LongPress)
                            },
                            onDragEnd = {
                                sedangGeser = false
                                geser?.let { vm.simpanPosisi(it.x, it.y) }
                                geser = null
                            },
                            onDragCancel = { sedangGeser = false; geser = null },
                            onDrag = { perubahan, jumlah ->
                                perubahan.consume()
                                val kini = geser ?: Offset(s.posX, s.posY)
                                val dx = if (ruangX > 0.dp) jumlah.x / ruangX.toPx() else 0f
                                val dy = if (ruangY > 0.dp) jumlah.y / ruangY.toPx() else 0f
                                geser = Offset(
                                    (kini.x + dx).coerceIn(0f, 1f),
                                    (kini.y + dy).coerceIn(0f, 1f),
                                )
                            },
                        )
                    }
                    .clickable {
                        val lama = s.hitung
                        val mode = s.umbal
                        vm.tap()
                        when (mode) {
                            UmpanBalikTasbih.BEEP -> bunyi.bunyi(UmpanBalikTasbih.persen(s.volBeep))
                            UmpanBalikTasbih.DIAM -> {}
                            else -> getar.performHapticFeedback(HapticFeedbackType.LongPress)
                        }
                        if (s.target > 0 && lama < s.target && lama + 1 >= s.target &&
                            mode != UmpanBalikTasbih.DIAM
                        ) {
                            lewatTarget = true
                        }
                    },
                contentAlignment = Alignment.Center,
            ) {
                // Cincin kemajuan (permintaan pengguna, 2026-12-31: *"buat tombol Tasbih Digital
                // yang menarik"*): bilah emas mengitari tombol sesuai hitungan terhadap target
                // putaran yang sedang berjalan — penuh tepat saat target dicapai, lalu mulai lagi
                // untuk putaran berikutnya (Nx), sejalan dengan label putarannya di tengah. Ujungnya
                // memakai StrokeCap.Round agar bilahnya terasa sebagai lingkar, bukan juring.
                val warnaBilah = MaterialTheme.colorScheme.secondary
                val warnaJalur = MaterialTheme.colorScheme.secondary.copy(alpha = 0.22f)
                Canvas(Modifier.fillMaxSize()) {
                    val tebal = 8.dp.toPx()
                    val inset = tebal / 2 + 2.dp.toPx()
                    val ukuran = Size(size.width - inset * 2, size.height - inset * 2)
                    val sudutKini = (s.hitung % s.target).coerceAtLeast(0)
                    val sudut = if (s.target > 0) 360f * sudutKini / s.target else 0f
                    drawArc(warnaJalur, -90f, 360f, useCenter = false,
                        topLeft = Offset(inset, inset), size = ukuran,
                        style = Stroke(tebal, cap = StrokeCap.Round))
                    drawArc(warnaBilah, -90f, sudut, useCenter = false,
                        topLeft = Offset(inset, inset), size = ukuran,
                        style = Stroke(tebal, cap = StrokeCap.Round))
                }
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(4.dp),
                ) {
                    Text(
                        "${s.hitung}",
                        style = MaterialTheme.typography.displayMedium,
                        color = warnaIsi,
                        textAlign = TextAlign.Center,
                    )
                    Text(
                        if (putaran >= 1) "${putaran}x" else "dari ${s.target}",
                        style = MaterialTheme.typography.labelLarge,
                        color = warnaIsi,
                    )
                }
            }
        }
    }
}

/**
 * Layar Target Tasbih (permintaan pengguna, 2026-12-31): isian target kustom yang dahulu dialog
 * kini halaman sendiri — dibuka dari chip "Lainnya" di layar Tasbih, tanpa popup.
 *
 * ViewModelnya sendiri (satu instansi per layar), tetapi keduanya membaca-mulis baris hari ini
 * di tabel Room yang sama: target yang diatur di sini langsung berlaku di layar Tasbih ketika
 * kembali, tanpa salinan keadaan yang dapat menyimpang.
 */
@Composable
fun TasbihTargetScreen(kembali: () -> Unit, vm: TasbihViewModel = hiltViewModel()) {
    // Isian yang sedang diketik disimpan — mengetik ulang angka hanya karena memutar layar
    // adalah kehilangan yang tak dapat dipulihkan sendiri.
    var targetKustom by rememberSaveable { mutableStateOf("") }
    val angka = targetKustom.toIntOrNull()
    val sah = angka != null && angka in TasbihViewModel.TARGET_MIN..TasbihViewModel.TARGET_MAKS

    Column(
        Modifier.fillMaxSize().padding(16.dp).verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = kembali) {
                Icon(
                    Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = NamaAntarmuka.KEMBALI,
                )
            }
            Spacer(Modifier.width(4.dp))
            Text(NamaLayar.TARGET_TASBIH, style = MaterialTheme.typography.titleLarge)
        }
        OutlinedTextField(
            targetKustom,
            { targetKustom = it },
            label = {
                Text(
                    "Jumlah hitungan " +
                        "(${TasbihViewModel.TARGET_MIN}-${TasbihViewModel.TARGET_MAKS})",
                )
            },
            singleLine = true,
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            modifier = Modifier.fillMaxWidth(),
        )
        Text(
            "Target tersimpan per hari; mengganti target tidak menghapus hitungan yang sudah " +
                "berjalan.",
            style = MaterialTheme.typography.labelSmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
        )
        Button(
            // Di luar rentang yang sah, ketukan "Atur" diabaikan — isian salah tetap di layar
            // supaya dapat langsung diperbaiki, bukan memulai dari awal.
            onClick = {
                val n = angka ?: return@Button
                if (n in TasbihViewModel.TARGET_MIN..TasbihViewModel.TARGET_MAKS) {
                    vm.aturTarget(n)
                    kembali()
                }
            },
            enabled = sah,
        ) { Text("Atur") }
    }
}

/**
 * Layar Keterangan Tasbih — rumah teks penjelasan yang dahulu menumpuk di badan layar Tasbih
 * (umpan balik tiap ketukan, hitungan putaran, reset harian, dan pilihan target). Dibuka dari
 * ikon bel pada layar Tasbih; isinya statis karena menjelaskan PERILAKU aplikasi, bukan isi bundel.
 */
@Composable
fun TasbihInfoScreen() {
    val butir = listOf(
        "Umpan balik ketukan" to
            "Tiap ketukan diberi tanda sesuai pilihan di Pengaturan (bagian Tasbih): getar " +
            "singkat, bunyi beep dengan volume yang dapat diatur, atau diam sama sekali. Saat " +
            "target tercapai, tandanya diberi ganda — kecuali mode Diam, yang cukup mengganti " +
            "warna lingkaran.",
        "Hitungan putaran" to
            "Melewati target, lingkaran menampilkan hitungan putaran di bawah angka besar. " +
            "Contoh: target 33 dan sudah terklik lebih dari 66 → lingkaran menulis \"2x\", " +
            "artinya dua kali target. Sebelum target tercapai, di bawah angka tampil " +
            "\"dari 33\" (target yang sedang dipilih).",
        "Penghitung teratur ulang tiap hari" to
            "Hitungan ketukan dimulai dari 0 setiap ganti hari secara otomatis. Tujuh hari " +
            "terakhir tetap tersimpan dan dapat dibuka lewat tombol \"Riwayat 7 hari\" di " +
            "layar Tasbih.",
        "Memindah tombol" to
            "Tekan dan tahan lingkaran tasbih, lalu seret ke posisi yang diinginkan dan " +
            "lepaskan. Ketukan biasa tetap menambah hitungan, dan posisi tombol tersimpan " +
            "untuk kunjungan berikutnya.",
        "Target bawaan" to
            "Pilihan target tersedia 33, 99, 100, 999, atau \"Lainnya\" untuk angka sendiri. " +
            "Target tersimpan per hari; mengganti target tidak menghapus hitungan yang sudah " +
            "berjalan.",
    )
    Column(
        Modifier.fillMaxSize().padding(16.dp).verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Text(NamaLayar.TASBIH_INFO, style = MaterialTheme.typography.titleLarge)
        butir.forEach { (judul, isi) ->
            Surface(
                shape = RoundedCornerShape(16.dp),
                color = MaterialTheme.colorScheme.surface,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                modifier = Modifier.fillMaxWidth(),
            ) {
                Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(judul, style = MaterialTheme.typography.titleSmall)
                    Text(
                        isi,
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                }
            }
        }
    }
}

/**
 * Layar Riwayat Tasbih — rekap ketukan 7 hari terakhir yang dahulu menumpuk di badan layar
 * Tasbih. Tiap baris menyebut jumlah ketukan, target hari itu, dan putarannya, dengan bilah
 * proporsi terhadap hari yang paling panjang; seluruh riwayat dapat dikosongkan dari sini.
 */
@Composable
fun TasbihRiwayatScreen() {
    val vm: TasbihViewModel = hiltViewModel()
    val s by vm.state.collectAsStateWithLifecycle()
    var konfirmasi by rememberSaveable { mutableStateOf(false) }
    // Proporsi bilah dihitung terhadap hari terbesar — bukan terhadap target — sehingga
    // perbandingan antarhari terbaca walau targetnya berbeda-beda.
    val terbesar = s.riwayat.maxOfOrNull { it.hitung }?.coerceAtLeast(1) ?: 1

    Column(
        Modifier.fillMaxSize().padding(16.dp).verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Text(NamaLayar.TASBIH_RIWAYAT, style = MaterialTheme.typography.titleLarge)
        Surface(
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surface,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
            modifier = Modifier.fillMaxWidth(),
        ) {
            Text(
                "Rekap ketukan tasbih ${TasbihViewModel.RIWAYAT_HARI} hari terakhir. Tiap hari " +
                    "menghitung sendiri; target mengikuti pilihan terakhir di layar Tasbih.",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.padding(14.dp),
            )
        }
        Surface(
            shape = RoundedCornerShape(16.dp),
            color = MaterialTheme.colorScheme.surface,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
            modifier = Modifier.fillMaxWidth(),
        ) {
            Column(Modifier.padding(horizontal = 14.dp, vertical = 6.dp)) {
                if (s.riwayat.isEmpty()) {
                    Text(
                        "Belum ada riwayat — mulai ketuk di layar Tasbih.",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(vertical = 12.dp),
                    )
                }
                s.riwayat.forEach { hari ->
                    val p = if (hari.target > 0) hari.hitung / hari.target else 0
                    Column(Modifier.fillMaxWidth().padding(vertical = 8.dp)) {
                        Text(
                            TasbihHarian.label(hari.tanggal, s.hariIni),
                            style = MaterialTheme.typography.bodyLarge,
                        )
                        Text(
                            "${hari.hitung} ketukan · target ${hari.target}" +
                                if (p >= 1) " · ${p}x" else "",
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                        LinearProgressIndicator(
                            progress = { (hari.hitung.toFloat() / terbesar).coerceIn(0f, 1f) },
                            modifier = Modifier.fillMaxWidth().padding(top = 4.dp).height(6.dp)
                                .clip(RoundedCornerShape(50)),
                        )
                    }
                }
            }
        }
        // Konfirmasi kosongkan hidup INLINE di badan layar (permintaan pengguna, 2026-12-31:
        // tanpa dialog) — ketukan pertama menampakkan baris konfirmasinya, ketukan kedua yang
        // benar-benar mengosongkan, dan Batal menutupnya tanpa melakukan apa pun.
        if (konfirmasi) {
            Surface(
                shape = RoundedCornerShape(16.dp),
                color = MaterialTheme.colorScheme.surface,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                modifier = Modifier.fillMaxWidth(),
            ) {
                Column(Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(
                        "Kosongkan riwayat tasbih?",
                        style = MaterialTheme.typography.titleSmall,
                    )
                    Text(
                        "Seluruh hitungan ${TasbihViewModel.RIWAYAT_HARI} hari terakhir — termasuk " +
                            "hitungan hari ini — akan dihapus dari perangkat dan tidak dapat dikembalikan.",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                    )
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Button(onClick = {
                            konfirmasi = false
                            vm.kosongkan()
                        }) { Text(NamaAntarmuka.KOSONGKAN) }
                        OutlinedButton(onClick = { konfirmasi = false }) { Text(NamaAntarmuka.BATAL) }
                    }
                }
            }
        }
        OutlinedButton(
            onClick = { konfirmasi = !konfirmasi },
            enabled = s.riwayat.isNotEmpty(),
            modifier = Modifier.align(Alignment.CenterHorizontally),
        ) { Text(if (konfirmasi) NamaAntarmuka.BATAL else NamaAntarmuka.KOSONGKAN) }
    }
}
