/* MIHRAB Web — layar bacaan: Tahlil, Dzikir, DzikirGroup, Yasin, Sholat, SholatDetail,
 * Sholat Ghaib, Sholat Jenazah, Wudhu (menu + wudhu/cara + wudhu/tayamum), Menjawab adzan, Adzan,
 * Iqomah (dengan timer). Port layar-per-layar dari feature/* Android — nama layar mengikuti
 * NamaLayar.kt, konten dari bundel yang disinkronkan, keadaan pengguna di localStorage.
 */
"use strict";

/* ═══ Tahlil (feature/tahlil) — dua susunan + Daftar Arwah + penghitung + layar penuh ══════ */

const KUNCI_SUSUNAN = "tahlil_susunan";
const KUNCI_ARWAH = "daftar_arwah";
const ID_ARWAH_UTAMA = ["ta_tawassul_arwah"];
const ID_ARWAH_DOA = ["ta_doa_pahala", "ta_rk_doa", "ta_doa_ahlulqubur"];
const MAKS_ARWAH = 30;

const TahlilWeb = {
  susunan: [], bagian: [], rujukan: {},
  susunanId: localStorage.getItem(KUNCI_SUSUNAN) || "ta_ringkas",
  arwah: JSON.parse(localStorage.getItem(KUNCI_ARWAH) || "[]"),
  simpan() {
    localStorage.setItem(KUNCI_SUSUNAN, this.susunanId);
    localStorage.setItem(KUNCI_ARWAH, JSON.stringify(this.arwah));
  },
  bersihNama(s) { return s.replace(/\s+/g, " ").trim().slice(0, 60); },
  tambahArwah(nama) {
    const n = this.bersihNama(nama);
    if (!n) return;
    if (this.arwah.some((a) => a.toLowerCase() === n.toLowerCase())) return;
    this.arwah = [...this.arwah, n].slice(0, MAKS_ARWAH);
    this.simpan();
    Router.segar();
  },
  hapusArwah(i) {
    this.arwah = this.arwah.filter((_, idx) => idx !== i);
    this.simpan();
    Router.segar();
  },
  ringkasArwah(daftar, maks = 6) {
    const potong = daftar.slice(0, maks);
    const sisa = daftar.length - potong.length;
    return potong.join(" • ") + (sisa > 0 ? ` • … (+${sisa})` : "");
  },
  kartuArwahUtama() {
    const kotak = el("div", "arwah-kotak");
    kotak.appendChild(el("h3", null, "Daftar arwah yang dituju"));
    kotak.appendChild(el("p", "ket",
      "Titik-titik pada bagian ini (\"hadhrati ruhi…\") adalah tempat menyebut nama " +
      "arwah yang dituju — adatnya berbeda antar daerah. Nama tersimpan hanya di peramban Anda " +
      "dan lafaz bacaan tetap persis buku."));
    if (this.arwah.length === 0) {
      kotak.appendChild(el("p", null, "Belum ada nama — tulis di bawah lalu ketuk Tambah."));
    }
    this.arwah.forEach((n, i) => {
      const baris = el("div", "arwah-baris");
      baris.appendChild(el("span", null, `${i + 1}. ${n}`));
      const tombol = el("button", null, "Hapus");
      tombol.setAttribute("aria-label", `Hapus nama ${n}`);
      tombol.addEventListener("click", () => this.hapusArwah(i));
      baris.appendChild(tombol);
      kotak.appendChild(baris);
    });
    const baris = el("div", "arwah-tambah");
    const isian = el("input");
    isian.type = "text";
    isian.placeholder = "Nama arwah";
    isian.maxLength = 60;
    isian.setAttribute("aria-label", "Nama arwah");
    const tombol = el("button", null, "Tambah");
    tombol.disabled = true;
    isian.addEventListener("input", () => { tombol.disabled = isian.value.trim() === ""; });
    isian.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && isian.value.trim() !== "") this.tambahArwah(isian.value);
    });
    tombol.addEventListener("click", () => this.tambahArwah(isian.value));
    baris.append(isian, tombol);
    kotak.appendChild(baris);
    return kotak;
  },
  panelArwah() {
    const kotak = el("div", "arwah-panel");
    const baris = el("p", null, "Daftar arwah: ");
    baris.appendChild(el("span", "daftar", this.ringkasArwah(this.arwah)));
    kotak.appendChild(baris);
    kotak.appendChild(el("p", "ket",
      "Lafaz doa tetap sesuai buku — sebutkan nama-nama ini pada waktunya, sesuai adat " +
      "majelis Anda."));
    return kotak;
  },
  itemsAktif() {
    const s = this.susunan.find((x) => x.id === this.susunanId) || this.susunan[0];
    if (!s) return [];
    const byId = new Map(this.bagian.map((b) => [b.id, b]));
    return s.bagian.map((id) => byId.get(id)).filter(Boolean);
  },
  async muat() {
    const [tahlil, full] = await Promise.all([
      Konten.baca("tahlil.json"), Konten.baca("tahlil_full.json"),
    ]);
    this.susunan = tahlil.susunan || [];
    this.bagian = full.bagian || [];
    await this.selesaikanRujukan();
  },
  /* Resolver rujukan_file — meniru ContentRepo.resolveArabLatinTerjemah (dipindah dari
   * aplikasi.js lama, aturannya tak diubah: verses dirangkai dengan koma Arab, teks inline
   * menang, rujukan mati dibiarkan kosong). */
  async selesaikanRujukan() {
    const nama = new Set();
    for (const b of this.bagian) {
      for (const kunci of ["rujukan_file", "rujukanFile"]) {
        const n = typeof b[kunci] === "string" ? b[kunci].split("#", 1)[0].trim() : "";
        if (n) nama.add(n);
      }
    }
    this.rujukan = {};
    await Promise.all([...nama].map(async (n) => { this.rujukan[n] = await Konten.baca(n); }));
    for (const b of this.bagian) {
      for (const kunci of ["rujukan_file", "rujukanFile"]) {
        if (typeof b[kunci] !== "string") continue;
        const potong = b[kunci].split("#");
        const dok = this.rujukan[potong[0].trim()];
        if (!dok) continue;
        const t = this.teksRujukan(dok, (potong[1] || "").trim());
        if (!t) continue;
        if (!b.arab) b.arab = t.arab;
        if (!b.latin) b.latin = t.latin;
        if (!b.terjemahan) b.terjemahan = t.terjemahan;
        break;
      }
    }
  },
  teksRujukan(dok, id) {
    if (id) {
      const o = cariEntri(dok, id);
      return o ? { arab: o.arab || "", latin: o.latin || "", terjemahan: o.terjemahan || "" } : null;
    }
    if (Array.isArray(dok.verses)) {
      const rangkai = (kunci, pisah) => dok.verses.map((v) => v[kunci] || "").join(pisah);
      return { arab: rangkai("arab", "، "), latin: rangkai("latin", " "), terjemahan: rangkai("terjemahan", " ") };
    }
    return { arab: dok.arab || "", latin: dok.latin || "", terjemahan: dok.terjemahan || "" };
  },
};

function cariEntri(dok, id) {
  for (const kunci of ["bagian", "bacaan"]) {
    const daftar = dok[kunci];
    if (Array.isArray(daftar)) {
      const o = daftar.find((e) => e && e.id === id);
      if (o) return o;
    }
  }
  if (Array.isArray(dok.kelompok)) {
    for (const g of dok.kelompok) {
      const o = (g.items || []).find((e) => e && e.id === id);
      if (o) return o;
    }
  }
  return null;
}

/* Layar pilihan susunan — pola TahlilPilihScreen Android (permintaan pengguna
 * 2026-12-21: *"tahlil kalau di klik harusnya muncul opsi lengkap ataupun ringkas barulah
 * muncul kontentnya; setelah itu di dalam konten ga perlu lagi tombol ringkas atau
 * lengkap"*; 2026-12-22: opsi ketiga "Yasin dan Tahlil" — Yasin dibaca setelah
 * tawassul, urutan yang dirujuk sumber tahlilnya). Opsi berupa kisi ubin dua kolom — bentuk
 * yang sama dengan kisi Aksi cepat Beranda; ikon dibedakan per susunan (Yasin+doa
 * untuk Yasin dan Tahlil, buku untuk Lengkap, percik untuk Ringkas). */
const IKON_SUSUNAN = {
  ta_yasin_tahlil: "🌙",
  ta_lengkap: "📖",
  ta_ringkas: "✨",
};
Layar.tahlil = async (wadah) => {
  await TahlilWeb.muat();
  kepalaLayar(wadah, "Tahlil — pilih susunan", { info: "tahlil" });
  const kolom = kolomLayar(wadah);
  const pilihan = TahlilWeb.susunan.filter((s) => s.id !== "ta_susunansaya");
  if (!pilihan.length) {
    kolom.appendChild(kosong("Susunan tahlil tidak ada di bundel."));
    return;
  }
  const kisi = el("div", "kisi-ubin dua");
  pilihan.forEach((s) => {
    const ubinSusunan = el("button", "ubin");
    ubinSusunan.type = "button";
    ubinSusunan.appendChild(el("span", "ubin-ikon", IKON_SUSUNAN[s.id] || "🤲"));
    ubinSusunan.appendChild(el("span", "ubin-label", `${s.nama} · ${s.bagian.length} bagian`));
    ubinSusunan.addEventListener("click", () => {
      TahlilWeb.susunanId = s.id;
      TahlilWeb.simpan();
      Router.go(`tahlil/${s.id}`);
    });
    kisi.appendChild(ubinSusunan);
  });
  kolom.appendChild(kisi);
};

/* Kartu Surat Yasin per ayat dalam susunan "Yasin dan Tahlil" (judul bagian dirender
 * pemanggil) — arab, latin, terjemahan sama seperti layar Surat Yasin; penanda terakhir
 * dibaca dipakai bersama (Simpanan "last" = "yasin:N"). Murottal tidak disertakan: alur
 * tahlil adalah majelis bacaan bersama, bukan mode belajar per-ayat. */
async function sisipYasin(kolom) {
  const y = await Konten.baca("yasin_full.json");
  const mark = parseInt(Simpanan.get("last")?.replace("yasin:", "") || "0", 10) || null;
  if (mark) {
    const ket = el("p", "kecil", `Terakhir dibaca Yasin: ayat ${mark}`);
    kolom.appendChild(ket);
  }
  const daftar = el("div", "daftar-ayat");
  y.verses.forEach((v) => {
    const id = `yasin:${v.nomor}`;
    daftar.appendChild(Kartu.buat({
      id, judul: `Yasin ayat ${v.nomor}`, nomor: v.nomor,
      arab: v.arab, latin: v.latin, terjemahan: v.terjemahan,
      kategori: y.kategori,
    }, {
      aksiEkstra: [{
        label: mark === parseInt(v.nomor, 10) ? "✓ Penanda terakhir dibaca" : "Tandai terakhir dibaca",
        jalankan: () => Simpanan.set("last", `yasin:${v.nomor}`),
      }],
    }));
  });
  kolom.appendChild(daftar);
}

/* Layar bacaan Tahlil satu susunan — TANPA chip pilihan susunan: memilih susunan
 * dilakukan di layar sebelumnya; di dalam konten hanya ada layar penuh. */
Layar["tahlil/:id"] = async (wadah, { id }) => {
  await TahlilWeb.muat();
  const sah = TahlilWeb.susunan.some((s) => s.id === id);
  if (!sah) { return Layar.tahlil(wadah, {}); } // render langsung, tanpa navigasi dalam render
  TahlilWeb.susunanId = id;
  TahlilWeb.simpan();
  const items = TahlilWeb.itemsAktif();
  const head = kepalaLayar(wadah, "Tahlil", { info: "tahlil" });
  const kolom = kolomLayar(wadah);
  const namaSusunan = (TahlilWeb.susunan.find((s) => s.id === id) || {}).nama || "";
  // Nama susunan yang sudah memuat kata "Tahlil" di mana pun — "Tahlil Ringkas", "Tahlil
  // Lengkap", maupun "Yasin dan Tahlil" (permintaan pengguna 2026-12-29: "'Tahlil yasin dan
  // tahlil' ini salah dan harusnya hanya 'Yasin dan Tahlil' gitu saja") — dipakai apa adanya;
  // prefiks layar hanya untuk nama yang sama sekali tak menyebutnya.
  const judulLayar = /Tahlil/.test(namaSusunan) ? namaSusunan : `Tahlil ${namaSusunan}`;
  head.querySelector(".judul-layar").textContent = `${judulLayar} — ${items.length} bagian`;

  const barisChips = el("div", "chip");
  barisChips.appendChild(filterChip("Layar penuh", document.body.classList.contains("layar-penuh"), () => {
    layarPenuh(!document.body.classList.contains("layar-penuh"));
    Router.segar();
  }));
  kolom.appendChild(barisChips);

  // Penghitung ulangan di kepala layar — mengikuti bagian terakhir ditandai (Android).
  const markId = Simpanan.get("last") || "";
  const markTahlil = markId.startsWith("tahlil:") ? markId.slice(7) : "";
  const idxMark = items.findIndex((it) => it.id === markTahlil);
  if (PENGATURAN.penghitung && idxMark >= 0) {
    const cur = items[idxMark];
    kolom.appendChild(kartuKeterangan(`Penghitung ulangan — bagian ${idxMark + 1}: ${cur.judul}`));
    const progresKey = `tahlil:${cur.id}`;
    const hitung = () => DataPengguna.nilaiProgres(progresKey) || 0;
    const selesai = hitung() >= cur.ulangi;
    const barisHitung = el("div", "counter-row");
    const angka = el("span", "counter-angka", `${hitung()} / ${cur.ulangi}`);
    const tambah = () => { DataPengguna.setProgres(progresKey, Math.min(cur.ulangi, hitung() + 1)); Router.segar(); };
    const kurang = () => { DataPengguna.setProgres(progresKey, Math.max(0, hitung() - 1)); Router.segar(); };
    const bKurang = el("button", "counter-kn", "−"); bKurang.addEventListener("click", kurang);
    const bTambah = el("button", "counter-kn", "+"); bTambah.addEventListener("click", tambah);
    const bReset = el("button", "counter-kn counter-reset", "↺");
    bReset.addEventListener("click", () => { DataPengguna.setProgres(progresKey, 0); Router.segar(); });
    barisHitung.append(bKurang, angka, bTambah, bReset);
    kolom.appendChild(barisHitung);
    if (selesai) kolom.appendChild(el("p", "selesai-ket", "✓ Bagian ini sudah dihitung lengkap."));
  }

  for (const [i, it] of items.entries()) {
    // Susunan "Yasin dan Tahlil": bagian ta_yasin TIDAK dirender sebagai kartu teks —
    // resolver merangkai 83 ayat menjadi satu teks panjang (kartu raksasa, keluhan
    // pengguna 2026-12-22: *"8 — Surat Yasin kok full ga per ayat per bingkai"*).
    // Diganti judul bagian + kartu per ayat (posisi pada urutan tahlil: setelah tawassul).
    if (it.id === "ta_yasin") {
      bagianJudul(`${i + 1} — Surat Yasin`, kolom);
      await sisipYasin(kolom);
      continue;
    }
    const item = { ...it, judul: `${i + 1} — ${it.judul}` };
    item.id = it.id;
    const aksi = [it.id === markTahlil
      ? { label: "✓ Penanda terakhir dibaca", jalankan: () => {} }
      : { label: "Tandai terakhir dibaca", jalankan: () => { Simpanan.set("last", `tahlil:${it.id}`); Router.segar(); } }];
    kolom.appendChild(Kartu.buat(item, { aksiEkstra: aksi }));
    if (ID_ARWAH_UTAMA.includes(it.id)) kolom.appendChild(TahlilWeb.kartuArwahUtama());
    if (ID_ARWAH_DOA.includes(it.id) && TahlilWeb.arwah.length > 0) {
      kolom.appendChild(TahlilWeb.panelArwah());
    }
  }
  DataPengguna.pushKegiatan("tahlil_buka");
};

/* ═══ Dzikir & DzikirGroup (feature/dzikir) ═══════════════════════════════════════════════ */
/* Permintaan pengguna (2026-12-28): "doa setiap aksi … ditampilkan masing-masing sub menu …
   nama doanya > konten doa, juga di Doa beri kolom Search" — kelompok jadi submenu nama doa,
   isi tiap doa satu layar, dan menu Dzikir punya kotak cari lintas kelompok. Kunci rute detail
   = id entri bundel; cadangan bundel lama yang belum ber-id: judul ter-encode. Kunci kartu
   favorit/penghitung TETAP `id kelompok:judul` seperti dahulu — hitungan lama tidak pindah. */

const IKON_DZIKIR = ["✨", "❤", "📣", "🕐", "🧎", "🤲", "⭐", "👥"];

/** Rute layar rinci satu doa — id entri bila ada, cadangan judul ter-encode (bundel lama). */
const ruteDzikirBacaan = (g, it) =>
  `dzikir/${g.id}/${encodeURIComponent(it.id || it.judul)}`;

/** Medan cari kotak Doa — sama dengan indeks layar Pencarian: judul, latin, terjemahan, Arab. */
const cocokDzikir = (it, kueri) =>
  [it.judul, it.latin, it.terjemahan, it.arab].some((t) =>
    String(t || "").toLowerCase().includes(kueri));

Layar.dzikir = async (wadah) => {
  const d = await Konten.baca("dzikir.json");
  kepalaLayar(wadah, "Dzikir & Doa", { info: "dzikir" });
  const kolom = kolomLayar(wadah);

  const cari = el("input", "isian-cari");
  cari.type = "search";
  cari.placeholder = "Cari nama doa…";
  cari.setAttribute("aria-label", "Cari doa");
  kolom.appendChild(cari);
  const daftar = el("div");
  kolom.appendChild(daftar);

  const kelompok = d.kelompok || [];
  const tampilkan = () => {
    daftar.textContent = "";
    const kueri = cari.value.trim().toLowerCase();
    if (!kueri) {
      kelompok.forEach((g, i) => {
        daftar.appendChild(menuBaris(IKON_DZIKIR[i % IKON_DZIKIR.length], g.judul,
          `${(g.items || []).length} bacaan`, () => Router.go(`dzikir/${g.id}`)));
      });
      return;
    }
    const hasil = [];
    kelompok.forEach((g) => (g.items || []).forEach((it) => {
      if (cocokDzikir(it, kueri)) hasil.push([g, it]);
    }));
    if (!hasil.length) { daftar.appendChild(kosong("Tidak ada doa yang cocok.")); return; }
    hasil.forEach(([g, it], i) => {
      daftar.appendChild(menuBaris(IKON_DZIKIR[i % IKON_DZIKIR.length], it.judul, g.judul,
        () => Router.go(ruteDzikirBacaan(g, it))));
    });
  };
  cari.addEventListener("input", tampilkan);
  tampilkan();
  if (!kelompok.length) kolom.appendChild(kosong("Konten dzikir tidak tersedia."));
};

Layar["dzikir/:id"] = async (wadah, { id }) => {
  const d = await Konten.baca("dzikir.json");
  const g = (d.kelompok || []).find((k) => k.id === id);
  if (!g) { wadah.appendChild(kosong("Kelompok dzikir tidak dikenal.")); return; }
  kepalaLayar(wadah, g.judul, { info: "dzikir" });
  const kolom = kolomLayar(wadah);
  // Kelompok ber-flag "tampil": "gabung" (mis. "Dzikir setelah sholat") membuka SATU konten
  // utuh — seluruh bacaannya mengalir bersambung dalam satu halaman gulir (permintaan
  // pengguna 2026-12-29: "Doa sesudah sholat bukannya malah yang bener digabung jadi 1
  // konten itu?? bukan malah submenu???") — bukan submenu nama doa. Kunci kartu sama dengan
  // layar rinci per-doa (`id kelompok:judul`) sehingga favorit/hitungan lama tak terpisah.
  if (g.tampil === "gabung") {
    const chip = el("div", "chip");
    chip.appendChild(filterChip("Layar penuh", document.body.classList.contains("layar-penuh"), () => {
      layarPenuh(!document.body.classList.contains("layar-penuh"));
      Router.segar();
    }));
    kolom.appendChild(chip);
    (g.items || []).forEach((it) => {
      kolom.appendChild(Kartu.buat({ ...it, id: `${g.id}:${it.judul}` }));
    });
    return;
  }
  (g.items || []).forEach((it, i) => {
    kolom.appendChild(menuBaris(IKON_DZIKIR[i % IKON_DZIKIR.length], it.judul,
      it.sumber || null, () => Router.go(ruteDzikirBacaan(g, it))));
  });
};

/* Layar rinci satu doa — pasangan Android DzikirBacaanScreen. Mode layar penuh pindah ke sini
   dari layar kelompok, karena membaca jauh terjadi pada isi doa, bukan pada daftar namanya. */
Layar["dzikir/:id/:no"] = async (wadah, { id, no }) => {
  const d = await Konten.baca("dzikir.json");
  const g = (d.kelompok || []).find((k) => k.id === id);
  const kunci = decodeURIComponent(no || "");
  const it = g && (g.items || []).find((x) =>
    (x.id || x.judul) === kunci || x.judul === kunci);
  if (!g || !it) { wadah.appendChild(kosong("Doa tidak dikenal.")); return; }
  kepalaLayar(wadah, it.judul, { info: "dzikir" });
  const kolom = kolomLayar(wadah);
  const chip = el("div", "chip");
  chip.appendChild(filterChip("Layar penuh", document.body.classList.contains("layar-penuh"), () => {
    layarPenuh(!document.body.classList.contains("layar-penuh"));
    Router.segar();
  }));
  kolom.appendChild(chip);
  kolom.appendChild(Kartu.buat({ ...it, id: `${g.id}:${it.judul}` }));
};

/* ═══ Surat Yasin (feature/yasin) — ayat, penanda, bookmark, murottal, mode fokus ═════════ */

const Murottal = {
  url(ayah) { return `https://everyayah.com/data/Alafasy_128kbps/036${String(ayah).padStart(3, "0")}.mp3`; },
  audio: null,
  ayat: null,
  wadah: null,
  putar(ayat, wadahStatus) {
    this.hentikan();
    this.ayat = ayat;
    this.wadah = wadahStatus;
    const a = new Audio(this.url(ayat));
    this.audio = a;
    this.tampil("Menyiapkan ayat " + ayat + "…");
    a.addEventListener("playing", () => this.tampil("Memutar ayat " + ayat + "…"));
    a.addEventListener("error", () => this.tampil("Gagal memuat audio murottal — periksa sambungan internet."));
    a.play().catch(() => this.tampil("Gagal memutar audio — ketuk lagi untuk mencoba."));
  },
  tampil(pesan) { if (this.wadah) this.wadah.textContent = pesan; },
  hentikan() {
    if (this.audio) { this.audio.pause(); this.audio = null; }
  },
};

/* Dialog isian nomor ayat — pasangan AlertDialog layar Yasin Android (revisi 2026-12-31:
   "kalau di klik tampilkan dialog input no ayat yang dituju"). Isian di luar rentang
   menampilkan galatnya tanpa menghapus yang sudah diketik, tombol "Lompat" mati selama isian
   belum sah; lompatannya menandai posisi terakhir dibaca lewat gulirKeAyat(n, true) — jalur
   yang sama dengan baris "Terakhir dibaca". */
function dialogKeAyat(total, lompat) {
  const lapis = el("div", "dialog-lapis");
  const kotak = el("div", "dialog-kotak");
  kotak.setAttribute("role", "dialog");
  kotak.setAttribute("aria-modal", "true");
  kotak.setAttribute("aria-label", "Ke ayat");
  const tutup = () => lapis.remove();
  kotak.appendChild(el("p", "lembar-judul", "Ke ayat"));
  kotak.appendChild(el("p", "kecil",
    `Lompat ke nomor ayat tertentu pada Surat Yasin (1–${total}). Ayat yang dituju ditandai ` +
    "sebagai posisi terakhir dibaca Anda."));
  const isian = el("input");
  isian.type = "number";
  isian.inputMode = "numeric";
  isian.min = 1;
  isian.max = total;
  isian.placeholder = "Nomor ayat";
  isian.className = "isian-ayat isian-dialog";
  const ket = el("p", "kecil dialog-ket", `1–${total}`);
  const barisTombol = el("div", "dialog-tombol");
  const sah = () => {
    const n = parseInt(isian.value, 10);
    return Number.isInteger(n) && n >= 1 && n <= total;
  };
  const tombolLompat = tombolTeks("Lompat", () => {
    if (!sah()) return;
    tutup();
    lompat(parseInt(isian.value, 10));
  });
  tombolLompat.disabled = true;
  const tombolBatal = tombolTeks("Batal", tutup, "tombol-teks outline");
  barisTombol.append(tombolBatal, tombolLompat);
  isian.addEventListener("input", () => {
    const n = parseInt(isian.value, 10);
    const salah = isian.value !== "" && !sah();
    ket.textContent = salah ? `Nomor ayat 1–${total}` : `1–${total}`;
    ket.classList.toggle("dialog-galat", salah);
    tombolLompat.disabled = !sah();
  });
  isian.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && sah()) tombolLompat.click();
  });
  kotak.append(isian, ket, barisTombol);
  lapis.appendChild(kotak);
  // Ketukan pada lapisan gelapnya (di luar kotak) menutup dialog — sama dengan
  // onDismissRequest pada pasangan Android-nya.
  lapis.addEventListener("click", (e) => { if (e.target === lapis) tutup(); });
  document.body.appendChild(lapis);
  isian.focus();
}

Layar.yasin = async (wadah) => {
  const y = await Konten.baca("yasin_full.json");
  DataPengguna.pushKegiatan("yasin_buka");
  // Kendali ikon di kepala layar — pasangan Android (revisi 2026-12-31): "Layar penuh" paling
  // kiri, ikon "Ke ayat" tepat di kiri ikon Info. Ketukan "Ke ayat" membuka dialog isian nomor
  // ayatnya (dialogKeAyat di bawah) — baris isian yang dahulu menumpuk di badan layar dihapus
  // karena itulah. Ketukan "Layar penuh" menyalakan mode layar penuh bacaan yang sama.
  kepalaLayar(wadah, `Surat Yasin — ${y.ayat_count} ayat`, {
    info: "yasin",
    kendali: [
      tombolIkon("⛶", "Layar penuh", () => {
        layarPenuh(!document.body.classList.contains("layar-penuh"));
        Router.segar();
      }),
      tombolIkon("◎", "Ke ayat", () => dialogKeAyat(y.ayat_count, (n) => gulirKeAyat(n, true))),
    ],
  });
  const kolom = kolomLayar(wadah);

  const mark = parseInt(Simpanan.get("last")?.replace("yasin:", "") || "0", 10) || null;
  if (mark) {
    const pen = el("button", "tombol-teks", `Terakhir dibaca: ayat ${mark}`);
    pen.addEventListener("click", () => gulirKeAyat(mark, false));
    kolom.appendChild(pen);
  } else {
    kolom.appendChild(el("p", "kecil", "Terakhir dibaca: belum ada"));
  }

  // Mini player murottal (sticky)
  const mini = el("div", "mini-player", "Murottal: Alafasy — ketuk ayat di bawah untuk memutar");
  const bHenti = tombolTeks("Hentikan", () => { Murottal.hentikan(); mini.firstChild.textContent = "Murottal dihentikan"; });
  const pesanMini = el("span", null, "Murottal: Alafasy — ketuk ayat untuk memutar");
  mini.textContent = "";
  mini.append(pesanMini, bHenti);
  kolom.appendChild(mini);

  const daftar = el("div", "daftar-ayat");
  kolom.appendChild(daftar);
  const gulirKeAyat = (n, tandai) => {
    const target = daftar.querySelector(`[data-ayat="${n}"]`);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
    if (tandai) { Simpanan.set("last", `yasin:${n}`); }
  };
  y.verses.forEach((v) => {
    const id = `yasin:${v.nomor}`;
    const kartu = Kartu.buat({
      id, judul: `Ayat ${v.nomor}`, nomor: v.nomor,
      arab: v.arab, latin: v.latin, terjemahan: v.terjemahan,
      kategori: y.kategori,
    }, {
      aksiEkstra: [
        {
          label: DataPengguna.adalahBookmark(id) ? "✓ Hapus bookmark" : "Bookmark",
          jalankan: () => DataPengguna.toggleBookmark(id, `Ayat ${v.nomor} — Surat Yasin`),
        },
        {
          label: mark === v.nomor ? "✓ Penanda terakhir dibaca" : "Tandai terakhir dibaca",
          jalankan: () => Simpanan.set("last", `yasin:${v.nomor}`),
        },
        {
          label: `Putar murottal ayat ${v.nomor}`,
          jalankan: () => Murottal.putar(v.nomor, pesanMini),
        },
      ],
    });
    kartu.dataset.ayat = v.nomor;
    const tap = kartu.querySelector(".kartu-atas h2");
    tap.style.cursor = "pointer";
    tap.addEventListener("click", () => Murottal.putar(v.nomor, pesanMini));
    daftar.appendChild(kartu);
  });
};

/* ═══ Sholat (feature/sholat) — wajib + sunnah terkelompok ═══════════════════════════════ */

const SholatKhusus = { ghaib: "sholat-ghaib", jenazah: "sholat-jenazah" };

Layar.sholat = async (wadah) => {
  const daftar = await Konten.baca("sholat_daftar.json");
  kepalaLayar(wadah, "Sholat", { info: "sholat" });
  const kolom = kolomLayar(wadah);
  if (daftar.panduan) kolom.appendChild(kartuKeterangan(`Sumber panduan: ${daftar.panduan}`));

  bagianJudul("Sholat wajib", kolom);
  daftar.wajib.forEach((s) => {
    const rute = SholatKhusus[s.id] || `sholat/${s.id}`;
    const ikon = s.id === "ghaib" ? "👤" : s.id === "jenazah" ? "👥" : "🕐";
    kolom.appendChild(menuBaris(ikon, s.nama, `${s.rakaat} • ${s.waktu}`, () => Router.go(rute)));
  });

  bagianJudul("Sholat sunnah", kolom);
  const modeKelompok = ["Waktu", "Rakaat", "Tujuan"];
  let mode = "Waktu";
  const barisChip = el("div", "chip");
  barisChip.appendChild(el("span", "kecil", "Kelompok: "));
  const wadahGrup = el("div", "kolom-layar");
  const URG_WAKTU = { pagi: 0, malam: 1, mengiringi: 2, "kapan saja": 3, peristiwa: 4, lain: 5 };
  const kelompokWaktu = (w) => {
    const s = (w || "").toLowerCase();
    if (/(subuh|dhuha|pagi|isyraq)/.test(s)) return "pagi";
    if (/(tahajud|witir|malam|tarawih)/.test(s)) return "malam";
    if (/(masjid|dzuhur|asar|magrib|isya|sholat)/.test(s)) return "mengiringi";
    if (/(kapan saja|sewaktu|mau)/.test(s)) return "kapan saja";
    if (/(gerhana|hujan|istisqa|ikhtiar|khusyuk)/.test(s)) return "peristiwa";
    return "lain";
  };
  const gambarGrup = () => {
    wadahGrup.textContent = "";
    const grup = new Map();
    daftar.sunnah.forEach((s) => {
      const k = mode === "Waktu" ? kelompokWaktu(s.waktu)
        : mode === "Rakaat" ? (s.rakaat || "lain")
        : (s.tujuan || "Tujuan belum dicatat");
      if (!grup.has(k)) grup.set(k, []);
      grup.get(k).push(s);
    });
    const kunci = [...grup.keys()].sort((a, b) =>
      mode === "Waktu" ? ((URG_WAKTU[a] ?? 9) - (URG_WAKTU[b] ?? 9)) : a.localeCompare(b));
    kunci.forEach((k) => {
      bagianJudul(`${k} (${grup.get(k).length})`, wadahGrup);
      grup.get(k).sort((a, b) => a.nama.localeCompare(b.nama)).forEach((s) => {
        kolomGrupBaris(wadahGrup, s);
      });
    });
  };
  const kolomGrupBaris = (wadahG, s) => {
    wadahG.appendChild(menuBaris("🕐", s.nama,
      `${s.rakaat} • ${s.waktu} • Tujuan: ${s.tujuan || "-"}`, () => Router.go(`sholat/${s.id}`)));
  };
  modeKelompok.forEach((m) => {
    const c = filterChip(m, m === mode, () => {
      mode = m;
      [...barisChip.querySelectorAll(".chip-filter")].forEach((x) => x.classList.remove("aktif"));
      c.classList.add("aktif");
      gambarGrup();
    });
    barisChip.appendChild(c);
  });
  kolom.appendChild(barisChip);
  kolom.appendChild(wadahGrup);
  gambarGrup();
};

/* Layar penuh satu bacaan sholat (permintaan pengguna 2026-12-21: konten beropsi banyak
 * tampil sebagai menu → konten penuh, bukan popup). Tekan lama kartu tetap membuka lembar
 * aksi Salin/Bagikan/Bacakan/Favorit — aksi, bukan pilihan konten.
 *
 * Sejak permintaan pengguna 2026-12-29 baris "Bacaan sholat" di layar Sholat dihapus
 * ("Bacaan sholat harusnya kan didalam konten masing2 sholat bukan malah jadi sub menu???"):
 * seluruh lafaznya tampil sebagai langkah di layar sholat masing-masing. Rute ini tetap hidup
 * untuk favorit/tautan lama yang menunjuk `sholat-bacaan/<id>`. */
Layar["sholat-bacaan/:id"] = async (wadah, { id }) => {
  const bacaan = await Konten.baca("sholat_bacaan.json");
  const item = bacaan.bacaan.find((b) => b.id === id);
  if (!item) { wadah.appendChild(kosong("Bacaan tidak dikenal.")); return; }
  kepalaLayar(wadah, item.judul, { info: "sholat" });
  const kolom = kolomLayar(wadah);
  kolom.appendChild(el("p", "kecil", `Kapan: ${item.kapan || "-"}`));
  kolom.appendChild(Kartu.buat({ id: `bacaan:${item.id}`, ...item }));
  const gbr = PosturesWeb.gambar(item.id);
  if (gbr) {
    bagianJudul("Posisi tubuh", kolom);
    kolom.appendChild(gbr);
  }
  if (item.catatan) kolom.appendChild(kartuKeterangan(item.catatan));
};

/* ═══ SholatDetail /:id — niat, ketentuan, syarat, langkah + ilustrasi posisi ═════════════ */

const LANGKAH_RINGKAS = ["niat", "takbir", "fatihah", "surat_setelah_fatihah", "rukuk",
  "sujud", "tasyahud_akhir", "salam"];
const MAZHAB_LABEL = { syafii: "Syafi'i", hanafi: "Hanafi", maliki: "Maliki", hambali: "Hambali" };

Layar["sholat/:id"] = async (wadah, { id }) => {
  const [daftar, bacaanB, syaratB] = await Promise.all([
    Konten.baca("sholat_daftar.json"), Konten.baca("sholat_bacaan.json"), Konten.baca("sholat_syarat.json"),
  ]);
  const info = [...daftar.wajib, ...daftar.sunnah].find((s) => s.id === id);
  if (!info) { wadah.appendChild(kosong("Sholat tidak dikenal.")); return; }
  kepalaLayar(wadah, info.nama, { info: `sholat:${id}` });
  const kolom = kolomLayar(wadah);
  const lencanaBaris = el("div", "chip");
  lencanaBaris.append(lencana(info.rakaat), lencana(info.waktu));
  kolom.appendChild(lencanaBaris);
  if (info.tujuan) kolom.appendChild(el("p", "kecil", `Tujuan: ${info.tujuan}`));
  if (info.deskripsi) kolom.appendChild(kartuKeterangan(info.deskripsi));

  // Niat / ketentuan (wajib)
  if (info.niat && info.niat.arab) {
    kolom.appendChild(Kartu.buat({ id: `niat:${id}`, judul: "Niat", ...info.niat }));
  } else if (info.niatCatatan) {
    kolom.appendChild(kartuKeterangan(`Catatan niat: ${info.niatCatatan}`));
  }
  if (info.ketentuan && info.ketentuan.length) {
    const kotak = kartuIsi((d) => {
      d.appendChild(el("h3", null, "Ketentuan"));
      info.ketentuan.forEach((k) => d.appendChild(el("p", "bullet", "• " + k)));
    });
    kolom.appendChild(kotak);
  }

  // Sebelum sholat: Wudhu & Kiblat
  const barisSebelum = el("div", "chip");
  barisSebelum.append(tombolTeks("Wudhu & Tayamum", () => Router.go("wudhu"), "tombol-teks outline"),
    tombolTeks("Arah Kiblat", () => Router.go("kiblat"), "tombol-teks outline"));
  kolom.appendChild(el("p", "kecil", "Sebelum sholat:"));
  kolom.appendChild(barisSebelum);

  // Syarat & persiapan (expand)
  const det = document.createElement("details");
  det.className = "sumber syarat-sholat";
  const sum = document.createElement("summary");
  sum.textContent = "Syarat & persiapan sholat";
  det.appendChild(sum);
  const tambahDaftar = (judul, daftarStr) => {
    det.appendChild(el("h3", null, judul));
    daftarStr.forEach((s) => det.appendChild(el("p", "bullet", "• " + s)));
  };
  tambahDaftar("Syarat wajib", syaratB.syarat_wajib || []);
  tambahDaftar("Syarat sah", syaratB.syarat_sah || []);
  tambahDaftar("Persiapan sebelum sholat", syaratB.persiapan || []);
  if (syaratB.penutup_aurat) {
    det.appendChild(el("h3", null, syaratB.penutup_aurat.judul || "Penutup aurat"));
    det.appendChild(el("p", "bullet", "• Laki-laki: " + (syaratB.penutup_aurat.laki_laki || "")));
    det.appendChild(el("p", "bullet", "• Perempuan: " + (syaratB.penutup_aurat.perempuan || "")));
    if (syaratB.penutup_aurat.catatan) det.appendChild(el("p", "kecil", syaratB.penutup_aurat.catatan));
  }
  tambahDaftar("Kebersihan tempat sholat", syaratB.kebersihan_tempat || []);
  if (syaratB.catatan_mazhab) det.appendChild(el("p", "kecil", syaratB.catatan_mazhab));
  if (syaratB.catatan_verifikasi) det.appendChild(el("p", "kecil", "Catatan verifikasi: " + syaratB.catatan_verifikasi));
  kolom.appendChild(det);

  // Chip Pemula/Ringkas + mazhab
  let ringkas = false;
  const barisMode = el("div", "chip");
  const cPemula = filterChip("Pemula", !ringkas, () => { ringkas = false; segarLangkah(); });
  const cRingkas = filterChip("Ringkas", ringkas, () => { ringkas = true; segarLangkah(); });
  barisMode.append(cPemula, cRingkas);
  kolom.appendChild(barisMode);
  const barisMazhab = el("div", "chip");
  barisMazhab.appendChild(el("span", "kecil", `Mazhab panduan: ${MAZHAB_LABEL[Simpanan.get("madhab")] || "Syafi'i"} `));
  Object.keys(MAZHAB_LABEL).forEach((m) => {
    const c = filterChip(MAZHAB_LABEL[m], Simpanan.get("madhab") === m, () => {
      Simpanan.set("madhab", m);
      Router.segar();
    });
    barisMazhab.appendChild(c);
  });
  kolom.appendChild(barisMazhab);

  // Langkah — semua bacaan kecuali yang punya `sholat` scope lain (fatihah subuh-scope tetap).
  const daftarLangkah = bacaanB.bacaan.filter((b) => !b.sholat || b.sholat.includes(id));
  const wadahLangkah = el("div", "kolom-layar");
  kolom.appendChild(wadahLangkah);
  const segarLangkah = () => {
    wadahLangkah.textContent = "";
    cPemula.classList.toggle("aktif", !ringkas);
    cRingkas.classList.toggle("aktif", ringkas);
    const langkah = ringkas
      ? daftarLangkah.filter((b) => LANGKAH_RINGKAS.includes(b.id)) : daftarLangkah;
    if (!langkah.length) {
      wadahLangkah.appendChild(kosong("Bacaan langkah untuk sholat ini belum ada di bundel konten."));
      return;
    }
    langkah.forEach((b, i) => {
      const blok = el("div", "langkah");
      blok.appendChild(el("h3", null, `Langkah ${i + 1} — ${b.judul}`));
      blok.appendChild(el("p", "kecil", `Kapan: ${b.kapan || "-"}`));
      const gbr = PosturesWeb.gambar(b.id);
      if (gbr) blok.appendChild(gbr);
      blok.appendChild(Kartu.buat({ id: `langkah:${id}:${b.id}`, ...b }));
      if (b.catatan) blok.appendChild(el("p", "kecil", b.catatan));
      wadahLangkah.appendChild(blok);
    });
  };
  segarLangkah();

  // Tandai selesai (progres)
  const progresKey = `sholat:${id}`;
  const barisSelesai = el("div", "chip");
  const gambarSelesai = () => {
    barisSelesai.textContent = "";
    if (DataPengguna.nilaiProgres(progresKey) === 1) {
      barisSelesai.appendChild(el("span", "selesai-ket", "✓ Sudah ditandai selesai"));
      barisSelesai.appendChild(tombolTeks("Batalkan tanda", () => {
        DataPengguna.setProgres(progresKey, 0); Router.segar();
      }, "tombol-teks outline"));
    } else {
      barisSelesai.appendChild(tombolTeks("Tandai selesai", () => {
        DataPengguna.setProgres(progresKey, 1); Router.segar();
      }, "tombol-teks tonal"));
    }
  };
  gambarSelesai();
  kolom.appendChild(barisSelesai);

  kolom.appendChild(tombolTeks("Dzikir & doa setelah sholat", () => Router.go("dzikir/setelah_sholat"), "tombol-teks outline"));
  if (daftar.catatan_mazhab) kolom.appendChild(el("p", "kecil", "Catatan mazhab: " + daftar.catatan_mazhab));
};

/* ═══ Sholat Ghaib & Jenazah — gender chip, niat varian, takbir tetap ═════════════════════ */

const TAKBIR_MAYIT = ["fatihah", "sholawat_ibrahimiyah", "doa_mayit", "doa_mayit_tambahan", "salam"];
const VARIAN_WANITA = { doa_mayit: "doa_mayit_wanita", doa_mayit_tambahan: "doa_mayit_tambahan_wanita" };

async function layarTakbir(wadah, { berkas, ruteKet, chipGender = 3, labelPenuh }) {
  const [khusus, mayit, bacaanB] = await Promise.all([
    Konten.baca(berkas), Konten.baca("sholat_mayit.json"), Konten.baca("sholat_bacaan.json"),
  ]);
  kepalaLayar(wadah, khusus.judul, { info: ruteKet });
  const kolom = kolomLayar(wadah);
  kolom.appendChild(el("p", "kecil", `${khusus.judul} — ${khusus.takbir} takbir, tanpa ruku dan sujud`));
  const hukum = khusus.hukum === "fardhu_kifayah" ? "Fardhu kifayah" : khusus.hukum;
  kolom.appendChild(el("p", "kecil", `Hukum: ${hukum}`));
  if (khusus.dalil) {
    kolom.appendChild(el("p", "kecil", `${khusus.dalil} (${khusus.catatan_rujukan || ""})`));
  }

  let gender = 0; // 0 laki, 1 wanita, 2 jamak (ghaib saja)
  const barisGender = el("div", "chip");
  const opsiGender = chipGender === 3 ? ["Laki-laki", "Wanita", "Jamak"] : ["Laki-laki", "Wanita"];
  const wadahNiat = el("div", "kolom-layar");
  const wadahLangkah = el("div", "kolom-layar");
  const gambarNiatLangkah = () => {
    wadahNiat.textContent = "";
    wadahLangkah.textContent = "";
    const idNiat = gender === 1
      ? (khusus.niat.find((n) => n.id.includes("perempuan")) || khusus.niat[0]).id
      : gender === 2 ? (khusus.niat.find((n) => n.id.includes("jamak")) || khusus.niat[0]).id
      : khusus.niat[0].id;
    khusus.niat.forEach((n) => {
      if (n.id !== idNiat) return;
      wadahNiat.appendChild(Kartu.buat({ id: `${ruteKet}:${n.id}`, judul: `Niat (${n.judul})`, ...n }));
    });
    TAKBIR_MAYIT.forEach((idB, i) => {
      const varian = gender === 1 && VARIAN_WANITA[idB] ? VARIAN_WANITA[idB] : idB;
      const sumber = idB === "doa_mayit" || idB === "doa_mayit_tambahan"
        ? (mayit.bacaan || []).find((b) => b.id === varian)
        : (bacaanB.bacaan || []).find((b) => b.id === varian);
      if (!sumber) return;
      const judul = i === 0
        ? (ruteKet === "ghaib" ? "Takbir 1 → ta'awudz + Al-Fatihah" : "Takbir 1 → Al-Fatihah")
        : idB === "salam" ? (ruteKet === "ghaib" ? "Salam kanan-kiri" : "Salam")
        : `Takbir ${i + 1} → ${sumber.judul}`;
      wadahLangkah.appendChild(Kartu.buat({
        id: `${ruteKet}:${varian}`, judul, arab: sumber.arab, latin: sumber.latin,
        terjemahan: sumber.terjemahan, sumber: sumber.sumber,
      }));
    });
  };
  opsiGender.forEach((g, i) => {
    const c = filterChip(g, i === 0, () => {
      gender = i;
      [...barisGender.querySelectorAll(".chip-filter")].forEach((x) => x.classList.remove("aktif"));
      c.classList.add("aktif");
      gambarNiatLangkah();
    });
    barisGender.appendChild(c);
  });
  kolom.appendChild(barisGender);
  const barisPenuh = el("div", "chip");
  barisPenuh.appendChild(filterChip(labelPenuh, false, (e) => {
    layarPenuh(!document.body.classList.contains("layar-penuh"));
    e.target.classList.toggle("aktif");
  }));
  kolom.appendChild(barisPenuh);
  bagianJudul("Niat", kolom);
  kolom.appendChild(wadahNiat);
  bagianJudul("Langkah takbir", kolom);
  kolom.appendChild(wadahLangkah);
  gambarNiatLangkah();
  if (khusus.syarat && khusus.syarat.length) {
    const kotak = kartuIsi((d) => {
      d.appendChild(el("h3", null, "Syarat"));
      khusus.syarat.forEach((s) => d.appendChild(el("p", "bullet", "• " + s)));
    });
    kolom.appendChild(kotak);
  }
  if (khusus.catatan_mazhab) kolom.appendChild(el("p", "kecil", khusus.catatan_mazhab));
}

Layar["sholat-ghaib"] = (wadah) =>
  layarTakbir(wadah, { berkas: "sholat_ghaib.json", ruteKet: "ghaib", chipGender: 3, labelPenuh: "Layar penuh (imam)" });
Layar["sholat-jenazah"] = (wadah) =>
  layarTakbir(wadah, { berkas: "sholat_jenazah.json", ruteKet: "jenazah", chipGender: 2, labelPenuh: "Layar penuh" });

/* ═══ Wudhu & Tayamum (feature/sholat/WudhuScreen) — menu dua baris + dua konten ═══════════ */

// Menu Wudhu & Tayamum (permintaan pengguna 2026-12-31: "di buatkan submenu didalamnya dan
// di pisah masing2 kontent"): dua konten bersuci berdiri sendiri, lengkap dengan lafaz niat
// dan doanya dari bundel wudhu.json (NU Online + HR Muslim & Ibnu as-Sunni).
Layar.wudhu = async (wadah) => {
  const w = await Konten.baca("wudhu.json");
  kepalaLayar(wadah, "Wudhu & Tayamum", { info: "wudhu" });
  const kolom = kolomLayar(wadah);
  if (w.edisi) kolom.appendChild(kartuKeterangan(w.edisi));
  kolom.append(
    menuBaris("💧", w.wudhu?.judul || "Tata cara wudhu",
      "Niat, langkah, rukun, doa setelah wudhu, dan yang membatalkannya",
      () => Router.go("wudhu/cara")),
    menuBaris("🌾", w.tayamum?.judul || "Tata cara tayamum",
      "Niat, langkah-langkah, dan doa setelah tayamum",
      () => Router.go("wudhu/tayamum")),
  );
};

// Satu konten bersuci (wudhu pada "wudhu/cara", tayamum pada "wudhu/tayamum") — pasangan web
// kerangka BersuciLayar Android: niat, langkah-langkah, doa setelahnya, isi khas tiap konten,
// dan tanda "sudah dipelajari" yang rujukan barisnya dibedakan supaya keduanya tak saling timpa.
Layar["wudhu/:id"] = async (wadah, { id: bagian }) => {
  const w = await Konten.baca("wudhu.json");
  const wudhu = bagian !== "tayamum";
  const b = wudhu ? (w.wudhu || {}) : (w.tayamum || {});
  kepalaLayar(wadah, b.judul || (wudhu ? "Tata cara wudhu" : "Tata cara tayamum"), { info: "wudhu" });
  const kolom = kolomLayar(wadah);
  if (b.niat) kolom.appendChild(Kartu.buat({ id: `niat:bersuci_${bagian}`, ...b.niat }));
  bagianJudul("Langkah-langkah", kolom);
  (b.langkah || []).forEach((l) => {
    kolom.appendChild(kartuIsi((d) => {
      d.appendChild(el("h3", null, l.judul));
      d.appendChild(lencana(`Langkah ${l.no}`));
      d.appendChild(el("p", null, l.keterangan));
    }));
  });
  if (b.doa_setelah) kolom.appendChild(Kartu.buat({ id: `doa:bersuci_${bagian}`, ...b.doa_setelah }));
  if (wudhu) {
    bagianJudul("Rukun wudhu", kolom);
    const kotakRukun = kartuIsi((d) => {
      (w.rukun || []).forEach((r, i) => d.appendChild(el("p", "bullet", `${i + 1}. ${r}`)));
    });
    kolom.appendChild(kotakRukun);
    bagianJudul("Yang membatalkan wudhu", kolom);
    const kotakBatal = kartuIsi((d) => {
      (w.pembatal || []).forEach((p) => d.appendChild(el("p", "bullet", "• " + p)));
    });
    kolom.appendChild(kotakBatal);
  }
  const progresKey = `wudhu:${bagian}`;
  const barisSelesai = el("div", "chip");
  const gambarSelesai = () => {
    barisSelesai.textContent = "";
    if (DataPengguna.nilaiProgres(progresKey) === 1) {
      barisSelesai.appendChild(el("span", "selesai-ket", "✓ Sudah ditandai dipelajari"));
      barisSelesai.appendChild(tombolTeks("Batalkan tanda", () => {
        DataPengguna.setProgres(progresKey, 0); Router.segar();
      }, "tombol-teks outline"));
    } else {
      barisSelesai.appendChild(tombolTeks("Tandai sudah dipelajari", () => {
        DataPengguna.setProgres(progresKey, 1); Router.segar();
      }, "tombol-teks tonal"));
    }
  };
  gambarSelesai();
  kolom.appendChild(barisSelesai);
  if (w.catatan_lafaz) kolom.appendChild(el("p", "kecil", w.catatan_lafaz));
};

/* ═══ Adzan & Iqomah (feature/adzan) ══════════════════════════════════════════════════════ */

Layar.adzan = async (wadah) => {
  kepalaLayar(wadah, "Adzan & Pengingat");
  const kolom = kolomLayar(wadah);
  kolom.appendChild(kartuKeterangan(
    "Pengingat adzan berjalan sebagai notifikasi di aplikasi Android. Versi web menampilkan " +
    "jadwal dan pengaturannya; bila peramban mengizinkan notifikasi, pengingat berbunyi " +
    "selama halaman ini terbuka."));
  const barisNotif = el("div", "chip");
  barisNotif.appendChild(tombolTeks("Aktifkan notifikasi (bila didukung)", async () => {
    try {
      const izin = await Notification.requestPermission();
      barisNotif.appendChild(el("span", "kecil",
        izin === "granted" ? "Notifikasi diizinkan." : "Notifikasi tidak diizinkan peramban."));
    } catch { /* tanpa Notification API */ }
  }, "tombol-teks outline"));
  kolom.appendChild(barisNotif);

  bagianJudul("Waktu yang diberi adzan", kolom);
  const on = (Simpanan.get("adzanOn") || "true,true,true,true,true").split(",");
  JadwalHariIni.LIMA_WAKTU.forEach((w, i) => {
    const c = filterChip(w, on[i] === "true", () => {
      on[i] = on[i] === "true" ? "false" : "true";
      Simpanan.set("adzanOn", on.join(","));
      Router.segar();
    });
    kolom.appendChild(c);
  });
  kolom.appendChild(kartuIsi((d) => {
    d.appendChild(el("h3", null, "Pengingat menjelang waktu"));
    d.appendChild(el("p", "kecil", `Pengingat muncul ${Simpanan.get("adzanPreMin")} menit sebelum masuk waktu.`));
    const baris = el("div", "chip");
    baris.append(tombolTeks("−", () => { Simpanan.set("adzanPreMin", Math.max(0, Simpanan.get("adzanPreMin") - 1)); Router.segar(); }, "tombol-teks"),
      el("span", "counter-angka", `${Simpanan.get("adzanPreMin")} mnt`),
      tombolTeks("+", () => { Simpanan.set("adzanPreMin", Math.min(60, Simpanan.get("adzanPreMin") + 1)); Router.segar(); }, "tombol-teks"));
    d.appendChild(baris);
  }));
  kolom.appendChild(filterChip("Pengingat doa setelah adzan", Simpanan.get("doaAdzanPengingat"), () => {
    Simpanan.set("doaAdzanPengingat", !Simpanan.get("doaAdzanPengingat"));
    Router.segar();
  }));
  kolom.appendChild(kartuIsi((d) => {
    d.appendChild(filterChip("Pengingat Iqomah", Simpanan.get("iqomahOn"), () => {
      Simpanan.set("iqomahOn", !Simpanan.get("iqomahOn"));
      Router.segar();
    }));
    const baris = el("div", "chip");
    baris.append(el("span", "kecil", `Durasi iqomah: ${Simpanan.get("iqomahMenit")} menit `),
      tombolTeks("−", () => { Simpanan.set("iqomahMenit", Math.max(1, Simpanan.get("iqomahMenit") - 1)); Router.segar(); }, "tombol-teks"),
      tombolTeks("+", () => { Simpanan.set("iqomahMenit", Math.min(30, Simpanan.get("iqomahMenit") + 1)); Router.segar(); }, "tombol-teks"));
    d.appendChild(baris);
    d.appendChild(el("p", "kecil", "Pengingat iqomah & imsak juga dapat diatur di tab Pengaturan."));
  }));
};

Layar["adzan-doasebelum"] = async (wadah) => {
  const a = await Konten.baca("adzan.json");
  // Nama layarnya "Menjawab adzan" (permintaan pengguna 2026-12-31: "Doa sebelum adzan itu
  // tampaknya salah???") — bacaannya hidup KETIKA adzan berkumandang dan berbentuk pasangan
  // "lafaz muadzin → jawabannya", bukan satu doa utuh sebelum adzan. Rutenya tetap
  // "adzan-doasebelum" agar tautan/favorit lama tetap mendarat di pintu yang benar.
  kepalaLayar(wadah, "Menjawab adzan", { info: "doa_sebelum_adzan" });
  const kolom = kolomLayar(wadah);
  const m = a.menjawab_adzan || {};
  if (m.sumber) kolom.appendChild(kartuKeterangan(m.sumber));
  (m.daftar || []).forEach((l, i) => {
    kolom.appendChild(Kartu.buat({
      id: `doa:menjawab_adzan${i + 1}`, judul: `Muadzin: ${l.muadzin}`, ...l,
    }));
  });
};

Layar["adzan-lafaz"] = async (wadah) => {
  const a = await Konten.baca("adzan.json");
  kepalaLayar(wadah, "Adzan");
  const kolom = kolomLayar(wadah);
  kolom.appendChild(kartuKeterangan(a.adzan?.sumber || ""));
  if (a.adzan?.catatan_subuh) kolom.appendChild(el("p", "kecil", a.adzan.catatan_subuh));
  (a.adzan?.daftar || []).forEach((l, i) => {
    kolom.appendChild(Kartu.buat({
      id: `adzan:${i}`, judul: `Kalimat ${i + 1}`, ...l,
    }));
  });
};

Layar["adzan-doasesudah"] = async (wadah) => {
  const a = await Konten.baca("adzan.json");
  kepalaLayar(wadah, "Doa setelah adzan");
  const kolom = kolomLayar(wadah);
  const bagian = [a.sholawat_setelah_adzan, a.doa_setelah_adzan].filter(Boolean);
  bagian.forEach((m, i) => {
    kolom.appendChild(Kartu.buat({
      id: `doa:sesudah:${i}`, judul: m.judul || (i === 0 ? "Sholawat setelah adzan" : "Doa setelah adzan"),
      arab: m.arab, latin: m.latin, terjemahan: m.terjemahan, sumber: m.sumber,
    }));
    if (m.catatan) kolom.appendChild(el("p", "kecil", m.catatan));
  });
};

Layar.iqomah = async (wadah) => {
  const a = await Konten.baca("adzan.json");
  kepalaLayar(wadah, "Iqomah", { info: "iqomah" });
  const kolom = kolomLayar(wadah);
  if (a.iqomah?.sumber) kolom.appendChild(kartuKeterangan(a.iqomah.sumber));
  if (a.iqomah?.catatan_mazhab) kolom.appendChild(el("p", "kecil", a.iqomah.catatan_mazhab));
  (a.iqomah?.daftar || []).forEach((l, i) => {
    kolom.appendChild(Kartu.buat({ id: `iqomah:${i}`, judul: `Kalimat ${i + 1}`, ...l }));
  });
  // Timer iqomah hitung mundur nyata (menit dari Pengaturan) — meniru timer Android.
  const kotak = kartuIsi((d) => {
    d.appendChild(el("h3", null, "Timer iqomah"));
    const tampil = el("p", "timer-iqomah", "—");
    const baris = el("div", "chip");
    const menit = Simpanan.get("iqomahMenit");
    let sisa = menit * 60;
    let id = null;
    const gambar = () => { tampil.textContent = FormatWaktu.menitDetik(sisa); };
    const mulai = () => {
      clearInterval(id);
      id = setInterval(() => {
        sisa -= 1;
        if (sisa <= 0) {
          clearInterval(id);
          sisa = 0;
          UmpanBalikWeb.getar([300, 200, 300]);
        }
        gambar();
      }, 1000);
      gambar();
    };
    baris.append(tombolTeks("Mulai timer", mulai, "tombol-teks tonal"),
      tombolTeks("Atur ulang", () => { clearInterval(id); sisa = menit * 60; gambar(); }, "tombol-teks outline"));
    d.append(tampil, baris);
    d.appendChild(el("p", "kecil", "Perkiraan — timer ini pengingat belaka, bukan ketetapan waktu."));
  });
  kolom.appendChild(kotak);
};
