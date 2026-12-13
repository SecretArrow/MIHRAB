package id.or.kemenag.yasintahlil.core.util

/**
 * Logika tombol Tasbih melayang (permintaan pengguna, 2026-12-13): *"tambah fitur tasbih
 * tombol yang muncul … untuk bacaan yang dibaca 7x 11x 100x … tombol ini selalu muncul dan
 * mengambang di tiap ada … angka berapapun x dan jika di tap/klik akan nilainya bertambah
 * dari 1 sampai angka tersebut tercapai dan jika di tap hold lebih 3 detik maka reset dari
 * 0, jika di tap hold lebih 5 detik maka tombol tersebut menghilang"*.
 *
 * Kelas ini murni (tanpa Android) agar dapat diuji di JVM — `TasbihMelayangTest`.
 * Angka waktu dibuat fungsi `waktu` agar pengujian bisa menggeser "detik berjalan".
 */
object TasbihMelayang {

    /** Batas tekan-tahan (detik) yang memicu reset hitungan ke 0. */
    const val BATAS_RESET = 3f

    /** Batas tekan-tahan (detik) yang memicu tombol menghilang ( disembunyikan ) —
     *  lebih lama daripada reset supaya niat reset tidak tak sempat terlihat. */
    const val BATAS_HILANG = 5f

    /** Keadaan tombol untuk satu bacaan: hitungan berjalan + apakah masih tampil. */
    data class Keadaan(val hitung: Int = 0, val tampil: Boolean = true) {
        /** Hitungan lengkap: sama dengan target ulangan bacaannya. */
        fun selesai(target: Int): Boolean = hitung >= target
    }

    /** Ketukan: hitungan naik satu, berhenti di target — tidak melewati. */
    fun ketuk(k: Keadaan, target: Int): Keadaan =
        if (!k.tampil || k.selesai(target)) k
        else k.copy(hitung = k.hitung + 1)

    /**
     * Pelepasan setelah menekan-tahan [detik] detik:
     * - lebih dari [BATAS_HILANG]: tombol menghilang (`tampil=false`); hitungan dibekukan.
     * - lebih dari [BATAS_RESET] (tapi belum sampai hilang): reset hitungan ke 0.
     * - kurang dari itu: ketukan biasa (naik satu).
     *
     * Perilaku berjenjang ini mengikuti urutan permintaan: tahan 3 detik → reset;
     * tahan lebih lama (5 detik) → hilang.
     */
    fun lepasDitahan(k: Keadaan, target: Int, detik: Float): Keadaan =
        when {
            detik >= BATAS_HILANG -> k.copy(tampil = false)
            detik >= BATAS_RESET -> k.copy(hitung = 0)
            else -> ketuk(k, target)
        }
}
