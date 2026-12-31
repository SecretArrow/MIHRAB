package id.or.kemenag.yasintahlil.navigation

object Routes {
    const val HOME = "home"
    const val IBADAH = "ibadah"
    const val ALAT = "alat"
    const val SETTINGS = "settings"
    const val YASIN = "yasin"
    const val TAHLIL = "tahlil"
    /**
     * Layar pilihan susunan Tahlil — tujuan ketukan ubin Tahlil di Beranda (permintaan
     * pengguna 2026-12-13: *"setelah tahlil di klik maka muncul menu Ringkas, Lengkap"*;
     * semula dialog popup, menjadi layar sendiri atas permintaan lanjutan hari yang sama:
     * tanpa popup, opsi banyak ditampilkan sebagai kisi ubin seperti Aksi cepat).
     */
    const val TAHLIL_PILIH = "tahlil/pilih"
    /**
     * Rute layar Tahlil dengan susunan terpilih, mis. `tahlil/ta_ringkas` — tujuan opsi
     * Ringkas/Lengkap di layar pilihan (permintaan pengguna, 2026-12-13). Id kosong/null
     * tetap memakai susunan tersimpan; nilai yang tak dikenal bundel jatuh ke susunan
     * pertama oleh `PreferensiSusunan.idAktif`.
     */
    fun tahlil(susunan: String): String = if (susunan.isBlank()) TAHLIL else "$TAHLIL/$susunan"
    const val SHOLAT = "sholat"
    const val SHOLAT_DETAIL = "sholat_detail"

    /**
     * Menu Wudhu & Tayamum — sejak permintaan pengguna (2026-12-31: *"di buatkan submenu
     * didalamnya dan di pisah masing2 kontent"*) rute ini membuka **menu dua baris**, bukan lagi
     * satu layar panjang: [WUDHU_CARA] dan [TAYAMUM] berisi kontennya masing-masing. Rute induknya
     * tetap `sholat/wudhu` agar ketukan notifikasi/favorit lama tetap mendarat di pintu yang benar.
     */
    const val WUDHU = "sholat/wudhu"
    const val WUDHU_CARA = "sholat/wudhu/cara"
    const val TAYAMUM = "sholat/wudhu/tayamum"
    const val GHAIB = "sholat/ghaib"
    const val JENAZAH = "sholat/jenazah"
    const val ADZAN = "adzan"
    /**
     * Tiga layar bacaan seputar adzan (2026-10-16): menjawab adzan (dahulu dijuluki "doa
     * sebelum adzan", dibetulkan 2026-12-31), lafaz adzannya, dan doa setelah adzan. Rute
     * [DOA_SETELAH_ADZAN] meneruskan peran rute lama `adzan/doa` sebagai tujuan ketukan notifikasi
     * pengingat doa setelah adzan.
     */
    const val DOA_SEBELUM_ADZAN = "adzan/doa_sebelum"
    const val LAFAZ_ADZAN = "adzan/lafaz"
    const val DOA_SETELAH_ADZAN = "adzan/doa_sesudah"
    const val IQOMAH = "iqomah"
    const val KIBLAT = "kiblat"
    const val JADWAL = "jadwal"
    const val DZIKIR = "dzikir"

    // ---- Layar kendali (dibuka dari kepala layar konten; permintaan pengguna 2026-12-31) --------
    //
    // Interaksi tambahan membuka **layar khusus**, bukan dialog/popup — dengan SATU pengecualian
    // yang diminta eksplisit pengguna (revisi 2026-12-31: *"'Ke ayat' ini buatkan icon saja samping
    // kiri ⓘ nanti kalau di klik tampilkan dialog input no ayat yang dituju"*): isian nomor ayat
    // Surat Yasin berupa dialog langsung di layar Yasin itu sendiri, sehingga tak ada lagi rute
    // atau holder lompatannya. Layar-layar di bawah butuh konteks layar pembukanya (argumen rute
    // atau layar penerima hasilnya), karena itu sengaja **bukan** anggota [LANGSUNG] — ketukan
    // notifikasi tidak pernah dituju ke sana.

    /**
     * Layar "Mode layar penuh" untuk semua layar bacaan: saklar + penjelasan efeknya.
     * Hasilnya dibawa [id.or.kemenag.yasintahlil.navigation.KeadaanLayarPenuh] kembali ke layar
     * pembukanya; kuncinya membedakan penerima (lihat konstanta `KeadaanLayarPenuh.*`).
     */
    const val LAYAR_PENUH_HALAMAN = "bacaan/layar_penuh"

    /** Rute layar mode layar penuh untuk tujuan [tujuan] dengan keadaan awal [aktif]. */
    fun layarPenuh(tujuan: String, aktif: Boolean): String =
        "$LAYAR_PENUH_HALAMAN/$tujuan/${if (aktif) 1 else 0}"

    /** Layar pilihan mazhab panduan ibadah — defaultnya dibaca dari Settings (Store.MADHAB). */
    const val MAZHAB = "sholat/mazhab"

    /** Layar syarat & persiapan sholat — rumah materi "Sebelum sholat" di keterangan rincian. */
    const val SYARAT_SHOLAT = "sholat/syarat"

    /** Layar penyusun "Susunan saya" Tahlil — pengganti bottom sheet-nya. */
    const val SUSUNAN_SAYA = "tahlil/susunan"

    /** Layar isian target kustom Tasbih — pengganti dialog "Target lainnya"-nya. */
    const val TASBIH_TARGET = "tasbih/target"

    /** Layar isian catatan almarhum baru — pengganti dialog tambahnya. */
    const val ALMARHUM_TAMBAH = "almarhum/tambah"

    /** Layar ubah nama jenis suara adzan. Argumen: URI berkas yang namanya diubah (ter-encode). */
    const val UBAH_NAMA_SUARA = "adzan/ubah_nama"

    /** Rute ubah nama suara untuk URI [uri] — URI memuat `://`, jadi wajib di-encode. */
    fun ubahNamaSuara(uri: String): String = "$UBAH_NAMA_SUARA/${android.net.Uri.encode(uri)}"

    const val SEARCH = "search"
    const val FAVORIT = "favorit"
    const val KONTEN_UPDATE = "settings/konten"
    const val TENTANG = "settings/tentang"
    /** Layar Sumber Konten — satu-satunya tempat atribusi sumber bacaan dikumpulkan. */
    const val SUMBER = "settings/sumber"

    // ---- Fitur amalan & referensi (v1.10.0) ------------------------------------------------------

    const val TASBIH = "tasbih"
    /**
     * Dua layar pendamping Tasbih: riwayat 7 hari dan keterangan perilakunya (getar, putaran,
     * reset harian). Keduanya sengaja **bukan** anggota [LANGSUNG] — keduanya bermakna bersama
     * layar Tasbih, dan ketukan notifikasi tidak pernah dimaksudkan mendarat di sana.
     */
    const val TASBIH_RIWAYAT = "tasbih/riwayat"
    const val TASBIH_INFO = "tasbih/info"
    const val ASMAUL = "asmaul"
    const val ZAKAT = "zakat"
    const val KALENDER = "kalender"
    const val KHATAMAN = "khataman"
    const val ALMARHUM = "almarhum"

    /** Layar pengantar sekali di awal; sengaja bukan anggota [LANGSUNG] — tidak pernah dituju notifikasi. */
    const val ONBOARDING = "onboarding"

    /**
     * Layar keterangan (activity terpisah) — keterangan panjang yang dahulu menumpuk di badan
     * layar konten kini tinggal di sini, dibuka lewat ikon Info kecil.
     *
     * Sengaja **bukan** anggota [LANGSUNG]: layar ini hanya bermakna bersama layar asalnya, dan
     * ketukan notifikasi tidak pernah dimaksudkan membukanya tanpa konteks.
     */
    const val KETERANGAN = "keterangan"

    /** Rute layar keterangan untuk satu layar asal, mis. `keterangan/tahlil`. */
    fun keterangan(asal: String): String = "$KETERANGAN/$asal"

    /**
     * Rute layar satu kelompok dzikir, mis. `dzikir/pagi_petang`.
     *
     * Menu Dzikir & Doa ([DZIKIR]) kini berupa deretan kelompok — sama bentuknya dengan menu
     * Ibadah — dan tiap kelompok membuka daftar nama doanya ([dzikirBacaan] membuka isi satu
     * doa). Id kelompoknya selalu datang dari bundel konten; rutenya disusun di satu tempat ini
     * supaya pemetaan "Buka" (RuteKonten) dan indeks Pencarian tidak dapat mengejanya berbeda.
     */
    fun dzikirGrup(id: String): String = "$DZIKIR/$id"

    /**
     * Rute layar isi satu doa, mis. `dzikir/harian/doa_keluar_wc`.
     *
     * Permintaan pengguna (2026-12-28): *"doa setiap aksi … ditampilkan masing-masing sub menu …
     * nama doanya > konten doa"* — kelompok kini submenu nama doa, dan tiap nama membuka layar
     * rinci ini. Kuncinya id entri bundel; bundel lama yang belum ber-id dicadangkan dengan
     * judul yang **harus di-encode** ([android.net.Uri.encode]) karena judul boleh memuat spasi
     * dan tanda baca — dua segmen rute tidak boleh terpecah oleh isinya.
     */
    fun dzikirBacaan(grup: String, kunci: String): String = "$DZIKIR/$grup/$kunci"

    /**
     * Rute yang boleh dituju langsung dari luar layar (mis. ketukan notifikasi pengingat).
     *
     * [SHOLAT_DETAIL] sengaja tidak ada di sini: rutenya butuh argumen `{id}`, sehingga membuka
     * `"sholat_detail"` tanpa id akan gagal. Notifikasi yang menyebut rute di luar daftar ini
     * diabaikan (aplikasi tetap terbuka di beranda) alih-alih membuat aplikasi berhenti.
     */
    val LANGSUNG: Set<String> = setOf(
        HOME, IBADAH, ALAT, SETTINGS, YASIN, TAHLIL, SHOLAT, WUDHU, GHAIB, JENAZAH,
        ADZAN, DOA_SEBELUM_ADZAN, LAFAZ_ADZAN, DOA_SETELAH_ADZAN, IQOMAH, KIBLAT, JADWAL,
        DZIKIR, SEARCH, FAVORIT, KONTEN_UPDATE, TENTANG, TASBIH, ASMAUL, ZAKAT, KALENDER,
        KHATAMAN, ALMARHUM,
    )
}
