package id.or.kemenag.yasintahlil.navigation

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue

/**
 * Keadaan lintas-layar yang dibawa **hasil** sebuah layar kendali kembali ke layar pembukanya.
 *
 * Layar kendali ("Ke ayat", "Mode layar penuh") adalah halaman tersendiri pada NavHost — bukan
 * dialog (permintaan pengguna 2026-12-31: semua interaksi membuka layar, tanpa popup). Hasilnya
 * tidak dapat dikirim lewat argumen rute karena penerimanya adalah layar yang ada **di bawahnya**
 * di tumpukan; karena itu hasilnya diletakkan di sini, dan layar pembukanya membaca kembali
 * begitu muncul lagi. Polanya sama dengan `pendingRoute` di `AppNav`: keadaan kecil yang
 * dikonsumsi sekali lalu dikosongkan.
 *
 * Bila proses aplikasi mati selagi layar kendali terbuka, isi holder lenyap — layar kendali
 * memvalidasi masukannya sendiri (rentang angka dari argumen rute) dan kehilangan hasil
 * sekali jalan itu murah; tidak ada yang merusak layar pembukanya.
 */

/** Hasil layar "Ke ayat": nomor ayat yang dipilih pengguna, dikonsumsi layar Surat Yasin. */
object KeadaanYasin {
    /** Ayat yang diminta lompat; `null` berarti tidak ada permintaan. Dikosongkan setelah dibaca. */
    var lompatAyat: Int? by mutableStateOf(null)
}

/**
 * Hasil layar "Mode layar penuh": pasangan tujuan → nilai yang diinginkan pengguna.
 *
 * Kunci [Tujuan] menamai layar penerimanya. Layar lain yang menerima permintaan dengan kunci
 * yang berbeda mengabaikannya — satu holder untuk semua layar bacaan, alih-alih delapan holder
 * kembar yang dapat menyimpang.
 */
object KeadaanLayarPenuh {
    /** Kunci tujuan: satu layar bacaan satu kunci. */
    const val YASIN = "yasin"
    const val TAHLIL = "tahlil"
    const val DZIKIR_GRUP = "dzikir_grup"
    const val DZIKIR_BACAAN = "dzikir_bacaan"
    const val GHAIB = "ghaib"
    const val JENAZAH = "jenazah"
    const val IQOMAH = "iqomah"
    const val KIBLAT = "kiblat"

    /** Permintaan terakhir: kunci tujuan + nilai layar penuh yang diminta, atau `null`. */
    var permintaan: Pair<String, Boolean>? by mutableStateOf(null)
}
