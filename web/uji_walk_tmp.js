(async () => {
  const cek = [];
  const layarEl = () => document.getElementById('layar');
  const buka = async (rute, pengujian) => {
    try { await Router.go(rute); cek.push(pengujian() ? 'OK ' + rute : 'GAGAL ' + rute + ': ' + layarEl().textContent.slice(0, 60)); }
    catch (e) { cek.push('GALAT ' + rute + ': ' + e.message); }
  };
  await buka('dzikir/setelah_sholat', () => document.querySelectorAll('article').length >= 9);
  await buka('sholat/subuh', () => document.querySelectorAll('.langkah').length >= 8 && document.querySelectorAll('.posisi-grid').length >= 8);
  await buka('sholat/tahajud', () => document.body.textContent.indexOf('Tujuan') >= 0);
  await buka('keterangan/jadwal', () => layarEl().textContent.indexOf('Meeus') >= 0);
  await buka('keterangan/kiblat', () => layarEl().textContent.indexOf("Ka'bah") >= 0);
  await buka('sholat-ghaib', () => [...document.querySelectorAll('.kartu-atas h2')].some((h) => h.textContent.indexOf('takbir ke-3') >= 0));
  // Interaksi inti: tasbih ketuk + target, counter dzikir, lembar aksi favorit, kalender klik
  await buka('tasbih', () => !!document.querySelector('.tasbih-lingkar'));
  const lingkar = document.querySelector('.tasbih-lingkar');
  for (let i = 0; i < 35; i++) lingkar.click();
  cek.push('tasbih ketuk 35 → ' + document.querySelector('.tasbih-angka').textContent + ' sub=' + document.querySelector('.tasbih-sub').textContent);
  await buka('dzikir/ampunan', () => true);
  PENGATURAN.penghitung = true; simpanPengaturan();
  await Router.segar();
  const counterAda = document.querySelectorAll('.counter-row').length;
  const tombolPlus = document.querySelector('.counter-kn');
  if (tombolPlus) tombolPlus.click();
  cek.push('counter rows=' + counterAda + ' setelah plus: ' + (document.querySelector('.counter-angka') || {textContent:'?'}).textContent);
  PENGATURAN.penghitung = false; simpanPengaturan();
  await buka('yasin', () => true);
  const ayat1 = document.querySelector('[data-ayat="1"]');
  ayat1.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
  ayat1.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
  const lembarTampil = !document.getElementById('lembar-aksi').hidden;
  cek.push('lembar aksi yasin: ' + lembarTampil);
  Kartu.tutupLembar();
  await buka('kalender', () => true);
  const sel = [...document.querySelectorAll('.kalender-sel')].find((s) => s.textContent.trim() && !s.classList.contains('kosong'));
  sel.click();
  cek.push('kalender kartu: ' + (document.querySelector('.kartu-isi:last-of-type h3') ? 'terisi' : 'kosong'));
  await buka('tahlil', () => true);
  const tahlilTombol = document.querySelectorAll('article').length;
  cek.push('tahlil artikel=' + tahlilTombol);
  return cek.join('\n');
})()
