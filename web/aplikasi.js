/* MIHRAB Web — aplikasi lengkap ≡ aplikasi Android (permintaan pengguna, 2026-12-13:
 * "jadikan sama dengan full app androidnya untuk ui dan kontennya").
 *
 * Router satu halaman dengan tab bawah empat bagian — sama dengan AppNav.kt Android:
 * Beranda, Ibadah, Alat, Pengaturan. Setiap layar didefinisikan di web/js/layar_bacaan.js
 * dan web/js/layar_alat.js (registri `Layar`), pengaturan tampilan bacaan tetap di
 * pengaturan.js (panel RenderArab tetap utuh), preferensi jadwal/aplikasi di js/data.js.
 */
"use strict";

const Router = {
  rute: "beranda",
  tumpukan: [],
  _wakeLock: null,

  /** Buka rute — "tahlil", "dzikir/setelah_sholat", "sholat/subuh", "keterangan/jadwal". */
  async go(rute) {
    if (rute !== this.rute) this.tumpukan.push(this.rute);
    await this._buka(rute);
  },

  async kembali() {
    const sebelumnya = this.tumpukan.pop() || "beranda";
    await this._buka(sebelumnya);
  },

  /** Render ulang layar aktif — dipakai setelah preferensi/aksi mengubah isi. */
  async segar() {
    await this._buka(this.rute, true);
  },

  async _buka(rute, segarUlang = false) {
    this.rute = rute;
    const [kunci, param] = rute.split("/");
    const wadah = document.getElementById("layar");
    if (!wadah) return;
    // Gulir ke atas, tutup lembar aksi, matikan murottal antar layar (kecuali segar ulang).
    window.scrollTo({ top: 0 });
    if (!segarUlang) {
      Kartu.tutupLembar();
      Murottal.hentikan();
      layarPenuh(false);
    }
    // Tema halaman bacaan (krem/gelap) — kelas pada wadah isi.
    wadah.classList.remove("halaman-krem", "halaman-gelap");
    const temaHalaman = PENGATURAN.temaHalaman || "ikut";
    if (temaHalaman === "krem") wadah.classList.add("halaman-krem");
    if (temaHalaman === "gelap") wadah.classList.add("halaman-gelap");
    // Render layar: pola param didahulukan ("dzikir/<id>" → Layar["dzikir/:id"], dan dua-param
    // "dzikir/<grup>/<no>" → Layar["dzikir/:id/:no"] untuk layar rinci doa), baru kunci eksak
    // ("tahlil"). Bila param ada tetapi polanya tak terdaftar, jatuh ke kunci.
    wadah.textContent = "";
    const [param1, param2] = param ? param.split("/") : [param];
    const pembuka =
      (param2 !== undefined && Layar[`${kunci}/:id/:no`]) ||
      (param && Layar[`${kunci}/:id`]) ||
      Layar[kunci];
    if (!pembuka) {
      wadah.appendChild(kosong("Layar tidak dikenal: " + rute));
      return;
    }
    try {
      await pembuka(wadah,
        param2 !== undefined && pembuka === Layar[`${kunci}/:id/:no`]
          ? { id: param1, no: param2 }
          : { id: param });
    } catch (e) {
      wadah.textContent = "";
      wadah.appendChild(el("p", "galat", "Konten gagal dimuat: " + e.message +
        " — buka halaman ini melalui server, bukan lewat berkas langsung."));
      console.error(e);
    }
    // Tab aktif + bottom bar disembunyikan saat mode layar penuh bacaan.
    document.querySelectorAll("#tab-bar button").forEach((b) => {
      b.classList.toggle("aktif", b.dataset.rute === kunci);
    });
    document.getElementById("tab-bar").hidden = document.body.classList.contains("layar-penuh");
    this._aturWakeLock();
  },

  /** Tetap menyala (KEEP_ON) — Wake Lock saat layar bacaan terbuka. */
  async _aturWakeLock() {
    try {
      const layarBacaan = ["tahlil", "yasin", "dzikir", "sholat-ghaib", "sholat-jenazah", "iqomah"]
        .includes(this.rute.split("/")[0]) || this.rute.startsWith("dzikir/");
      if (PENGATURAN.tetapMenyala && layarBacaan && "wakeLock" in navigator) {
        if (!this._wakeLock) this._wakeLock = await navigator.wakeLock.request("screen");
      } else if (this._wakeLock) {
        await this._wakeLock.release();
        this._wakeLock = null;
      }
    } catch { /* wake lock tak didukung */ }
  },
};

window.render = () => Router.segar(); // dipakai RenderSelesai() di pengaturan.js

/* ═══ Pengingat adzan saat halaman terbuka (web: Notification API) ════════════════════════ */

const PengingatWeb = {
  _terkirim: new Set(),
  mulai() {
    setInterval(() => this._periksa(), 30000);
    this._periksa();
  },
  _periksa() {
    if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const on = (Simpanan.get("adzanOn") || "").split(",");
    try {
      const times = JadwalHariIni.semua({
        lat: Simpanan.get("lat"), lon: Simpanan.get("lon"), metode: Simpanan.get("metode"),
        asar: Simpanan.get("asar"), tz: Simpanan.get("tz"), corr: Simpanan.get("corr"),
      }, now);
      const jam = times.map(FormatWaktu.jamMenit);
      JadwalHariIni.LIMA_WAKTU.forEach((w, i) => {
        if (on[i] !== "true") return;
        const [h, m] = jam[i].split(":").map(Number);
        const target = h * 60 + m;
        const pra = Simpanan.get("adzanPreMin") || 0;
        const kunci = `${FormatWaktu.iso(now)}-${w}`;
        if ((nowMin === target - pra || nowMin === target) && !this._terkirim.has(kunci)) {
          this._terkirim.add(kunci);
          const imsak = w === "Subuh" && Simpanan.get("imsakOn")
            ? `\nImsak ±${Simpanan.get("imsakMin")} menit sebelumnya.` : "";
          new Notification("MIHRAB", {
            body: `${nowMin === target ? "Masuk" : "Menjelang"} waktu ${w} — ${jam[i]}.${imsak}`,
          });
        }
      });
    } catch { /* jadwal gagal — pengingat dilewati */ }
  },
};

/* ═══ Onboarding sekali di awal (feature/onboarding) ══════════════════════════════════════ */

const HALAMAN_ONBOARDING = [
  ["Assalamu'alaikum",
    "Selamat datang di MIHRAB — Sahabat Ibadah Muslim. Bacaan Surat Yasin dan tahlil lengkap " +
    "dengan terjemahannya — semuanya tersimpan di perangkat dan tetap dapat dibaca tanpa " +
    "sambungan internet."],
  ["Amalan harian",
    "Dzikir pagi & petang, doa harian, tasbih digital, Asmaul Husna, kalkulator zakat, kalender, " +
    "hingga catatan tahlil almarhum dan khataman Yasin — satu aplikasi untuk kebiasaan harian Anda."],
  ["Waktu sholat & pengingat",
    "Jadwal sholat dihitung di perangkat sesuai lokasi dan metode pilihan Anda, dilengkapi " +
    "pengingat adzan dan imsak, arah kiblat, serta widget jadwal di layar utama. Seluruh " +
    "pengaturannya berkumpul di satu tempat: tab Pengaturan."],
];

function onboardingBuka() {
  const latar = document.getElementById("onboarding");
  latar.hidden = false;
  let posisi = 0;
  const judul = latar.querySelector(".on-judul");
  const isi = latar.querySelector(".on-isi");
  const titik = latar.querySelector(".on-titik");
  const kembali = latar.querySelector(".on-kembali");
  const lanjut = latar.querySelector(".on-lanjut");
  const gambar = () => {
    judul.textContent = HALAMAN_ONBOARDING[posisi][0];
    isi.textContent = HALAMAN_ONBOARDING[posisi][1];
    titik.textContent = "";
    HALAMAN_ONBOARDING.forEach((_, i) => {
      titik.appendChild(el("span", "titik-on" + (i === posisi ? " aktif" : "")));
    });
    kembali.hidden = posisi === 0;
    lanjut.textContent = posisi === HALAMAN_ONBOARDING.length - 1 ? "Mulai" : "Lanjut";
  };
  kembali.addEventListener("click", () => { if (posisi > 0) { posisi -= 1; gambar(); } });
  lanjut.addEventListener("click", () => {
    if (posisi < HALAMAN_ONBOARDING.length - 1) { posisi += 1; gambar(); return; }
    Simpanan.set("onboardingSelesai", true);
    latar.hidden = true;
  });
  gambar();
}

/* ═══ Layar Pengaturan (feature/settings — paritas tab Pengaturan Android) ════════════════ */

Layar.pengaturan = (wadah) => {
  const kolom = kolomLayar(wadah);
  kepalaLayar(wadah, "Pengaturan", { kembali: false });
  const saklarBacaan = (judul, kunci, ket, ikon = "•") => {
    const b = el("button", "pg-saklar" + (PENGATURAN[kunci] ? " nyala" : ""));
    b.type = "button";
    b.setAttribute("aria-pressed", String(!!PENGATURAN[kunci]));
    const badan = el("div", "pg-badan");
    badan.appendChild(el("div", "pg-judul", judul));
    badan.appendChild(el("p", "pg-ket", ket));
    const sulak = el("span", "pg-sulak" + (PENGATURAN[kunci] ? " nyala" : ""));
    sulak.appendChild(el("span", "pg-sulak-bola"));
    b.append(el("span", "pg-ikon", ikon), badan, sulak);
    b.addEventListener("click", () => {
      PENGATURAN[kunci] = !PENGATURAN[kunci];
      simpanPengaturan();
      terapkanPengaturan();
      Router.segar();
    });
    return b;
  };
  const saklarSimpanan = (judul, kunci, ket, ikon = "•") => {
    const b = el("button", "pg-saklar" + (Simpanan.get(kunci) ? " nyala" : ""));
    b.type = "button";
    b.setAttribute("aria-pressed", String(!!Simpanan.get(kunci)));
    const badan = el("div", "pg-badan");
    badan.appendChild(el("div", "pg-judul", judul));
    badan.appendChild(el("p", "pg-ket", ket));
    const sulak = el("span", "pg-sulak" + (Simpanan.get(kunci) ? " nyala" : ""));
    sulak.appendChild(el("span", "pg-sulak-bola"));
    b.append(el("span", "pg-ikon", ikon), badan, sulak);
    b.addEventListener("click", () => {
      Simpanan.set(kunci, !Simpanan.get(kunci));
      Router.segar();
    });
    return b;
  };
  const slider = (judul, bawaan, min, maks, langkah, kunci, bentuk = (v) => String(v)) => {
    const kotak = el("div", "pg-slider");
    const atas = el("div", "pg-slider-atas");
    atas.appendChild(el("span", null, judul));
    const nilai = el("span", "pg-nilai", bentuk(PENGATURAN[kunci] ?? bawaan));
    atas.appendChild(nilai);
    const inp = el("input");
    inp.type = "range";
    inp.min = min; inp.max = maks; inp.step = langkah;
    inp.value = PENGATURAN[kunci] ?? bawaan;
    inp.addEventListener("input", () => {
      PENGATURAN[kunci] = parseFloat(inp.value);
      nilai.textContent = bentuk(PENGATURAN[kunci]);
      simpanPengaturan();
      terapkanPengaturan();
    });
    kotak.append(atas, inp);
    return kotak;
  };
  const chips = (judul, opsi, nilaiAktif, pilih) => {
    const kotak = el("div", "pg-pilihan-wrap");
    kotak.appendChild(el("span", "kecil", judul));
    const baris = el("div", "pg-pilihan");
    opsi.forEach(([label, nilai]) => {
      const c = filterChip(label, nilaiAktif === nilai, () => { pilih(nilai); });
      baris.appendChild(c);
    });
    kotak.appendChild(baris);
    return kotak;
  };

  // ── Tampilan aplikasi ──
  bagianJudul("Tampilan aplikasi", kolom);
  kolom.appendChild(chips("Tema aplikasi",
    [["Terang", "terang"], ["Gelap", "gelap"], ["Sistem", "sistem"]],
    PENGATURAN.tema || "terang", (v) => { PENGATURAN.tema = v; simpanPengaturan(); terapkanPengaturan(); Router.segar(); }));
  kolom.appendChild(saklarBacaan("Tetap menyala saat membaca",
    "tetapMenyala",
    "Layar perangkat tidak padam di layar Yasin, Tahlil, Dzikir, dan Sholat Ghaib/Jenazah " +
    "(Wake Lock bila didukung peramban).", "☀"));
  kolom.appendChild(saklarSimpanan("Kartu Info Islami harian",
    "infoCard",
    "Kartu informasi harian di beranda — isinya berganti mengikuti tanggal.", "✦"));

  // ── Tampilan bacaan ──
  bagianJudul("Tampilan bacaan", kolom);
  kolom.append(
    saklarBacaan("Teks Arab", "arab", "Tulisan Arab berharakat (font diatur di Pengaturan Teks Arab)", "ع"),
    saklarBacaan("Transliterasi Latin", "latin", "Teks Arab dalam huruf Latin", "Aa"),
    saklarBacaan("Terjemahan Indonesia", "terjemahan", "Arti/terjemahan bahasa Indonesia", "ID"),
    slider("Ukuran Huruf Arab", 1.75, 1.2, 3.2, 0.05, "ukuran", (v) => v.toFixed(2) + "rem"),
    slider("Jarak antarbaris Arab", 1.6, 1.2, 2.4, 0.05, "tinggiBaris", (v) => v.toFixed(2)),
  );
  kolom.appendChild(chips("Tema halaman bacaan",
    [["Ikut tema", "ikut"], ["Krem", "krem"], ["Gelap", "gelap"]],
    PENGATURAN.temaHalaman || "ikut", (v) => { PENGATURAN.temaHalaman = v; simpanPengaturan(); terapkanPengaturan(); Router.segar(); }));
  kolom.appendChild(tombolTeks("Teks Arab lanjutan — font, tajwid, waqaf, koma, gulir otomatis",
    () => Panel.buka(), "tombol-teks outline"));

  // ── Penghitung & tasbih ──
  bagianJudul("Penghitung & Tasbih", kolom);
  kolom.append(
    saklarBacaan("Penghitung ulangan",
      "penghitung",
      "Tombol + dan − hitungan di layar Tahlil dan Dzikir; mati secara bawaan agar layar " +
      "bacaan tetap bersih — hitungan yang pernah tersimpan tidak hilang.", "±"),
    saklarBacaan("Tombol Tasbih Melayang",
      "tasbihMelayang",
      "Tombol bundar di kartu bacaan berulang (7x, 11x, 100x…): tap = +1 sampai target, " +
      "tahan >3 dtk = reset ke 0, tahan >5 dtk = tombol menghilang. Menyalakan kembalinya " +
      "mengembalikan tombol yang pernah dihilangkan.", "٠"),
  );
  kolom.appendChild(chips("Umpan balik ketukan Tasbih",
    [["Diam", "diam"], ["Getar", "getar"], ["Beep", "beep"]],
    Simpanan.get("umbalTasbih"), (v) => { Simpanan.set("umbalTasbih", v); Router.segar(); }));
  if (Simpanan.get("umbalTasbih") === "beep") {
    const kotakVol = el("div", "pg-slider");
    const atas = el("div", "pg-slider-atas");
    atas.append(el("span", null, "Volume beep"),
      el("span", "pg-nilai", Math.round(Simpanan.get("volBeep") * 100) + "%"));
    const inp = el("input");
    inp.type = "range"; inp.min = 0; inp.max = 1; inp.step = 0.05;
    inp.value = Simpanan.get("volBeep");
    inp.addEventListener("input", () => {
      Simpanan.set("volBeep", parseFloat(inp.value));
      atas.querySelector(".pg-nilai").textContent = Math.round(Simpanan.get("volBeep") * 100) + "%";
    });
    kotakVol.append(atas, inp);
    kolom.appendChild(kotakVol);
  }

  // ── Ibadah & mazhab ──
  bagianJudul("Ibadah & mazhab", kolom);
  kolom.appendChild(chips("Mazhab panduan (langkah sholat)",
    [["Syafi'i", "syafii"], ["Hanafi", "hanafi"], ["Maliki", "maliki"], ["Hambali", "hambali"]],
    Simpanan.get("madhab"), (v) => { Simpanan.set("madhab", v); Router.segar(); }));
  kolom.appendChild(chips("Mazhab Asar",
    [["Syafi'i", "syafii"], ["Hanafi", "hanafi"]],
    Simpanan.get("asar"), (v) => { Simpanan.set("asar", v); Router.segar(); }));

  // ── Jadwal & pengingat ──
  bagianJudul("Jadwal & pengingat", kolom);
  kolom.appendChild(chips("Metode perhitungan",
    [["Kemenag", "kemenag"], ["MWL", "mwl"], ["Umm al-Qura", "umm_al_qura"], ["Egyptian", "egyptian"], ["Makkah", "makkah"]],
    Simpanan.get("metode"), (v) => { Simpanan.set("metode", v); Router.segar(); }));
  kolom.appendChild(tombolTeks("Kota & lokasi GPS — di menu Jadwal Sholat",
    () => Router.go("jadwal"), "tombol-teks outline"));
  const koreksi = JadwalHariIni.parseCorr(Simpanan.get("corr"));
  const kotakKoreksi = kartuIsi((d) => {
    d.appendChild(el("h3", null, "Koreksi menit (−30..+30)"));
    const NAMA_W = ["Subuh", "Terbit", "Zuhur", "Asar", "Magrib", "Isya"];
    const baris = el("div", "koreksi-grid");
    koreksi.forEach((v, i) => {
      const sel = el("div", "koreksi-sel");
      sel.appendChild(el("span", "kecil", NAMA_W[i]));
      const barisNilai = el("div", "chip");
      const nilaiEl = el("span", "counter-angka", String(v));
      const tulis = () => {
        Simpanan.set("corr", koreksi.join(","));
        nilaiEl.textContent = String(koreksi[i]);
      };
      barisNilai.append(
        tombolTeks("−", () => { koreksi[i] = Math.max(-30, koreksi[i] - 1); tulis(); }, "tombol-teks"),
        nilaiEl,
        tombolTeks("+", () => { koreksi[i] = Math.min(30, koreksi[i] + 1); tulis(); }, "tombol-teks"));
      sel.appendChild(barisNilai);
      baris.appendChild(sel);
    });
    d.appendChild(baris);
  });
  kolom.appendChild(kotakKoreksi);
  kolom.append(
    saklarSimpanan("Pengingat Imsak", "imsakOn",
      "Imsak hanya bermakna bagi yang berpuasa; menitnya (sebelum Subuh) diatur di bawah.", "🌙"),
    kartuIsi((d) => {
      const baris = el("div", "chip");
      baris.append(el("span", "kecil", `Menit imsak: ${Simpanan.get("imsakMin")} mnt `),
        tombolTeks("−", () => { Simpanan.set("imsakMin", Math.max(5, Simpanan.get("imsakMin") - 1)); Router.segar(); }, "tombol-teks"),
        tombolTeks("+", () => { Simpanan.set("imsakMin", Math.min(30, Simpanan.get("imsakMin") + 1)); Router.segar(); }, "tombol-teks"));
      d.appendChild(baris);
      const baris2 = el("div", "chip");
      baris2.append(el("span", "kecil", `Pengingat iqomah: ${Simpanan.get("iqomahOn") ? "nyala" : "mati"} • ${Simpanan.get("iqomahMenit")} mnt `),
        tombolTeks("−", () => { Simpanan.set("iqomahMenit", Math.max(1, Simpanan.get("iqomahMenit") - 1)); Router.segar(); }, "tombol-teks"),
        tombolTeks("+", () => { Simpanan.set("iqomahMenit", Math.min(30, Simpanan.get("iqomahMenit") + 1)); Router.segar(); }, "tombol-teks"));
      baris2.appendChild(filterChip("Iqomah", Simpanan.get("iqomahOn"), () => {
        Simpanan.set("iqomahOn", !Simpanan.get("iqomahOn"));
        Router.segar();
      }));
      d.appendChild(baris2);
    }),
  );

  // ── Kompas kiblat ──
  bagianJudul("Kompas kiblat", kolom);
  kolom.appendChild(chips("Satuan azimut",
    [["Derajat", "derajat"], ["Mil (6400)", "mil"]],
    Simpanan.get("kompasSatuan"), (v) => { Simpanan.set("kompasSatuan", v); Router.segar(); }));
  kolom.appendChild(chips("Tampilan",
    [["Kompas & peta", "kompas"], ["Angka & peta", "angka"]],
    Simpanan.get("kompasTampil"), (v) => { Simpanan.set("kompasTampil", v); Router.segar(); }));

  // ── Kalender ──
  bagianJudul("Kalender", kolom);
  kolom.appendChild(chips("Koreksi Hijriah",
    [["−2", -2], ["−1", -1], ["0", 0], ["+1", 1], ["+2", 2]],
    Simpanan.get("hijriCorr"), (v) => { Simpanan.set("hijriCorr", v); Router.segar(); }));

  // ── Data & tentang ──
  bagianJudul("Data & tentang", kolom);
  kolom.append(
    tombolTeks("Pembaruan konten", () => Router.go("pembaruan-konten"), "tombol-teks outline"),
    tombolTeks("Sumber Konten", () => Router.go("sumber"), "tombol-teks outline"),
    tombolTeks("Tentang aplikasi", () => Router.go("tentang"), "tombol-teks outline"),
  );
  bagianJudul("Data lokal (dapat dibuang sendiri-sendiri)", kolom);
  const HAPUS = [["Favorit", "favorit"], ["Bookmark", "bookmark"], ["Riwayat", "riwayat"],
    ["Progres", "progres"], ["Almarhum", "almarhum"], ["Kegiatan", "kegiatan"], ["Tasbih", "tasbih"]];
  const kotakData = kartuIsi((d) => {
    HAPUS.forEach(([label, kunci]) => {
      d.appendChild(tombolTeks(`Hapus ${label}`, () => {
        if (window.confirm(`Hapus seluruh ${label.toLowerCase()}? Tindakan ini tidak bisa dibatalkan.`)) {
          DataPengguna.hapusKoleksi(kunci);
          Router.segar();
        }
      }, "tombol-teks"));
    });
  });
  kolom.appendChild(kotakData);
};

/* ═══ Inisialisasi ════════════════════════════════════════════════════════════════════════ */

async function mulaiAplikasi() {
  // Tautan tab bawah.
  document.querySelectorAll("#tab-bar button").forEach((b) => {
    b.addEventListener("click", () => Router.go(b.dataset.rute));
  });
  await Router.go("beranda");
  // Onboarding sekali (bawaan false — pengguna baru disambut, sama dengan Android).
  if (!Simpanan.get("onboardingSelesai")) onboardingBuka();
  // Pengingat adzan web (berbunyi bila peramban mengizinkan notifikasi).
  PengingatWeb.mulai();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mulaiAplikasi);
} else {
  mulaiAplikasi();
}
