/* MIHRAB Web — data: preferensi bersama + data pengguna + loader konten.
 *
 * Preferensi yang bersifat "jadwal/aplikasi" (mirror kunci DataStore Android — Store.kt)
 * disimpan di satu objek localStorage `mihrab_store`; preferensi TAMPILAN bacaan tetap di
 * `PENGATURAN` (pengaturan.js) seperti sebelumnya — dua-duanya data pengguna peramban, bukan
 * teks bundel. Data pengguna ala Room (favorit, bookmark, riwayat, progres, almarhum,
 * kegiatan, tasbih) masing-masing satu kunci localStorage JSON.
 * Loader konten membaca web/content/ (salinan bundel Android dari tools/sinkron_web.py) dan
 * menghormati overlay "Pembaruan konten" di localStorage bila pengguna memasang bundel sendiri.
 */
"use strict";

/* ═══ Store — preferensi jadwal/aplikasi (mirror Store.kt) ═══════════════════════════════ */

const Simpanan = {
  KUNCI: "mihrab_store",
  BAWAAN: {
    // Jadwal & lokasi (JadwalHariIni default)
    city: "Jakarta", lat: -6.2, lon: 106.8, useGps: false, jadwalIkut: false,
    metode: "kemenag", asar: "syafii", tz: "", corr: "0,0,0,0,0,0",
    // Pengingat (opt-in, BawaanPreferensi)
    adzanOn: "true,true,true,true,true", adzanPreMin: 5, doaAdzanPengingat: false,
    iqomahOn: false, iqomahMenit: 10, imsakOn: false, imsakMin: 10,
    // Alat & beranda
    kompasSatuan: "derajat", kompasTampil: "kompas", infoCard: true, hijriCorr: 0,
    madhab: "syafii",
    // Tasbih (UmpanBalikTasbih bawaan getar)
    umbalTasbih: "getar", volBeep: 0.8, tasbihPosX: 0.5, tasbihPosY: 0.15,
    // Keadaan
    last: "", onboardingSelesai: false,
  },
  _cache: null,
  _pendengar: [],
  semua() {
    if (this._cache === null) {
      try { this._cache = Object.assign({}, this.BAWAAN, JSON.parse(localStorage.getItem(this.KUNCI) || "{}")); }
      catch { this._cache = Object.assign({}, this.BAWAAN); }
    }
    return this._cache;
  },
  get(kunci) { return this.semua()[kunci]; },
  set(kunci, nilai) {
    this._cache[kunci] = nilai;
    try { localStorage.setItem(this.KUNCI, JSON.stringify(this._cache)); } catch { /* penuh */ }
    this._pendengar.forEach((f) => f(kunci, nilai));
  },
  saatBerubah(f) { this._pendengar.push(f); },
};

/* ═══ Data pengguna ala Room ═════════════════════════════════════════════════════════════ */

const DataPengguna = {
  /** Koleksi tersimpan: favorit/bookmark (peta id→{judul,refId,kind,createdAt}), riwayat
   *  (array terurut), progres (peta id→{nilai,updatedAt}), almarhum, kegiatan, tasbih (peta iso). */
  KUNCI: { favorit: "mihrab_favorit", bookmark: "mihrab_bookmark", riwayat: "mihrab_riwayat",
    progres: "mihrab_progres", almarhum: "mihrab_almarhum", kegiatan: "mihrab_kegiatan",
    tasbih: "mihrab_tasbih" },
  MAKS_RIWAYAT: 60,
  _baca(nama, bawaan) {
    try { return JSON.parse(localStorage.getItem(nama) || bawaan); }
    catch { return JSON.parse(bawaan); }
  },
  _tulis(nama, nilai) {
    try { localStorage.setItem(nama, JSON.stringify(nilai)); } catch { /* penuh */ }
  },

  // --- Favorit & bookmark (peta "kind:refId" → {judul}) -------------------------------------
  favoritSemua() { return this._baca(this.KUNCI.favorit, "{}"); },
  bookmarkSemua() { return this._baca(this.KUNCI.bookmark, "{}"); },
  adalahFavorit(id) { return !!this.favoritSemua()[id]; },
  adalahBookmark(id) { return !!this.bookmarkSemua()[id]; },
  toggleFavorit(id, judul) {
    const peta = this.favoritSemua();
    if (peta[id]) delete peta[id]; else peta[id] = { judul, createdAt: Date.now() };
    this._tulis(this.KUNCI.favorit, peta);
    return !!peta[id];
  },
  toggleBookmark(id, judul) {
    const peta = this.bookmarkSemua();
    if (peta[id]) delete peta[id]; else peta[id] = { judul, createdAt: Date.now() };
    this._tulis(this.KUNCI.bookmark, peta);
    return !!peta[id];
  },

  // --- Riwayat (pushHistory: dedup per id, terbaru di depan, batas BatasRiwayat) -------------
  riwayatSemua() { return this._baca(this.KUNCI.riwayat, "[]"); },
  pushRiwayat(id, judul) {
    let daftar = this.riwayatSemua().filter((x) => x.id !== id);
    daftar.unshift({ id, judul, openedAt: Date.now() });
    daftar = daftar.slice(0, this.MAKS_RIWAYAT);
    this._tulis(this.KUNCI.riwayat, daftar);
  },
  bersihkanRiwayat() { this._tulis(this.KUNCI.riwayat, []); },

  // --- Progres "tandai selesai" (peta id → nilai) -------------------------------------------
  progresSemua() { return this._baca(this.KUNCI.progres, "{}"); },
  setProgres(id, nilai) {
    const peta = this.progresSemua();
    peta[id] = { nilai, updatedAt: Date.now() };
    this._tulis(this.KUNCI.progres, peta);
  },
  nilaiProgres(id) { const p = this.progresSemua()[id]; return p ? p.nilai : 0; },

  // --- Almarhum (Room almarhum) --------------------------------------------------------------
  almarhumSemua() { return this._baca(this.KUNCI.almarhum, "[]"); },
  tambahAlmarhum({ nama, tanggalWafat, catatan }) {
    const daftar = this.almarhumSemua();
    daftar.push({ id: `am_${Date.now()}`, nama, tanggalWafat, catatan: catatan || "" });
    this._tulis(this.KUNCI.almarhum, daftar);
  },
  hapusAlmarhum(id) {
    this._tulis(this.KUNCI.almarhum, this.almarhumSemua().filter((a) => a.id !== id));
  },

  // --- Kegiatan (streak khataman + buka layar) ----------------------------------------------
  kegiatanSemua() { return this._baca(this.KUNCI.kegiatan, "[]"); },
  pushKegiatan(jenis, iso = FormatWaktu.iso(new Date())) {
    const daftar = this.kegiatanSemua();
    if (!daftar.some((k) => k.tanggal === iso && k.jenis === jenis)) {
      daftar.push({ tanggal: iso, jenis });
      this._tulis(this.KUNCI.kegiatan, daftar);
    }
  },
  hapusKegiatan(jenis, iso) {
    this._tulis(this.KUNCI.kegiatan,
      this.kegiatanSemua().filter((k) => !(k.jenis === jenis && k.tanggal === iso)));
  },

  // --- Tasbih digital (peta tanggal iso → {hitung, target}) ---------------------------------
  tasbihSemua() { return this._baca(this.KUNCI.tasbih, "{}"); },
  tasbih(iso) {
    const peta = this.tasbihSemua();
    return peta[iso] || { hitung: 0, target: 33 };
  },
  setTasbih(iso, hitung, target) {
    const peta = this.tasbihSemua();
    peta[iso] = { hitung, target, updatedAt: Date.now() };
    this._tulis(this.KUNCI.tasbih, peta);
  },
  kosongkanTasbih() { this._tulis(this.KUNCI.tasbih, {}); },

  /** Hapus bagian data lokal (Pengaturan → Data lokal). */
  hapusKoleksi(nama) {
    if (nama in this.KUNCI) this._tulis(this.KUNCI[nama], nama === "riwayat" ? [] :
      nama === "kegiatan" ? [] : nama === "almarhum" ? [] : nama === "tasbih" ? "{}" : "{}");
  },
};

/* ═══ RuteKonten — pemetaan kind → layar (RuteKonten.kt) ══════════════════════════════════ */

const RuteKonten = {
  TIDAK_DIKENAL: "Layar tujuan tidak dikenal",
  /** kind (sebelum ":") → rute web; id kelompok dzikir dikenali dari bundel. */
  rute(kind, grupDzikir) {
    const peta = {
      yasin: "yasin", tahlil: "tahlil", dzikir: "dzikir",
      doa: "adzan-doasesudah", iqomah: "iqomah", adzan: "adzan-lafaz",
      bacaan: "sholat", niat: "sholat", langkah: "sholat",
      ghaib: "sholat-ghaib", jenazah: "sholat-jenazah", search: "search",
    };
    if (peta[kind]) return peta[kind];
    if (grupDzikir && grupDzikir.has(kind)) return `dzikir/${kind}`;
    return null;
  },
  namaTujuan(kind, grupDzikir) {
    const peta = {
      yasin: "Surat Yasin", tahlil: "Tahlil", dzikir: "Dzikir & Doa",
      doa: "Doa setelah adzan", iqomah: "Iqomah", adzan: "Adzan",
      bacaan: "Sholat", niat: "Sholat", langkah: "Sholat",
      ghaib: "Sholat Ghaib", jenazah: "Sholat Jenazah", search: "Pencarian",
    };
    if (peta[kind]) return peta[kind];
    return null;
  },
  /** Tujuan dari penanda terakhir dibaca "kind:ref". */
  tujuanTerakhir(last, grupDzikir) {
    if (!last) return null;
    const kind = last.split(":", 1)[0];
    const rute = this.rute(kind, grupDzikir);
    if (!rute) return null;
    return { rute, nama: this.namaTujuan(kind, grupDzikir) || this.TIDAK_DIKENAL };
  },
};

/* ═══ Loader konten — web/content/ ≡ bundel Android (+ overlay Pembaruan konten) ══════════ */

const Konten = {
  _cache: new Map(),
  _grupDzikir: null,
  KUNCI_BUNDEL: "mihrab_bundel",
  /** Baca berkas konten; overlay bundel pengguna (Pembaruan konten) diutamakan. */
  async baca(nama) {
    const overlay = this.overlay();
    if (overlay && overlay.files && overlay.files[nama] !== undefined) {
      return overlay.files[nama];
    }
    if (this._cache.has(nama)) return this._cache.get(nama);
    const r = await fetch(`content/${nama}`);
    if (!r.ok) throw new Error(`HTTP ${r.status} — ${nama}`);
    const dok = await r.json();
    this._cache.set(nama, dok);
    return dok;
  },
  /** Bundel pilihan pengguna yang dipasang lewat layar "Pembaruan konten". */
  overlay() {
    try { return JSON.parse(localStorage.getItem(this.KUNCI_BUNDEL) || "null"); }
    catch { return null; }
  },
  pasangOverlay(meta, files) {
    localStorage.setItem(this.KUNCI_BUNDEL, JSON.stringify({ meta, files, dipasang: Date.now() }));
    this._cache.clear();
  },
  lepasOverlay() {
    localStorage.removeItem(this.KUNCI_BUNDEL);
    this._cache.clear();
  },
  async grupDzikir() {
    if (this._grupDzikir) return this._grupDzikir;
    try {
      const d = await this.baca("dzikir.json");
      this._grupDzikir = new Set((d.kelompok || []).map((k) => k.id));
    } catch { this._grupDzikir = new Set(); }
    return this._grupDzikir;
  },
};
