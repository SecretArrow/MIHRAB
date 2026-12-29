package id.or.kemenag.yasintahlil.feature.tahlil

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.BookmarkAdded
import androidx.compose.material.icons.filled.Fullscreen
import androidx.compose.material.icons.filled.FullscreenExit
import androidx.compose.material.icons.filled.Tune
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.hilt.lifecycle.viewmodel.compose.hiltViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import id.or.kemenag.yasintahlil.core.data.BawaanPreferensi
import id.or.kemenag.yasintahlil.core.data.Store
import id.or.kemenag.yasintahlil.core.data.Surah
import id.or.kemenag.yasintahlil.core.data.TahlilItem
import id.or.kemenag.yasintahlil.core.data.TeksBacaan
import id.or.kemenag.yasintahlil.core.data.Verse
import id.or.kemenag.yasintahlil.core.designsystem.*
import id.or.kemenag.yasintahlil.core.util.JenisBacaan
import id.or.kemenag.yasintahlil.core.util.JudulBacaan
import id.or.kemenag.yasintahlil.core.util.NamaLayar
import id.or.kemenag.yasintahlil.core.util.PesanKonten
import id.or.kemenag.yasintahlil.core.util.UkuranBacaan
import id.or.kemenag.yasintahlil.navigation.FullscreenEffect
import id.or.kemenag.yasintahlil.navigation.Routes
import kotlinx.coroutines.launch

/**
 * Tahlil lengkap, seluruh bagian mengalir bersambung — sama seperti Surat Yasin.
 *
 * Dahulu satu bagian tampil per layar dengan tombol "Sebelumnya/Berikutnya" beserta tab susunan
 * dan bilah kemajuannya. Permintaan pengguna (2026-10-15): *"tahlil tampilannya seperti yasin
 * langsung bersambung di bawahnya, bukan next prev"* — maka seluruh bagian kini menjadi satu
 * daftar gulir panjang; posisi baca dipulihkan diam-diam saat layar dibuka, tanpa mengumumkannya,
 * dan penandaannya lewat aksi tekan-lama pada kartu (bukan dilingkari tombol).
 *
 * Baris penanda "Terakhir dibaca", kolom "Bagian", dan tombol "Ke bagian" dihapus (permintaan
 * pengguna, 2026-10-17): layar cukup terbuka pada posisi baca terakhir tanpa baris pengumuman,
 * dan penandaan bagian lewat aksi pada kartunya. Kepala layar kini hanya satu baris — judul,
 * lalu ikon Atur susunan dan layar penuh di kiri ikon Info.
 *
 * Tiga susunan dipilih dari layar pilih susunan (menu Beranda Tahlil) — Yasin dan Tahlil
 * (33 bagian), Ringkas (16 bagian), dan Lengkap (32 bagian), diambil apa adanya dari sumbernya
 * (permintaan pengguna, 2026-12-12; frasa atribusi sumber dibersihkan dari aplikasi atas
 * permintaan 2026-12-13 — asal-usulnya tercatat di docs/CONTENT_SOURCES.md). Sejak permintaan
 * pengguna 2026-12-21 di web (2026-12-22 diterapkan ke Android: *"implementasikan ke android
 * app dari apa yang ada di web"*), memilih susunan hanya lewat layar pilih susunan — baris
 * chip Ringkas/Lengkap di kepala layar ini dihapus, di dalam konten tersisa layar penuh.
 * Susunan "Buku Imam" beserta Mode Imam-nya dihapus atas permintaan pengguna (2026-12-13);
 * beranda kini membuka layar pilihan susunan saat Tahlil diketuk.
 * Seluruh
 * susunan (termasuk "Susunan saya") tetap dapat dilihat dari Pengaturan dan penyusunnya lewat
 * ikon Tune. Keterangan susunan — nama susunan, catatan tradisi, sumber bacaannya —
 * tinggal di layar keterangan lewat ikon Info.
 *
 * Susunan "Yasin dan Tahlil" (bundel 2026-12-22) menyisipkan bagian `ta_yasin` setelah blok
 * tawassul — urutan yang dirujuk sumber tahlilnya. Bagian itu TIDAK dirender
 * sebagai kartu teks: resolver merangkai 83 ayat menjadi satu teks panjang (kartu raksasa;
 * keluhan pengguna web 2026-12-22: *"8 — Surat Yasin kok full ga per ayat per bingkai"*).
 * Tempatnya judul bagian + kartu per ayat (arab, latin, terjemahan) dengan ruang id yang sama
 * dengan layar Surat Yasin ("yasin:N") — favorit dan penanda terakhir dibaca dipakai bersama.
 * Murottal tidak disertakan: alur tahlil adalah majelis bacaan bersama, bukan mode belajar.
 */
@Composable
fun TahlilScreen(
    go: (String) -> Unit = {},
    vm: TahlilViewModel = hiltViewModel(),
    /** Susunan yang dipilih menu Beranda (Ringkas/Lengkap); kosong = pakai tersimpan. */
    susunanAwal: String = "",
) {
    val s by vm.state.collectAsStateWithLifecycle()
    // Terapkan pilihan menu Beranda SEKALI sebelum render pertama: dipanggil di sini (bukan
    // LaunchedEffect) supaya tidak ada satu frame pun sempat memakai susunan lama.
    if (susunanAwal.isNotBlank()) vm.pilihAwal(susunanAwal)
    val repo = rememberRepo()
    val store = rememberStore()
    // rememberSaveable: pilihan tampilan (layar penuh, panel susunan) tidak hilang saat layar
    // diputar ulang. Isian "Bagian" yang dahulu ikut dijaga di sini dihapus bersama kolomnya
    // (2026-10-17) — tidak ada lagi nomor yang diketik di layar ini.
    var fullscreen by rememberSaveable { mutableStateOf(false) }
    var susun by rememberSaveable { mutableStateOf(false) }
    val listState = rememberLazyListState()
    // Penghitung ulangan dibaca reaktif dari preferensi terpusat: menyalakannya di tab Pengaturan
    // langsung memunculkannya di sini tanpa membuka ulang layar.
    val tampilPenghitung by store.flow(Store.SHOW_COUNTER, BawaanPreferensi.TAMPIL_PENGHITUNG)
        .collectAsStateWithLifecycle(BawaanPreferensi.TAMPIL_PENGHITUNG)
    // Penanda terakhir dibaca Yasin — ruang id bersama dengan layar Surat Yasin: kartu ayat di
    // blok "Yasin dan Tahlil" dan kartu ayat di layarnya menandai tempat yang sama.
    val yasinMark by store.flow(Store.YASIN_MARK, BawaanPreferensi.PENANDA_YASIN)
        .collectAsStateWithLifecycle(BawaanPreferensi.PENANDA_YASIN)
    val scope = rememberCoroutineScope()
    FullscreenEffect(fullscreen)

    if (s.items.isEmpty()) {
        EmptyState("Konten tahlil tidak tersedia",
            PesanKonten.berkasTidakAda("susunan tahlil"))
        return
    }
    // Surat Yasin utuh — 83 ayat untuk blok susunan "Yasin dan Tahlil"; dibaca sekali per layar.
    val yasin = remember(repo) { repo.yasin }
    // Daftar tampilan: bagian tahlil tetap satu entri per bagian, tetapi `ta_yasin` dibentangkan
    // menjadi judul bagian + 83 entri ayat — tiap kartu item LazyColumn tersendiri (bukan satu
    // entri berisi 83 kartu, yang mengalahkan guliran lambatnya).
    val entri = remember(s.items, yasin) { entriTahlil(s.items, yasin) }
    // Posisi entri per indeks bagian — pembukaan layar pada penanda terakhir dibaca menggulir ke
    // entri yang benar walaupun daftar layar memuat 83 kartu ayat tambahan di tengahnya.
    val posisi = remember(entri) {
        entri.mapIndexedNotNull { j, e ->
            when (e) {
                is EntriTahlil.Bagian -> e.i to j
                is EntriTahlil.JudulYasin -> e.i to j
                is EntriTahlil.AyatYasin -> null
            }
        }.toMap()
    }
    // Bagian penanda terakhir dibaca — pengganti "bagian yang sedang dibuka" pada tampilan
    // next/prev yang lama: layar terbuka padanya dan penghitung ulangannya mengikuti bagian
    // yang ditandai ini, tanpa baris pengumuman di kepala layar.
    val cur = s.items[s.idx.coerceIn(0, s.items.size - 1)]
    val selesai = s.count >= cur.ulangi

    // Buka layar pada penanda terakhir dibaca — kelanjutan posisi baca yang dahulu diberikan
    // tombol "Berikutnya", kini tanpa baris "Terakhir dibaca" sebagai pengumumnya (2026-10-17).
    // Tanpa animasi supaya pembukaan layar tidak terasa melompat sendiri, dan cukup sekali:
    // sekali sudah, guliran pengguna tidak boleh digeser lagi.
    var sudahKePenanda by rememberSaveable { mutableStateOf(false) }
    LaunchedEffect(entri) {
        if (!sudahKePenanda && s.items.isNotEmpty()) {
            sudahKePenanda = true
            listState.scrollToItem(posisi[s.idx.coerceIn(0, s.items.size - 1)] ?: 0)
        }
    }

    Column(Modifier.fillMaxSize().padding(12.dp)) {
        if (!fullscreen) {
            Row(
                Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                // Judul layar memakai nama susunan aktif — aturan yang sama dengan layar web
                // (layar_bacaan.js): nama bundel yang sudah memuat nama layarnya (mis. "Tahlil
                // Lengkap", "Tahlil Ringkas") atau yang memuat kata "Tahlil" di mana pun —
                // "Yasin dan Tahlil" (permintaan pengguna 2026-12-29: *"Tahlil yasin dan tahlil'
                // ini salah dan harusnya hanya 'Yasin dan Tahlil' gitu saja"*) — dipakai apa
                // adanya; prefiks nama layar hanya untuk nama yang sama sekali tak menyebutnya.
                // "Susunan saya" kembali ke nama layar biasa. Nama layar hanya dari NamaLayar.
                val namaAktif = s.susunan.firstOrNull { it.id == s.susunanId }?.nama ?: ""
                val judulLayar = when {
                    s.susunanId == SusunanSaya.ID || namaAktif.isBlank() -> NamaLayar.TAHLIL
                    namaAktif.contains(NamaLayar.TAHLIL) -> namaAktif
                    else -> "${NamaLayar.TAHLIL} $namaAktif"
                }
                Text("$judulLayar — ${s.items.size} bagian",
                    style = MaterialTheme.typography.titleLarge,
                    modifier = Modifier.weight(1f))
                // Penyusun "Susunan saya": satu-satunya pengatur susunan yang memang milik
                // bacaan ini — memilih bagian dan menatanya, bukan memilih susunan jadi
                // (yang terpusat di layar pilih susunan bersama pilihan ibadah lainnya). Dahulu ia dan
                // ikon layar penuh menumpuk di baris isian "Bagian"/"Ke bagian"; kedua ikon itu
                // pindah ke kepala layar, di kiri ikon Info (permintaan pengguna, 2026-10-17),
                // sebab baris isian itu sendiri dihapus.
                IconButton(onClick = { susun = true }) {
                    Icon(Icons.Filled.Tune, contentDescription = "Atur susunan")
                }
                IconButton(onClick = { fullscreen = true }) {
                    Icon(Icons.Filled.Fullscreen, contentDescription = NamaAntarmuka.LAYAR_PENUH)
                }
                TombolInfo { go(Routes.keterangan("tahlil")) }
            }
        } else {
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                IconButton(onClick = { fullscreen = false }) {
                    Icon(Icons.Filled.FullscreenExit, contentDescription = "Keluar layar penuh")
                }
            }
        }
        // Penghitung hanya tampil bila penggunanya menyalakannya di Pengaturan. Ia menghitung
        // ulangan bagian yang ditandai terakhir dibaca — menandai bagian lain memindahkan
        // hitungannya ke sana, seperti halnya penghitung lama mengikuti bagian yang dibuka.
        if (tampilPenghitung) {
            Text(
                "Penghitung ulangan — bagian ${s.idx + 1}: ${cur.judul}",
                style = MaterialTheme.typography.labelMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
            CounterRow(s.count, cur.ulangi,
                onPlus = { vm.setCount(s.count + 1) },
                onMinus = { vm.setCount(s.count - 1) },
                onReset = { vm.setCount(0) })
            if (selesai) Text("✓ Bagian ini sudah dihitung lengkap.",
                style = MaterialTheme.typography.labelMedium,
                color = MaterialTheme.colorScheme.primary)
        }
        // Mode baca jarak jauh — "Layar penuh" — menaikkan ukuran Arab lewat aturan bersama yang
        // sama dengan layar Ghaib, Jenazah, Iqomah, Yasin, dan Dzikir. Chip "Teks besar" yang dahulu
        // ikut menaikkan ukuran dihapus (permintaan pengguna, 2026-10-16); ukuran lazimnya diatur
        // dari Pengaturan.
        val bacaJauh = fullscreen
        LazyColumn(state = listState, modifier = Modifier.fillMaxSize()) {
            itemsIndexed(entri, key = { _, e -> e.kunci }) { _, e ->
                when (e) {
                    is EntriTahlil.JudulYasin -> {
                        // Judul bagian "N — Surat Yasin" — gaya sama dengan judul bagian lain
                        // aplikasi (garis aksen zamrud), pengganti kartu teks rangkaian.
                        BagianJudul("${e.i + 1} — ${e.judul}")
                    }
                    is EntriTahlil.AyatYasin -> {
                        // Kartu ayat memakai ruang id yang sama dengan layar Surat Yasin
                        // ("yasin:N"): favorit yang dibuat di sini sama kartunya di sana, dan
                        // penanda "terakhir dibaca" menulis Store.YASIN_MARK seperti
                        // markRead di layar Surat Yasin — riwayat tidak ditulis (aturan web).
                        BacaanCard(
                            JenisBacaan.id(JenisBacaan.YASIN, e.ayat.nomor.toString()),
                            JudulBacaan.yasinAyat(e.ayat.nomor), e.ayat.arab, e.ayat.latin, e.ayat.terjemahan,
                            s.showLatin, s.showTrans, UkuranBacaan.arabBacaJauh(s.arabSize, bacaJauh),
                            showArab = s.showArab, kategori = e.kategori,
                            aksiEkstra = listOf(
                                AksiBacaan(
                                    if (yasinMark == e.ayat.nomor) "✓ Penanda terakhir dibaca"
                                    else "Tandai terakhir dibaca",
                                    Icons.Filled.BookmarkAdded,
                                ) {
                                    scope.launch {
                                        store.set(Store.YASIN_MARK, e.ayat.nomor)
                                        store.set(Store.LAST, JenisBacaan.id(JenisBacaan.YASIN, e.ayat.nomor.toString()))
                                    }
                                },
                            ),
                        )
                    }
                    is EntriTahlil.Bagian -> {
                        val it = e.item
                        // Aturan cadangan teks dari `TeksBacaan` — sama dengan layar sholat, bukan salinan
                        // `ifBlank { cur.arab }` yang dahulu diketik di sini.
                        val (arab, latin, trans) = remember(it.id) {
                            val (ra, rl, rt) = repo.resolveArabLatinTerjemah(it.rujukanFile)
                            TeksBacaan.pilih(it, ra, rl, rt)
                        }
                        BacaanCard(
                                JenisBacaan.id(JenisBacaan.TAHLIL, it.id),
                                "${e.i + 1} — ${it.judul}", arab, latin, trans,
                                s.showLatin, s.showTrans, UkuranBacaan.arabBacaJauh(s.arabSize, bacaJauh),
                                ulangi = it.ulangi, sumber = it.sumber,
                                showArab = s.showArab, kategori = it.kategori,
                                aksiEkstra = listOf(
                                    AksiBacaan(
                                        if (e.i == s.idx) "✓ Penanda terakhir dibaca" else "Tandai terakhir dibaca",
                                        Icons.Filled.BookmarkAdded,
                                    ) { vm.jumpTo(e.i) },
                                ),
                            )
                        // Daftar Arwah — data pengguna, bukan teks bundel: sumber menulis titik-titik
                        // pada tawassul arwah (tempat penyebutan nama arwah yang dituju) dan aplikasi
                        // menyediakan tempatnya; lafaz bacaan di atas tetap persis sumbernya. Panel
                        // pengingat yang sama tampil di kartu doa pahala (Ringkas memakai wirid/doa
                        // versi ringkasnya), titik di mana banyak majelis biasa menyebut nama.
                        if (it.id == "ta_tawassul_arwah") {
                            KartuDaftarArwah(s.arwah, onTambah = vm::tambahArwah, onHapus = vm::hapusArwah)
                        }
                        if ((it.id == "ta_doa_pahala" || it.id == "ta_rk_doa" || it.id == "ta_doa_ahlulqubur")
                            && s.arwah.isNotEmpty()) {
                            PanelPengingatArwah(s.arwah)
                        }
                    }
                }
            }
        }
    }

    if (susun) {
        SusunanSayaSheet(
            semua = s.semuaBagian,
            awal = s.items.map { it.id },
            ada = s.adaSusunanSaya || s.pilihan.isNotEmpty(),
            onDismiss = { susun = false },
            onSimpan = { vm.simpanSusunanSaya(it); susun = false },
            onHapus = { vm.hapusSusunanSaya(); susun = false },
        )
    }
}

/** Id bagian penanda Surat Yasin pada bundel (`tahlil_full.json`) — satu-satunya bagian yang dirender per ayat. */
private const val ID_YASIN = "ta_yasin"

/**
 * Satu entri tampilan daftar Tahlil. Bagian biasa tetap satu kartu; bagian `ta_yasin`
 * dibentangkan menjadi judul bagian + kartu ayat per ayat (keluhan pengguna web 2026-12-22:
 * teks rangkaian 83 ayat tampil sebagai satu kartu raksasa, bukan per ayat per bingkai).
 */
private sealed interface EntriTahlil {
    /** Kunci item LazyColumn — unik dan stabil di seluruh daftar tampilan. */
    val kunci: String

    /** Bagian tahlil biasa — [i] indeksnya di daftar bagian susunan. */
    data class Bagian(val i: Int, val item: TahlilItem) : EntriTahlil {
        override val kunci get() = item.id
    }

    /** Judul bagian Surat Yasin ("8 — Surat Yasin") sebelum kartu-kartu ayatnya. */
    data class JudulYasin(val i: Int, val judul: String) : EntriTahlil {
        override val kunci get() = ID_YASIN
    }

    /** Satu ayat Yasin — ruang id kartu ("yasin:N") sama dengan layar Surat Yasin. */
    data class AyatYasin(val ayat: Verse, val kategori: String) : EntriTahlil {
        override val kunci get() = JenisBacaan.id(JenisBacaan.YASIN, ayat.nomor.toString())
    }
}

/** Bentangkan daftar bagian susunan menjadi daftar tampilan — `ta_yasin` jadi judul + 83 ayat. */
private fun entriTahlil(items: List<TahlilItem>, yasin: Surah): List<EntriTahlil> = buildList {
    items.forEachIndexed { i, it ->
        if (it.id == ID_YASIN) {
            add(EntriTahlil.JudulYasin(i, it.judul))
            yasin.verses.forEach { v -> add(EntriTahlil.AyatYasin(v, yasin.kategori)) }
        } else {
            add(EntriTahlil.Bagian(i, it))
        }
    }
}

/**
 * Penyusun "Susunan saya" (`plan.txt`: *"Sediakan susunan bacaan yang dapat dikonfigurasi"*):
 * pengguna memilih bagian mana yang ikut dibaca dan mengatur urutannya. Yang berubah hanya
 * pilihan dan urutan — teks tiap bagian tetap dibaca dari berkas sumbernya beserta atribusinya,
 * sehingga tidak ada teks keagamaan yang disusun ulang di sini.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun SusunanSayaSheet(
    semua: List<TahlilItem>,
    awal: List<String>,
    ada: Boolean,
    onDismiss: () -> Unit,
    onSimpan: (List<String>) -> Unit,
    onHapus: () -> Unit,
) {
    var kerja by remember(awal) { mutableStateOf(awal) }
    val byId = remember(semua) { semua.associateBy { it.id } }
    val terpilih = kerja.mapNotNull { byId[it] }
    val belum = semua.filterNot { kerja.contains(it.id) }

    fun tukar(i: Int, j: Int) {
        if (i in kerja.indices && j in kerja.indices) {
            kerja = kerja.toMutableList().also { it[i] = kerja[j]; it[j] = kerja[i] }
        }
    }

    ModalBottomSheet(onDismissRequest = onDismiss, sheetState = rememberModalBottomSheetState()) {
        Column(Modifier.fillMaxWidth().padding(start = 20.dp, end = 20.dp, bottom = 28.dp)) {
            Text(SusunanSaya.NAMA, style = MaterialTheme.typography.titleMedium)
            Text("Pilih bagian yang dibaca lalu atur urutannya. Teks tiap bagian tetap diambil dari " +
                    "sumbernya; susunan ini buatan Anda sendiri, bukan klaim satu-satunya susunan " +
                    "yang benar dan bukan pula susunan suatu tradisi.",
                style = MaterialTheme.typography.labelSmall)
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(top = 8.dp)) {
                Button(onClick = { onSimpan(kerja) }, enabled = kerja.isNotEmpty()) { Text("Simpan susunan") }
                if (ada) OutlinedButton(onClick = onHapus) { Text("Kembalikan ke susunan lazim") }
            }
            if (kerja.isEmpty()) {
                Text("Belum ada bagian dipilih — tambahkan dari daftar di bawah.",
                    style = MaterialTheme.typography.labelMedium, modifier = Modifier.padding(top = 8.dp))
            }
            LazyColumn(Modifier.fillMaxWidth().heightIn(max = 380.dp).padding(top = 8.dp)) {
                itemsIndexed(terpilih) { i, it ->
                    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                        Text("${i + 1}. ${it.judul}", modifier = Modifier.weight(1f))
                        TextButton(onClick = { tukar(i, i - 1) }, enabled = i > 0) { Text("▲") }
                        TextButton(onClick = { tukar(i, i + 1) }, enabled = i < terpilih.size - 1) { Text("▼") }
                        TextButton(onClick = { kerja = kerja - it.id }) { Text("Buang") }
                    }
                }
                if (belum.isNotEmpty()) {
                    item {
                        Text("Belum dipakai:", style = MaterialTheme.typography.titleSmall,
                            modifier = Modifier.padding(top = 8.dp))
                    }
                    itemsIndexed(belum) { _, it ->
                        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                            Text(it.judul, modifier = Modifier.weight(1f))
                            TextButton(onClick = { kerja = kerja + it.id }) { Text("Tambah") }
                        }
                    }
                }
            }
        }
    }
}
