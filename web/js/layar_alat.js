/* MIHRAB Web — layar alat: Jadwal Sholat, Arah Kiblat, Kalender, Tasbih Digital (3 layar),
 * Kalkulator Zakat, Asmaul Husna, Khataman & Streak, Tahlil Almarhum, Pencarian,
 * Favorit & Riwayat, Tentang, Sumber Konten, Pembaruan konten, Keterangan.
 * Semua mengikuti layar Android setara — algoritma dari web/js/utilitas.js.
 */
"use strict";

/* ═══ Beranda (feature/home) ══════════════════════════════════════════════════════════════ */

Layar.beranda = async (wadah) => {
  const kolom = kolomLayar(wadah, 14);
  const now = new Date();

  // Kepala sapaan: tanggal • jam + lencana Hijriah (motif khatam di CSS).
  const kepala = el("header", "beranda-kepala");
  const kiri = el("div", "beranda-tanggal");
  kiri.appendChild(el("p", "beranda-tanggal-teks",
    `${KalenderJawa.HARI[now.getDay()]}, ${now.getDate()} ${BULAN_INDO[now.getMonth()]} ${now.getFullYear()} • ` +
    `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`));
  kiri.appendChild(el("p", "lencana-hijriah", HijriCalc.format(now, Simpanan.get("hijriCorr"))));
  kepala.appendChild(kiri);
  kepala.appendChild(tombolIkon("🔍", "Pencarian", () => Router.go("search")));
  kolom.appendChild(kepala);

  // Kartu waktu sholat berikutnya (gradien zamrud) — seluruh kartu → jadwal.
  const p = {
    lat: Simpanan.get("lat"), lon: Simpanan.get("lon"), metode: Simpanan.get("metode"),
    asar: Simpanan.get("asar"), tz: Simpanan.get("tz"), corr: Simpanan.get("corr"),
  };
  const times = JadwalHariIni.semua(p, now);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const berikut = JadwalHariIni.berikutnya(nowMin, times);
  const kartuWaktu = el("button", "kartu-waktu");
  kartuWaktu.type = "button";
  kartuWaktu.appendChild(el("p", "kartu-waktu-kota", `📍 ${Simpanan.get("city")}`));
  const badanWaktu = el("div", "kartu-waktu-badan");
  const kiriWaktu = el("div");
  kiriWaktu.appendChild(el("p", "kartu-waktu-label", "Waktu sholat berikutnya"));
  kiriWaktu.appendChild(el("p", "kartu-waktu-nama", berikut.nama));
  kiriWaktu.appendChild(el("p", "kartu-waktu-jam", berikut.jam));
  const kananWaktu = el("div", "kartu-waktu-durasi");
  kananWaktu.appendChild(el("p", "kartu-waktu-sisa", FormatWaktu.durasiJamMenit(berikut.sisaMenit)));
  kananWaktu.appendChild(el("p", "kartu-waktu-label", "lagi"));
  badanWaktu.append(kiriWaktu, kananWaktu);
  kartuWaktu.appendChild(badanWaktu);
  const barisLima = el("div", "kartu-waktu-lima");
  JadwalHariIni.LIMA_WAKTU.forEach((w) => {
    const jam = times[JadwalHariIni.ENAM_WAKTU.indexOf(w)];
    const c = el("span", "waktu-kecil" + (w === berikut.nama ? " aktif" : ""),
      `${w} ${FormatWaktu.jamMenit(jam)}`);
    barisLima.appendChild(c);
  });
  kartuWaktu.appendChild(barisLima);
  kartuWaktu.appendChild(el("p", "kartu-waktu-lengkap", "Jadwal lengkap & lokasi ›"));
  kartuWaktu.addEventListener("click", () => Router.go("jadwal"));
  kolom.appendChild(kartuWaktu);

  // Aksi cepat — kisi 3×2 (HomeScreen Android).
  bagianJudul("Aksi cepat", kolom);
  const kisi = el("div", "kisi-ubin");
  kisi.append(
    ubin("Surat Yasin", "📖", "yasin"),
    ubin("Tahlil", "🤲", "tahlil"),
    ubin("Dzikir & Doa", "✨", "dzikir"),
    ubin("Sholat", "🕌", "sholat"),
    ubin("Arah Kiblat", "🧭", "kiblat"),
    ubin("Favorit & Riwayat", "⭐", "favorit"),
  );
  kolom.appendChild(kisi);

  // Kartu terakhir dibaca (Store.LAST)
  const grupDzikir = await Konten.grupDzikir();
  const last = Simpanan.get("last");
  const tujuan = RuteKonten.tujuanTerakhir(last, grupDzikir);
  if (last && tujuan) {
    kolom.appendChild(kartuIsi((d) => {
      d.appendChild(el("h3", null, "Terakhir dibaca"));
      d.appendChild(el("p", "kecil", `${last}`));
      d.appendChild(tombolTeks(`Lanjutkan — ${tujuan.nama}`, () => Router.go(tujuan.rute), "tombol-teks tonal"));
    }));
  }

  // Kartu Info Islami harian (bila kartu info menyala)
  if (PENGATURAN.infoCard !== false && Simpanan.get("infoCard") !== false) {
    try {
      const d = await Konten.baca("dzikir.json");
      const kandidat = [];
      (d.kelompok || []).forEach((g) => (g.items || []).forEach((it) => {
        if (it.arab && it.terjemahan) {
          kandidat.push({ judul: it.judul, arab: it.arab, teks: it.terjemahan, sumber: it.sumber || "" });
        }
      }));
      const butir = InfoHarian.pilih(now, kandidat);
      if (butir) {
        kolom.appendChild(kartuIsi((d2) => {
          d2.appendChild(el("h3", null, "Info Islami harian"));
          d2.appendChild(el("p", null, butir.judul));
          if (butir.arab && PENGATURAN.arab) {
            const pA = el("p", "arab info-arab");
            RenderArab.render(pA, butir.arab);
            d2.appendChild(pA);
          }
          d2.appendChild(el("p", "kecil", butir.teks));
          if (butir.sumber) d2.appendChild(el("p", "kecil", `Sumber: ${butir.sumber}`));
          d2.appendChild(tombolTeks("Buka pustaka dzikir", () => Router.go("dzikir"), "tombol-teks"));
        }));
      }
    } catch { /* bundel gagal — kartu info dilewati */ }
  }
};

/* ═══ Menu Ibadah & Alat (feature/ibadah, feature/alat) ═══════════════════════════════════ */

Layar.ibadah = (wadah) => {
  kepalaLayar(wadah, "Menu Ibadah", { kembali: false });
  const kolom = kolomLayar(wadah);
  bagianJudul("Bacaan utama", kolom);
  kolom.append(
    menuBaris("📖", "Surat Yasin", null, () => Router.go("yasin")),
    menuBaris("🤲", "Tahlil", null, () => Router.go("tahlil")),
    menuBaris("✨", "Dzikir & Doa", null, () => Router.go("dzikir")),
  );
  bagianJudul("Panduan ibadah", kolom);
  kolom.append(
    menuBaris("🕌", "Sholat", null, () => Router.go("sholat")),
    menuBaris("💧", "Wudhu & Tayamum", null, () => Router.go("wudhu")),
  );
  // Iqomah hidup di sini sejak 2026-12-31 (permintaan pengguna: "Iqomah pindahkan ke Ibadah
  // (bukankah begini yang benar)???") — bersama bacaan seputar adzan, bukan lagi di menu Alat.
  bagianJudul("Lafaz Adzan", kolom);
  kolom.append(
    menuBaris("👂", "Menjawab adzan", null, () => Router.go("adzan-doasebelum")),
    menuBaris("📣", "Adzan", null, () => Router.go("adzan-lafaz")),
    menuBaris("🙏", "Doa setelah adzan", null, () => Router.go("adzan-doasesudah")),
    menuBaris("⏱", "Iqomah", null, () => Router.go("iqomah")),
  );
  bagianJudul("Referensi", kolom);
  kolom.append(
    menuBaris("🌙", "Asmaul Husna", null, () => Router.go("asmaul")),
    menuBaris("🏁", "Khataman & Streak", null, () => Router.go("khataman")),
  );
  bagianJudul("Simpanan", kolom);
  kolom.append(
    menuBaris("🔍", "Pencarian", null, () => Router.go("search")),
    menuBaris("⭐", "Favorit & Riwayat", null, () => Router.go("favorit")),
  );
};

Layar.alat = (wadah) => {
  kepalaLayar(wadah, "Menu Alat", { kembali: false });
  const kolom = kolomLayar(wadah);
  bagianJudul("Waktu & arah", kolom);
  // Iqomah pindah ke menu Ibadah (2026-12-31) — bersama bacaan seputar adzan.
  kolom.append(
    menuBaris("🕐", "Jadwal Sholat", null, () => Router.go("jadwal")),
    menuBaris("📣", "Adzan & Pengingat", null, () => Router.go("adzan")),
    menuBaris("🧭", "Arah Kiblat", null, () => Router.go("kiblat")),
    menuBaris("📅", "Kalender", null, () => Router.go("kalender")),
  );
  bagianJudul("Hitung & ingatan", kolom);
  kolom.append(
    menuBaris("📿", "Tasbih Digital", null, () => Router.go("tasbih")),
    menuBaris("💰", "Kalkulator Zakat", null, () => Router.go("zakat")),
    menuBaris("🕊", "Tahlil Almarhum", null, () => Router.go("almarhum")),
  );
};

/* ═══ Jadwal Sholat (feature/jadwal) ══════════════════════════════════════════════════════ */

Layar.jadwal = async (wadah) => {
  const kotaD = await Konten.baca("kota.json");
  kepalaLayar(wadah, "Jadwal Sholat", { info: "jadwal" });
  const kolom = kolomLayar(wadah);

  const pilihDropdown = (label, nilai, opsi, onPilih) => {
    const kotak = el("details", "dropdown");
    const sum = document.createElement("summary");
    sum.textContent = `${label}: ${nilai} ▾`;
    kotak.appendChild(sum);
    opsi.forEach((o) => {
      const b = tombolTeks(o.label, () => { onPilih(o); kotak.open = false; }, "tombol-teks dropdown-isi");
      kotak.appendChild(b);
    });
    return kotak;
  };

  // Pengaturan lokasi & waktu diringkas satu kartu (permintaan pengguna, 2026-12-31: "perbaiki
  // layout Jadwal sholat agar lebih menarik dan minimalis") — bukan deretan dropdown dan kartu
  // keterangan yang bertumpuk: label di kiri, nilai di kanan, penjelasannya satu baris pendek.
  const kartuAtur = kartuIsi(() => {});
  kartuAtur.className = "kartu-atur-jadwal";
  const atur = (label, nilai, opsi, onPilih) => {
    const b = el("div", "atur-baris");
    b.append(el("span", "atur-label", label), tombolTeks(`${nilai} ▾`, () => {
      kotakOpsi.textContent = "";
      kotakOpsi.hidden = false;
      kotakOpsi.dataset.dari = label;
      opsi.forEach((o) => {
        kotakOpsi.appendChild(tombolTeks(o.label, () => { onPilih(o); kotakOpsi.hidden = true; },
          "tombol-teks dropdown-isi"));
      });
    }, "tombol-teks atur-nilai"));
    return b;
  };
  const kotakOpsi = el("div", "atur-opsi");
  kotakOpsi.hidden = true;

  // Metode
  kartuAtur.appendChild(atur("Metode",
    (PrayerCalc.METHOD[Simpanan.get("metode")] || {}).label || "Kemenag",
    Object.keys(PrayerCalc.METHOD).map((id) => ({
      id, label: `${PrayerCalc.METHOD[id].label} — ${JadwalHariIni.metodeRingkas(id)}`,
    })), (o) => { Simpanan.set("metode", o.id); Router.segar(); }));

  // Kota (31 dari bundel) — GPS menggantikan kota.
  kartuAtur.appendChild(atur("Kota", Simpanan.get("city"),
    (kotaD.kota || []).map((k) => ({ id: k.nama, label: k.nama, lat: k.lat, lon: k.lon })),
    (o) => {
      Simpanan.set("city", o.id);
      Simpanan.set("lat", o.lat);
      Simpanan.set("lon", o.lon);
      Simpanan.set("useGps", false);
      Simpanan.set("jadwalIkut", false);
      Router.segar();
    }));

  // GPS sekali ambil + ikuti perubahan lokasi.
  const barisGps = el("div", "atur-baris");
  const pesanGps = el("span", "kecil", "");
  barisGps.append(tombolTeks("Pakai GPS", () => {
    if (!navigator.geolocation) { pesanGps.textContent = "Peramban tidak menyediakan lokasi."; return; }
    pesanGps.textContent = "Mencari perbaikan lokasi GPS…";
    navigator.geolocation.getCurrentPosition((pos) => {
      Simpanan.set("lat", pos.coords.latitude);
      Simpanan.set("lon", pos.coords.longitude);
      Simpanan.set("city", JadwalHariIni.GPS_LABEL);
      Simpanan.set("useGps", true);
      pesanGps.textContent = "";
      Router.segar();
    }, () => {
      pesanGps.textContent = "Lokasi belum diperoleh — pastikan izin lokasi aktif lalu coba lagi.";
    }, { enableHighAccuracy: true, timeout: 20000 });
  }, "tombol-teks outline"));
  barisGps.appendChild(filterChip("Ikuti perubahan lokasi", Simpanan.get("jadwalIkut"), () => {
    Simpanan.set("jadwalIkut", !Simpanan.get("jadwalIkut"));
    Router.segar();
  }));
  kartuAtur.appendChild(barisGps);
  kartuAtur.appendChild(pesanGps);
  kartuAtur.appendChild(el("p", "kecil", "Jadwal dihitung ulang saat Anda berpindah ≥ 1 km (Android); " +
    "di web jadwal diperbarui saat tombol GPS ditekan atau kota dipilih."));

  // Zona waktu
  kartuAtur.appendChild(atur("Zona waktu",
    (JadwalHariIni.ZONA_OPTIONS.find((z) => z.id === Simpanan.get("tz")) || JadwalHariIni.ZONA_OPTIONS[0]).label,
    JadwalHariIni.ZONA_OPTIONS, (o) => { Simpanan.set("tz", o.id); Router.segar(); }));

  kartuAtur.appendChild(kotakOpsi);
  kolom.appendChild(kartuAtur);

  // Hasil — enam waktu + berikutnya
  const kotak = kartuIsi((d) => {
    d.appendChild(el("h3", null, "Jadwal hari ini"));
    const now = new Date();
    const times = JadwalHariIni.semua({
      lat: Simpanan.get("lat"), lon: Simpanan.get("lon"), metode: Simpanan.get("metode"),
      asar: Simpanan.get("asar"), tz: Simpanan.get("tz"), corr: Simpanan.get("corr"),
    }, now);
    JadwalHariIni.ENAM_WAKTU.forEach((w, i) => {
      const baris = el("div", "jadwal-baris");
      baris.appendChild(el("span", null, w));
      baris.appendChild(el("span", "jadwal-jam", FormatWaktu.jamMenit(times[i])));
      d.appendChild(baris);
    });
    const berikut = JadwalHariIni.berikutnya(now.getHours() * 60 + now.getMinutes(), times);
    d.appendChild(el("p", "selesai-ket", `Berikutnya: ${berikut.nama} dalam ${FormatWaktu.durasiJamMenit(berikut.sisaMenit)}`));
  });
  kolom.appendChild(kotak);
};

/* ═══ Arah Kiblat (feature/kiblat) — azimut + kompas + peta offline ═══════════════════════ */

Layar.kiblat = (wadah) => {
  kepalaLayar(wadah, "Arah Kiblat", { info: "kiblat" });
  const kolom = kolomLayar(wadah);
  const lat = Simpanan.get("lat"), lon = Simpanan.get("lon");
  const unit = PENGATURAN.kompasSatuan || Simpanan.get("kompasSatuan");
  const bearing = QiblaCalc.bearing(lat, lon);
  const jarak = QiblaCalc.distanceKm(lat, lon);

  const azimut = el("div", "kiblat-azimut");
  azimut.appendChild(el("p", "kiblat-angka",
    `${TampilanKompas.formatAzimut(bearing, unit)} ${TampilanKompas.namaArah(bearing)}`));
  azimut.appendChild(el("p", "kecil", `dari (${lat.toFixed(4)}, ${lon.toFixed(4)})` +
    (Simpanan.get("useGps") ? " • GPS live" : "")));
  kolom.appendChild(azimut);
  kolom.appendChild(kartuKeterangan(
    "Azimut dihitung di perangkat dari koordinat Ka'bah yang diterbitkan SIHAT Bimas Islam (E-Kiblat). " +
    (Simpanan.get("useGps") ? "Sumber lokasi: GPS perangkat." : "Sumber lokasi: kota terpilih (atur di menu Jadwal).")));

  // Kompas kanvas — DeviceOrientation (bila ada) + peta lingkaran besar offline. Ka'bahnya
  // memakai gambar img/kabah.png (permintaan pengguna 2026-12-31: "perbaiki berikan
  // logo/gambar kakbahnya png") — di pusat kompas (jarum emas menunjuk kepadanya) dan sebagai
  // penanda tujuan rute pada peta.
  const kabahImg = new Image();
  kabahImg.src = "img/kabah.png";
  const kompas = el("canvas", "kiblat-kompas");
  kompas.width = 480; kompas.height = 480;
  const peta = el("canvas", "kiblat-peta");
  peta.width = 480; peta.height = 480;

  let azimuth = null; // arah utara perangkat (dari sensor)
  const gambarKompas = () => {
    const c = kompas.getContext("2d");
    const w = kompas.width, h = kompas.height, r = w / 2 - 8, cx = w / 2, cy = h / 2;
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#0B7A55";
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#FFFDF6";
    c.beginPath(); c.arc(cx, cy, r - 8, 0, Math.PI * 2); c.fill();
    const utara = azimuth != null ? -azimuth : 0;
    // Garis abu: utara perangkat.
    c.strokeStyle = "#8a8a8a"; c.lineWidth = 4;
    c.beginPath(); c.moveTo(cx, cy);
    c.lineTo(cx + Math.sin(utara * Math.PI / 180) * (r - 24), cy - Math.cos(utara * Math.PI / 180) * (r - 24));
    c.stroke();
    // Jarum emas: kiblat relatif = bearing − azimuth — berhenti di tepi Ka'bah, bukan
    // menembus pusatnya: ia menunjuk KE Ka'bah.
    const rel = (bearing - (azimuth != null ? azimuth : 0)) * Math.PI / 180;
    const sisi = 96; // ukuran Ka'bah pada kanvas 480
    c.strokeStyle = "#C9A227"; c.lineWidth = 10;
    c.beginPath(); c.moveTo(cx, cy);
    c.lineTo(cx + Math.sin(rel) * (r - sisi / 2 - 8), cy - Math.cos(rel) * (r - sisi / 2 - 8));
    c.stroke();
    if (kabahImg.complete && kabahImg.naturalWidth) {
      c.drawImage(kabahImg, cx - sisi / 2, cy - sisi / 2, sisi, sisi);
    } else {
      c.fillStyle = "#C0392B";
      c.beginPath(); c.arc(cx, cy, 8, 0, Math.PI * 2); c.fill();
    }
  };
  gambarKompas();
  kabahImg.addEventListener("load", gambarKompas);
  kolom.appendChild(kompas);
  kolom.appendChild(el("p", "kecil", "Jarum emas menunjuk Ka'bah di pusat • garis abu = utara. " +
    (azimuth == null ? "Arahkan perangkat: kompas peramban aktif bila perangkat punya sensor (butuh HTTPS)." : "")));
  if (typeof DeviceOrientationEvent !== "undefined") {
    const handler = (e) => {
      const head = e.webkitCompassHeading != null ? e.webkitCompassHeading
        : (e.alpha != null ? 360 - e.alpha : null);
      if (head != null && !Number.isNaN(head)) {
        azimuth = head;
        gambarKompas();
      }
    };
    window.addEventListener("deviceorientationabsolute", handler, true);
    window.addEventListener("deviceorientation", handler, true);
  }

  // Peta arah kiblat (offline) — proyeksi equirectangular (MapProjection.kt).
  const gambarPeta = () => {
    const c = peta.getContext("2d");
    const w = peta.width, h = peta.height;
    const pts = QiblaCalc.path(lat, lon, 96);
    const kx = Math.max(1e-6, Math.cos((Math.max(...pts.map(p => p.lat)) + Math.min(...pts.map(p => p.lat))) / 2 * Math.PI / 180));
    const pad = 4;
    const minLat = Math.min(lat, ...pts.map(p => p.lat)) - pad;
    const maxLat = Math.max(lat, ...pts.map(p => p.lat)) + pad;
    let minLon = Math.min(lon, ...pts.map(p => p.lon)), maxLon = Math.max(lon, ...pts.map(p => p.lon));
    minLon -= pad * kx; maxLon += pad * kx;
    const dLat = Math.max(1e-9, maxLat - minLat), dLon = maxLon - minLon;
    const X = (lo) => (lo - minLon) * kx / dLat * (h / 1) / (kx * dLon / dLat * (h)) * (w);
    // Proyeksi sederhana & stabil: normalisasi langsung ke kanvas.
    const px = (lo) => ((lo - minLon) * kx / dLat) / ((dLon * kx / dLat)) * w;
    const py = (la) => ((maxLat - la) / dLat) * h;
    c.fillStyle = "rgba(127,127,127,0.15)";
    c.fillRect(0, 0, w, h);
    // Gratikula tiap 5°
    c.strokeStyle = "rgba(0,0,0,0.15)"; c.lineWidth = 1;
    for (let la = Math.ceil(minLat / 5) * 5; la <= maxLat; la += 5) {
      c.beginPath(); c.moveTo(0, py(la)); c.lineTo(w, py(la)); c.stroke();
    }
    for (let lo = Math.ceil(minLon / 5) * 5; lo <= maxLon; lo += 5) {
      c.beginPath(); c.moveTo(px(lo), 0); c.lineTo(px(lo), h); c.stroke();
    }
    // Rute lingkaran besar putus-putus
    c.strokeStyle = "#0B7A55"; c.setLineDash([8, 6]); c.lineWidth = 3;
    c.beginPath();
    pts.forEach((p2, i) => { if (i === 0) c.moveTo(px(p2.lon), py(p2.lat)); else c.lineTo(px(p2.lon), py(p2.lat)); });
    c.stroke();
    c.setLineDash([]);
    // Ka'bah — gambar kubus kiswahnya (kabah.png), berdiri di atas titik rutenya; bintang emas
    // hanya cadangan saat gambar belum termuat.
    const kx2 = px(QiblaCalc.KABAH.lon), ky2 = py(QiblaCalc.KABAH.lat);
    if (kabahImg.complete && kabahImg.naturalWidth) {
      c.drawImage(kabahImg, kx2 - 24, ky2 - 24, 48, 48);
    } else {
      c.fillStyle = "#C9A227";
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const rr = i % 2 === 0 ? 14 : 6;
        const a = -Math.PI / 2 + i * Math.PI / 5;
        c[i === 0 ? "moveTo" : "lineTo"](kx2 + Math.cos(a) * rr, ky2 + Math.sin(a) * rr);
      }
      c.closePath(); c.fill();
    }
    // Anda — titik zamrud
    c.fillStyle = "#0B7A55";
    c.beginPath(); c.arc(px(lon), py(lat), 10, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#1D1B15";
    c.font = "bold 22px system-ui";
    // Label dijepit ke dalam kanvas: saat titiknya dekat tepi kanan, labelnya berpindah ke
    // kirinya — label yang terpotong tepi lebih buruk daripada label yang sedikit menjauh.
    c.textAlign = kx2 + 70 > w ? "right" : "left";
    c.fillText("Ka'bah", kx2 + (kx2 + 70 > w ? -30 : 18), ky2 - 8);
    c.textAlign = px(lon) + 70 > w ? "right" : "left";
    c.fillText("Anda", px(lon) + (px(lon) + 70 > w ? -16 : 16), py(lat) + 26);
    c.textAlign = "left";
    c.fillText("U ↑", 10, 26);
    c.fillText(`≈ ${Math.round(jarak).toLocaleString("id-ID")} km • azimut ${bearing.toFixed(1)}°`, 10, h - 10);
  };
  gambarPeta();
  kabahImg.addEventListener("load", gambarPeta);
  kolom.appendChild(el("h2", "bagian-judul", "Peta arah kiblat (offline)"));
  kolom.appendChild(peta);
  const barisKiblat = el("div", "chip");
  barisKiblat.append(
    filterChip("Pakai GPS", Simpanan.get("useGps"), () => { Router.go("jadwal"); }),
    filterChip("Layar penuh", false, (e) => {
      layarPenuh(!document.body.classList.contains("layar-penuh"));
      e.target.classList.toggle("aktif");
    }),
    tombolTeks("Perbarui lokasi", () => Router.segar(), "tombol-teks outline"),
  );
  kolom.appendChild(barisKiblat);
  kolom.appendChild(kartuKeterangan(
    "Satuan azimut dan tampilan kompasnya diatur di tab Pengaturan (bagian \"Kompas kiblat\")."));
};

/* ═══ Kalender (feature/kalender) — grid Masehi beranotasi Hijriah & pasaran ══════════════ */

Layar.kalender = (wadah) => {
  kepalaLayar(wadah, "Kalender", { info: "kalender" });
  const kolom = kolomLayar(wadah);
  const corr = Simpanan.get("hijriCorr");
  const hariIni = new Date();
  let geser = 0;

  // Satu baris rata kiri-kanan (permintaan pengguna 2026-12-31: "buat pad kalender jadi 1 baris
  // … buat ada yang rata kanan dan kiri"): Masehi di kiri, Hijriah + weton di kanan — bukan tiga
  // baris bertumpuk.
  const kartuHariIni = kartuIsi((d) => {
    const baris = el("div", "kalender-pad");
    baris.append(
      el("span", "kalender-pad-masehi", FormatWaktu.tanggalIndo(hariIni)),
      el("span", "kalender-pad-sisi", `${HijriCalc.ringkas(hariIni, corr)} • ${KalenderJawa.weton(hariIni)}`),
    );
    d.appendChild(baris);
  });
  kolom.appendChild(kartuHariIni);

  const navigasi = el("div", "kalender-nav");
  const labelBulan = el("span", "kalender-bulan");
  const grid = el("div", "kalender-grid");
  const kartuTerpilih = kartuIsi((d) => {});

  const bulanDipilih = () => new Date(hariIni.getFullYear(), hariIni.getMonth() + geser, 1);
  const gambarGrid = () => {
    const bulan = bulanDipilih();
    labelBulan.textContent = `${BULAN_INDO[bulan.getMonth()]} ${bulan.getFullYear()}`;
    grid.textContent = "";
    KalenderJawa.HARI.forEach((h) => grid.appendChild(el("span", "kalender-hari", h)));
    const awalKosong = bulan.getDay(); // Minggu=0 — sama dgn dayOfWeek%7 Android
    for (let i = 0; i < awalKosong; i++) grid.appendChild(el("span", "kalender-sel kosong"));
    const jumlahHari = new Date(bulan.getFullYear(), bulan.getMonth() + 1, 0).getDate();
    for (let t = 1; t <= jumlahHari; t++) {
      const tanggal = new Date(bulan.getFullYear(), bulan.getMonth(), t);
      const hij = HijriCalc.from(tanggal, corr);
      const pasaran = KalenderJawa.pasaran(tanggal);
      const puasa = PuasaSunnah.puasaSunnah(hij.d, hij.m, tanggal.getDay() === 0 ? 7 : tanggal.getDay());
      const besar = PuasaSunnah.hariBesar(hij.d, hij.m);
      const sel = el("button", "kalender-sel" +
        (FormatWaktu.iso(tanggal) === FormatWaktu.iso(hariIni) ? " hari-ini" : ""));
      sel.type = "button";
      sel.appendChild(el("span", "kalender-tanggal", String(t)));
      const kecil = el("span", "kalender-kecil");
      kecil.append(
        el("span", "kalender-hijriah", String(hij.d)),
        el("span", "kalender-pasaran", pasaran));
      sel.appendChild(kecil);
      const titik = el("span", "kalender-titik");
      if (puasa.length) titik.appendChild(el("span", "titik titik-puasa"));
      if (besar) titik.appendChild(el("span", "titik titik-besar"));
      sel.appendChild(titik);
      sel.addEventListener("click", () => {
        kartuTerpilih.textContent = "";
        kartuTerpilih.appendChild(el("h3", null, FormatWaktu.tanggalIndo(tanggal)));
        kartuTerpilih.appendChild(lencana(KalenderJawa.weton(tanggal)));
        kartuTerpilih.appendChild(el("p", null, HijriCalc.ringkas(tanggal, corr)));
        if (besar) kartuTerpilih.appendChild(el("p", "besar-ket", besar));
        if (puasa.length) kartuTerpilih.appendChild(el("p", "puasa-ket", puasa.join(" · ")));
        if (!besar && !puasa.length) kartuTerpilih.appendChild(el("p", "kecil", "Tanpa peringatan khusus."));
      });
      grid.appendChild(sel);
    }
  };
  navigasi.append(
    tombolIkon("←", "Bulan sebelumnya", () => { geser -= 1; gambarGrid(); }),
    labelBulan,
    tombolIkon("→", "Bulan berikutnya", () => { geser += 1; gambarGrid(); }),
  );
  kolom.appendChild(navigasi);
  kolom.appendChild(grid);
  const legenda = el("div", "kalender-legenda");
  legenda.append(
    el("span", "titik titik-puasa", ""), el("span", "kecil", "Puasa sunnah  "),
    el("span", "titik titik-besar", ""), el("span", "kecil", "Hari besar Islam"));
  kolom.appendChild(legenda);
  kolom.appendChild(kartuTerpilih);
  gambarGrid();
};

/* ═══ Tasbih Digital (feature/tasbih) — ketuk, riwayat, keterangan ════════════════════════ */

Layar.tasbih = (wadah) => {
  kepalaLayar(wadah, "Tasbih Digital");
  const kolom = kolomLayar(wadah);
  kolom.appendChild(tombolIkon("🔔", "Keterangan Tasbih", () => Router.go("tasbih-info"))).style.alignSelf = "flex-end";

  const iso = FormatWaktu.iso(new Date());
  const hari = DataPengguna.tasbih(iso);
  let hitung = hari.hitung;
  let target = hari.target || 33;

  const barisTarget = el("div", "chip");
  [33, 99, 100, 999].forEach((t) => {
    const c = filterChip(String(t), target === t, () => {
      target = t;
      DataPengguna.setTasbih(iso, hitung, target);
      Router.segar();
    });
    barisTarget.appendChild(c);
  });
  barisTarget.appendChild(filterChip("Lainnya", ![33, 99, 100, 999].includes(target), () => {
    const v = parseInt(window.prompt("Target lainnya (1–9999):", String(target)), 10);
    if (Number.isFinite(v) && v >= 1 && v <= 9999) {
      target = v;
      DataPengguna.setTasbih(iso, hitung, target);
      Router.segar();
    }
  }));
  kolom.appendChild(barisTarget);

  const barisAksi = el("div", "chip");
  barisAksi.append(
    tombolTeks("↺ Reset hari ini", () => { DataPengguna.setTasbih(iso, 0, target); Router.segar(); }, "tombol-teks outline"),
    tombolTeks("Riwayat 7 hari", () => Router.go("tasbih-riwayat"), "tombol-teks outline"),
  );
  kolom.appendChild(barisAksi);

  const lingkar = el("button", "tasbih-lingkar" + (hitung >= target ? " tercapai" : ""));
  lingkar.type = "button";
  const angka = el("span", "tasbih-angka", String(hitung));
  const putaran = Math.floor(hitung / target);
  const sub = el("span", "tasbih-sub", putaran >= 1 ? `${putaran}x` : `dari ${target}`);
  lingkar.append(angka, sub);
  // Cincin kemajuan (permintaan pengguna, 2026-12-31: "buat tombol Tasbih Digital yang
  // menarik"): bilah emas mengitari tombol sesuai hitungan terhadap target putaran yang
  // sedang berjalan — penuh tepat saat target dicapai, lalu mulai lagi untuk putaran
  // berikutnya (Nx). Digambar lewat conic-gradient pada var --p (persen).
  const perbaruiCincin = () => {
    const kini = target > 0 ? (hitung % target) / target * 100 : 0;
    lingkar.style.setProperty("--p", String(Math.max(0, Math.min(100, kini))));
  };
  perbaruiCincin();
  lingkar.setAttribute("aria-label", `Hitungan tasbih ${hitung} dari ${target} — ketuk untuk menambah`);
  lingkar.addEventListener("click", () => {
    const mode = Simpanan.get("umbalTasbih");
    const vol = Simpanan.get("volBeep");
    const lama = hitung;
    hitung += 1;
    DataPengguna.setTasbih(iso, hitung, target);
    UmpanBalikWeb.ketuk(mode, vol);
    if (lama < target && hitung >= target) UmpanBalikWeb.ganda(mode, vol);
    angka.textContent = String(hitung);
    const p = Math.floor(hitung / target);
    sub.textContent = p >= 1 ? `${p}x` : `dari ${target}`;
    lingkar.classList.toggle("tercapai", hitung >= target);
    perbaruiCincin();
  });
  // Arena geser: tap-hold lalu seret tombol ke posisi yang diinginkan (permintaan pengguna
  // 2026-12-24, sama dengan Android). Ketukan biasa tetap menghitung; pelepasan setelah
  // menggeser tidak ikut menghitung. Posisi disimpan sebagai pecahan arena di Simpanan.
  const arena = el("div", "tasbih-arena");
  arena.appendChild(lingkar);
  kolom.appendChild(arena);
  const jepit01 = (v) => Math.min(1, Math.max(0, Number.isFinite(v) ? v : 0.5));
  let posX = jepit01(Simpanan.get("tasbihPosX"));
  let posY = jepit01(Simpanan.get("tasbihPosY"));
  const terapkanPosisi = () => {
    const ruangX = Math.max(0, arena.clientWidth - 220);
    const ruangY = Math.max(0, arena.clientHeight - 220);
    lingkar.style.left = `${posX * ruangX}px`;
    lingkar.style.top = `${posY * ruangY}px`;
  };
  requestAnimationFrame(terapkanPosisi);
  window.addEventListener("resize", terapkanPosisi, { once: true });
  let timerTahan = null, menggeser = false, abaikanKlik = false, awalX = 0, awalY = 0, awalPosX = 0, awalPosY = 0;
  lingkar.addEventListener("pointerdown", (e) => {
    awalX = e.clientX; awalY = e.clientY; awalPosX = posX; awalPosY = posY;
    timerTahan = setTimeout(() => {
      menggeser = true; abaikanKlik = true;
      lingkar.classList.add("digeser");
      lingkar.setPointerCapture(e.pointerId);
      if (navigator.vibrate) navigator.vibrate(30);
    }, 350);
  });
  lingkar.addEventListener("pointermove", (e) => {
    if (!menggeser) return;
    const ruangX = Math.max(1, arena.clientWidth - 220);
    const ruangY = Math.max(1, arena.clientHeight - 220);
    posX = jepit01(awalPosX + (e.clientX - awalX) / ruangX);
    posY = jepit01(awalPosY + (e.clientY - awalY) / ruangY);
    terapkanPosisi();
  });
  const selesaiGeser = () => {
    clearTimeout(timerTahan);
    if (menggeser) {
      menggeser = false;
      lingkar.classList.remove("digeser");
      Simpanan.set("tasbihPosX", posX);
      Simpanan.set("tasbihPosY", posY);
    }
  };
  lingkar.addEventListener("pointerup", selesaiGeser);
  lingkar.addEventListener("pointercancel", selesaiGeser);
  lingkar.addEventListener("click", (e) => {
    if (abaikanKlik) { abaikanKlik = false; e.stopImmediatePropagation(); e.preventDefault(); }
  }, true);
  kolom.appendChild(kartuKeterangan(
    "Hitungan tersimpan per hari di peramban; ketukan memberi umpan balik getar/beep sesuai " +
    "Pengaturan (bawaan: getar). Tekan dan tahan tombol lalu seret untuk memindahkannya."));
};

Layar["tasbih-riwayat"] = (wadah) => {
  kepalaLayar(wadah, "Riwayat Tasbih");
  const kolom = kolomLayar(wadah);
  kolom.appendChild(kartuKeterangan("Rekap ketukan tasbih 7 hari terakhir — hitungan disimpan per tanggal, mengikuti aplikasi Android."));
  const iso = FormatWaktu.iso(new Date());
  const semua = DataPengguna.tasbihSemua();
  const tanggal = Object.keys(semua).sort().reverse().slice(0, 7);
  if (!tanggal.length) {
    kolom.appendChild(kosong("Belum ada riwayat — mulai ketuk di layar Tasbih."));
    return;
  }
  const terbesar = Math.max(...tanggal.map((t) => semua[t].hitung || 0), 1);
  const kotak = kartuIsi((d) => {
    tanggal.forEach((t) => {
      const entri = semua[t];
      const p = Math.floor((entri.hitung || 0) / (entri.target || 1));
      const baris = el("div", "riwayat-baris");
      baris.appendChild(el("span", null, `${FormatWaktu.labelHarian(t, iso)} — ${entri.hitung} ketukan · target ${entri.target}` + (p >= 1 ? ` · ${p}x` : "")));
      const prog = el("div", "counter-progres");
      const isi = el("div", "counter-progres-isi");
      isi.style.width = `${((entri.hitung || 0) / terbesar) * 100}%`;
      prog.appendChild(isi);
      baris.appendChild(prog);
      d.appendChild(baris);
    });
  });
  kolom.appendChild(kotak);
  kolom.appendChild(tombolTeks("Kosongkan", () => {
    if (window.confirm("Kosongkan riwayat tasbih?")) {
      DataPengguna.kosongkanTasbih();
      Router.segar();
    }
  }, "tombol-teks outline"));
};

Layar["tasbih-info"] = (wadah) => {
  kepalaLayar(wadah, "Keterangan Tasbih");
  const kolom = kolomLayar(wadah);
  [
    ["Umpan balik ketukan", "Getar singkat tiap ketukan, bunyi beep, atau diam — diatur di tab Pengaturan. Saat target tercapai tandanya diberi ganda, kecuali mode Diam yang cukup mengganti warna lingkaran."],
    ["Hitungan putaran", "Setiap lewat target, angka putaran bertambah (contoh: 2x berarti dua putaran penuh dari target)."],
    ["Penghitung teratur ulang tiap hari", "Hitungan per tanggal; 7 hari terakhir tersimpan dan bisa dikosongkan dari layar Riwayat."],
    ["Target bawaan", "33, 99, 100, 999, atau angka lainnya 1–9999. Target tersimpan per hari bersama hitungannya."],
  ].forEach(([judul, isi]) => {
    kolom.appendChild(kartuIsi((d) => {
      d.appendChild(el("h3", null, judul));
      d.appendChild(el("p", null, isi));
    }));
  });
};

/* ═══ Kalkulator Zakat (feature/zakat) ════════════════════════════════════════════════════ */

Layar.zakat = (wadah) => {
  kepalaLayar(wadah, "Kalkulator Zakat");
  const kolom = kolomLayar(wadah);
  kolom.appendChild(kartuKeterangan("Perkiraan patokan umum — untuk ketentuan yang pasti, konsultasikan dengan amil atau ulama setempat."));
  let jenis = "fitrah";
  const barisChip = el("div", "chip");
  const wadahIsian = el("div", "kolom-layar");
  const isianAngka = (label, bantuan, bawaan = "") => {
    const kotak = el("div", "isian-angka");
    kotak.appendChild(el("label", null, label));
    const inp = el("input");
    inp.type = "number";
    inp.inputMode = "decimal";
    inp.value = bawaan;
    if (bantuan) kotak.appendChild(el("p", "kecil", bantuan));
    kotak.appendChild(inp);
    wadahIsian.appendChild(kotak);
    return inp;
  };
  const angka = (inp) => { const v = parseFloat(inp.value.replace(",", ".")); return Number.isFinite(v) ? v : 0; };
  const gambar = () => {
    wadahIsian.textContent = "";
    if (jenis === "fitrah") {
      const jiwa = isianAngka("Jumlah jiwa", "Semua jiwa yang ditanggung (termasuk diri sendiri).", "1");
      const beras = isianAngka("Harga beras per kg (Rp)", "Mis. 13000");
      const hasil = el("div", "kartu-isi hasil-zakat");
      const segar = () => {
        hasil.textContent = "";
        hasil.appendChild(el("h3", null, "Perkiraan zakat"));
        hasil.appendChild(el("p", "zakat-angka", ZakatHitung.rupiah(ZakatHitung.fitrah(angka(jiwa), angka(beras)))));
        hasil.appendChild(el("p", "kecil", `Total beras: ${ZakatHitung.kg(ZakatHitung.fitrahKg(angka(jiwa)))}`));
        hasil.appendChild(el("p", "kecil", "Setara 2,5 kg beras per jiwa — boleh dibayar beras atau senilainya."));
      };
      [jiwa, beras].forEach((i) => i.addEventListener("input", segar));
      wadahIsian.appendChild(hasil);
      segar();
    } else if (jenis === "mal") {
      const harta = isianAngka("Harta terzakati (Rp)", "Tabungan, emas, dan harta bergerak yang mencapai haul.");
      const emas = isianAngka("Harga emas per gram (Rp)", "Untuk memeriksa batas nisab (85 gram emas).");
      const hasil = el("div", "kartu-isi hasil-zakat");
      const segar = () => {
        hasil.textContent = "";
        const nisab = ZakatHitung.nisabEmas(angka(emas));
        if (angka(emas) > 0) {
          hasil.appendChild(el("p", "kecil", `Batas nisab (85 gram emas): ${ZakatHitung.rupiah(nisab)}`));
          const l = el("span", "lencana", angka(harta) >= nisab ? "Sudah mencapai nisab" : "Belum mencapai nisab");
          hasil.appendChild(l);
        }
        hasil.appendChild(el("p", "zakat-angka", angka(harta) > 0 && angka(harta) >= nisab ? ZakatHitung.rupiah(ZakatHitung.mal(angka(harta))) : "—"));
        if (angka(harta) === 0) hasil.appendChild(el("p", "kecil", "Isi harga emas per gram untuk memeriksa batas nisab."));
      };
      [harta, emas].forEach((i) => i.addEventListener("input", segar));
      wadahIsian.appendChild(hasil);
      segar();
    } else {
      const gaji = isianAngka("Penghasilan bulanan bersih (Rp)", "Setelah kebutuhan pokok bulanan.");
      const hasil = el("div", "kartu-isi hasil-zakat");
      const segar = () => {
        hasil.textContent = "";
        hasil.appendChild(el("h3", null, "Zakat penghasilan per bulan"));
        hasil.appendChild(el("p", "zakat-angka", ZakatHitung.rupiah(ZakatHitung.penghasilan(angka(gaji)))));
        hasil.appendChild(el("p", "kecil", "Setara 2,5% setelah kebutuhan pokok; banyak ulama menunaikannya setahun sekali bila telah mencapai nisab."));
      };
      gaji.addEventListener("input", segar);
      wadahIsian.appendChild(hasil);
      segar();
    }
  };
  [["Fitrah", "fitrah"], ["Mal & tabungan", "mal"], ["Penghasilan", "penghasilan"]].forEach(([label, id]) => {
    const c = filterChip(label, jenis === id, () => {
      jenis = id;
      [...barisChip.querySelectorAll(".chip-filter")].forEach((x) => x.classList.remove("aktif"));
      c.classList.add("aktif");
      gambar();
    });
    barisChip.appendChild(c);
  });
  kolom.append(barisChip, wadahIsian);
  gambar();
};

/* ═══ Asmaul Husna (feature/asmaul) ═══════════════════════════════════════════════════════ */

Layar.asmaul = async (wadah) => {
  const a = await Konten.baca("asmaul_husna.json");
  kepalaLayar(wadah, "Asmaul Husna");
  const kolom = kolomLayar(wadah);
  kolom.appendChild(el("p", "kecil", a.keterangan || ""));
  const daftar = el("div", "daftar-ayat");
  kolom.appendChild(daftar);
  // Kotak cari (permintaan pengguna 2026-12-31: "di Asmaul Husna beri kolom search") —
  // menggantikan isian "Nama ke-" + tombol "Ke nama": satu isian untuk dua maksud (angka =
  // nomor nama, selain itu nama/artinya) dan daftarnya menyaring langsung saat diketik.
  const cari = el("input", "isian-cari");
  cari.type = "search";
  cari.placeholder = "Cari nama / arti / nomor…";
  cari.setAttribute("aria-label", "Cari nama Asmaul Husna");
  kolom.appendChild(cari);
  const semuaNama = a.nama || [];
  const tampilkan = () => {
    daftar.textContent = "";
    const kueri = cari.value.trim().toLowerCase();
    const angka = parseInt(kueri, 10);
    const hasil = semuaNama.filter((n) => !kueri ||
      (Number.isFinite(angka) && String(angka) === kueri && n.no === angka) ||
      n.latin.toLowerCase().includes(kueri) ||
      n.arti.toLowerCase().includes(kueri));
    if (!hasil.length) {
      daftar.appendChild(kosong("Tidak ada nama yang cocok — coba kata lain."));
      return;
    }
    hasil.forEach((n) => {
      const kartu = kartuIsi((d) => {
        const atas = el("div", "kartu-atas");
        atas.appendChild(el("h3", null, n.latin));
        atas.appendChild(lencana(String(n.no)));
        d.appendChild(atas);
        const p = el("p", "arab asmaul-arab", n.arab);
        d.appendChild(p);
        d.appendChild(el("p", "kecil", n.arti));
      });
      kartu.dataset.nama = n.no;
      daftar.appendChild(kartu);
    });
  };
  cari.addEventListener("input", tampilkan);
  tampilkan();
};

/* ═══ Khataman & Streak (feature/khataman) ════════════════════════════════════════════════ */

Layar.khataman = (wadah) => {
  kepalaLayar(wadah, "Khataman & Streak");
  const kolom = kolomLayar(wadah);
  kolom.appendChild(kartuKeterangan(
    "Khataman Yasin berjamaah (mis. malam Jumat, dibagi tujuh orang) adalah adat yang hidup di " +
    "masyarakat Indonesia — aplikasi hanya mencatat khataman pribadi Anda beserta rangkaian " +
    "harinya. Membuka layar Yasin atau Tahlil juga ikut menandai hari baca."));
  const kegiatan = DataPengguna.kegiatanSemua().map((k) => k.jenis === "khatam_yasin" ? k.tanggal : null)
    .filter(Boolean);
  const iso = FormatWaktu.iso(new Date());
  const streak = RangkaianHari.rangkaian(kegiatan, iso);
  const terpanjang = RangkaianHari.terpanjang(kegiatan);
  const total = kegiatan.length;
  const kisi = el("div", "kisi-stat");
  [[streak, "Rangkaian hari baca", "hari berturut-turut"],
   [terpanjang, "Terpanjang", "hari berturut-turut"],
   [total, "Total khatam Yasin", "khataman tercatat"]].forEach(([n, judul, satuan]) => {
    const kartu = el("div", "kartu-stat");
    kartu.appendChild(el("p", "stat-angka", String(n)));
    kartu.appendChild(el("p", "stat-judul", judul));
    kartu.appendChild(el("p", "stat-satuan", satuan));
    kisi.appendChild(kartu);
  });
  kolom.appendChild(kisi);
  const sudah = kegiatan.includes(iso);
  kolom.appendChild(sudah
    ? el("p", "selesai-ket", "Khataman hari ini sudah tercatat")
    : tombolTeks("Catat khataman Yasin hari ini", () => {
      DataPengguna.pushKegiatan("khatam_yasin");
      Router.segar();
    }, "tombol-teks tonal lebar"));
  bagianJudul("Riwayat khataman", kolom);
  if (!kegiatan.length) {
    kolom.appendChild(kosong("Belum ada khataman tercatat."));
  } else {
    [...kegiatan].sort().reverse().forEach((t) => {
      kolom.appendChild(kartuIsi((d) => {
        d.appendChild(el("p", null, FormatWaktu.tanggalIndo(FormatWaktu.dariIso(t))));
        d.appendChild(el("p", "kecil", "Khatam Yasin"));
      }));
    });
  }
};

/* ═══ Tahlil Almarhum (feature/almarhum) ══════════════════════════════════════════════════ */

Layar.almarhum = (wadah) => {
  kepalaLayar(wadah, "Tahlil Almarhum");
  const kolom = kolomLayar(wadah);
  kolom.appendChild(kartuKeterangan(AlmarhumHitung.KETERANGAN_TRADISI));
  kolom.appendChild(tombolTeks("＋ Tambah catatan", () => dialogTambahAlmarhum(), "tombol-teks tonal"));
  bagianJudul("Daftar almarhum", kolom);
  const daftar = DataPengguna.almarhumSemua();
  if (!daftar.length) {
    kolom.appendChild(kosong("Belum ada catatan."));
    return;
  }
  const hariIni = new Date();
  daftar.forEach((a) => {
    const peringatan = AlmarhumHitung.berikutnya(a.tanggalWafat, hariIni);
    const semua = AlmarhumHitung.semua(a.tanggalWafat);
    const kartu = kartuIsi((d) => {
      d.appendChild(el("h3", null, a.nama));
      d.appendChild(el("p", "kecil", `Wafat ${FormatWaktu.tanggalIndo(FormatWaktu.dariIso(a.tanggalWafat))}`));
      if (a.catatan) d.appendChild(el("p", "kecil", a.catatan));
      if (peringatan) {
        const jatuhHariIni = FormatWaktu.iso(peringatan.tanggal) === FormatWaktu.iso(hariIni);
        d.appendChild(el("p", "selesai-ket", jatuhHariIni ? "Hari ini" : "Berikutnya"));
        d.appendChild(el("p", null,
          `${peringatan.label} — ${FormatWaktu.tanggalIndo(peringatan.tanggal)}`));
        const menyusul = semua.filter((p) => p.tanggal > peringatan.tanggal).slice(0, 3);
        menyusul.forEach((p) => d.appendChild(el("p", "kecil",
          `${p.label} • ${FormatWaktu.tanggalIndo(p.tanggal)}`)));
      } else {
        d.appendChild(el("p", "kecil", "Tidak ada peringatan mendatang yang tercatat."));
      }
      const baris = el("div", "arwah-baris");
      const hapus = tombolTeks("Hapus", () => {
        if (window.confirm(`Hapus catatan ${a.nama}? Tanggal wafat beserta seluruh jadwal peringatannya ikut terhapus.`)) {
          DataPengguna.hapusAlmarhum(a.id);
          Router.segar();
        }
      }, "tombol-teks");
      baris.appendChild(hapus);
      d.appendChild(baris);
    });
    kolom.appendChild(kartu);
  });
};

function dialogTambahAlmarhum() {
  const nama = window.prompt("Nama lengkap atau sapaan almarhum:");
  if (!nama) return;
  let tanggal = null;
  for (;;) {
    const isi = window.prompt("Tanggal wafat (tahun-bulan-tanggal, contohnya 2000-12-31):", "2000-01-01");
    if (!isi) return;
    const cocok = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isi.trim());
    const t = cocok ? FormatWaktu.dariIso(isi.trim()) : null;
    if (t && !Number.isNaN(t.getTime()) && t <= new Date()) {
      tanggal = isi.trim();
      break;
    }
    if (!window.confirm("Bentuknya tahun-bulan-tanggal dan tidak boleh di masa depan. Coba lagi?")) return;
  }
  const catatan = window.prompt("Catatan (opsional — mis. hubungan keluarga atau tempat dimakamkan):") || "";
  DataPengguna.tambahAlmarhum({ nama: nama.trim(), tanggalWafat: tanggal, catatan });
  Router.segar();
}

/* ═══ Pencarian (feature/search) ══════════════════════════════════════════════════════════ */

const IndeksCari = {
  _dok: null,
  async bangun() {
    if (this._dok) return this._dok;
    const [yasin, tahlil, dzikir, daftar, bacaan, wudhu, ghaib, jenazah, adzan] = await Promise.all([
      Konten.baca("yasin_full.json"), Konten.baca("tahlil_full.json"), Konten.baca("dzikir.json"),
      Konten.baca("sholat_daftar.json"), Konten.baca("sholat_bacaan.json"), Konten.baca("wudhu.json"),
      Konten.baca("sholat_ghaib.json"), Konten.baca("sholat_jenazah.json"), Konten.baca("adzan.json"),
    ]);
    const dok = [];
    (yasin.verses || []).forEach((v) => dok.push({
      id: `yasin:${v.nomor}`, judul: `Surat Yasin ayat ${v.nomor}`, nomor: v.nomor,
      teks: [v.terjemahan, v.latin, v.arab].filter(Boolean), rute: "yasin",
    }));
    (tahlil.bagian || []).forEach((b) => dok.push({
      id: `tahlil:${b.id}`, judul: b.judul, teks: [b.terjemahan, b.latin, b.arab].filter(Boolean), rute: "tahlil",
    }));
    (dzikir.kelompok || []).forEach((g) => (g.items || []).forEach((it) => dok.push({
      id: `dzikir:${it.id}`, judul: it.judul, teks: [it.terjemahan, it.latin, it.arab].filter(Boolean),
      // Buka doanya langsung (nama doanya > konten doa, 2026-12-28) — bukan kelompoknya.
      rute: `dzikir/${g.id}/${encodeURIComponent(it.id || it.judul)}`,
    })));
    [...daftar.wajib, ...daftar.sunnah].forEach((s) => dok.push({
      id: `sholat:${s.id}`, judul: s.nama,
      teks: [s.deskripsi, s.waktu, s.rakaat, ...(s.ketentuan || [])].filter(Boolean), rute: `sholat/${s.id}`,
    }));
    (bacaan.bacaan || []).forEach((b) => dok.push({
      id: `bacaan:${b.id}`, judul: b.judul, teks: [b.kapan, b.terjemahan, b.latin, b.arab].filter(Boolean), rute: "sholat",
    }));
    // Langkah wudhu & tayamum (kontennya kini terpisah, 2026-12-31) — masing-masing menunjuk
    // layar isinya sendiri; lafaz niat & doanya ikut terindeks dari bagiannya.
    (wudhu.wudhu?.langkah || []).forEach((l, i) => dok.push({
      id: `wudhu:w${i}`, judul: l.judul, teks: [l.keterangan].filter(Boolean), rute: "wudhu/cara",
    }));
    (wudhu.tayamum?.langkah || []).forEach((l, i) => dok.push({
      id: `wudhu:t${i}`, judul: l.judul, teks: [l.keterangan].filter(Boolean), rute: "wudhu/tayamum",
    }));
    [["wudhu", "wudhu"], ["tayamum", "tayamum"]].forEach(([bagian]) => {
      const b = wudhu[bagian] || {};
      [b.niat, b.doa_setelah].filter(Boolean).forEach((m) => dok.push({
        id: `bersuci:${bagian}:${m.judul}`, judul: m.judul,
        teks: [m.terjemahan, m.latin, m.arab].filter(Boolean), rute: `wudhu/${bagian === "wudhu" ? "cara" : "tayamum"}`,
      }));
    });
    (ghaib.syarat || []).concat(jenazah.syarat || []).forEach((s, i) => dok.push({
      id: `syarat:${i}`, judul: "Syarat sholat khusus", teks: [s], rute: "sholat-ghaib",
    }));
    dok.push({ id: "ghaib:utama", judul: ghaib.judul, teks: [ghaib.dalil, ghaib.catatan_mazhab].filter(Boolean), rute: "sholat-ghaib" });
    dok.push({ id: "jenazah:utama", judul: jenazah.judul, teks: [jenazah.dalil, jenazah.catatan_mazhab].filter(Boolean), rute: "sholat-jenazah" });
    (adzan.adzan?.daftar || []).forEach((l, i) => dok.push({
      id: `adzan:${i}`, judul: `Adzan — kalimat ${i + 1}`, teks: [l.terjemahan, l.latin, l.arab].filter(Boolean), rute: "adzan-lafaz",
    }));
    // Menjawab adzan: satu dokumen per pasangan (id kartu mengikuti layarnya, 2026-12-31).
    (adzan.menjawab_adzan?.daftar || []).forEach((l, i) => dok.push({
      id: `doa:menjawab_adzan${i + 1}`, judul: `Menjawab adzan — muadzin: ${l.muadzin}`,
      teks: [l.muadzin, l.terjemahan, l.latin, l.arab].filter(Boolean), rute: "adzan-doasebelum",
    }));
    [adzan.sholawat_setelah_adzan, adzan.doa_setelah_adzan].filter(Boolean).forEach((m) => dok.push({
      id: `doa:${m.judul || "adzan"}`, judul: m.judul || "Doa setelah adzan",
      teks: [m.terjemahan, m.latin, m.arab].filter(Boolean), rute: "adzan-doasesudah",
    }));
    (adzan.iqomah?.daftar || []).forEach((l, i) => dok.push({
      id: `iqomah:${i}`, judul: `Iqomah kalimat ${i + 1}`, teks: [l.terjemahan, l.latin].filter(Boolean), rute: "iqomah",
    }));
    this._dok = dok;
    return dok;
  },
};

const KUNCI_CARI = "mihrab_riwayat_cari";

Layar.search = async (wadah) => {
  kepalaLayar(wadah, "Pencarian", { kembali: false });
  const kolom = kolomLayar(wadah);
  const baris = el("div", "baris-lompat");
  const isian = el("input");
  isian.type = "search";
  isian.placeholder = "Surat, ayat, doa, bacaan, panduan…";
  isian.className = "isian-cari";
  const wadahHasil = el("div", "kolom-layar");
  const catat = (q) => {
    const daftar = JSON.parse(localStorage.getItem(KUNCI_CARI) || "[]");
    const baru = [q, ...daftar.filter((x) => x !== q)].slice(0, 12);
    localStorage.setItem(KUNCI_CARI, JSON.stringify(baru));
  };
  const gambarHasil = async () => {
    const q = isian.value.trim();
    wadahHasil.textContent = "";
    if (!q) {
      wadahHasil.appendChild(el("h2", "bagian-judul", "Coba cari"));
      const chip = el("div", "chip");
      ["Yasin", "tahlil", "ayat kursi", "wudhu", "rakaat"].forEach((s) => {
        const c = filterChip(s, false, () => { isian.value = s; catat(s); gambarHasil(); });
        chip.appendChild(c);
      });
      wadahHasil.appendChild(chip);
      const riwayat = JSON.parse(localStorage.getItem(KUNCI_CARI) || "[]");
      if (riwayat.length) {
        wadahHasil.appendChild(el("h2", "bagian-judul", "Pencarian terbaru"));
        const chip2 = el("div", "chip");
        riwayat.forEach((r) => {
          const c = filterChip(r, false, () => { isian.value = r; gambarHasil(); });
          chip2.appendChild(c);
        });
        wadahHasil.appendChild(chip2);
      }
      return;
    }
    const dokumen = await IndeksCari.bangun();
    const hits = Pencarian.cari(dokumen, q);
    wadahHasil.appendChild(el("p", "kecil", `${hits.length} hasil untuk "${q}"`));
    hits.forEach((h) => {
      wadahHasil.appendChild(kartuIsi((d) => {
        d.appendChild(el("h3", null, h.judul));
        d.appendChild(el("p", "kecil", h.cuplikan));
        d.appendChild(tombolTeks("Buka", () => { catat(q); Router.go(h.rute); }, "tombol-teks tonal"));
      }));
    });
    if (!hits.length) wadahHasil.appendChild(kosong(`Tidak ada hasil untuk "${q}" — coba kata lain.`));
  };
  isian.addEventListener("input", gambarHasil);
  isian.addEventListener("search", () => { if (isian.value.trim()) catat(isian.value.trim()); });
  baris.appendChild(isian);
  kolom.appendChild(baris);
  kolom.appendChild(wadahHasil);
  gambarHasil();
};

/* ═══ Favorit & Riwayat (feature/favorit) ═════════════════════════════════════════════════ */

Layar.favorit = async (wadah) => {
  kepalaLayar(wadah, "Favorit & Riwayat", { kembali: false });
  const kolom = kolomLayar(wadah);
  kolom.appendChild(el("h1", "judul-layar", "Favorit — Bookmark & terakhir dibaca"));
  const grupDzikir = await Konten.grupDzikir();
  const last = Simpanan.get("last");
  const tujuan = RuteKonten.tujuanTerakhir(last, grupDzikir);
  kolom.appendChild(el("p", "kecil", `Terakhir dibaca: ${last || "belum ada"}`));
  if (tujuan) kolom.appendChild(tombolTeks("Lanjutkan", () => Router.go(tujuan.rute), "tombol-teks tonal"));

  const petaFavorit = DataPengguna.favoritSemua();
  const daftarFav = Object.entries(petaFavorit);
  kolom.appendChild(el("h2", "bagian-judul", `Favorit (${daftarFav.length})`));
  if (!daftarFav.length) {
    kolom.appendChild(kosong("Belum ada favorit. Tekan lama kartu bacaan, lalu pilih Favorit."));
  } else {
    daftarFav.forEach(([id, f]) => {
      kolom.appendChild(kartuIsi((d) => {
        d.appendChild(el("h3", null, f.judul));
        d.appendChild(el("p", "kecil", RuteKonten.namaTujuan(id.split(":", 1)[0], grupDzikir) || RuteKonten.TIDAK_DIKENAL));
        const rute = RuteKonten.rute(id.split(":", 1)[0], grupDzikir);
        const baris = el("div", "chip");
        if (rute) baris.appendChild(tombolTeks("Buka", () => Router.go(rute), "tombol-teks tonal"));
        baris.appendChild(tombolTeks("Hapus", () => { DataPengguna.toggleFavorit(id, f.judul); Router.segar(); }, "tombol-teks"));
        d.appendChild(baris);
      }));
    });
  }

  const petaBookmark = DataPengguna.bookmarkSemua();
  const daftarBm = Object.entries(petaBookmark);
  kolom.appendChild(el("h2", "bagian-judul", `Bookmark (${daftarBm.length})`));
  if (!daftarBm.length) {
    kolom.appendChild(kosong("Belum ada bookmark. Tekan lama kartu ayat di layar Yasin, lalu pilih Bookmark."));
  } else {
    daftarBm.forEach(([id, f]) => {
      kolom.appendChild(kartuIsi((d) => {
        d.appendChild(el("h3", null, f.judul));
        const rute = RuteKonten.rute(id.split(":", 1)[0], grupDzikir);
        const baris = el("div", "chip");
        if (rute) baris.appendChild(tombolTeks("Buka", () => Router.go(rute), "tombol-teks tonal"));
        baris.appendChild(tombolTeks("Hapus", () => { DataPengguna.toggleBookmark(id, f.judul); Router.segar(); }, "tombol-teks"));
        d.appendChild(baris);
      }));
    });
  }

  const riwayat = DataPengguna.riwayatSemua().slice(0, 12);
  kolom.appendChild(el("h2", "bagian-judul", "Riwayat terbaru"));
  const barisBersih = el("div", "chip");
  barisBersih.appendChild(tombolTeks("Bersihkan", () => {
    if (window.confirm("Bersihkan seluruh riwayat?")) {
      DataPengguna.bersihkanRiwayat();
      Router.segar();
    }
  }, "tombol-teks"));
  kolom.appendChild(barisBersih);
  if (!riwayat.length) {
    kolom.appendChild(kosong("Belum ada riwayat."));
  } else {
    riwayat.forEach((r) => {
      kolom.appendChild(kartuIsi((d) => {
        d.appendChild(el("p", null, r.judul));
        const rute = RuteKonten.rute(r.id.split(":", 1)[0], grupDzikir);
        if (rute) d.appendChild(tombolTeks("Buka", () => Router.go(rute), "tombol-teks"));
      }));
    });
  }
};

/* ═══ Tentang, Sumber Konten, Pembaruan konten (feature/tentang, sumber, settings) ════════ */

Layar.tentang = async (wadah) => {
  kepalaLayar(wadah, "Tentang aplikasi", { kembali: false });
  const kolom = kolomLayar(wadah);
  kolom.appendChild(kartuIsi((d) => {
    d.appendChild(el("h3", null, "MIHRAB"));
    d.appendChild(el("p", "kecil", "Sahabat Ibadah Muslim — Teman Setia dalam Setiap Ibadah"));
    d.appendChild(el("p", "kecil", "Versi web — konten disinkronkan dari bundel aplikasi Android MIHRAB."));
    d.appendChild(el("p", "kecil", "Aplikasi offline-first: seluruh bacaan, panduan, dan perhitungan jadwal berada di dalam perangkat. Tidak ada iklan, analitik, maupun pelacak."));
  }));
  bagianJudul("Sumber konten", kolom);
  kolom.appendChild(tombolTeks("Buka Sumber Konten", () => Router.go("sumber"), "tombol-teks outline"));
  bagianJudul("Privasi, izin & lisensi", kolom);
  const baca = async (nama, judul) => {
    const det = document.createElement("details");
    det.className = "sumber legal";
    det.appendChild(el("summary", null, judul));
    try {
      const r = await fetch(`content/legal/${nama}`);
      const teks = await r.text();
      det.appendChild(el("pre", "legal-teks", teks));
    } catch {
      det.appendChild(el("p", "kecil", "Dokumen tidak dapat dibaca."));
    }
    kolom.appendChild(det);
  };
  await baca("PRIVACY.md", "Kebijakan privasi");
  await baca("PERMISSIONS.md", "Daftar izin");
  await baca("LICENSE.txt", "Lisensi");
};

Layar.sumber = (wadah) => {
  kepalaLayar(wadah, "Sumber Konten");
  const kolom = kolomLayar(wadah);
  kolom.appendChild(kartuKeterangan(
    "Seluruh bacaan disusun dari sumber resmi dan terbawa utuh dalam bundel aplikasi — tidak ada " +
    "halaman web yang dimuat saat membaca. Berkas konten yang menyebut domain di luar daftar resmi " +
    "(kemenag.go.id, sihat.kemenag.dev, sunnah.com, bmkg.go.id, nu.or.id) ditolak pemeriksa bundel."));
  [
    ["Al-Qur'an & terjemahan", [
      "Mushaf MSI LPMQ Kemenag — Surat Yasin, Al-Fatihah, Al-Ikhlas, Al-Falaq, An-Nas, Ayat Kursi.",
      "Terjemahan resmi Kemenag 2019 (Al-Baqarah 284–286 via web-api.qurankemenag.net).",
      "Transliterasi Latin sesuai pedoman bundel.",
    ]],
    ["Tahlil & doa arwah", [
      "Tahlil Ringkas (16 bagian) & Tahlil Lengkap (32 bagian).",
      "Istighfar 3x — HR Muslim 591.",
    ]],
    ["Panduan ibadah", [
      "Fasolatan Kemenag — panduan sholat, wudhu, tayamum.",
      "Sholat jenazah & ghaib — bundel panduan.",
      "Kalimat adzan — HR Bukhari–Muslim.",
      "Dzikir & doa harian — bundel konten.",
    ]],
    ["Referensi & perhitungan", [
      "Asmaul Husna — risalah Al-Qushairi; sebagian dari Tirmidzi.",
      "Jadwal sholat: algoritma Meeus sudut Kemenag/SIHAT (Subuh −20°, Isya −18°), dihitung di perangkat.",
      "Hijriah tabular + koreksi — rujukan sihat.kemenag.dev/kalender-hijriah.",
      "Pasaran Jawa: jangkar 17-8-1945 = Jumat Legi.",
      "Koordinat kota & Ka'bah — SIHAT Kemenag (E-Kiblat).",
    ]],
  ].forEach(([judul, butir]) => {
    kolom.appendChild(kartuIsi((d) => {
      d.appendChild(el("h3", null, judul));
      butir.forEach((b) => d.appendChild(el("p", "bullet", "• " + b)));
    }));
  });
};

Layar["pembaruan-konten"] = (wadah) => {
  kepalaLayar(wadah, "Pembaruan konten");
  const kolom = kolomLayar(wadah);
  kolom.appendChild(kartuKeterangan(
    "Aplikasi tidak pernah mengunduh konten sendiri dan tidak meminta izin jaringan. Konten " +
    "diperbarui dengan memasang berkas bundel JSON yang Anda pilih sendiri — setiap berkas " +
    "diperiksa lebih dahulu; satu saja gagal maka seluruh bundel ditolak."));
  const keadaan = Konten.overlay();
  if (keadaan) {
    kolom.appendChild(kartuIsi((d) => {
      d.appendChild(el("h3", null, "Pembaruan aktif"));
      d.appendChild(el("p", "kecil", `Dipasang ${FormatWaktu.tanggalIndo(new Date(keadaan.dipasang))} oleh ${keadaan.meta?.penerbit || "(tanpa penerbit)"}`));
      Object.keys(keadaan.files || {}).forEach((f) => d.appendChild(el("p", "kecil", "• " + f)));
      d.appendChild(tombolTeks("Kembalikan ke konten bawaan", () => {
        if (window.confirm("Kembalikan ke konten bawaan aplikasi?")) {
          Konten.lepasOverlay();
          Router.segar();
        }
      }, "tombol-teks outline"));
    }));
  } else {
    kolom.appendChild(kartuIsi((d) => {
      d.appendChild(el("p", null, "Memakai konten bawaan aplikasi."));
    }));
  }
  const isian = el("input");
  isian.type = "file";
  isian.accept = "application/json,.json";
  isian.addEventListener("change", async () => {
    const berkas = isian.files[0];
    if (!berkas) return;
    try {
      const bundel = JSON.parse(await berkas.text());
      const meta = bundel.meta || {};
      const files = bundel.files || {};
      const galat = [];
      const HOST_RESMI = ["kemenag.go.id", "kemenag.dev", "sunnah.com", "bmkg.go.id", "nu.or.id"];
      const hostResmi = (url) => {
        try {
          const h = new URL(url).hostname;
          return HOST_RESMI.some((r) => h === r || h.endsWith("." + r));
        } catch { return false; }
      };
      Object.entries(files).forEach(([nama, isi]) => {
        if (nama.includes("/") || nama.startsWith(".")) galat.push(`${nama}: nama berkas mencurigakan`);
        if (isi.sumber_url && !hostResmi(isi.sumber_url)) galat.push(`${nama}: sumber_url di luar daftar resmi`);
        if (typeof isi !== "object") galat.push(`${nama}: isi bukan objek JSON`);
      });
      if (galat.length) {
        kolom.appendChild(kartuIsi((d) => {
          d.appendChild(el("h3", null, "Bundel ditolak — tidak ada berkas yang dipasang."));
          galat.forEach((g) => d.appendChild(el("p", "kecil", "• " + g)));
        }));
        return;
      }
      if (window.confirm(`Pasang bundel: ${Object.keys(files).length} berkas${meta.penerbit ? ` oleh ${meta.penerbit}` : ""}?`)) {
        Konten.pasangOverlay(meta, files);
        Router.segar();
      }
    } catch (e) {
      kolom.appendChild(kartuKeterangan(`Bundel tidak dapat dibaca: ${e.message}`));
    }
  });
  kolom.appendChild(isian);
  bagianJudul("Yang diperiksa sebelum dipasang", kolom);
  const kotak = kartuIsi((d) => {
    [
      "sumber_url wajib domain resmi (kemenag.go.id, sihat.kemenag.dev, sunnah.com, bmkg.go.id, nu.or.id).",
      "Berkas ber-Arab wajib berharakat dan bebas prosa penunjuk.",
      "Nama berkas tidak boleh keluar folder konten.",
      "rujukan_file/rujukan harus ada — satu gagal, seluruh bundel ditolak.",
    ].forEach((s) => d.appendChild(el("p", "bullet", "• " + s)));
  });
  kolom.appendChild(kotak);
  kolom.appendChild(kartuKeterangan(
    "Bentuk bundel: {\"meta\": {\"skema\": N, \"penerbit\": \"…\"}, \"files\": {\"nama.json\": {…}}} — sama dengan aplikasi Android."));
};

/* ═══ Keterangan (feature/keterangan) — per asal layar ════════════════════════════════════ */

Layar["keterangan/:id"] = async (wadah, { id: asal }) => {
  const NAMA = {
    yasin: "Surat Yasin", tahlil: "Tahlil", dzikir: "Dzikir & Doa", sholat: "Sholat",
    wudhu: "Wudhu & Tayamum", ghaib: "Sholat Ghaib", jenazah: "Sholat Jenazah",
    adzan: "Adzan & Pengingat", doa_sebelum_adzan: "Menjawab adzan", iqomah: "Iqomah",
    kiblat: "Arah Kiblat", jadwal: "Jadwal Sholat", kalender: "Kalender",
  };
  // Nama rincian per-sholat mengikuti bundelnya (pasangan namaAsal Android) — bukan rute mentah
  // "sholat:subuh" yang tercetak di judul.
  let nama = NAMA[asal];
  if (!nama && asal.startsWith("sholat:")) {
    try {
      const daftar = await Konten.baca("sholat_daftar.json");
      nama = ([...daftar.wajib, ...daftar.sunnah].find((s) => s.id === asal.split(":")[1]) || {}).nama;
    } catch { /* bundel tak terbaca — judul jatuh ke asal mentah */ }
  }
  kepalaLayar(wadah, `Keterangan — ${nama || asal}`);
  const kolom = kolomLayar(wadah);
  const bagian = (judul, isi) => {
    kolom.appendChild(bagianJudul(judul, kolom));
    if (Array.isArray(isi)) {
      const kotak = kartuIsi((d) => isi.forEach((b) => d.appendChild(el("p", "bullet", "• " + b))));
      kolom.appendChild(kotak);
    } else {
      kolom.appendChild(kartuKeterangan(isi));
    }
  };
  try {
    if (asal === "yasin") {
      const y = await Konten.baca("yasin_full.json");
      bagian("Asal teks", [y.sumber_arab, y.sumber_terjemahan, y.sumber_latin].filter(Boolean));
      bagian("Cara membaca", "Surat Yasin dibaca utuh tanpa memotong ayat; bacaannya berlanjut " +
        "dengan makmum pada pengajian. Setiap ayat bisa ditandai terakhir dibaca dan ditandai " +
        "bookmark lewat tekan lama pada kartu ayat.");
      bagian("Mencari ayat", "Masukkan nomor ayat pada kolom 'Ayat' di kepala layar lalu ketuk " +
        "'Ke ayat' — layar menggulir ke ayat itu dan menandainya sebagai penanda terakhir dibaca.");
    } else if (asal === "tahlil") {
      const t = await Konten.baca("tahlil.json");
      bagian("Catatan tradisi", "Tahlil adalah rangkaian bacaan yang digelar untuk menghimpun doa " +
        "bagi almarhum — susunannya berbeda antar daerah; aplikasi menyediakan dua susunan yang " +
        "umum dipakai.");
      bagian("Susunan yang tersedia", (t.susunan || []).map((s) => `${s.nama} (${s.bagian.length} bagian)`));
      bagian("Daftar arwah", "Nama arwah yang Anda tulis disimpan di peramban sendiri dan hanya " +
        "menjadi pengingat tempat menyebut nama — lafaz bacaan tidak pernah diubah untuk " +
        "menyisipkan nama.");
      bagian("Susunan saya", "Pilihan susunan tersimpan dan dibuka kembali pada kunjungan berikutnya.");
    } else if (asal === "dzikir") {
      const d = await Konten.baca("dzikir.json");
      bagian("Kelompok dzikir", (d.kelompok || []).map((g) => `${g.judul} (${g.items.length} bacaan)`));
      bagian("Penghitung", "Penghitung ulangan disembunyikan secara bawaan agar layar bacaan tetap " +
        "bersih — nyalakan dari tab Pengaturan ('Penghitung ulangan'); tombol tasbih melayang " +
        "pada bacaan berulang juga diatur di sana.");
    } else if (asal === "sholat") {
      // Catatan: bentuk "sholat:<id>" dikecualikan dari cabang ini — keterangan rinciannya
      // punya cabang sendiri di bawah (dahulu tak pernah terjangkau karena kondisi cabang ini
      // menelan "sholat:<id>" juga — ditemukan perombakan 2026-12-31).
      const daftar = await Konten.baca("sholat_daftar.json");
      // "Sumber panduan" tidak ditampilkan lagi (permintaan pengguna 1.36.0) — pasangan
      // Android: kartu yang sama di KeteranganScreen juga sudah dihapus.
      bagian("Catatan mazhab", daftar.catatan_mazhab || "");
      bagian("Isi panduan", ["Daftar sholat wajib & sunnah dengan niat dan ketentuannya.",
        "Panduan langkah sholat dengan ilustrasi posisi tubuh 4 tampak (depan, kanan, kiri, belakang).",
        "Mode 'Ringkas' memperlihatkan langkah inti saja; mazhab panduan dapat dipilih di layar."]);
    } else if (asal === "wudhu") {
      const w = await Konten.baca("wudhu.json");
      bagian("Edisi panduan", w.edisi || "");
      bagian("Catatan mazhab", w.catatan_mazhab || "");
      bagian("Catatan lafaz", w.catatan_lafaz || "");
    } else if (asal === "ghaib" || asal === "jenazah") {
      const g = await Konten.baca(asal === "ghaib" ? "sholat_ghaib.json" : "sholat_jenazah.json");
      bagian("Hukum", g.hukum === "fardhu_kifayah" ? "Fardhu kifayah" : g.hukum);
      bagian("Dalil", `${g.dalil || ""} ${g.catatan_rujukan || ""}`);
      bagian("Syarat", g.syarat || []);
      bagian("Catatan mazhab", g.catatan_mazhab || "");
    } else if (asal === "doa_sebelum_adzan") {
      try {
        const a = await Konten.baca("adzan.json");
        bagian("Menjawab adzan", "Tidak ada satu doa khusus yang wajib tepat sebelum adzan. Yang " +
          "disyariatkan ketika adzan dikumandangkan: " + (a.menjawab_adzan?.catatan ||
          "menjawab tiap lafaz muadzin sampai adzan selesai — pasangan tiap lafaznya ada di layarnya.") +
          " Doa setelah adzan ada di layarnya sendiri.");
      } catch { /* tanpa bundel */ }
    } else if (asal === "adzan") {
      bagian("Pengingat", "Pengingat adzan berjalan sebagai notifikasi di aplikasi Android. " +
        "Versi web menampilkan jadwal dan pengaturannya; notifikasi peramban berbunyi selama " +
        "halaman terbuka bila diizinkan.");
      bagian("Iqomah", "Timer iqomah menghitung mundur dari durasi yang Anda atur (bawaan 10 " +
        "menit) dan memberi tanda saat habis — pengingatnya belaka, bukan ketetapan waktu.");
    } else if (asal === "kiblat") {
      bagian("Sumber", "Azimut dihitung dari koordinat Ka'bah yang diterbitkan SIHAT Bimas Islam " +
        "(E-Kiblat). Kompas memakai sensor perangkat lewat peramban; peta lingkaran besar digambar " +
        "offline dari koordinat Anda dan Ka'bah.");
    } else if (asal === "jadwal") {
      bagian("Perhitungan", "Jadwal dihitung di perangkat dengan algoritma Meeus — metode bawaan " +
        "Kemenag/SIHAT (Subuh −20°, Isya −18°, ihtiyat 2 menit). Mazhab Asar (Syafi'i/Hanafi) dan " +
        "koreksi menit diatur di tab Pengaturan.");
    } else if (asal === "kalender") {
      bagian("Sumber", "Hijriah tabular (perkiraan, ikuti isbat Kemenag; koreksi −2..+2 hari di " +
        "Pengaturan). Pasaran Jawa berjangkar 17 Agustus 1945 = Jumat Legi. Puasa sunnah dan hari " +
        "besar dihitung dari tanggal Hijriah.");
    } else if (asal.startsWith("sholat:")) {
      const id = asal.split(":")[1];
      const daftar = await Konten.baca("sholat_daftar.json");
      const info = [...daftar.wajib, ...daftar.sunnah].find((s) => s.id === id);
      if (info) {
        bagian("Deskripsi", info.deskripsi || "");
        bagian("Tujuan", info.tujuan || "");
        bagian("Ketentuan", info.ketentuan || []);
        if (info.niatCatatan) bagian("Catatan niat", info.niatCatatan);
      }
      // Materi "Sebelum sholat" — tautannya pindah ke sini dari badan layar rincian (permintaan
      // pengguna 1.36.0): bersuci, arah kiblat, dan syarat & persiapannya (layar sendiri).
      bagianJudul("Sebelum sholat", kolom);
      kolom.appendChild(kartuKeterangan(
        "Dipenuhi sebelum langkah pertama: bersuci, arah kiblat, dan syarat & persiapannya."));
      const barisSebelum = el("div", "chip");
      barisSebelum.append(
        tombolTeks("Wudhu & Tayamum", () => Router.go("wudhu"), "tombol-teks outline"),
        tombolTeks("Arah Kiblat", () => Router.go("kiblat"), "tombol-teks outline"),
        tombolTeks("Syarat & persiapan sholat", () => Router.go("syarat-sholat"), "tombol-teks outline"));
      kolom.appendChild(barisSebelum);
      // Mode panduan langkah — pilihannya tersimpan persisten (kunci Simpanan
      // "sholat_ringkas", satu rumah dengan Store.SHOLAT_RINGKAS Android) dan langsung
      // berlaku di layar rincian saat kembali ke sana.
      bagianJudul("Mode panduan langkah", kolom);
      const barisMode = el("div", "chip");
      barisMode.append(
        filterChip("Pemula", Simpanan.get("sholat_ringkas") !== true, () => {
          Simpanan.set("sholat_ringkas", false); Router.segar();
        }),
        filterChip("Ringkas", Simpanan.get("sholat_ringkas") === true, () => {
          Simpanan.set("sholat_ringkas", true); Router.segar();
        }));
      kolom.appendChild(barisMode);
      kolom.appendChild(kartuKeterangan(
        "Pemula menampilkan seluruh langkah; Ringkas memuat langkah pokoknya saja. " +
        "Pilihannya tersimpan dan menjadi tampilan layar rincian sholat."));
    } else {
      kolom.appendChild(kosong("Keterangan tidak tersedia."));
    }
  } catch (e) {
    kolom.appendChild(kosong("Keterangan tidak tersedia: " + e.message));
  }
};

/* ═══ Layar kendali sholat — pasangan MazhabScreen & SyaratSholatScreen Android ═══════════ */

// Pilihan mazhab panduan ibadah (permintaan pengguna 1.36.0: *"opsi Mazhab panduan tampilkan
// icon samping kiri ⓘ dan tampilkan dialog popup atau activity untuk pilihannya, defaultnya
// sudah diatur di settings aja"*): pilihan yang dahulu menumpuk sebagai chip di badan layar
// rincian sholat kini halaman sendiri — dibuka dari ikon di kiri ikon Info, tanpa popup.
// **Satu preferensi, satu rumah**: kunci Simpanan "madhab" yang sama dengan tab Pengaturan —
// pilihan bawaan mengikuti nilai Settings yang tersimpan, dan setiap penggantian di sini
// tersimpan persisten lalu dipakai sebagai acuan seluruh konten sholat yang relevan (mis.
// qunut hanya mazhab Syafi'i). Mazhab aktif ditandai jelas di halamannya.
Layar["mazhab"] = async (wadah) => {
  kepalaLayar(wadah, "Mazhab panduan");
  const kolom = kolomLayar(wadah);
  kolom.appendChild(el("p", "kecil",
    "Menentukan bacaan di panduan sholat — mis. doa qunut hanya untuk mazhab Syafi'i. " +
    "Pilihannya tersimpan dan menjadi acuan panduan sholat di seluruh aplikasi; pilihan yang " +
    "sama juga ada di tab Pengaturan, dan keduanya menyimpan satu nilai yang sama."));
  const aktif = Simpanan.get("madhab");
  Object.keys(MAZHAB_LABEL).forEach((kunci) => {
    const pilihanAktif = aktif === kunci;
    const baris = el("button", "menu-baris" + (pilihanAktif ? " aktif" : ""));
    baris.type = "button";
    const badan = el("span", "menu-badan");
    badan.appendChild(el("span", "menu-label", MAZHAB_LABEL[kunci]));
    if (pilihanAktif) badan.appendChild(el("span", "menu-ket", "Aktif"));
    baris.appendChild(badan);
    baris.appendChild(el("span", "menu-panah", pilihanAktif ? "✓" : ""));
    baris.addEventListener("click", () => {
      Simpanan.set("madhab", kunci);
      Router.segar();
    });
    kolom.appendChild(baris);
  });
};

// Layar "Syarat & persiapan sholat" (permintaan pengguna 1.36.0: *"Sebelum sholat … taruh di
// kontent ⓘ kalau banyak buatkan dalam new activity saja"*): seluruh daftar syarat wajib/sah,
// persiapan, penutup aurat, kebersihan tempat, catatan mazhab & status verifikasinya — dibaca
// ulang dari bundel yang sama dengan layar rincian sholat dan aplikasi Android, sehingga
// pembaruan bundel ikut memperbarui halaman ini.
Layar["syarat-sholat"] = async (wadah) => {
  kepalaLayar(wadah, "Syarat & persiapan sholat");
  const kolom = kolomLayar(wadah);
  let syarat;
  try { syarat = await Konten.baca("sholat_syarat.json"); }
  catch {
    kolom.appendChild(kosong("Daftar syarat belum ada di bundel konten."));
    return;
  }
  const jumlah = (syarat.syarat_wajib || []).length + (syarat.syarat_sah || []).length +
    (syarat.persiapan || []).length + (syarat.kebersihan_tempat || []).length;
  if (jumlah <= 0) {
    kolom.appendChild(kosong("Daftar syarat belum ada di bundel konten — muat ulang bundel di Pengaturan."));
    return;
  }
  kolom.appendChild(el("p", "kecil",
    `Seluruh daftar dibaca dari bundel konten yang sama dengan aplikasi Android — ${jumlah} butir.`));
  const daftarBagian = (judul, isi) => {
    if (!isi || !isi.length) return;
    bagianJudul(judul, kolom);
    kolom.appendChild(kartuIsi((d) => isi.forEach((b) => d.appendChild(el("p", "bullet", "• " + b)))));
  };
  daftarBagian("Syarat wajib", syarat.syarat_wajib);
  daftarBagian("Syarat sah", syarat.syarat_sah);
  daftarBagian("Persiapan sebelum sholat", syarat.persiapan);
  if (syarat.penutup_aurat) {
    bagianJudul(syarat.penutup_aurat.judul || "Penutup aurat", kolom);
    const butir = [
      "• Laki-laki: " + (syarat.penutup_aurat.laki_laki || ""),
      "• Perempuan: " + (syarat.penutup_aurat.perempuan || ""),
    ];
    kolom.appendChild(kartuIsi((d) => butir.forEach((b) => d.appendChild(el("p", "bullet", b)))));
    if (syarat.penutup_aurat.catatan) {
      kolom.appendChild(el("p", "kecil", syarat.penutup_aurat.catatan));
    }
  }
  daftarBagian("Kebersihan tempat sholat", syarat.kebersihan_tempat);
  if (syarat.catatan_mazhab) kolom.appendChild(el("p", "kecil", syarat.catatan_mazhab));
  if (syarat.catatan_verifikasi) {
    kolom.appendChild(el("p", "kecil", "Catatan verifikasi: " + syarat.catatan_verifikasi));
  }
};
