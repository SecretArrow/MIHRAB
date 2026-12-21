/* MIHRAB Web — utilitas murni: port satu-satu dari util Kotlin aplikasi Android
 * (core/util/PrayerCalc, JadwalHariIni, HijriCalc, KalenderJawa, QiblaCalc, PuasaSunnah,
 * InfoHarian, Pencarian, FormatWaktu, TampilanKompas, UmpanBalikTasbih, feature/almarhum/
 * AlmarhumHitung, feature/khataman/RangkaianHari, feature/zakat/ZakatHitung, feature/tasbih/
 * TasbihHarian). Semua rumus dibaca ulang dari berkas Kotlin-nya — angka dan aturan dipertahankan
 * persis supaya hasil web sama dengan aplikasi Android (permintaan pengguna, 2026-12-13).
 * Tanpa DOM — dapat diuji lewat Node.
 */
"use strict";

/* ═══ FormatWaktu ═════════════════════════════════════════════════════════════════════════ */

const BULAN_INDO = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const BULAN_PENDEK = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

const FormatWaktu = {
  /** "HH:mm" dari menit-hari. */
  jamMenit(m) {
    const mm = ((m % 1440) + 1440) % 1440;
    return String(Math.trunc(mm / 60)).padStart(2, "0") + ":" + String(mm % 60).padStart(2, "0");
  },
  /** "N jam M mnt" — <1 mnt → "kurang dari 1 mnt" (FormatWaktu.durasiJamMenit). */
  durasiJamMenit(menit) {
    if (menit < 1) return "kurang dari 1 mnt";
    const jam = Math.floor(menit / 60);
    const mnt = menit % 60;
    if (jam === 0) return `${mnt} mnt`;
    if (mnt === 0) return `${jam} jam`;
    return `${jam} jam ${mnt} mnt`;
  },
  /** "mm:ss" — durasi timer iqomah. */
  menitDetik(sisaDetik) {
    const m = Math.floor(Math.max(0, sisaDetik) / 60);
    const d = Math.max(0, sisaDetik) % 60;
    return String(m).padStart(2, "0") + ":" + String(d).padStart(2, "0");
  },
  /** "17 Agustus 1945" — tanggal Indonesia (AlmarhumHitung.bulan). */
  tanggalIndo(t) {
    return `${t.getDate()} ${BULAN_INDO[t.getMonth()]} ${t.getFullYear()}`;
  },
  iso(t) {
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-` +
      String(t.getDate()).padStart(2, "0");
  },
  dariIso(s) {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  },
  /** Label riwayat tasbih: "Hari ini" | "Kemarin" | "15 Okt" (TasbihHarian.label). */
  labelHarian(iso, hariIniIso) {
    if (iso === hariIniIso) return "Hari ini";
    const k = new Date(hariIniIso); k.setDate(k.getDate() - 1);
    if (iso === FormatWaktu.iso(k)) return "Kemarin";
    const t = FormatWaktu.dariIso(iso);
    return `${t.getDate()} ${BULAN_PENDEK[t.getMonth()]}`;
  },
};

/* ═══ PrayerCalc — Jean Meeus (core/util/PrayerCalc.kt) ═══════════════════════════════════ */

const PrayerCalc = {
  METHOD: {
    kemenag: { label: "Kemenag/SIHAT (Indonesia)", fajr: 20.0, isha: 18.0, ishaInterval: null, ihtiyat: 2 },
    mwl: { label: "MWL (Muslim World League)", fajr: 18.0, isha: 17.0, ishaInterval: null, ihtiyat: 0 },
    umm_al_qura: { label: "Umm al-Qura (Makkah)", fajr: 18.5, isha: 0, ishaInterval: 90, ihtiyat: 0 },
    egyptian: { label: "Egyptian General Authority", fajr: 19.5, isha: 17.5, ishaInterval: null, ihtiyat: 0 },
    makkah: { label: "Makkah (Umm al-Qura)", fajr: 18.5, isha: 0, ishaInterval: 90, ihtiyat: 0 },
  },
  /** Method.from — nilai tak dikenal jatuh ke KEMENAG. */
  metode(id) { return this.METHOD[id] || this.METHOD.kemenag; },

  /** Fliegel–Van Flandern — pembagian terpotong-ke-nol seperti Kotlin `/` pada Int. */
  julianDay(tahun, bulan, tanggal) {
    let y = tahun, m = bulan;
    if (m <= 2) { y -= 1; m += 12; }
    const a = Math.trunc(y / 100);
    const b = 2 - a + Math.trunc(a / 4);
    return Math.trunc(365.25 * (y + 4716)) + Math.trunc(30.6001 * (m + 1)) + tanggal + b - 1524.5;
  },

  /** {decl (rad), eotMin} — sunPosition. */
  sunPosition(days) {
    const g = (357.529 + 0.98560028 * days) * Math.PI / 180;
    let q = (280.459 + 0.98564736 * days) % 360;
    const L = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * Math.PI / 180;
    const e = (23.439 - 0.00000036 * days) * Math.PI / 180;
    const decl = Math.asin(Math.sin(e) * Math.sin(L));
    const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) * 180 / Math.PI / 15;
    let eot = q / 15 - ra; // jam
    eot = ((eot + 12) % 24 + 24) % 24 - 12; // normal ke [-12,12)
    return { decl, eotMin: eot * 60 };
  },

  /**
   * Enam waktu (menit-hari, urutan ENAM_WAKTU). asarFactor 1 Syafi'i / 2 Hanafi;
   * corr = 6 koreksi menit; tz = selisih jam zona; ihtiyat Kemenag +2 (subuh & isya).
   */
  compute({ lat, lon, method, asarFactor, corr, tz, date }) {
    const m = this.metode(method);
    const jd = this.julianDay(date.getFullYear(), date.getMonth() + 1, date.getDate());
    const days = jd - 2451545.0 + 0.5;
    const { decl, eotMin } = this.sunPosition(days);
    const noon = 12 + tz - lon / 15 - eotMin / 60;
    const r = Math.PI / 180;
    const hourAngle = (altDeg) => {
      // Persis Kotlin: toDegrees(acos((sin alt − sinφ·sinδ)/(cosφ·cosδ)))/15 → jam.
      const alt = altDeg * r;
      const c = (Math.sin(alt) - Math.sin(lat * r) * Math.sin(decl)) /
        (Math.cos(lat * r) * Math.cos(decl));
      return Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI / 15;
    };
    // Persis Kotlin: tan(|lr − dr|) — keduanya radian.
    const altAsar = Math.atan(1 / (asarFactor + Math.tan(Math.abs(lat * r - decl)))) * 180 / Math.PI;
    const subuh = noon - hourAngle(-m.fajr);
    const terbit = noon - hourAngle(-0.833);
    const zuhur = noon;
    const asar = noon + hourAngle(altAsar);
    const magrib = noon + hourAngle(-0.833);
    const isya = m.ishaInterval != null ? magrib + m.ishaInterval / 60 : noon + hourAngle(-m.isha);
    const jam = [subuh, terbit, zuhur, asar, magrib, isya];
    return jam.map((h, i) => Math.round(h * 60) + corr[i] + (m.ihtiyat || 0));
  },
};

/* ═══ JadwalHariIni — aturan bersama beranda/jadwal/kiblat ════════════════════════════════ */

const JadwalHariIni = {
  ENAM_WAKTU: ["Subuh", "Terbit", "Zuhur", "Asar", "Magrib", "Isya"],
  LIMA_WAKTU: ["Subuh", "Zuhur", "Asar", "Magrib", "Isya"],
  KOTA_DEFAULT: "Jakarta",
  LAT_DEFAULT: -6.2,
  LON_DEFAULT: 106.8,
  METODE_DEFAULT: "kemenag",
  ASAR_DEFAULT: "syafii",
  CORR_DEFAULT: "0,0,0,0,0,0",
  TZ_DEFAULT: "",
  GPS_LABEL: "GPS (perangkat)",
  ZONA_OPTIONS: [
    { id: "", label: "Perangkat (otomatis)" },
    { id: "Asia/Jakarta", label: "WIB — Asia/Jakarta (UTC+7)" },
    { id: "Asia/Makassar", label: "WITA — Asia/Makassar (UTC+8)" },
    { id: "Asia/Jayapura", label: "WIT — Asia/Jayapura (UTC+9)" },
  ],
  METODE_RINGKAS: {
    kemenag: "Fajr 20.0° / Isya 18.0°",
    mwl: "Fajr 18.0° / Isya 17.0°",
    umm_al_qura: "Fajr 18.5° / Isya Magrib+90 mnt",
    egyptian: "Fajr 19.5° / Isya 17.5°",
    makkah: "Fajr 18.5° / Isya Magrib+90 mnt",
  },
  /** csv 6 angka → array 6 (clamp −30..30, pad 0). */
  parseCorr(csv) {
    const bagian = (csv || "").split(",").map((s) => {
      const n = parseInt(s.trim(), 10);
      return Number.isFinite(n) ? Math.max(-30, Math.min(30, n)) : 0;
    });
    while (bagian.length < 6) bagian.push(0);
    return bagian.slice(0, 6);
  },
  /** Selisih jam zona untuk tanggal: id kosong → zona perangkat. */
  tzOffsetJam(id, date) {
    if (!id) return -date.getTimezoneOffset() / 60;
    try {
      const s = date.toLocaleString("en-US", { timeZone: id, hour12: false });
      const [bulan, tanggal, tahun, jam] = s.replace(",", "").split(" ");
      const [h, mnt, d] = jam.split(":").map(Number);
      const [bb, dd, yy] = [bulan, tanggal, tahun].map(Number);
      const lokal = Date.UTC(yy, bb - 1, dd, h, mnt, d);
      const utc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds());
      return Math.round((lokal - utc) / 3600000);
    } catch { return -date.getTimezoneOffset() / 60; }
  },
  /** Hitung 6 waktu menit-hari dari preferensi pengguna. */
  semua(p, date) {
    const corr = this.parseCorr(p.corr);
    const tz = this.tzOffsetJam(p.tz, date);
    return PrayerCalc.compute({
      lat: p.lat, lon: p.lon,
      method: p.metode,
      asarFactor: p.asar === "hanafi" ? 2 : 1,
      corr, tz, date,
    });
  },
  geser(hhmm, menit) {
    const [h, m] = hhmm.split(":").map(Number);
    return FormatWaktu.jamMenit(h * 60 + m + menit);
  },
  sisaMenit(hhmm, nowMin) {
    const [h, m] = hhmm.split(":").map(Number);
    const d = h * 60 + m - nowMin;
    return d > 0 ? d : d + 1440;
  },
  /** {nama, jam, sisaMenit} waktu sholat berikutnya (JadwalHariIni.berikutnya). */
  berikutnya(nowMin, times) {
    const jam = times.map(FormatWaktu.jamMenit);
    for (let i = 0; i < this.ENAM_WAKTU.length; i++) {
      const sisa = this.sisaMenit(jam[i], nowMin);
      if (sisa > 0) return { nama: this.ENAM_WAKTU[i], jam: jam[i], sisaMenit: sisa };
    }
    return { nama: this.ENAM_WAKTU[0], jam: jam[0], sisaMenit: this.sisaMenit(jam[0], nowMin) };
  },
  metodeRingkas(id) { return this.METODE_RINGKAS[id] || ""; },
};

/* ═══ HijriCalc — kalender Hijriah tabular (Fliegel–Van Flandern) ═════════════════════════ */

const HijriCalc = {
  BULAN: ["Muharram", "Safar", "Rabiulawal", "Rabiulakhir", "Jumadilawal", "Jumadilakhir",
    "Rajab", "Syakban", "Ramadan", "Syawal", "Zulkaidah", "Zulhijah"],
  /** {d, m, y} — pembagian terpotong-ke-nol persis Kotlin; corrDays −2..2. */
  from(date, corrDays = 0) {
    const y = date.getFullYear(), m = date.getMonth() + 1, d = date.getDate();
    const k = Math.trunc((m - 14) / 12);
    let jd = Math.trunc((1461 * (y + 4800 + k)) / 4) +
      Math.trunc((367 * (m - 2 - 12 * k)) / 12) -
      Math.trunc((3 * Math.trunc((y + 4900 + k) / 100)) / 4) + d - 32075;
    jd += corrDays;
    let l = jd - 1948440 + 10632;
    const n = Math.trunc((l - 1) / 10631);
    l = l - 10631 * n + 354;
    const j = Math.trunc((10985 - l) / 5316) * Math.trunc((50 * l) / 17719) +
      Math.trunc(l / 5670) * Math.trunc((43 * l) / 15238);
    l = l - Math.trunc((30 - j) / 15) * Math.trunc((17719 * j) / 50) -
      Math.trunc(j / 16) * Math.trunc((15238 * j) / 43) + 29;
    const hm = Math.trunc((24 * l) / 709);
    const hd = l - Math.trunc((709 * hm) / 24);
    const hy = 30 * n + j - 30;
    return { d: hd, m: hm, y: hy };
  },
  format(date, corrDays = 0) {
    const h = this.from(date, corrDays);
    let s = `${h.d} ${this.BULAN[h.m - 1]} ${h.y} H — perkiraan, ikuti isbat Kemenag`;
    if (corrDays) s += ` (koreksi ${corrDays > 0 ? "+" : ""}${corrDays} hari)`;
    return s;
  },
  ringkas(date, corrDays = 0) {
    const h = this.from(date, corrDays);
    return `${h.d} ${this.BULAN[h.m - 1]} ${h.y} H`;
  },
};

/* ═══ KalenderJawa — pasaran/weton (jangkar 17-8-1945 = Jumat Legi) ═══════════════════════ */

const KalenderJawa = {
  PASARAN: ["Legi", "Pahing", "Pon", "Wage", "Kliwon"],
  HARI: ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"],
  NEPTU_PASARAN: [5, 9, 7, 4, 8],
  NEPTU_HARI: [5, 4, 3, 7, 8, 6, 9], // indeks getDay(): Minggu=0
  BULAN_JAWA: ["Sura", "Sapar", "Mulud", "Ba'da Mulud", "Jumadilawal", "Jumadilakhir",
    "Rejeb", "Ruwah", "Pasa", "Sawal", "Dulkaidah", "Besar"],
  /** JDN dengan pembagian melantai (Kotlin floorDiv). */
  jdn(t) {
    const a = Math.floor((14 - (t.getMonth() + 1)) / 12);
    const y = t.getFullYear() + 4800 - a;
    const m = (t.getMonth() + 1) + 12 * a - 3;
    return t.getDate() + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) -
      Math.floor(y / 100) + Math.floor(y / 400) - 32045;
  },
  pasaran(t) { return this.PASARAN[(((this.jdn(t) % 5) + 5) % 5)]; },
  weton(t) { return `${this.HARI[t.getDay()]} ${this.pasaran(t)}`; },
  neptu(t) {
    return this.NEPTU_HARI[t.getDay()] + this.NEPTU_PASARAN[((this.jdn(t) % 5) + 5) % 5];
  },
  bulanJawa(hm) { return this.BULAN_JAWA[Math.max(0, Math.min(11, hm - 1))]; },
  tahunJawa(hy) { return hy - 78; },
};

/* ═══ QiblaCalc ═══════════════════════════════════════════════════════════════════════════ */

const QiblaCalc = {
  KABAH: { lat: 21.422485, lon: 39.826206 },
  R: 6371.0088,
  /** Azimut kiblat dari (lat,lon), 0..360 dari utara. */
  bearing(lat, lon) {
    const r = Math.PI / 180;
    const dLon = (this.KABAH.lon - lon) * r;
    const y = Math.sin(dLon);
    const x = Math.cos(lat * r) * Math.sin(this.KABAH.lat * r) -
      Math.sin(lat * r) * Math.cos(this.KABAH.lat * r) * Math.cos(dLon);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  },
  distanceKm(lat, lon) {
    const r = Math.PI / 180;
    const dLat = (this.KABAH.lat - lat) * r;
    const dLon = (this.KABAH.lon - lon) * r;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat * r) * Math.cos(this.KABAH.lat * r) * Math.sin(dLon / 2) ** 2;
    return this.R * 2 * Math.asin(Math.sqrt(h));
  },
  /** Rute lingkaran besar (greatCirclePath) — {lat,lon} per langkah. */
  path(lat, lon, steps = 96) {
    const r = Math.PI / 180;
    const φ1 = lat * r, λ1 = lon * r, φ2 = this.KABAH.lat * r, λ2 = this.KABAH.lon * r;
    const d = 2 * Math.asin(Math.sqrt(Math.sin((φ2 - φ1) / 2) ** 2 +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin((λ2 - λ1) / 2) ** 2));
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const A = Math.sin((1 - f) * d) / Math.sin(d);
      const B = Math.sin(f * d) / Math.sin(d);
      const x = A * Math.cos(φ1) * Math.cos(λ1) + B * Math.cos(φ2) * Math.cos(λ2);
      const y = A * Math.cos(φ1) * Math.sin(λ1) + B * Math.cos(φ2) * Math.sin(λ2);
      const z = A * Math.sin(φ1) + B * Math.sin(φ2);
      pts.push({ lat: Math.atan2(z, Math.sqrt(x * x + y * y)) * 180 / Math.PI, lon: Math.atan2(y, x) * 180 / Math.PI });
    }
    return pts;
  },
};

/* ═══ PuasaSunnah & hari besar ════════════════════════════════════════════════════════════ */

const PuasaSunnah = {
  /** (h hijriah 1..30, b bulan 1..12, hariMingguISO Senin=1..Minggu=7) → daftar puasa. */
  puasaSunnah(h, b, hariIso) {
    const hasil = [];
    if (hariIso === 1) hasil.push("Puasa Senin");
    if (hariIso === 4) hasil.push("Puasa Kamis");
    if (b === 9 && h >= 13 && h <= 15) hasil.push("Puasa Ayyamul Bidh");
    if (b === 1 && h === 9) hasil.push("Puasa Tasu'a");
    if (b === 1 && h === 10) hasil.push("Puasa Asyura");
    if (b === 12 && h === 9) hasil.push("Puasa Arafah");
    if (b === 10 && h >= 2 && h <= 30) hasil.push("Rangkaian puasa Syawal");
    return hasil;
  },
  hariBesar(h, b) {
    // Kunci "h-b" (hari-bulan): 27/7 = 27 Rajab Isra Mikraj, 10/12 = 10 Zulhijah Idul Adha.
    const peta = {
      "1-1": "Tahun Baru Hijriah", "10-1": "Hari Asyura", "12-3": "Maulid Nabi",
      "27-7": "Isra Mikraj", "15-8": "Nisfu Syakban", "1-9": "Awal Ramadan",
      "1-10": "Idul Fitri", "10-12": "Idul Adha",
    };
    return peta[`${h}-${b}`] || null;
  },
};

/* ═══ ZakatHitung ═════════════════════════════════════════════════════════════════════════ */

const ZakatHitung = {
  KG_PER_JIWA: 2.5, NISAB_EMAS_GRAM: 85.0, RATE: 0.025,
  fitrah(jiwa, hargaBeras) { return jiwa * 2.5 * hargaBeras; },
  fitrahKg(jiwa) { return jiwa * 2.5; },
  mal(harta) { return harta * 0.025; },
  nisabEmas(hargaEmas) { return 85 * hargaEmas; },
  penghasilan(gaji) { return gaji * 0.025; },
  rupiah(v) {
    return "Rp " + Math.max(0, Math.round(v)).toLocaleString("id-ID");
  },
  kg(v) {
    const s = (Math.round(v * 10) / 10).toFixed(1);
    return s.replace(".", ",") + " kg";
  },
};

/* ═══ RangkaianHari — streak khataman ═════════════════════════════════════════════════════ */

const RangkaianHari = {
  /** Jumlah hari berturut-turut berakhir hari ini (atau kemarin). */
  rangkaian(tanggal, hariIni) {
    const set = new Set(tanggal);
    let ujung = new Date(hariIni);
    if (!set.has(FormatWaktu.iso(ujung))) {
      ujung.setDate(ujung.getDate() - 1);
      if (!set.has(FormatWaktu.iso(ujung))) return 0;
    }
    let n = 0;
    for (;;) {
      if (!set.has(FormatWaktu.iso(ujung))) break;
      n++;
      ujung.setDate(ujung.getDate() - 1);
    }
    return n;
  },
  /** Rekor run terpanjang (selisih tepat 1 hari antar tanggal unik tersortir). */
  terpanjang(tanggal) {
    const unik = [...new Set(tanggal)].sort();
    if (!unik.length) return 0;
    let best = 1, run = 1;
    for (let i = 1; i < unik.length; i++) {
      const selisih = (FormatWaktu.dariIso(unik[i]) - FormatWaktu.dariIso(unik[i - 1])) / 86400000;
      run = selisih === 1 ? run + 1 : 1;
      best = Math.max(best, run);
    }
    return best;
  },
};

/* ═══ AlmarhumHitung — hari ke-7/40/100/1000 + 3 haul ═════════════════════════════════════ */

const AlmarhumHitung = {
  HARI_TRADISI: [7, 40, 100, 1000],
  JUMLAH_HAUL: 3,
  KETERANGAN_TRADISI: "Hari ke-7, 40, 100, dan 1000 beserta haul adalah tradisi masyarakat " +
    "Indonesia untuk menghimpun doa bagi yang telah wafat — tradisi turun-temurun, bukan " +
    "ketetapan agama; siapa pun bebas menggunakannya atau tidak.",
  /** Seluruh peringatan terurut naik menurut tanggal. */
  semua(isoWafat) {
    const wafat = FormatWaktu.dariIso(isoWafat);
    const hari = this.HARI_TRADISI.map((n) => {
      const t = new Date(wafat); t.setDate(t.getDate() + n);
      return { label: `Hari ke-${n}`, tanggal: t, hariKe: n };
    });
    const haul = [];
    for (let n = 1; n <= this.JUMLAH_HAUL; n++) {
      const t = new Date(wafat);
      try { t.setFullYear(t.getFullYear() + n); } catch { continue; }
      haul.push({ label: `Haul ke-${n}`, tanggal: t, hariKe: null });
    }
    return [...hari, ...haul].sort((a, b) => a.tanggal - b.tanggal);
  },
  berikutnya(isoWafat, hariIni) {
    return this.semua(isoWafat).find((p) => p.tanggal >= hariIni) || null;
  },
};

/* ═══ InfoHarian — kartu "Info Islami harian" beranda ═════════════════════════════════════ */

const InfoHarian = {
  PESAN_JUMAT: "Perbanyak sholawat di hari Jumat.",
  SUMBER_JUMAT: "HR Abu Dawud — sunnah.com",
  /** Butir hari ini dari kandidat pustaka dzikir (Jumat = anjuran khusus). */
  pilih(tanggal, kandidat) {
    if (!kandidat || !kandidat.length) return null;
    if (tanggal.getDay() === 5) {
      return { judul: "Anjuran hari Jumat", arab: "", teks: this.PESAN_JUMAT, sumber: this.SUMBER_JUMAT };
    }
    const awal = new Date(tanggal.getFullYear(), 0, 0);
    const doy = Math.floor((tanggal - awal) / 86400000);
    return kandidat[((doy % kandidat.length) + kandidat.length) % kandidat.length];
  },
};

/* ═══ Pencarian — indeks seluruh bundel (Pencarian.kt) ════════════════════════════════════ */

const Pencarian = {
  /** cari(dokumen, kata, batas=60) — ayat dicocokkan PERSIS lewat `nomor`. */
  cari(dokumen, kata, batas = 60) {
    const q = kata.trim().toLowerCase();
    if (!q) return [];
    const hasil = [];
    for (const d of dokumen) {
      const cocok = (d.nomor != null && String(d.nomor) === q) ||
        d.teks.some((t) => t.toLowerCase().includes(q));
      if (!cocok) continue;
      hasil.push({ ...d, cuplikan: this.cuplikan(d, q) });
      if (hasil.length >= batas) break;
    }
    return hasil;
  },
  cuplikan(d, q) {
    const sumber = d.teks.find((t) => t.toLowerCase().includes(q)) || d.judul;
    const s = sumber.replace(/\s+/g, " ").trim();
    return s.length > 120 ? s.slice(0, 120) + "…" : s;
  },
};

/* ═══ TampilanKompas & UmpanBalik ═════════════════════════════════════════════════════════ */

const TampilanKompas = {
  MIL_PER_DEG: 17.7778,
  ARAH: ["U", "TL", "T", "TG", "S", "BD", "B", "BL"],
  formatAzimut(d, unit) {
    if (unit === "mil") return `${Math.round(d * this.MIL_PER_DEG)} mil`;
    return d.toFixed(1) + "°";
  },
  namaArah(d) { return this.ARAH[Math.round(d / 45) % 8]; },
};

/** Umpan balik ketukan: getar (Vibration API) & beep (WebAudio) — UmpanBalikTasbih + BunyiKetukan. */
const UmpanBalikWeb = {
  getar(pola = 40) {
    try { if (navigator.vibrate) navigator.vibrate(pola); } catch { /* tak didukung */ }
  },
  beep(vol = 0.8) {
    try {
      const ctx = this._ctx || (this._ctx = new (window.AudioContext || window.webkitAudioContext)());
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880;
      g.gain.value = Math.max(0, Math.min(1, vol)) * 0.25;
      o.connect(g); g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.08);
    } catch { /* tanpa audio */ }
  },
  ketuk(mode, vol = 0.8) {
    if (mode === "beep") this.beep(vol);
    else if (mode === "getar") this.getar(40);
  },
  ganda(mode, vol = 0.8) {
    if (mode === "diam") return;
    setTimeout(() => this.ketuk(mode, vol), 150);
  },
};

/* Ekspor untuk uji Node (node --eval / test harness) tanpa mengganggu peramban. */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { FormatWaktu, PrayerCalc, JadwalHariIni, HijriCalc, KalenderJawa,
    QiblaCalc, PuasaSunnah, ZakatHitung, RangkaianHari, AlmarhumHitung, InfoHarian,
    Pencarian, TampilanKompas, BULAN_INDO, BULAN_PENDEK };
}
