/* MIHRAB Web — Pengaturan & mesin teks Arab (port dari aplikasi sumbernya).
 *
 * Sistem pengaturan ini diporting dari aplikasi sumber atas permintaan pengguna
 * (2026-12-12): toggle tampilan (Arab/Latin/Terjemahan), koma pada teks Arab, koma = baris
 * baru, warnai kata Arab, tajwid, warnai waqaf, gulir otomatis (terus-menerus / per blok),
 * pilihan 6 font Arab, mode tebal, slider tipografi (ukuran, jarak antarbaris, antarkalimat,
 * antarkata, antar huruf), perataan (smart/kanan/justify/tengah), dan tema gelap/terang.
 *
 * Mesin teks Arab di bawah adalah port baris-per-baris dari versi Kotlin aplikasi sumber
 * (ArabicCommaUtil, ColorizeUtil, TajwidUtil, WaqafUtil, HamzaWashalUtil, AyahMarkUtil,
 * dan pipeline render ArabicText) — aturan deteksi TIDAK diubah, teks bacaan tidak pernah
 * dimodifikasi (hanya diberi warna/dipotong baris). Semua karakter Arab yang diproses berada
 * di blok BMP, sehingga indeks per unit kode UTF-16 sama dengan perilaku Kotlin/TS aslinya.
 *
 * Keadaan disimpan di localStorage ("tahlil_pengaturan") — data pengguna, bukan teks bundel.
 */
"use strict";

/* ═══ 1. Keadaan pengaturan ══════════════════════════════════════════════════════════════ */

const KUNCI_PENGATURAN = "tahlil_pengaturan";
const KUNCI_FAB = "tahlil_autoscroll_fab";

/** Nilai bawaan — sama dengan aplikasi sumber. */
const BAWAAN_PENGATURAN = {
  // Tampilan bacaan
  arab: true,
  // Tombol Tasbih melayang pada bacaan berulang (permintaan pengguna 2026-12-13):
  // bawaan NYALA — permintaan menyebut tombolnya "selalu muncul dan mengambang".
  tasbihMelayang: true,
  // Paritas Android (Store.kt): SHOW_COUNTER (bawaan mati), KEEP_ON, PAGE_THEME.
  penghitung: false,
  tetapMenyala: false,
  temaHalaman: "ikut",
  // Tema aplikasi boleh "sistem" (ikuti prefers-color-scheme) — terang/gelap/sistem.
  latin: true,
  terjemahan: true,
  komaArab: false,       // sisipkan koma (،) sebelum " وَ" — ayat Qur'an tidak diubah
  komaBaris: true,       // koma (،) / titik (.) = baris baru
  warnaiKata: false,     // kata Arab diwarnai bergantian (diabaikan saat tajwid aktif)
  tajwid: false,         // warnai hukum bacaan (7 aturan) — sekaligus Hamzatul Washal
  waqaf: false,          // warnai huruf waqaf (biru)
  // Gulir otomatis
  autoscrollAktif: false,
  autoscrollMode: "terus",   // "terus" | "blok"
  autoscrollKecepatan: 3,    // 0.1 – 25
  autoscrollJeda: 0,         // jeda per bagian (detik): 0 / 2 / 5 / 10
  // Tipografi teks Arab
  font: "quran",             // standard|quran|naskhi|uthmani|noto|lateef
  tebal: false,
  ukuran: 1.75,              // rem
  tinggiBaris: 1.6,          // dalam satu ayat/klausa
  jarakKalimat: 0.8,         // em — jarak ANTARA ayat/klausa
  jarakKata: 0.05,           // em
  jarakHuruf: 0,             // em
  perataan: "smart",         // smart|kanan|justifikasi|tengah
  // Tema
  tema: "terang",
};

const PENGATURAN = Object.assign({}, BAWAAN_PENGATURAN,
  JSON.parse(localStorage.getItem(KUNCI_PENGATURAN) || "{}"));

function simpanPengaturan() {
  localStorage.setItem(KUNCI_PENGATURAN, JSON.stringify(PENGATURAN));
}

/* Keluarga font per mode — label & deskripsi mengikuti aplikasi sumber (Pengaturan Teks Arab). */
const MODE_FONT = {
  quran: {
    label: "Amiri Quran — Gaya Mushaf (Utsmani)",
    ket: "Karakter naskhi khas mushaf: sambungan huruf, ligatur, harakat, dan tanda baca Al-Qur'an yang lebih autentik.",
    family: "'Amiri Quran', 'Scheherazade New', serif",
  },
  uthmani: {
    label: "Utsman Taha — Mushaf Standar Indonesia",
    ket: "KFGQPC Utsman Taha Naskh — font mushaf standar Indonesia; bentuk huruf, harakat, dan tajwid paling akrab di mata jamaah.",
    family: "'Uthman Taha Naskh', 'Amiri Quran', serif",
  },
  standard: {
    label: "Amiri — Naskh Klasik (Arab Standar)",
    ket: "Tampilan sederhana, bersih, harakat konvensional — keterbacaan tinggi untuk teks sehari-hari.",
    family: "'Amiri', 'Scheherazade New', serif",
  },
  naskhi: {
    label: "Scheherazade New — Naskh Tradisional",
    ket: "Naskh tradisional: huruf horizontal lurus tanpa ligatur Utsmani, harakat lengkap, spasi renggang.",
    family: "'Scheherazade New', 'Amiri', serif",
  },
  noto: {
    label: "Noto Naskh — Naskh Modern",
    ket: "Naskh modern yang bersih dan tegas, standar aplikasi resmi dan bahan ajar digital; terbaca di layar kecil.",
    family: "'Noto Naskh Arabic', 'Lateef', serif",
  },
  lateef: {
    label: "Lateef — Naskh Ringan (Sekolah)",
    ket: "Naskh ringan khas buku pelajaran bahasa Arab; huruf sederhana, cocok untuk latihan membaca harakat.",
    family: "'Lateef', 'Scheherazade New', serif",
  },
};

const URUTAN_FONT = ["quran", "uthmani", "standard", "naskhi", "noto", "lateef"];

/* ═══ 2. Mesin teks Arab — port baris-per-baris dari aplikasi sumber ══════════════════════════ */

/* ---- 2a. Koma Arab (ArabicCommaUtil) ----------------------------------------------------- */

const KomaArab = (() => {
  const FRASA_TETAP = [" \u0648\u064E\u0633\u064E\u0644\u0651\u064E\u0645\u0652",   // " وَسَلَّمْ"
    " \u0648\u064E\u0633\u064E\u0644\u0651\u0650\u0645\u0652"]; // " وَسَلِّمْ"
  const KONEKTOR = " \u0648\u064E"; // " وَ"

  function posisiKonektor(teks) {
    const keluar = [];
    let mulai = 0;
    while (true) {
      const i = teks.indexOf(KONEKTOR, mulai);
      if (i === -1) break;
      keluar.push(i);
      mulai = i + KONEKTOR.length;
    }
    return keluar;
  }

  function batasSegmen(teks) {
    const keluar = [];
    for (let i = 0; i < teks.length; i++) {
      const c = teks[i];
      if (c === "\u060C" || c === ".") keluar.push(i);
    }
    return keluar;
  }

  function indeksSegmen(batas, pos) {
    let i = 0;
    while (i < batas.length && batas[i] < pos) i++;
    return i;
  }

  function tambah(teks) {
    if (teks.includes("\u06DD") || teks.includes("\u06E9")) return teks; // ayat Qur'an: utuh
    const posisi = posisiKonektor(teks);
    if (posisi.length < 2) return teks;
    const batas = batasSegmen(teks);
    const perSegmen = new Map(); // segIdx → [indeks posisi]
    posisi.forEach((pos, i) => {
      const seg = indeksSegmen(batas, pos);
      if (!perSegmen.has(seg)) perSegmen.set(seg, []);
      perSegmen.get(seg).push(i);
    });
    const lewati = new Set();
    for (const idxPos of perSegmen.values()) {
      if (idxPos.length < 2) {
        idxPos.forEach((i) => lewati.add(i));
        continue;
      }
      const frasa = [];
      idxPos.forEach((i) => {
        const sisa = teks.slice(posisi[i]);
        if (FRASA_TETAP.some((f) => sisa.startsWith(f))) frasa.push(i);
      });
      frasa.forEach((i) => {
        lewati.add(i);
        const urut = idxPos.indexOf(i);
        if (urut + 1 < idxPos.length) lewati.add(idxPos[urut + 1]);
      });
      lewati.add(idxPos[idxPos.length - 1]); // "dan" sebutan terakhir tak diberi koma
    }
    let keluar = "";
    let akhir = 0;
    posisi.forEach((pos, i) => {
      keluar += teks.slice(akhir, pos);
      keluar += lewati.has(i) ? KONEKTOR : "\u060C" + KONEKTOR;
      akhir = pos + KONEKTOR.length;
    });
    if (akhir < teks.length) keluar += teks.slice(akhir);
    return keluar;
  }

  return { tambah };
})();

/* ---- 2b. Kluster huruf + harakat (dipakai tajwid/waqaf/hamza) ---------------------------- */

/** Rentang kode karakter — setara `c in '\uXXXX'..'\uYYYY'` di Kotlin.
 *  Perbandingannya PAKAI kode (bukan string): string ≥ angka di JS dikonversi ke NaN. */
function gabung_berisi(c, awal, akhir) {
  const kode = typeof c === "number" ? c : c.codePointAt(0);
  return kode >= awal && kode <= akhir;
}
function adalah_sukun(c) { return c === "\u0652" || c === "\u06E1"; }
function adalah_tanwin(c) { return gabung_berisi(c, 0x064B, 0x064D); }
const SHADDA = "\u0651";
function adalah_penggabung(c) {
  return gabung_berisi(c, 0x064B, 0x0655) || c === "\u0670" ||
    gabung_berisi(c, 0x06D6, 0x06DC) || gabung_berisi(c, 0x06DE, 0x06ED);
}
function adalah_huruf_arab(c) {
  return gabung_berisi(c, 0x0621, 0x063A) || gabung_berisi(c, 0x0641, 0x064A) ||
    gabung_berisi(c, 0x0671, 0x06D3);
}
function spasi(c) { return /\s/.test(c); }

function bangunKluster(teks) {
  const keluar = [];
  let pos = 0;
  for (const ch of teks) {
    const akhir = keluar[keluar.length - 1];
    if (akhir !== undefined && adalah_penggabung(ch)) {
      akhir.marks += ch;
      akhir.end = pos + 1;
    } else {
      keluar.push({ start: pos, end: pos + 1, base: ch, marks: "" });
    }
    pos++;
  }
  return keluar;
}

/* ---- 2c. Tajwid (TajwidUtil) ------------------------------------------------------------- */

const Tajwid = (() => {
  const IZHAR = "\u0621\u0647\u0639\u062D\u063A\u062E";          // ءهعحغخ
  const IDGHAM_G = "\u064A\u0646\u0645\u0648";                    // ينمو
  const IDGHAM_L = "\u0644\u0631";                                // لر
  const QALQALAH = "\u0642\u0637\u0628\u062C\u062F";              // قطبجد
  const IKHFA = "\u062A\u062B\u062C\u062F\u0630\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0641\u0642\u0643"; // تثجدذزسشصضطظفقك

  const ATURAN = [
    ["izhar", "Izhar", "dibaca jelas", "#B45309", "#FBBF24"],
    ["ikhfa", "Ikhfa", "dibaca sambar", "#047857", "#34D399"],
    ["idgham_ghunnah", "Idgham Bighunnah", "lebur berdengung", "#7C3AED", "#A78BFA"],
    ["idgham_laghunnah", "Idgham Bilaghunnah", "lebur tanpa dengung", "#64748B", "#94A3B8"],
    ["iqlab", "Iqlab", "nun bertukar mim", "#2563EB", "#60A5FA"],
    ["ghunnah", "Ghunnah", "dengung 2 harakat", "#BE123C", "#FB7185"],
    ["qalqalah", "Qalqalah", "dibaca memantul", "#EA580C", "#FB923C"],
  ];

  function hurufBerikut(kluster, dari) {
    for (let j = dari + 1; j < kluster.length; j++) {
      const c = kluster[j];
      if (adalah_huruf_arab(c.base)) return j;
      if (spasi(c.base)) continue; // batas kata — aturan tetap berlaku
      return -1; // tanda baca/simbol memutus aturan
    }
    return -1;
  }

  function golongAturanNun(b) {
    if (IZHAR.includes(b)) return "izhar";
    if (IDGHAM_G.includes(b)) return "idgham_ghunnah";
    if (IDGHAM_L.includes(b)) return "idgham_laghunnah";
    if (b === "\u0628") return "iqlab";
    if (IKHFA.includes(b)) return "ikhfa";
    return null;
  }

  function analisis(teks) {
    if (!teks) return [];
    const k = bangunKluster(teks);
    const mentah = [];
    for (let i = 0; i < k.length; i++) {
      const c = k[i];
      if (!adalah_huruf_arab(c.base)) continue;
      const sukun = [...c.marks].some((m) => adalah_sukun(m));
      const shadda = c.marks.includes(SHADDA);
      const tanwin = [...c.marks].some((m) => adalah_tanwin(m));
      if (shadda && (c.base === "\u0646" || c.base === "\u0645")) {
        mentah.push({ start: c.start, end: c.end, aturan: "ghunnah" });
      }
      if (sukun && QALQALAH.includes(c.base)) {
        mentah.push({ start: c.start, end: c.end, aturan: "qalqalah" });
      }
      const nunSakin = c.base === "\u0646" && sukun && !shadda;
      if (nunSakin || tanwin) {
        const j = hurufBerikut(k, i);
        if (j !== -1) {
          const aturan = golongAturanNun(k[j].base);
          if (aturan) mentah.push({ start: c.start, end: k[j].end, aturan });
        }
      }
      const mimSakin = c.base === "\u0645" && sukun && !shadda;
      if (mimSakin) {
        const j = hurufBerikut(k, i);
        if (j !== -1) {
          const b = k[j].base;
          const aturan = b === "\u0628" ? "ikhfa" : b === "\u0645" ? "idgham_ghunnah" : "izhar";
          mentah.push({ start: c.start, end: k[j].end, aturan });
        }
      }
    }
    // Urutkan; potong tumpang-tindih agar kedua aturan parsial tetap terlihat.
    mentah.sort((a, b) => a.start - b.start || b.end - a.end);
    const keluar = [];
    let kursor = 0;
    for (const r of mentah) {
      const s = Math.max(r.start, kursor);
      if (s >= r.end) continue;
      keluar.push({ start: s, end: r.end, aturan: r.aturan });
      kursor = r.end;
    }
    return keluar;
  }

  return { analisis, ATURAN };
})();

/* ---- 2d. Waqaf (WaqafUtil) ---------------------------------------------------------------- */

const Waqaf = (() => {
  const FATHAH = "\u064E", DAMMAH = "\u064F", KASRAH = "\u0650";
  const FATHATAN = "\u064B", DAMMATAN = "\u064C", KASRATAN = "\u064D";
  const DAGGER_ALEF = "\u0670";
  const TA_MARBUTAH = "\u0629";
  const ATURAN = [
    ["iskan", "Waqaf bil Iskan", "harokat/tanwin akhir kata diganti sukun saat berhenti", "#1B51D0", "#7B9DFF"],
    ["mad_aridh", "Mad Aridh Lissukun", "huruf mad akhir kata memanjang 4–6 harakat saat berhenti", "#1B51D0", "#7B9DFF"],
    ["mad_iwadh", "Mad Iwadh", "tanwin fath dibaca alif (2 harakat) saat berhenti", "#1B51D0", "#7B9DFF"],
  ];
  const CONTOH = "\u0642\u064E\u0627\u0644\u064F\u0648\u0627\u060C \u0647\u064F\u062F\u064B\u0649\u060C \u0645\u064F\u062D\u064E\u0645\u0651\u064E\u062F\u064C \u0631\u064E\u0633\u064F\u0648\u0652\u0644\u064F \u0627\u0644\u0644\u0651\u064E\u0647\u0650\u060C";

  function pembatas(c) { return c === "\u060C" || c === "."; }

  function analisisMarks(c) {
    const m = c.marks;
    return {
      fathah: m.includes(FATHAH), dammah: m.includes(DAMMAH), kasrah: m.includes(KASRAH),
      fathatan: m.includes(FATHATAN), dammatan: m.includes(DAMMATAN), kasratan: m.includes(KASRATAN),
      sukun: m.length > 0 && [...m].some((x) => adalah_sukun(x)),
      shadda: m.includes(SHADDA), dagger: m.includes(DAGGER_ALEF),
    };
  }

  function kursiMaddGundul(c) {
    return adalah_huruf_arab(c.base) && c.marks === "" &&
      (c.base === "\u0627" || c.base === "\u0648" || c.base === "\u064A" || c.base === "\u0649");
  }

  function golongKataBerhenti(k, dari) {
    let i = dari;
    while (i >= 0 && spasi(k[i].base)) i--;
    if (i < 0 || !adalah_huruf_arab(k[i].base)) return null;

    const gundulTerakhir = kursiMaddGundul(k[i]);
    let rantaiAwal, jangkar;
    if (gundulTerakhir) {
      let j = i;
      while (j - 1 >= 0 && !spasi(k[j - 1].base) && kursiMaddGundul(k[j - 1])) j--;
      rantaiAwal = j;
      jangkar = j - 1;
      if (jangkar < 0 || !adalah_huruf_arab(k[jangkar].base) || spasi(k[jangkar].base)) return null;
    } else {
      rantaiAwal = i;
      jangkar = i;
    }
    const jangkarC = k[jangkar];
    const m = analisisMarks(jangkarC);
    const akhirRantai = k[i].end;
    const akhirJangkar = jangkarC.end;
    const adaRantai = gundulTerakhir;

    if (m.fathatan) {
      return jangkarC.base === TA_MARBUTAH
        ? { start: jangkarC.start, end: akhirJangkar, jenis: "iskan" }
        : { start: jangkarC.start, end: akhirRantai, jenis: "mad_iwadh" };
    }
    if (adaRantai) {
      const dasar = [];
      for (let x = rantaiAwal; x <= i; x++) dasar.push(k[x].base);
      const semuaE = dasar.every((b) => b === "\u0627" || b === "\u0649");
      const semuaW = dasar.every((b) => b === "\u0648" || b === "\u0627");
      const semuaY = dasar.every((b) => b === "\u064A");
      if (m.fathah && semuaE) return { start: jangkarC.start, end: akhirRantai, jenis: "mad_aridh" };
      if (m.dammah && semuaW) return { start: jangkarC.start, end: akhirRantai, jenis: "mad_aridh" };
      if (m.kasrah && semuaY) return { start: jangkarC.start, end: akhirRantai, jenis: "mad_aridh" };
      return null;
    }
    if (m.dagger && !m.sukun && !m.fathatan && !m.dammatan && !m.kasratan) {
      return { start: jangkarC.start, end: akhirJangkar, jenis: "mad_aridh" };
    }
    if (((jangkarC.base === "\u0627" || jangkarC.base === "\u0649") && m.fathah) ||
      (jangkarC.base === "\u0648" && m.dammah) ||
      (jangkarC.base === "\u064A" && m.kasrah)) {
      return { start: jangkarC.start, end: akhirJangkar, jenis: "mad_aridh" };
    }
    if ((m.fathah || m.dammah || m.kasrah) && !m.sukun) {
      return { start: jangkarC.start, end: akhirJangkar, jenis: "iskan" };
    }
    if (m.dammatan || m.kasratan) {
      return { start: jangkarC.start, end: akhirJangkar, jenis: "iskan" };
    }
    return null;
  }

  function analisis(teks) {
    if (!teks) return [];
    const k = bangunKluster(teks);
    if (k.length === 0) return [];
    const mentah = [];
    const terlihat = new Set();
    const tambah = (r) => {
      if (r && !terlihat.has(r.start)) { terlihat.add(r.start); mentah.push(r); }
    };
    for (let i = 0; i < k.length; i++) {
      const c = k[i];
      if (adalah_huruf_arab(c.base) || spasi(c.base)) continue;
      if (pembatas(c.base)) tambah(golongKataBerhenti(k, i - 1));
    }
    let akhir = k.length - 1;
    while (akhir >= 0 && (spasi(k[akhir].base) || pembatas(k[akhir].base))) akhir--;
    if (akhir >= 0) tambah(golongKataBerhenti(k, akhir));
    mentah.sort((a, b) => a.start - b.start);
    return mentah;
  }

  return { analisis, ATURAN, CONTOH };
})();

/* ---- 2e. Hamzatul Washal (HamzaWashalUtil) — menyala bersama Tajwid ---------------------- */

const HamzaWashal = (() => {
  const ALIF = "\u0627", ALEF_WASLA = "\u0671", LAM = "\u0644";
  const PREFIX = new Set(["\u0648", "\u0641", "\u0628", "\u0644", "\u0643"]);
  const AKHIR_AWALAN = new Set(["\u0645", "\u0631", "\u0635", "\u0642", "\u0643", "\u0644"]);
  const WARNA = { terang: "#7893B0", gelap: "#A8BED4" };

  function qatha(c) {
    return c === "\u0653" || c === "\u0654" || c === "\u0655" || c === "\u0670" || c === "\u06E4";
  }
  function bentukWasal(c) {
    if (c.base === ALEF_WASLA) return true;
    if (c.base !== ALIF) return false;
    return ![...c.marks].some((m) => qatha(m));
  }
  function hurufSusulan(c) {
    if (!adalah_huruf_arab(c.base)) return false;
    if (c.base === LAM) return true;
    if (c.marks.includes(SHADDA)) return true;
    return [...c.marks].some((m) => adalah_sukun(m));
  }
  function awalanQuran(k, dari, sampai) {
    if (sampai - dari !== 3) return false;
    return k[dari].base === ALIF && k[dari + 1].base === LAM && AKHIR_AWALAN.has(k[dari + 2].base);
  }

  function analisis(teks) {
    if (!teks) return [];
    const k = bangunKluster(teks);
    if (k.length === 0) return [];
    const hasil = [];
    const terlihat = new Set();
    let mulaiKata = -1;
    let indeksKata = -1;
    for (let i = 0; i <= k.length; i++) {
      const c = k[i];
      const batas = c === undefined || spasi(c.base);
      if (batas) {
        if (mulaiKata >= 0) {
          for (let j = mulaiKata; j < i; j++) {
            const cl = k[j];
            const kandidat = (j === mulaiKata ||
              (j === mulaiKata + 1 && PREFIX.has(k[mulaiKata].base))) &&
              bentukWasal(cl) && !terlihat.has(cl.start);
            if (!kandidat) continue;
            let akhirKata = mulaiKata;
            while (akhirKata < k.length && !spasi(k[akhirKata].base)) akhirKata++;
            const susulan = hurufSusulan(k[j + 1] || { base: "", marks: "" });
            if (!susulan) continue;
            const setelahPrefix = j > mulaiKata;
            if (indeksKata === 0 && !setelahPrefix) continue;
            if (awalanQuran(k, mulaiKata, akhirKata)) continue;
            hasil.push({ start: cl.start, end: cl.end });
            terlihat.add(cl.start);
          }
          mulaiKata = -1;
        }
        continue;
      }
      if (mulaiKata < 0) {
        mulaiKata = i;
        if (adalah_huruf_arab(c.base)) indeksKata += 1;
      }
    }
    hasil.sort((a, b) => a.start - b.start);
    return hasil;
  }

  return { analisis, WARNA, CONTOH: "\u0627\u0650\u0647\u0652\u062F\u0650\u0646\u064E\u0627 \u0627\u0644\u0635\u0651\u0650\u0631\u064E\u0627\u0637\u064E \u0627\u0644\u0652\u0645\u064F\u0633\u062A\u064E\u0642\u0650\u064A\u0652\u0645\u064E\u060C" };
})();

/* ---- 2f. Tanda ayat & pemecah kalimat (AyahMarkUtil) -------------------------------------- */

const TandaAyat = (() => {
  const DIGIT = "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";
  const SIMBOL = "\u06DD";

  function cari(teks) {
    const keluar = [];
    let i = 0;
    while (i < teks.length) {
      if (teks[i] === SIMBOL) {
        let j = i + 1;
        while (j < teks.length && DIGIT.includes(teks[j])) j++;
        keluar.push({ start: i, len: Math.max(j - i, 1), digit: j > i + 1 ? teks.slice(i + 1, j) : "" });
        i = Math.max(j, i + 1);
      } else i++;
    }
    return keluar;
  }

  /** Pecah per klausa pada koma Arab (،) dan titik (.) — pembatas menempel di AKHIR baris. */
  function pecahKalimat(teks) {
    const bersih = teks.trim();
    if (!bersih) return [];
    const keluar = [];
    let kini = "";
    for (const c of bersih) {
      kini += c;
      if (c === "\u060C" || c === ".") { keluar.push(kini); kini = ""; }
    }
    if (kini.trim()) keluar.push(kini);
    return keluar;
  }

  return { cari, pecahKalimat };
})();

/* ---- 2g. Token kata (ColorizeUtil) -------------------------------------------------------- */

function tokenizeKata(teks) {
  const keluar = [];
  if (!teks) return keluar;
  let buf = "";
  let modeSpasi = false;
  const flush = () => { keluar.push({ spasi: modeSpasi, teks: buf }); buf = ""; };
  let pertama = true;
  for (const ch of teks) {
    const sp = /\s/.test(ch);
    if (pertama) { buf = ch; modeSpasi = sp; pertama = false; continue; }
    if (sp === modeSpasi) buf += ch;
    else { flush(); buf = ch; modeSpasi = sp; }
  }
  if (buf) flush();
  return keluar;
}

/* ═══ 3. Pipeline render Arab → DOM (port pipeline ArabicText aplikasi sumber) ════════════════ */

const RenderArab = (() => {
  const gelap = () => PENGATURAN.tema === "gelap";

  /** Baris bacaan: [{teks, tanda}] — tanda = digit tanda ayat (bisa ""), atau null. */
  function barisBacaan(teks) {
    if (teks.includes("\n")) {
      const keluar = [];
      teks.split("\n").forEach((potong) => keluar.push(...barisBacaan(potong)));
      return keluar;
    }
    const tanda = TandaAyat.cari(teks);
    const keluar = [];
    if (tanda.length === 0) {
      if (!PENGATURAN.komaBaris) {
        if (teks.trim()) keluar.push({ teks: teks.trim(), tanda: null });
        return keluar;
      }
      TandaAyat.pecahKalimat(teks).forEach((s) => keluar.push({ teks: s, tanda: null }));
      return keluar;
    }
    let kursor = 0;
    for (const t of tanda) {
      const ayat = teks.slice(kursor, t.start);
      if (!PENGATURAN.komaBaris) {
        keluar.push({ teks: ayat, tanda: t.digit });
      } else {
        const kalimat = TandaAyat.pecahKalimat(ayat);
        if (kalimat.length <= 1) {
          keluar.push({ teks: ayat, tanda: t.digit });
        } else {
          kalimat.forEach((s, i) => {
            if (i === kalimat.length - 1) keluar.push({ teks: s, tanda: t.digit });
            else keluar.push({ teks: s, tanda: null });
          });
        }
      }
      kursor = t.start + t.len;
    }
    if (kursor < teks.length) {
      const sisa = teks.slice(kursor);
      if (!PENGATURAN.komaBaris) {
        if (sisa.trim()) keluar.push({ teks: sisa.trim(), tanda: null });
      } else {
        TandaAyat.pecahKalimat(sisa).forEach((s) => keluar.push({ teks: s, tanda: null }));
      }
    }
    return keluar;
  }

  /** Rentang highlight gabungan: tajwid > waqaf > hamza-washal (potong-menumpuk). */
  function rentangGabungan(teks) {
    const tajwid = PENGATURAN.tajwid ? Tajwid.analisis(teks) : [];
    const waqaf = PENGATURAN.waqaf ? Waqaf.analisis(teks) : [];
    const hamza = PENGATURAN.tajwid ? HamzaWashal.analisis(teks) : [];
    if (!tajwid.length && !waqaf.length && !hamza.length) return [];

    const seg = tajwid.map((r) => ({ start: r.start, end: r.end, kelas: "tajwid-" + r.aturan }));
    const waqafSeg = [];
    for (const w of waqaf) {
      let s = w.start;
      for (const t of tajwid) {
        if (t.end <= s) continue;
        if (t.start >= w.end) break;
        if (t.start > s) {
          seg.push({ start: s, end: Math.min(t.start, w.end), kelas: "waqaf-tanda" });
          waqafSeg.push([s, Math.min(t.start, w.end)]);
        }
        s = Math.max(s, t.end);
        if (s >= w.end) break;
      }
      if (s < w.end) {
        seg.push({ start: s, end: w.end, kelas: "waqaf-tanda" });
        waqafSeg.push([s, w.end]);
      }
    }
    if (hamza.length) {
      const halangi = tajwid.map((t) => [t.start, t.end]).concat(waqafSeg).sort((a, b) => a[0] - b[0]);
      for (const h of hamza) {
        let s = h.start;
        for (const [bA, bB] of halangi) {
          if (bB <= s) continue;
          if (bA >= h.end) break;
          if (bA > s) seg.push({ start: s, end: Math.min(bA, h.end), kelas: "hamza-wasal" });
          s = Math.max(s, bB);
          if (s >= h.end) break;
        }
        if (s < h.end) seg.push({ start: s, end: h.end, kelas: "hamza-wasal" });
      }
    }
    seg.sort((a, b) => a.start - b.start);
    return seg;
  }

  /** Hias satu baris teks Arab ke dalam elemen div. */
  function hiasBaris(div, teks, hitung) {
    if (!teks) return;
    if (PENGATURAN.tajwid || PENGATURAN.waqaf) {
      const seg = rentangGabungan(teks);
      if (!seg.length) { div.appendChild(document.createTextNode(teks)); return; }
      let kursor = 0;
      for (const s of seg) {
        if (s.start > kursor) div.appendChild(document.createTextNode(teks.slice(kursor, s.start)));
        const span = document.createElement("span");
        span.className = s.kelas;
        span.textContent = teks.slice(s.start, s.end);
        div.appendChild(span);
        kursor = s.end;
      }
      if (kursor < teks.length) div.appendChild(document.createTextNode(teks.slice(kursor)));
      return;
    }
    if (PENGATURAN.warnaiKata) {
      for (const tok of tokenizeKata(teks)) {
        if (tok.spasi) { div.appendChild(document.createTextNode(tok.teks)); continue; }
        const span = document.createElement("span");
        span.className = hitung.nilai % 2 === 0 ? "kata-a" : "kata-b";
        span.textContent = tok.teks;
        hitung.nilai++;
        div.appendChild(span);
      }
      return;
    }
    div.appendChild(document.createTextNode(teks));
  }

  /** Render satu blok bacaan Arab (isi <p class="arab">). */
  function render(el, teksMentah) {
    el.textContent = "";
    const teks = PENGATURAN.komaArab ? KomaArab.tambah(teksMentah) : teksMentah;
    // Perataan "smart": ayat Qur'an (۝/۩) rata kanan; doa/dzikir/sholawat justifikasi.
    if (PENGATURAN.perataan === "smart") {
      el.classList.add(teks.includes("\u06DD") || teks.includes("\u06E9") ? "rata-kanan" : "rata-justifikasi");
    } else {
      el.classList.add("rata-" + PENGATURAN.perataan);
    }
    const hitung = { nilai: 0 };
    for (const b of barisBacaan(teks)) {
      const baris = document.createElement("span");
      baris.className = "baris-arab";
      hiasBaris(baris, b.teks, hitung);
      if (b.tanda !== null && b.tanda !== undefined) {
        const badge = document.createElement("span");
        badge.className = "tanda-ayat";
        badge.textContent = b.tanda;
        badge.setAttribute("aria-label", "Ayat " + b.tanda);
        baris.appendChild(badge);
      }
      el.appendChild(baris);
    }
  }

  return { render, barisBacaan };
})();

/* ═══ 4. Terapkan pengaturan (CSS variabel + tema) ═══════════════════════════════════════ */

function terapkanPengaturan() {
  const akar = document.body;
  const gelapSistem = PENGATURAN.tema === "sistem" &&
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  akar.classList.toggle("gelap", PENGATURAN.tema === "gelap" || gelapSistem);
  akar.classList.toggle("arab-tebal", !!PENGATURAN.tebal);
  // Tema halaman bacaan mengikuti tema aplikasi bila pilihannya "ikut" — kartu digambar
  // Router saat membuka layar; kelas ini hanya penanda cadangan untuk elemen awal.
  akar.classList.toggle("halaman-krem", PENGATURAN.temaHalaman === "krem");
  akar.classList.toggle("halaman-gelap", PENGATURAN.temaHalaman === "gelap");
  const f = MODE_FONT[PENGATURAN.font] || MODE_FONT.quran;
  akar.style.setProperty("--arab-font", f.family);
  akar.style.setProperty("--arab-ukuran", PENGATURAN.ukuran + "rem");
  akar.style.setProperty("--arab-tinggi", PENGATURAN.tinggiBaris);
  akar.style.setProperty("--arab-jarak-kalimat", PENGATURAN.jarakKalimat + "em");
  akar.style.setProperty("--arab-jarak-kata", PENGATURAN.jarakKata + "em");
  akar.style.setProperty("--arab-jarak-huruf", PENGATURAN.jarakHuruf + "em");
  simpanPengaturan();
}

/* ═══ 5. Panel Pengaturan ════════════════════════════════════════════════════════════════ */

const Panel = (() => {
  let panel = null;
  let isi = null; // wadah isi panel — diisi ulang setiap keadaan berubah (legenda bersyarat)

  function buat(tag, kelas, isi) {
    const e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (isi !== undefined) e.textContent = isi;
    return e;
  }

  /** Saklar (toggle) gaya aplikasi sumber: ikon + judul + lencana status + keterangan. */
  function saklar(opsi) {
    const baris = buat("button", "pg-saklar" + (opsi.nilai() ? " nyala" : ""));
    baris.type = "button";
    baris.setAttribute("aria-pressed", String(opsi.nilai()));
    const ikon = buat("span", "pg-ikon", opsi.ikon || "•");
    const badan = buat("div", "pg-badan");
    const atas = buat("div", "pg-judul");
    atas.appendChild(buat("span", null, opsi.judul));
    atas.appendChild(buat("span", "pg-lencana", opsi.nilai() ? (opsi.nyalaTeks || "Aktif") : (opsi.matiTeks || "Mati")));
    badan.appendChild(atas);
    badan.appendChild(buat("p", "pg-ket", opsi.ket || ""));
    const sulak = buat("span", "pg-sulak" + (opsi.nilai() ? " nyala" : ""));
    sulak.appendChild(buat("span", "pg-sulak-bola"));
    baris.appendChild(ikon);
    baris.appendChild(badan);
    baris.appendChild(sulak);
    baris.addEventListener("click", () => {
      opsi.set(!opsi.nilai());
      segarSemua();
      terapkanPengaturan();
      RenderSelesai();
    });
    return baris;
  }

  /** Slider angka dengan label + nilai. */
  function slider(opsi) {
    const wadah = buat("div", "pg-slider");
    const atas = buat("label", "pg-slider-atas");
    atas.appendChild(buat("span", null, opsi.judul));
    const nilai = buat("span", "pg-nilai", opsi.teks(opsi.nilai()));
    atas.appendChild(nilai);
    const input = document.createElement("input");
    input.type = "range";
    input.min = opsi.min; input.max = opsi.max; input.step = opsi.langkah;
    input.value = opsi.nilai();
    input.setAttribute("aria-label", opsi.judul);
    input.addEventListener("input", () => {
      opsi.set(parseFloat(input.value));
      nilai.textContent = opsi.teks(parseFloat(input.value));
      terapkanPengaturan();
      RenderSelesai();
    });
    wadah.appendChild(atas);
    wadah.appendChild(input);
    return wadah;
  }

  /** Tombol pilihan (chip) untuk nilai tetap: mode gulir, jeda, perataan, tema. */
  function pilihan(opsi) {
    const wadah = buat("div", "pg-pilihan-wadah");
    wadah.appendChild(buat("p", "pg-sub", opsi.judul));
    const baris = buat("div", "pg-pilihan");
    opsi.nilaiList.forEach((v) => {
      const b = buat("button", "pg-chip" + (opsi.nilai() === v.nilai ? " aktif" : ""), v.label);
      b.type = "button";
      b.addEventListener("click", () => {
        opsi.set(v.nilai);
        segarSemua();
        terapkanPengaturan();
        RenderSelesai();
      });
      baris.appendChild(b);
    });
    wadah.appendChild(baris);
    if (opsi.ket) wadah.appendChild(buat("p", "pg-ket", opsi.ket));
    return wadah;
  }

  /** Kartu pilihan font dengan contoh teks Arab per font. */
  function kartuFont(mode) {
    const f = MODE_FONT[mode];
    const aktif = PENGATURAN.font === mode;
    const kartu = buat("button", "pg-kartu-font" + (aktif ? " aktif" : ""));
    kartu.type = "button";
    kartu.setAttribute("aria-pressed", String(aktif));
    const contoh = buat("div", "pg-contoh-arab");
    contoh.style.fontFamily = f.family;
    contoh.textContent = "\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u0651\u064e\u0647\u0650 \u0627\u0644\u0631\u0651\u064e\u062d\u0652\u0645\u064e\u0670\u0646\u0650 \u0627\u0644\u0631\u0651\u064e\u062d\u0650\u064a\u0652\u0645\u0650. \u0627\u0644\u0652\u062d\u064e\u0645\u0652\u062f\u064f \u0644\u0650\u0644\u0651\u064e\u0647\u0650 \u0631\u064e\u0628\u0651\u0650 \u0627\u0644\u0652\u0639\u064e\u0670\u0644\u064e\u0645\u0650\u064a\u0652\u0646\u064e";
    kartu.appendChild(contoh);
    kartu.appendChild(buat("p", "pg-font-label", f.label));
    kartu.appendChild(buat("p", "pg-ket", f.ket));
    if (aktif) {
      const tanda = buat("span", "pg-font-aktif", "✓");
      kartu.appendChild(tanda);
    }
    kartu.addEventListener("click", () => {
      PENGATURAN.font = mode;
      segarSemua();
      terapkanPengaturan();
    });
    return kartu;
  }

  function legenda(aturan, contoh) {
    const kotak = buat("div", "pg-legenda");
    kotak.appendChild(buat("p", "pg-sub-kecil", "Kode warna"));
    aturan.forEach(([kelas, nama, ket, terang, gelap]) => {
      const baris = buat("div", "pg-legenda-baris");
      const swatch = buat("span", "pg-swatch " + kelas);
      baris.appendChild(swatch);
      baris.appendChild(buat("span", "pg-legenda-nama", nama));
      baris.appendChild(buat("span", "pg-legenda-ket", ket));
      kotak.appendChild(baris);
    });
    if (contoh) {
      kotak.appendChild(buat("p", "pg-sub-kecil", "Contoh (pratinjau):"));
      const p = buat("div", "pg-contoh-arab");
      RenderArab.render(p, contoh);
      kotak.appendChild(p);
    }
    return kotak;
  }

  function pratinjau() {
    const kotak = buat("div", "pg-pratinjau");
    kotak.appendChild(buat("p", "pg-sub-kecil", "Pratinjau langsung"));
    const arab = buat("div", "pg-contoh-arab");
    // Contoh berisi klausa + daftar " وَ" untuk melihat koma/koma-baris/warna/tajwid.
    const TEKS = "\u0627\u0644\u0652\u062d\u064e\u0645\u0652\u062f\u064f \u0644\u0650\u0644\u0651\u064e\u0647\u0650 \u0631\u064e\u0628\u0651\u0650 \u0627\u0644\u0652\u0639\u064e\u0670\u0644\u064e\u0645\u0650\u064a\u0652\u0646\u064e\u060c \u0648\u064e\u0627\u0644\u0635\u0651\u064e\u0644\u064e\u0627\u0629\u064f \u0648\u064e\u0627\u0644\u0633\u0651\u064e\u0644\u064e\u0627\u0645\u064f \u0639\u064e\u0644\u064e\u0649 \u0631\u064e\u0633\u064f\u0648\u0652\u0644\u0650 \u0627\u0644\u0644\u0651\u064e\u0647\u0650\u060c \u0648\u064e\u0639\u064e\u0644\u064e\u0649\u0670 \u0627\u0644\u0650\u0647\u0652\u0644\u0650 \u0648\u064e\u0623\u064e\u0635\u0652\u062d\u064e\u0627\u0628\u0650\u0647\u0650 \u0623\u064e\u062c\u0652\u0645\u064e\u0639\u0650\u064a\u0652\u0646\u064e.";
    RenderArab.render(arab, TEKS);
    if (PENGATURAN.arab) kotak.appendChild(arab);
    if (PENGATURAN.latin) kotak.appendChild(buat("p", "pg-pratinjau-latin", "Alhamdulillahi rabbil-'âlamîn, wash-shalâtu was-salâmu 'alâ rasûlillâh, wa 'alâ âlihi wa ashâbihi ajma'în."));
    if (PENGATURAN.terjemahan) kotak.appendChild(buat("p", "pg-pratinjau-terjemahan", "Segala puji bagi Allah, Tuhan semesta alam, serta sholawat dan salam atas Rasulullah, keluarga, dan para sahabatnya seluruhnya."));
    if (!PENGATURAN.arab && !PENGATURAN.latin && !PENGATURAN.terjemahan) {
      kotak.appendChild(buat("p", "pg-ket", "Semua tampilan disembunyikan. Aktifkan minimal satu."));
    }
    return kotak;
  }

  /** Isi ulang seluruh panel — legenda/pratinjau bergantung keadaan ikut segar. */
  function isiUlang() {
    if (!isi) return;
    const posisiGulir = isi.scrollTop;
    isi.textContent = "";
    isi.appendChild(bagianTema());
    isi.appendChild(bagianTampilan());
    isi.appendChild(bagianAutoscroll());
    isi.appendChild(bagianArab());
    isi.appendChild(pratinjau());

    const kaki = buat("div", "pg-kaki");
    const reset = buat("button", "pg-reset", "↺ Reset semua pengaturan");
    reset.type = "button";
    reset.addEventListener("click", () => {
      Object.assign(PENGATURAN, BAWAAN_PENGATURAN);
      terapkanPengaturan();
      isiUlang();
      RenderSelesai();
      GulirOtomatis.pakaiVisibilitas();
    });
    kaki.appendChild(reset);
    isi.appendChild(kaki);
    isi.scrollTop = posisiGulir;
  }

  function segarSemua() {
    isiUlang();
  }

  function bagianTampilan() {
    const wadah = buat("div", "pg-bagian");
    wadah.appendChild(buat("h3", "pg-bagian-judul", "Tampilan Bacaan"));
    wadah.appendChild(saklar({
      judul: "Teks Arab", ikon: "ع", ket: "Tulisan Arab berharakat (font diatur di Pengaturan Teks Arab)",
      nilai: () => PENGATURAN.arab, set: (v) => { PENGATURAN.arab = v; },
    }));
    wadah.appendChild(saklar({
      judul: "Transliterasi Latin", ikon: "Aa",
      ket: "Teks Arab dalam huruf Latin (mis: Bismillâhir-rahmânir-rahîm)",
      nilai: () => PENGATURAN.latin, set: (v) => { PENGATURAN.latin = v; },
    }));
    wadah.appendChild(saklar({
      judul: "Terjemahan Indonesia", ikon: "ID",
      ket: "Arti/terjemahan bahasa Indonesia",
      nilai: () => PENGATURAN.terjemahan, set: (v) => { PENGATURAN.terjemahan = v; },
    }));
    wadah.appendChild(saklar({
      judul: "Tombol Tasbih Melayang", ikon: "٠",
      ket: "Tombol bundar di kartu bacaan berulang (7x, 11x, 100x…): tap = +1 sampai target, tahan >3 dtk = reset ke 0, tahan >5 dtk = tombol menghilang. Menyalakan kembalikannya.",
      nilai: () => PENGATURAN.tasbihMelayang, set: (v) => { PENGATURAN.tasbihMelayang = v; },
    }));
    wadah.appendChild(saklar({
      judul: "Koma pada Teks Arab", ikon: "،",
      ket: "Tambahkan koma (،) sebelum sambungan وَ mengikuti koma di terjemahan — ayat Al-Qur'an tidak diubah.",
      nilai: () => PENGATURAN.komaArab, set: (v) => { PENGATURAN.komaArab = v; },
    }));
    wadah.appendChild(saklar({
      judul: "Koma = Baris Baru", ikon: "¶",
      ket: "Mulai baris baru pada setiap koma (،) dan titik (.) — seperti tata letak kitab tahlil. Matikan agar teks mengalir satu paragraf.",
      nyalaTeks: "Baris Baru", matiTeks: "Paragraf",
      nilai: () => PENGATURAN.komaBaris, set: (v) => { PENGATURAN.komaBaris = v; },
    }));
    wadah.appendChild(saklar({
      judul: "Warnai Kata Arab", ikon: "◐",
      ket: "Setiap kata Arab diberi warna bergantian agar mudah dibedakan (tema terang: hitam & biru tua; gelap: putih & abu terang).",
      nilai: () => PENGATURAN.warnaiKata, set: (v) => { PENGATURAN.warnaiKata = v; },
    }));
    wadah.appendChild(saklar({
      judul: "Tajwid", ikon: "ن",
      ket: "Warnai hukum bacaan: Izhar, Ikhfa, Idgham, Iqlab, Ghunnah, Qalqalah — plus tanda Hamzatul Washal. Teks tidak diubah. Saat aktif, pewarnaan kata ditunda.",
      nilai: () => PENGATURAN.tajwid, set: (v) => { PENGATURAN.tajwid = v; },
    }));
    if (PENGATURAN.tajwid) wadah.appendChild(legenda(Tajwid.ATURAN, HamzaWashal.CONTOH));
    wadah.appendChild(saklar({
      judul: "Warnai Waqaf", ikon: "وقف",
      ket: "Warnai huruf yang cara bacanya berubah ketika berhenti: Waqaf bil Iskan, Mad Aridh Lissukun, Mad Iwadh — warna biru di akhir klausa/ayat/teks.",
      nilai: () => PENGATURAN.waqaf, set: (v) => { PENGATURAN.waqaf = v; },
    }));
    if (PENGATURAN.waqaf) wadah.appendChild(legenda(Waqaf.ATURAN, Waqaf.CONTOH));
    return wadah;
  }

  function bagianAutoscroll() {
    const wadah = buat("div", "pg-bagian");
    wadah.appendChild(buat("h3", "pg-bagian-judul", "Gulir Otomatis"));
    wadah.appendChild(saklar({
      judul: "Gulir Otomatis", ikon: "⏵",
      ket: "Aktifkan untuk menampilkan tombol play/pause melayang di kanan layar. Ketuk layar 1× atau tahan = jeda; ketuk lagi = lanjut.",
      nilai: () => PENGATURAN.autoscrollAktif, set: (v) => { PENGATURAN.autoscrollAktif = v; GulirOtomatis.pakaiVisibilitas(); },
    }));
    if (PENGATURAN.autoscrollAktif) {
      wadah.appendChild(pilihan({
        judul: "Mode Gulir",
        nilaiList: [
          { nilai: "terus", label: "Terus-menerus — halaman menggulir halus tanpa henti" },
          { nilai: "blok", label: "Per Blok — lompat dari satu bagian ke bagian berikutnya" },
        ],
        nilai: () => PENGATURAN.autoscrollMode, set: (v) => { PENGATURAN.autoscrollMode = v; },
      }));
      wadah.appendChild(slider({
        judul: "Kecepatan Gulir", min: 0.1, max: 25, langkah: 0.1,
        nilai: () => PENGATURAN.autoscrollKecepatan,
        set: (v) => { PENGATURAN.autoscrollKecepatan = v; },
        teks: (v) => v.toFixed(1),
      }));
      if (PENGATURAN.autoscrollMode === "terus") {
        wadah.appendChild(pilihan({
          judul: "Jeda per Bagian — berhenti sesaat setiap masuk bagian baru",
          nilaiList: [
            { nilai: 0, label: "Mati" }, { nilai: 2, label: "2 dtk" },
            { nilai: 5, label: "5 dtk" }, { nilai: 10, label: "10 dtk" },
          ],
          nilai: () => PENGATURAN.autoscrollJeda, set: (v) => { PENGATURAN.autoscrollJeda = v; },
        }));
      }
    }
    return wadah;
  }

  function bagianArab() {
    const wadah = buat("div", "pg-bagian");
    wadah.appendChild(buat("h3", "pg-bagian-judul", "Pengaturan Teks Arab"));
    const kisi = buat("div", "pg-kisi-font");
    URUTAN_FONT.forEach((m) => kisi.appendChild(kartuFont(m)));
    wadah.appendChild(kisi);
    wadah.appendChild(saklar({
      judul: "Mode Tebal (Teks Arab)", ikon: "B",
      ket: "Tebalkan huruf Arab untuk keterbacaan maksimal — nyaman dibaca dari kejauhan saat majelis.",
      nyalaTeks: "ON", matiTeks: "OFF",
      nilai: () => PENGATURAN.tebal, set: (v) => { PENGATURAN.tebal = v; },
    }));
    const tipografi = buat("div", "pg-tipografi");
    tipografi.appendChild(buat("p", "pg-sub", "Tipografi"));
    tipografi.appendChild(slider({
      judul: "Ukuran Huruf", min: 1.2, max: 3.2, langkah: 0.05,
      nilai: () => PENGATURAN.ukuran, set: (v) => { PENGATURAN.ukuran = v; },
      teks: (v) => v.toFixed(2) + " rem",
    }));
    tipografi.appendChild(slider({
      judul: "Jarak Antarbaris", min: 1.4, max: 3.2, langkah: 0.05,
      nilai: () => PENGATURAN.tinggiBaris, set: (v) => { PENGATURAN.tinggiBaris = v; },
      teks: (v) => v.toFixed(2),
    }));
    tipografi.appendChild(slider({
      judul: "Jarak Antar Kalimat (Arab)", min: 0, max: 1.5, langkah: 0.05,
      nilai: () => PENGATURAN.jarakKalimat, set: (v) => { PENGATURAN.jarakKalimat = v; },
      teks: (v) => v.toFixed(2) + " em",
    }));
    tipografi.appendChild(slider({
      judul: "Jarak Antarkata", min: 0, max: 0.6, langkah: 0.01,
      nilai: () => PENGATURAN.jarakKata, set: (v) => { PENGATURAN.jarakKata = v; },
      teks: (v) => v.toFixed(2) + " em",
    }));
    tipografi.appendChild(slider({
      judul: "Jarak Antar Huruf", min: 0, max: 0.15, langkah: 0.005,
      nilai: () => PENGATURAN.jarakHuruf, set: (v) => { PENGATURAN.jarakHuruf = v; },
      teks: (v) => v.toFixed(3) + " em",
    }));
    wadah.appendChild(tipografi);
    wadah.appendChild(pilihan({
      judul: "Perataan Teks Arab",
      nilaiList: [
        { nilai: "smart", label: "Smart (Adaptif)" },
        { nilai: "kanan", label: "Kanan" },
        { nilai: "justifikasi", label: "Rata Kanan-Kiri" },
        { nilai: "tengah", label: "Tengah" },
      ],
      ket: "Smart: ayat Al-Qur'an (bertanda ۝) otomatis rata kanan gaya Mushaf; doa, dzikir, dan sholawat rata kanan-kiri.",
      nilai: () => PENGATURAN.perataan, set: (v) => { PENGATURAN.perataan = v; },
    }));
    return wadah;
  }

  function bagianTema() {
    return pilihan({
      judul: "Tema",
      nilaiList: [
        { nilai: "terang", label: "☀ Terang" },
        { nilai: "gelap", label: "🌙 Gelap" },
      ],
      nilai: () => PENGATURAN.tema,
      set: (v) => { PENGATURAN.tema = v; },
    });
  }

  function bangun() {
    panel = buat("div", "pg-panel");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Pengaturan tampilan bacaan");
    const kepala = buat("div", "pg-kepala");
    kepala.appendChild(buat("h2", null, "⚙ Pengaturan"));
    kepala.appendChild(buat("p", "pg-ket", "Tampilan bacaan, teks Arab, gulir otomatis, dan tema — tersimpan otomatis di peramban ini."));
    const tutup = buat("button", "pg-tutup", "✕");
    tutup.type = "button";
    tutup.setAttribute("aria-label", "Tutup pengaturan");
    tutup.addEventListener("click", tutupPanel);
    kepala.appendChild(tutup);
    panel.appendChild(kepala);

    isi = buat("div", "pg-isi");
    isiUlang();
    panel.appendChild(isi);

    const latar = buat("div", "pg-latar");
    latar.addEventListener("click", tutupPanel);
    document.body.appendChild(latar);
    document.body.appendChild(panel);
  }

  function bukaPanel() {
    if (!panel) bangun();
    panel.hidden = false;
    panel.previousElementSibling.hidden = false;
    document.body.classList.add("panel-terbuka");
  }

  function tutupPanel() {
    if (!panel) return;
    panel.hidden = true;
    panel.previousElementSibling.hidden = true;
    document.body.classList.remove("panel-terbuka");
  }

  return { buka: bukaPanel, tutup: tutupPanel, segarSemua };
})();

/* ═══ 6. Gulir otomatis (port AutoScroll aplikasi sumber: terus-menerus / per blok + FAB) ═════ */

const GulirOtomatis = (() => {
  let fab = null;
  let sesi = { aktif: false, jeda: false };
  let putaran = 0;       // id putaran loop aktif — membatalkan loop lama saat berubah
  let dragOffset = { x: 0, y: 0 };

  /** Percepatan px/dtk — formula aplikasi sumber: 12 + kecepatan × 18. */
  function pxPerDetik() { return 12 + PENGATURAN.autoscrollKecepatan * 18; }
  /** Jeda antar lompatan (blok): clamp(7000 / kecepatan, 700, 30000) ms. */
  function jedaBlokMs() {
    const k = PENGATURAN.autoscrollKecepatan > 0 ? PENGATURAN.autoscrollKecepatan : 1;
    return Math.min(30000, Math.max(700, 7000 / k));
  }

  function kartuBacaan() {
    return [...document.querySelectorAll("#daftar-bacaan article")];
  }

  function muatPosisi() {
    try { dragOffset = JSON.parse(localStorage.getItem(KUNCI_FAB) || '{"x":0,"y":0}'); }
    catch (e) { dragOffset = { x: 0, y: 0 }; }
  }
  function simpanPosisi() {
    localStorage.setItem(KUNCI_FAB, JSON.stringify(dragOffset));
  }

  function terapkanPosisi() {
    if (!fab) return;
    const maksX = 0, minY = -(window.innerHeight - 160);
    fab.style.transform =
      "translate(" + Math.min(maksX, Math.max(-window.innerWidth + 80, dragOffset.x)) + "px," +
      Math.min(40, Math.max(minY, dragOffset.y)) + "px)";
  }

  function buatFab() {
    fab = document.createElement("button");
    fab.className = "fab-gulir";
    fab.type = "button";
    fab.setAttribute("aria-label", "Mulai/jeda gulir otomatis");
    fab.innerHTML = '<span class="fab-ikon">▶</span>';
    document.body.appendChild(fab);
    muatPosisi();
    terapkanPosisi();
    fab.addEventListener("click", () => {
      if (fab._geser) { fab._geser = false; return; }
      if (sesi.aktif) { sesi.aktif = false; sesi.jeda = false; }
      else { sesi.aktif = true; sesi.jeda = false; mulai(); }
      perbaruiIkon();
    });
    // Geser posisi FAB — tersimpan agar tetap di tempat pilihan pengguna (seperti aplikasi sumber).
    let mulaiX = 0, mulaiY = 0, geser = false;
    fab.addEventListener("pointerdown", (e) => {
      mulaiX = e.clientX - dragOffset.x; mulaiY = e.clientY - dragOffset.y; geser = false;
      fab.setPointerCapture(e.pointerId);
    });
    fab.addEventListener("pointermove", (e) => {
      if (e.buttons === 0) return;
      const nx = e.clientX - mulaiX, ny = e.clientY - mulaiY;
      if (Math.abs(nx - dragOffset.x) > 4 || Math.abs(ny - dragOffset.y) > 4) geser = true;
      dragOffset = { x: nx, y: ny };
      terapkanPosisi();
    });
    fab.addEventListener("pointerup", () => {
      fab._geser = geser;
      if (geser) simpanPosisi();
    });
  }

  function perbaruiIkon() {
    const berjalan = sesi.aktif && !sesi.jeda;
    fab.classList.toggle("berjalan", berjalan);
    fab.querySelector(".fab-ikon").textContent = berjalan ? "⏸" : "▶";
  }

  function mulai() {
    putaran++;
    const id = putaran;
    if (PENGATURAN.autoscrollMode === "terus") gulirTerus(id);
    else gulirBlok(id);
  }

  function gulirTerus(id) {
    let terakhir = performance.now();
    let tahanSampai = 0;
    let terlihatTerakhir = -1;
    const langkah = (waktu) => {
      if (id !== putaran || !sesi.aktif) return;
      const dt = Math.max(0, waktu - terakhir) / 1000;
      terakhir = waktu;
      if (!sesi.jeda && waktu >= tahanSampai) {
        window.scrollBy(0, pxPerDetik() * dt);
        // Jeda per bagian: indeks kartu pertama yang masuk layar bertambah → tahan.
        const kartu = kartuBacaan();
        let terlihat = 0;
        for (let i = 0; i < kartu.length; i++) {
          if (kartu[i].getBoundingClientRect().top >= 0) { terlihat = i; break; }
          terlihat = i;
        }
        if (terlihatTerakhir >= 0 && terlihat > terlihatTerakhir && PENGATURAN.autoscrollJeda > 0) {
          tahanSampai = waktu + PENGATURAN.autoscrollJeda * 1000;
        }
        terlihatTerakhir = terlihat;
      }
      const bawah = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      if (bawah) { sesi.aktif = false; perbaruiIkon(); return; }
      requestAnimationFrame(langkah);
    };
    requestAnimationFrame(langkah);
  }

  function gulirBlok(id) {
    let indeks = -1;
    const langkah = () => {
      if (id !== putaran || !sesi.aktif) return;
      const kartu = kartuBacaan();
      indeks++;
      if (indeks >= kartu.length) {
        sesi.aktif = false; perbaruiIkon(); return;
      }
      kartu[indeks].scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(langkah, jedaBlokMs());
    };
    setTimeout(langkah, 300);
  }

  /** Ketuk layar bacaan 1× / tahan = jeda-atau-lanjut (hanya saat gulir aktif). */
  function pasangKetuk() {
    const utama = document.querySelector("main");
    if (!utama) return;
    let timer = null;
    utama.addEventListener("click", (e) => {
      if (!sesi.aktif) return;
      if (e.target.closest("button, input, a, summary")) return;
      sesi.jeda = !sesi.jeda;
      perbaruiIkon();
    });
  }

  function pakaiVisibilitas() {
    if (!fab) buatFab();
    fab.hidden = !PENGATURAN.autoscrollAktif;
    if (!PENGATURAN.autoscrollAktif) { sesi = { aktif: false, jeda: false }; putaran++; }
  }

  function pasang() {
    buatFab();
    pasangKetuk();
    pakaiVisibilitas();
    window.addEventListener("resize", terapkanPosisi);
  }

  return { pasang, pakaiVisibilitas };
})();

/* ═══ 7. Inisialisasi ════════════════════════════════════════════════════════════════════ */

/** Render ulang daftar bacaan setelah pengaturan berubah (didefinisikan aplikasi.js). */
function RenderSelesai() {
  if (typeof window.render === "function") window.render();
}

terapkanPengaturan();
document.addEventListener("DOMContentLoaded", () => {
  GulirOtomatis.pasang();
  const tombol = document.getElementById("tombol-pengaturan");
  if (tombol) tombol.addEventListener("click", Panel.buka);
});
