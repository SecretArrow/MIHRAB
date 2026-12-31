/* MIHRAB Web — kartu.js: komponen BacaanCard bersama (mirror BacaanCard UiKit.kt Android).
 *
 * Satu kartu untuk SEMUA layar: judul (+lencana), Arab (pipeline RenderArab, diatur
 * Pengaturan), latin, terjemahan, lencana "Nx" untuk bacaan berulang, sumber; tekan lama
 * membuka lembar aksi (Salin / Bagikan / Bacakan TTS / Favorit / aksi layar); CounterRow
 * bila "Penghitung ulangan" dinyalakan; Tombol Tasbih melayang pada bacaan berulang
 * (tap = +1 sampai target, tahan >3 dtk reset, tahan >5 dtk hilang — logika
 * TasbihMelayang Android: 3/5 detik).
 */
"use strict";

/* ═══ Helper DOM bersama (dipakai semua layar — pola UiKit Android) ═══════════════════════ */

function el(tag, kelas, isi) {
  const e = document.createElement(tag);
  if (kelas) e.className = kelas;
  if (isi !== undefined) e.textContent = isi;
  return e;
}

/** Registri layar — diisi tiap berkas layar, dibaca Router (aplikasi.js). */
const Layar = {};

/** Judul layar + baris kembali/info (pola kepala layar Android). */
function kepalaLayar(wadah, judul, opsi = {}) {
  const baris = el("div", "kepala-layar");
  if (opsi.kembali !== false) {
    const k = el("button", "tombol-ikon", "←");
    k.type = "button";
    k.setAttribute("aria-label", "Kembali");
    k.addEventListener("click", () => Router.kembali());
    baris.appendChild(k);
  }
  baris.appendChild(el("h1", "judul-layar", judul));
  // Kendali ikon tambahan di kiri ikon Info — pasangan urutan kepala layar Android
  // (revisi 2026-12-31: Layar penuh → Ke ayat → Info pada layar Yasin).
  if (opsi.kendali) opsi.kendali.forEach((b) => baris.appendChild(b));
  if (opsi.info) {
    const i = el("button", "tombol-ikon", "ⓘ");
    i.type = "button";
    i.setAttribute("aria-label", `Keterangan ${judul}`);
    i.addEventListener("click", () => Router.go(`keterangan/${opsi.info}`));
    baris.appendChild(i);
  }
  wadah.appendChild(baris);
  return baris;
}

function bagianJudul(teks, wadah) {
  const h = el("h2", "bagian-judul", teks);
  if (wadah) wadah.appendChild(h);
  return h;
}

/** MenuBaris: ikon + label + keterangan + chevron — baris menu Android. */
function menuBaris(ikon, label, ket, onClick) {
  const b = el("button", "menu-baris");
  b.type = "button";
  const ik = el("span", "menu-ikon", ikon);
  const badan = el("span", "menu-badan");
  badan.appendChild(el("span", "menu-label", label));
  if (ket) badan.appendChild(el("span", "menu-ket", ket));
  const panah = el("span", "menu-panah", "›");
  b.append(ik, badan, panah);
  b.addEventListener("click", onClick);
  return b;
}

/** MenuTile — ubin aksi cepat beranda (ikon + label). */
function ubin(label, ikon, rute) {
  const b = el("button", "ubin");
  b.type = "button";
  b.appendChild(el("span", "ubin-ikon", ikon));
  b.appendChild(el("span", "ubin-label", label));
  b.addEventListener("click", () => Router.go(rute));
  return b;
}

function tombolIkon(teks, aria, onClick) {
  const b = el("button", "tombol-ikon", teks);
  b.type = "button";
  b.setAttribute("aria-label", aria);
  b.addEventListener("click", onClick);
  return b;
}

function tombolTeks(label, onClick, kelas = "tombol-teks") {
  const b = el("button", kelas, label);
  b.type = "button";
  b.addEventListener("click", onClick);
  return b;
}

function filterChip(label, aktif, onClick) {
  const b = el("button", "chip-filter" + (aktif ? " aktif" : ""), label);
  b.type = "button";
  b.setAttribute("aria-pressed", String(!!aktif));
  b.addEventListener("click", onClick);
  return b;
}

function lencana(teks) {
  const s = el("span", "lencana", teks);
  return s;
}

/** EmptyState — keadaan kosong Android. */
function kosong(teks) {
  const d = el("div", "kosong");
  d.appendChild(el("p", null, teks));
  return d;
}

/** KartuIsi — kartu permukaan biasa berisi builder kustom. */
function kartuIsi(builder) {
  const d = el("div", "kartu-isi");
  builder(d);
  return d;
}

/** KartuKeterangan — catatan kecil bertepi (KartuEntri isi). */
function kartuKeterangan(teks) {
  const d = el("div", "kartu-ket");
  d.appendChild(el("p", null, teks));
  return d;
}

/** Layout satu layar: mengalir vertikal dengan gap (KolomKonten Android). */
function kolomLayar(wadah, gap = 10) {
  const d = el("div", "kolom-layar");
  d.style.gap = gap + "px";
  wadah.appendChild(d);
  return d;
}

/** Mode layar penuh bacaan: sembunyikan tab bawah + naikkan Arab (+8, maks 44sp). */
function layarPenuh(aktif) {
  document.body.classList.toggle("layar-penuh", aktif);
}

/** Ilustrasi posisi sholat: grid 4 tampak PNG (Posture.kt → web/img/posisi).
 *  Deskripsi sama persis dengan Posture.kt; salam dua varian tolehan. */
const PosturesWeb = {
  PETA: {
    niat: ["kiyam", "Berdiri tegak", "Berdiri tegak menghadap kiblat, kedua kaki direnggangkan " +
      "secukupnya, pandangan tertuju ke tempat sujud, kedua tangan rileks di sisi badan."],
    takbir: ["takbir", "Berdiri, tangan diangkat", "Berdiri tegak; kedua tangan diangkat " +
      "setinggi bahu, ujung jari setinggi telinga atas dan ibu jari dekat cuping telinga, " +
      "telapak menghadap kiblat dengan jari rapat, lalu diletakkan kembali bersedekap."],
    iftitah: ["sedekap", "Bersedekap", "Berdiri tegak; tangan kanan menggenggam pergelangan " +
      "tangan kiri di bawah dada, di atas pusar, pandangan tetap ke tempat sujud."],
    fatihah: ["sedekap", "Bersedekap", "Berdiri tegak; tangan kanan menggenggam pergelangan " +
      "tangan kiri di bawah dada, di atas pusar, pandangan tetap ke tempat sujud."],
    surat_setelah_fatihah: ["sedekap", "Bersedekap", "Berdiri tegak; tangan kanan menggenggam " +
      "pergelangan tangan kiri di bawah dada, di atas pusar, pandangan tetap ke tempat sujud."],
    rukuk: ["rukuk", "Rukuk", "Membungkuk dengan punggung rata sejajar lantai dan kepala " +
      "segaris punggung, kedua tangan menggenggam lutut dengan jari direnggangkan, kaki " +
      "lurus, pandangan ke tempat sujud."],
    itidal: ["itidal", "I'tidal", "Bangkit dari rukuk hingga berdiri tegak kembali; kedua " +
      "tangan dilepas lurus di sisi badan dan tubuh ditenangkan sejenak sebelum sujud."],
    sujud: ["sujud", "Sujud", "Turun hingga dahi dan hidung menempel lantai; kedua telapak " +
      "tangan rata sejajar bahu dengan jari rapat menghadap kiblat, siku terangkat dan " +
      "menjauh dari lambung, perut menjauh dari paha, kedua lutut menempel, dan ujung jari " +
      "kaki ditekuk menghadap kiblat (tujuh anggota sujud)."],
    duduk: ["duduk", "Duduk iftirasy", "Duduk iftirasy: duduk di atas kaki kiri yang " +
      "dibentangkan, kaki kanan ditegakkan dengan ujung jari kaki menghadap kiblat, kedua " +
      "tangan di atas paha dekat lutut dengan jari direnggangkan, pandangan ke tempat sujud."],
    tasyahud_awal: ["tasyahud_awal", "Duduk iftirasy", "Duduk iftirasy pada rakaat kedua " +
      "sholat yang lebih dari dua rakaat; tangan kiri rata di atas paha, jari tangan kanan " +
      "digenggam dan telunjuk diacungkan menghadap kiblat saat membaca syahadat, pandangan " +
      "ke arah telunjuk."],
    tasyahud_akhir: ["tasyahud_akhir", "Duduk akhir", "Duduk pada rakaat terakhir. Pada " +
      "sholat tiga atau empat rakaat: pantat menyentuh lantai, kaki kiri dikeluarkan di " +
      "bawah betis kaki kanan yang tetap ditegakkan (tawarruk). Pada sholat dua rakaat: " +
      "duduk iftirasy seperti duduk di antara dua sujud. Tangan kiri rata di atas paha, " +
      "jari tangan kanan digenggam dan telunjuk diacungkan menghadap kiblat, pandangan ke " +
      "arah telunjuk."],
    sholawat_ibrahimiyah: ["tasyahud_akhir", "Duduk akhir", "Duduk pada rakaat terakhir. " +
      "Pada sholat tiga atau empat rakaat: pantat menyentuh lantai, kaki kiri dikeluarkan " +
      "di bawah betis kaki kanan yang tetap ditegakkan (tawarruk). Pada sholat dua rakaat: " +
      "duduk iftirasy seperti duduk di antara dua sujud. Tangan kiri rata di atas paha, " +
      "jari tangan kanan digenggam dan telunjuk diacungkan menghadap kiblat, pandangan ke " +
      "arah telunjuk."],
    qunut: ["qunut", "Berdiri, telapak menengadah", "Berdiri tegak setelah i'tidal rakaat " +
      "terakhir; kedua tangan diangkat setinggi dada dengan telapak menengadah ke atas, " +
      "jari rapat, pandangan ke tempat sujud."],
    salam: ["salam_kanan", "Duduk, menoleh", "Masih duduk tasyahud akhir, wajah menoleh penuh ke " +
      "kanan lalu ke kiri hingga pipi terlihat dari belakang."],
  },
  /** Grid ilustrasi untuk id bacaan; salam dua varian (kanan/kiri). */
  gambar(id) {
    const [gerakan, label, deskripsi] = this.PETA[id] || [null, null, null];
    if (!gerakan) return null;
    const kotak = el("div", "posisi-kotak");
    kotak.appendChild(el("p", "posisi-label", label));
    const varian = id === "salam"
      ? [["Menoleh ke kanan", "salam_kanan"], ["Menoleh ke kiri", "salam_kiri"]]
      : [["", gerakan]];
    varian.forEach(([vl, g]) => {
      if (vl) kotak.appendChild(el("p", "posisi-varian", vl));
      const grid = el("div", "posisi-grid");
      ["depan", "kanan", "kiri", "belakang"].forEach((tampak) => {
        const img = document.createElement("img");
        img.src = `img/posisi/posisi_${g}_${tampak}.png`;
        img.alt = `${label} — tampak ${tampak}` + (vl ? ` (${vl})` : "");
        img.loading = "lazy";
        grid.appendChild(img);
      });
      kotak.appendChild(grid);
    });
    kotak.appendChild(el("p", "posisi-deskripsi", deskripsi));
    return kotak;
  },
};

const Kartu = {
  /* ── Tombol Tasbih melayang (logika sama dengan TasbihMelayang.kt) ── */
  TASBIH_RESET: 3, TASBIH_HILANG: 5,

  buatTasbih(item) {
    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "tasbih";
    tombol.setAttribute("aria-label",
      `Tasbih ${item.judul}: tap menambah, tahan 3 detik mereset, tahan 5 detik menghilang`);
    let hitung = item._tasbihHitung || 0;
    let mulai = 0;
    const gambar = () => {
      tombol.textContent = hitung >= item.ulangi ? `✓ ${item.ulangi}` : `${hitung}/${item.ulangi}`;
      tombol.classList.toggle("selesai", hitung >= item.ulangi);
    };
    tombol.addEventListener("contextmenu", (e) => e.preventDefault());
    tombol.addEventListener("pointerdown", () => {
      mulai = Date.now();
      tombol.classList.add("menahan");
    });
    const lepas = () => {
      if (!mulai) return;
      tombol.classList.remove("menahan");
      const detik = (Date.now() - mulai) / 1000;
      mulai = 0;
      if (detik >= this.TASBIH_HILANG) {
        tombol.remove(); // menghilang — kembali bila preferensi dinyalakan ulang
        return;
      }
      if (detik >= this.TASBIH_RESET) hitung = 0; // reset dari 0
      else if (hitung < item.ulangi) hitung += 1; // +1 sampai target, jenuh
      item._tasbihHitung = hitung;
      gambar();
    };
    tombol.addEventListener("pointerup", lepas);
    tombol.addEventListener("pointerleave", lepas);
    gambar();
    return tombol;
  },

  /* ── CounterRow: − / n/target / + / reset (bila Penghitung ulangan menyala) ── */
  buatCounter(item) {
    const wadah = document.createElement("div");
    wadah.className = "counter-row";
    const kurang = document.createElement("button");
    kurang.type = "button";
    kurang.className = "counter-kn";
    kurang.textContent = "−";
    kurang.setAttribute("aria-label", `Kurangi ${item.judul}`);
    const angka = document.createElement("span");
    angka.className = "counter-angka";
    const tambah = document.createElement("button");
    tambah.type = "button";
    tambah.className = "counter-kn";
    tambah.textContent = "+";
    tambah.setAttribute("aria-label", `Tambah ${item.judul}`);
    const reset = document.createElement("button");
    reset.type = "button";
    reset.textContent = "↺";
    reset.className = "counter-kn counter-reset";
    reset.setAttribute("aria-label", `Reset hitungan ${item.judul}`);
    const progres = document.createElement("div");
    progres.className = "counter-progres";
    const isian = document.createElement("div");
    isian.className = "counter-progres-isi";
    progres.appendChild(isian);
    const gambar = () => {
      angka.textContent = `${item._counter || 0} / ${item.ulangi}`;
      isian.style.width = `${Math.min(100, (item._counter || 0) / item.ulangi * 100)}%`;
    };
    tambah.addEventListener("click", () => { item._counter = Math.min(item.ulangi, (item._counter || 0) + 1); gambar(); });
    kurang.addEventListener("click", () => { item._counter = Math.max(0, (item._counter || 0) - 1); gambar(); });
    reset.addEventListener("click", () => { item._counter = 0; gambar(); });
    gambar();
    wadah.append(kurang, angka, tambah, reset, progres);
    return wadah;
  },

  /* ── Lembar aksi tekan lama (Salin/Bagikan/Bacakan/Favorit + aksi layar) ── */
  lembarAksi(item, aksiEkstra = []) {
    const lama = document.getElementById("lembar-latar");
    const lembar = document.getElementById("lembar-aksi");
    lama.hidden = false;
    lembar.hidden = false;
    lembar.querySelector(".lembar-judul").textContent = item.judul;
    const isi = lembar.querySelector(".lembar-isi");
    isi.textContent = "";
    const baris = (label, jalankan, tutup = true) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "lembar-baris";
      b.textContent = label;
      b.addEventListener("click", () => { jalankan(); if (tutup) this.tutupLembar(); });
      isi.appendChild(b);
      return b;
    };
    baris("Salin", () => {
      const teks = [item.judul, item.arab, item.latin, item.terjemahan]
        .filter(Boolean).join("\n");
      navigator.clipboard?.writeText(teks).catch(() => {});
    });
    baris("Bagikan", () => {
      const teks = [item.judul, item.arab, item.latin, item.terjemahan]
        .filter(Boolean).join("\n");
      if (navigator.share) navigator.share({ title: item.judul, text: teks }).catch(() => {});
      else navigator.clipboard?.writeText(teks).catch(() => {});
    });
    let membaca = false;
    const tombolTts = baris("Bacakan (terjemahan)", () => {
      try {
        if (membaca) { speechSynthesis.cancel(); return; }
        const u = new SpeechSynthesisUtterance([item.latin, item.terjemahan].filter(Boolean).join(". "));
        u.lang = "id-ID";
        u.onend = () => { membaca = false; tombolTts.textContent = "Bacakan (terjemahan)"; };
        membaca = true;
        tombolTts.textContent = "Hentikan bacaan";
        speechSynthesis.speak(u);
      } catch { /* tanpa TTS */ }
    }, false);
    baris(DataPengguna.adalahFavorit(item.id) ? "✓ Hapus favorit" : "Favorit", () => {
      DataPengguna.toggleFavorit(item.id, item.judul);
    });
    aksiEkstra.forEach((a) => baris(a.label, a.jalankan, a.tetapTerbuka !== true));
    if (!lembar.querySelector(".lembar-tutup")) {
      const tutup = document.createElement("button");
      tutup.type = "button";
      tutup.className = "lembar-baris lembar-tutup";
      tutup.textContent = "Tutup";
      tutup.addEventListener("click", () => this.tutupLembar());
      isi.appendChild(tutup);
    }
  },
  tutupLembar() {
    document.getElementById("lembar-latar").hidden = true;
    document.getElementById("lembar-aksi").hidden = true;
    try { speechSynthesis.cancel(); } catch { /* */ }
  },

  /* ── Kartu bacaan utuh ── */
  buat(item, opsi = {}) {
    const kartu = document.createElement("article");
    kartu.dataset.idBacaan = item.id;
    const atas = document.createElement("div");
    atas.className = "kartu-atas";
    const judul = document.createElement("h2");
    judul.textContent = item.judul;
    atas.appendChild(judul);
    if (item.ulangi > 1) {
      const s = document.createElement("span");
      s.className = "ulangi lencana-ulangi";
      s.textContent = `${item.ulangi}x`;
      atas.appendChild(s);
    }
    if (item.lencana) {
      const l = document.createElement("span");
      l.className = "lencana";
      l.textContent = item.lencana;
      atas.appendChild(l);
    }
    kartu.appendChild(atas);

    // Subjudul seksi (mis. tahlil: "Surat ke-112, keesaan Allah") — teks kecil redup di
    // bawah judul, gaya sama dengan subjudul seksi Tahlil-App.
    if (item.subjudul) {
      const p = document.createElement("p");
      p.className = "subjudul-bacaan";
      p.textContent = item.subjudul;
      kartu.appendChild(p);
    }

    if (item.arab && PENGATURAN.arab) {
      const p = document.createElement("p");
      p.className = "arab";
      RenderArab.render(p, item.arab);
      kartu.appendChild(p);
    }
    if (item.latin && PENGATURAN.latin) {
      const p = document.createElement("p");
      p.className = "latin";
      p.textContent = item.latin;
      kartu.appendChild(p);
    }
    if (item.terjemahan && PENGATURAN.terjemahan) {
      const p = document.createElement("p");
      p.className = "terjemahan";
      p.textContent = item.terjemahan;
      kartu.appendChild(p);
    }
    // Catatan per-blok bacaan (mis. tahlil: "Dibaca 2× setelah tahlil 100× (sumber MUI).")
    // — kotak kecil bercerak ◆ di bawah terjemahan, gaya catatan blok Tahlil-App.
    for (const c of item.catatan || []) {
      const div = document.createElement("div");
      div.className = "catatan-bacaan";
      const tanda = document.createElement("span");
      tanda.className = "catatan-tanda";
      tanda.textContent = "◆";
      const teks = document.createElement("span");
      teks.textContent = c;
      div.append(tanda, teks);
      kartu.appendChild(div);
    }
    if (item.sumber) {
      const det = document.createElement("details");
      det.className = "sumber";
      const sum = document.createElement("summary");
      sum.textContent = "Sumber";
      const p = document.createElement("p");
      p.textContent = item.sumber;
      det.append(sum, p);
      kartu.appendChild(det);
    }
    // Penghitung ulangan & tombol tasbih melayang — hanya bacaan berulang.
    if (item.ulangi > 1) {
      if (PENGATURAN.penghitung) kartu.appendChild(this.buatCounter(item));
      if (PENGATURAN.tasbihMelayang !== false) kartu.appendChild(this.buatTasbih(item));
    }
    // Tekan lama → lembar aksi; ketukan biasa membuka layar bila opsi.onOpen ada.
    let mulaiTekan = 0, sudahGeser = false;
    kartu.addEventListener("pointerdown", () => { mulaiTekan = Date.now(); sudahGeser = false; });
    kartu.addEventListener("pointermove", () => { sudahGeser = true; });
    kartu.addEventListener("pointerup", () => {
      if (!mulaiTekan) return;
      const lama = Date.now() - mulaiTekan;
      mulaiTekan = 0;
      if (lama >= 550 && !sudahGeser) {
        this.lembarAksi(item, opsi.aksiEkstra || []);
        DataPengguna.pushRiwayat(item.id, item.judul);
      } else if (lama < 550 && !sudahGeser && opsi.onOpen) {
        DataPengguna.pushRiwayat(item.id, item.judul);
        opsi.onOpen(item);
      }
    });
    kartu.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      this.lembarAksi(item, opsi.aksiEkstra || []);
    });
    if (opsi.kelas) kartu.classList.add(...[].concat(opsi.kelas));
    return kartu;
  },
};
