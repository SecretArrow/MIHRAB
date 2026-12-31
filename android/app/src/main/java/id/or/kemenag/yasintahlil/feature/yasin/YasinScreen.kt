package id.or.kemenag.yasintahlil.feature.yasin

import android.app.Activity
import android.view.WindowManager
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Bookmark
import androidx.compose.material.icons.filled.BookmarkAdded
import androidx.compose.material.icons.filled.BookmarkBorder
import androidx.compose.material.icons.filled.Fullscreen
import androidx.compose.material.icons.filled.FullscreenExit
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import id.or.kemenag.yasintahlil.core.audio.MurottalPlayer
import id.or.kemenag.yasintahlil.core.data.AtribusiTeks
import id.or.kemenag.yasintahlil.core.data.BawaanPreferensi
import id.or.kemenag.yasintahlil.core.data.Store
import id.or.kemenag.yasintahlil.core.designsystem.*
import id.or.kemenag.yasintahlil.core.util.JenisBacaan
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.core.util.UkuranBacaan
import id.or.kemenag.yasintahlil.navigation.FullscreenEffect
import id.or.kemenag.yasintahlil.navigation.KeadaanYasin
import id.or.kemenag.yasintahlil.navigation.KeadaanLayarPenuh
import id.or.kemenag.yasintahlil.navigation.Routes

/**
 * Surat Yā-Sīn.
 *
 * Kepala layarnya kini murni kendali ikon (permintaan pengguna, 2026-12-31): judul berikut ikon
 * "Ke ayat" dan ikon layar penuh di sebelah **kiri** ikon Info — ketukan membuka layar khususnya
 * masing-masing (isian nomor ayat, dan pengaturan mode layar penuh), bukan popup. Baris isian
 * "Ayat/Ke ayat" dan tombol layar penuhnya dihapus dari badan layar karena itulah. Aksi per-ayat
 * (salin, bagikan, favorit, tandai terakhir dibaca, bookmark, putar/hentikan murottal) dibuka
 * dengan **menekan lama** kartu ayatnya; nomor ayat di luar kartu dihapus karena judul kartu sudah
 * menyebutnya. Selama murottal mengalir, satu baris mini-player menempel di bawah daftar sebagai
 * umpan balik dan tombol hentinya.
 *
 * Mencari ayat bukan lagi tugas layar ini — kotak carinya yang lama menyaring daftar dan membuat
 * tombol "Ke ayat"/bookmark mendarat di ayat yang salah sebelum diperbaiki. Pencarian kini
 * terpusat di layar Pencarian yang menelusuri seluruh konten aplikasi.
 */
@Composable
fun YasinScreen(go: (String) -> Unit = {}, vm: YasinViewModel = hiltViewModel()) {
    val s by vm.state.collectAsStateWithLifecycle()
    val surah = vm.surah
    val ctx = LocalContext.current
    val store = rememberStore()
    // rememberSaveable: mode baca tidak hilang saat diputar ulang. Hasil layar "Mode layar penuh"
    // datang lewat holder setelah kembali; isian nomor ayat yang dahulu dijaga di sini pindah ke
    // layar "Ke ayat"-nya sendiri. "Tetap menyala" kini preferensi global (Store.KEEP_ON, diatur
    // di tab Pengaturan) — ia bertahan bahkan saat proses aplikasi mati, bukan sekadar selama
    // rotasi.
    var focus by rememberSaveable { mutableStateOf(false) }
    val listState = rememberLazyListState()
    val keepOn by store.flow(Store.KEEP_ON, BawaanPreferensi.TETAP_MENYALA)
        .collectAsStateWithLifecycle(BawaanPreferensi.TETAP_MENYALA)

    FullscreenEffect(focus)
    DisposableEffect(keepOn) {
        val w = (ctx as? Activity)?.window
        if (keepOn) w?.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        onDispose { w?.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON) }
    }

    // Murottal per ayat diputar dengan streaming — tanpa membundel audio di APK. Pemutaran
    // dipegang lapisan core.audio (plan.txt §"Teknologi dan Arsitektur": lapisan audio berdiri
    // sendiri; dijaga LapisanAudioTest) — layar hanya memanggil putar/berhenti/lepas. Pemutar
    // dibuat sekali untuk seumur layar dan dilepas saat layar pergi: ExoPlayer tidak membongkar
    // utasnya sendiri hanya karena tidak lagi dirujuk.
    val murottal = remember { MurottalPlayer(ctx) }
    DisposableEffect(murottal) { onDispose { murottal.lepas() } }

    // Ayat yang sedang dituju tombol "Ke ayat" / baris penanda terakhir dibaca. Diselesaikan di
    // efek ini, bukan langsung, agar gulirannya berjalan setelah daftar tersusun.
    var targetAyat by remember { mutableStateOf<Int?>(null) }
    LaunchedEffect(targetAyat) {
        val n = targetAyat ?: return@LaunchedEffect
        val idx = surah.verses.indexOfFirst { it.nomor == n }
        if (idx >= 0) listState.animateScrollToItem(idx)
        targetAyat = null
    }

    /**
     * Lompat ke ayat [n]. Indeksnya dicari dari daftar yang sedang tampil lewat nomor ayatnya —
     * bukan `n - 1` — sehingga tetap benar berapa pun susunan daftarnya.
     */
    fun lompatKe(n: Int, tandai: Boolean = false) {
        if (n !in 1..surah.ayatCount) return
        if (tandai) vm.markRead(n)
        targetAyat = n
    }

    // Hasil layar "Ke ayat": layar kendali menaruh nomor ayatnya di holder; lompatnya (beserta
    // penanda terakhir dibaca) tetap lewat satu fungsi bersama [lompatKe] — satu jalur lompatan,
    // sama seperti ketika isian nomornya masih di layar ini. Efeknya berada SETELAH [lompatKe]
    // dideklarasikan: fungsi lokal hanya dapat dirujuk oleh kode di bawah deklarasinya.
    LaunchedEffect(KeadaanYasin.lompatAyat) {
        KeadaanYasin.lompatAyat?.let { lompatKe(it, tandai = true) }
        KeadaanYasin.lompatAyat = null
    }
    // Hasil layar "Mode layar penuh": saklarnya diterapkan begitu layar ini muncul kembali.
    LaunchedEffect(KeadaanLayarPenuh.permintaan) {
        val minta = KeadaanLayarPenuh.permintaan
        if (minta?.first == KeadaanLayarPenuh.YASIN) focus = minta.second
        KeadaanLayarPenuh.permintaan = null
    }

    // Asal teks Arab/transliterasi/terjemahan dibaca dari bundel untuk menentukan ada-tidaknya
    // keterangan yang layak dibuka; kalimatnya yang utuh tinggal di layar keterangan, sehingga
    // badan layar tidak lagi dibuka oleh tiga baris atribusi.
    val atribusi = remember(surah) { AtribusiTeks.surah(surah) }

    Column(Modifier.fillMaxSize().padding(12.dp)) {
        if (!focus) {
            Row(
                Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                Text(
                    "${NamaLayar.YASIN} — ${surah.ayatCount} ayat",
                    style = MaterialTheme.typography.titleLarge,
                    modifier = Modifier.weight(1f),
                )
                // Dua ikon kendali di kiri ikon Info (permintaan pengguna, 2026-12-31): keduanya
                // membuka layar khususnya, bukan popup — isian nomor ayat di layar "Ke ayat",
                // pengaturan tampilan di layar "Mode layar penuh".
                IconButton(onClick = { go(Routes.keAyat(surah.ayatCount)) }) {
                    Icon(Icons.Filled.Search, contentDescription = NamaLayar.KE_AYAT)
                }
                IconButton(onClick = { go(Routes.layarPenuh(KeadaanLayarPenuh.YASIN, focus)) }) {
                    Icon(Icons.Filled.Fullscreen, contentDescription = NamaAntarmuka.LAYAR_PENUH)
                }
                if (atribusi.isNotBlank()) {
                    TombolInfo { go(Routes.keterangan("yasin")) }
                }
            }
            // Baris penanda terakhir dibaca sekaligus menjadi tombol lompat: satu baris, satu
            // maksud — tanpa chip "Lanjut ayat N" tambahan yang mengulang informasi yang sama.
            if (s.mark in 1..surah.ayatCount) {
                TextButton(onClick = { lompatKe(s.mark) }) {
                    Text(
                        "${NamaAntarmuka.TERAKHIR_DIBACA}: ayat ${s.mark}",
                        style = MaterialTheme.typography.labelMedium,
                    )
                }
            } else {
                Text(
                    "${NamaAntarmuka.TERAKHIR_DIBACA}: belum ada",
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
            }
        } else {
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                IconButton(onClick = { focus = false }) {
                    Icon(Icons.Filled.FullscreenExit, contentDescription = "Keluar layar penuh")
                }
            }
        }
        // weight(1f): daftar mengisi sisa ruang sehingga mini-player murottal dapat menempel
        // di bawahnya tanpa menggeser kartu yang sedang dibaca.
        LazyColumn(state = listState, modifier = Modifier.weight(1f)) {
            items(surah.verses) { v ->
                val marked = s.bookmarks.any { it.refId == v.nomor.toString() }
                // Mode fokus menyembunyikan bilah bawah dan berarti bacaan dibaca dari
                // jauh, jadi ukuran Arabnya dinaikkan lewat aturan bersama yang sama
                // dengan layar Ghaib, Jenazah, Iqomah, dan Tahlil.
                BacaanCard(
                    JenisBacaan.id(JenisBacaan.YASIN, v.nomor.toString()),
                    "Ayat ${v.nomor}", v.arab, v.latin, v.terjemahan,
                    s.showLatin, s.showTrans, UkuranBacaan.arabBacaJauh(s.arabSize, focus),
                    showArab = s.showArab, kategori = surah.kategori,
                    aksiEkstra = listOf(
                        AksiBacaan(
                            if (s.mark == v.nomor) "✓ Penanda terakhir dibaca" else "Tandai terakhir dibaca",
                            Icons.Filled.BookmarkAdded,
                        ) { vm.markRead(v.nomor) },
                        AksiBacaan(
                            if (marked) "Hapus bookmark" else "Bookmark",
                            if (marked) Icons.Filled.Bookmark else Icons.Filled.BookmarkBorder,
                        ) { vm.toggleBookmark(v.nomor) },
                        // Murottal: lewat lembar tekan-lama seperti aksi kartu lainnya — satu pola
                        // interaksi aplikasi, tanpa deretan tombol baru yang menempel di kartu.
                        // Tanpa ikon: verifikasi ketersediaan ikon putar/henti di pustaka ikon
                        // gagal (jaringan sandbox), dan AksiBacaan.ikon memang boleh kosong —
                        // label "Putar murottal ayat N" sudah jelas tanpa gambar.
                        AksiBacaan(
                            if (murottal.ayahDiputar == v.nomor) "Hentikan murottal"
                            else "Putar murottal ayat ${v.nomor}",
                        ) { murottal.putar(v.nomor) },
                    ),
                )
            }
        }

        // Mini-player murottal: umpan balik satu baris selama pemutaran berlangsung — pengguna
        // tahu ayat mana yang sedang berbunyi dan punya tombol henti tanpa membuka lagi lembar
        // aksi kartunya. Baris ini juga tempat pesan galat streaming tampil sebagai teks kecil;
        // setelah gagal, ayat aktif sudah direset oleh pemutarnya sehingga barisnya menunggu
        // ditutup lewat tombol yang sama.
        val diputar = murottal.ayahDiputar
        if (diputar != null || murottal.galat != null) {
            Surface(
                shape = MaterialTheme.shapes.large,
                color = MaterialTheme.colorScheme.surfaceVariant,
                modifier = Modifier.fillMaxWidth().padding(top = 4.dp),
            ) {
                Column(
                    Modifier.fillMaxWidth().padding(start = 14.dp, end = 4.dp, top = 4.dp, bottom = 4.dp),
                ) {
                    if (diputar != null) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(
                                if (murottal.memuat) "Menyiapkan ayat $diputar…" else "Memutar ayat $diputar…",
                                style = MaterialTheme.typography.bodyMedium,
                                modifier = Modifier.weight(1f),
                            )
                            TextButton(onClick = { murottal.berhenti() }) { Text("Hentikan") }
                        }
                    }
                    murottal.galat?.let { teksGalat ->
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(
                                teksGalat,
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.error,
                                modifier = Modifier.weight(1f),
                            )
                            // Setelah galat tidak ada ayat aktif; tombol yang sama menutup
                            // barisnya — tanpa ini pesannya tak pernah bisa ditutup.
                            if (diputar == null) {
                                TextButton(onClick = { murottal.berhenti() }) { Text("Hentikan") }
                            }
                        }
                    }
                }
            }
        }
    }
}
