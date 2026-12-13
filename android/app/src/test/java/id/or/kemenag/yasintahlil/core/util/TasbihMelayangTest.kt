package id.or.kemenag.yasintahlil.core.util

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

/**
 * Penjaga logika tombol Tasbih melayang ([TasbihMelayang]) — permintaan pengguna, 2026-12-13:
 * *"jika di tap/klik akan nilainya bertambah dari 1 sampai angka tersebut tercapai dan jika
 * di tap hold lebih 3 detik maka reset dari 0, jika di tap hold lebih 5detik maka tombol
 * tersebut menghilang"*.
 *
 * Logika dipisah dari Compose justru supaya bisa diuji di sini: ambang 3/5 detik, jenuh di
 * target, dan keadaan "hilang" adalah perjanjian tiga pihak (tombol di UiKit, preferensi di
 * Pengaturan, persistensi nol) yang dipecahkan bila salah satu mengubah perilakunya diam-diam.
 */
class TasbihMelayangTest {

    @Test
    fun ambangResetTigaDetikDanHilangLimaDetik() {
        // Angka persis dari permintaan: 3 dtk reset, 5 dtk hilang. Mengubahnya harus sadar.
        assertEquals(3f, TasbihMelayang.BATAS_RESET)
        assertEquals(5f, TasbihMelayang.BATAS_HILANG)
    }

    @Test
    fun ketukanBertambahSampaiTargetLaluJenuh() {
        var k = TasbihMelayang.Keadaan()
        repeat(7) { k = TasbihMelayang.ketuk(k, 7) }
        // "bertambah dari 1 sampai angka tersebut tercapai" — tepat di angka itu, tidak lewat:
        // ketukan ke-8 pada target 7 tetap 7 (jenuh), bukan 8.
        assertEquals(7, k.hitung)
        assertEquals(7, TasbihMelayang.ketuk(k, 7).hitung)
        assertTrue(k.selesai(7))
    }

    @Test
    fun ketukanPadaTombolHilangDitiadakan() {
        // Setelah hilang (tahan 5 dtk), ketukan tak lagi berlaku — tombolnya memang tak tampak.
        val hilang = TasbihMelayang.Keadaan(hitung = 3, tampil = false)
        assertEquals(hilang, TasbihMelayang.ketuk(hilang, 7))
    }

    @Test
    fun lepasSebelumTigaDetikBerlakuSebagaiKetukan() {
        val k = TasbihMelayang.Keadaan(hitung = 2)
        // 0.4 dtk = ketukan biasa, bukan reset: pengguna cepat mengetuk.
        assertEquals(3, TasbihMelayang.lepasDitahan(k, 7, 0.4f).hitung)
    }

    @Test
    fun lepasSetelahTigaDetikMeresetKeNol() {
        val k = TasbihMelayang.Keadaan(hitung = 6)
        val hasil = TasbihMelayang.lepasDitahan(k, 7, 3.2f)
        // "reset dari 0" — hitungan nol, tombol tetap tampil untuk dihitung ulang.
        assertEquals(0, hasil.hitung)
        assertTrue(hasil.tampil)
    }

    @Test
    fun lepasSetelahLimaDetikMenghilangkanTombol() {
        val k = TasbihMelayang.Keadaan(hitung = 6)
        val hasil = TasbihMelayang.lepasDitahan(k, 7, 5.1f)
        // "tombol tersebut menghilang" — tampil=false; hitungan dibekukan apa adanya.
        assertFalse(hasil.tampil)
        assertEquals(6, hasil.hitung)
    }

    @Test
    fun batasTepatTigaDanLimaDetik() {
        // 3.0 dtk persis = reset (>= dipilih agar 3 detik penuh terhitung); 5.0 = hilang.
        assertEquals(0, TasbihMelayang.lepasDitahan(TasbihMelayang.Keadaan(4), 7, 3.0f).hitung)
        assertFalse(TasbihMelayang.lepasDitahan(TasbihMelayang.Keadaan(4), 7, 5.0f).tampil)
    }
}
