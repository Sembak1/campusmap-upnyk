/**
 * explore.js
 * Fitur LBS dan ringkasan kualitas data geospasial CampusMap.
 * Semua analisis memakai dataset fasilitas yang sudah ada.
 */
'use strict';

const CampusExplore = (() => {
  let userPosition = null;
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  })[ch]);
  const fmt = value => new Intl.NumberFormat('id-ID').format(value);

  function selectedCampus() {
    const id = $('exploreCampus').value;
    return id === 'all' ? 'all' : id;
  }

  function places() {
    return CampusData.getFacilities(null, selectedCampus()).filter(item => item.type !== 'program');
  }

  function render() {
    const all = places();
    const located = all.filter(CampusData.hasPoint);
    const missing = all.length - located.length;
    const percent = all.length ? Math.round(located.length / all.length * 100) : 0;
    const radius = Number($('exploreRadius').value);

    $('exTotal').textContent = fmt(all.length);
    $('exLocated').textContent = fmt(located.length);
    $('exLocatedPct').textContent = `${percent}% dari data fasilitas`;
    $('exMissing').textContent = fmt(missing);
    $('exRadiusLabel').textContent = `Radius ${fmt(radius)} m`;

    const campusName = selectedCampus() === 'all' ? 'Semua Kampus' :
      CampusData.getCampusById(selectedCampus()).shortName;
    $('exploreCoverage').innerHTML = `
      <div class="coverage-number"><strong>${percent}%</strong><span>kelengkapan koordinat fasilitas</span></div>
      <div class="coverage-track"><i style="width:${percent}%"></i></div>
      <div class="coverage-legend"><span><i class="dot-verified"></i>${fmt(located.length)} memiliki koordinat</span><span><i class="dot-missing"></i>${fmt(missing)} belum memiliki koordinat</span></div>
      <div class="coverage-caption">Wilayah data: ${esc(campusName)}</div>`;

    const counts = {};
    all.forEach(item => counts[item.category] = (counts[item.category] || 0) + 1);
    const categories = Object.entries(counts).sort((a,b) => b[1]-a[1]);
    const max = Math.max(1, ...categories.map(entry => entry[1]));
    $('exploreCategories').innerHTML = categories.map(([id,count]) => {
      const cat = CampusConfig.getCategory(id);
      return `<div class="explore-category-row"><div><span>${esc(cat.label)}</span><b>${fmt(count)}</b></div><div class="explore-category-track"><i style="width:${count/max*100}%"></i></div></div>`;
    }).join('') || '<div class="explore-empty">Belum ada data kategori.</div>';

    if (!userPosition) {
      $('exNearby').textContent = '–';
      $('exNearbyLabel').textContent = 'Menunggu lokasi pengguna';
      $('exploreNearbyList').innerHTML = '<div class="explore-empty">Belum ada lokasi pengguna. Tekan tombol “Gunakan Lokasi Saya” untuk memulai pencarian.</div>';
      return;
    }

    const nearby = DistanceUtils.sortFacilitiesByDistance(userPosition, located)
      .filter(item => item.distance * 1000 <= radius);
    $('exNearby').textContent = fmt(nearby.length);
    $('exNearbyLabel').textContent = `Dalam radius ${fmt(radius)} meter`;
    $('exploreNearbyList').innerHTML = nearby.length ? nearby.slice(0, 12).map(item => {
      const cat = CampusConfig.getCategory(item.category);
      const distance = DistanceUtils.formatDistance(item.distance);
      const direction = item.directionsUrl || `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lng}`;
      return `<article class="nearby-item">
        <span class="nearby-icon" style="--nearby-color:${cat.color}">${Icons.svg(cat.icon,18)}</span>
        <div class="nearby-info"><strong>${esc(item.name)}</strong><span>${esc(cat.label)} · ${esc(CampusData.CAMPUS_LABEL[item.campusId])}</span></div>
        <div class="nearby-distance">${esc(distance)}<a href="${esc(direction)}" target="_blank" rel="noopener noreferrer">Arahkan</a></div>
      </article>`;
    }).join('') : `<div class="explore-empty">Tidak ada fasilitas berkoordinat dalam radius ${fmt(radius)} meter. Coba perluas jangkauan pencarian.</div>`;
  }

  async function locate() {
    const button = $('exploreLocate');
    const status = $('exploreStatus');
    button.disabled = true;
    button.innerHTML = 'Mengambil lokasi…';
    status.textContent = 'Meminta izin lokasi dari browser…';
    try {
      userPosition = await CampusMap.locateUser();
      const accuracy = Math.round(userPosition.accuracy || 0);
      status.textContent = `Lokasi berhasil diperoleh (akurasi perangkat sekitar ±${fmt(accuracy)} meter). Daftar fasilitas dihitung dari posisi ini.`;
      render();
    } catch (error) {
      status.textContent = error.message;
    } finally {
      button.disabled = false;
      button.innerHTML = `<span>${Icons.svg('locate',16)}</span> Gunakan Lokasi Saya`;
    }
  }

  function init() {
    $('exploreCampus').addEventListener('change', render);
    $('exploreRadius').addEventListener('change', render);
    $('exploreLocate').addEventListener('click', locate);
    render();
  }

  return { init, render };
})();

window.CampusExplore = CampusExplore;
