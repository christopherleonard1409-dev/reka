(function initHero() {
  const rotatorBtn = document.getElementById('word-rotator');
  const phrases2026 = [
    'Kebiasaan Kecil ↻',
    'Cek Sampah Kelas ↻',
    'Hemat Listrik Harian ↻',
    'Kurangi Plastik Kantin ↻'
  ];
  const phrases2036 = [
    'Kota Hijau 2036 ↻',
    '100% Energi Surya ↻',
    'Sekolah Minim Sampah ↻',
    'Transportasi Bersih ↻'
  ];
  let phraseIdx = 0;

  if (rotatorBtn) {
    rotatorBtn.addEventListener('click', () => {
      const activeList = document.documentElement.getAttribute('data-era') === '2036'
        ? phrases2036
        : phrases2026;
      phraseIdx = (phraseIdx + 1) % activeList.length;
      rotatorBtn.textContent = activeList[phraseIdx];
      rotatorBtn.style.transform = 'scale(0.94)';
      TactileAudio.playClick();
      setTimeout(() => {
        rotatorBtn.style.transform = '';
      }, 140);
    });
  }

  const jumpBtn = document.getElementById('hero-era-jump-btn');
  const bpQuickBtn = document.getElementById('bp-quick-toggle');

  function toggleEraFromHero() {
    const current = document.documentElement.getAttribute('data-era') || '2026';
    const next = current === '2026' ? '2036' : '2026';
    if (typeof EraManager !== 'undefined') {
      EraManager.setEra(next);
    } else {
      document.documentElement.setAttribute('data-era', next);
      window.dispatchEvent(new CustomEvent('reka:era-changed', { detail: next }));
    }
  }

  if (jumpBtn) jumpBtn.addEventListener('click', () => document.getElementById('eksplorasi')?.scrollIntoView({ behavior: 'smooth' }));
  if (bpQuickBtn) bpQuickBtn.addEventListener('click', toggleEraFromHero);

  window.addEventListener('reka:era-changed', (e) => {
    const is2036 = e.detail === '2036';

    const statusText = document.getElementById('era-status-text');
    const heroDesc = document.getElementById('hero-desc');
    const jumpLabel = document.getElementById('hero-jump-label');
    const bpFilename = document.getElementById('blueprint-filename');
    const bpStatus = document.getElementById('hero-blueprint-status');
    const bpTelemetry = document.getElementById('bp-telemetry');

    if (statusText) {
      statusText.textContent = is2036
        ? 'Impian 2036: kota hijau'
        : 'Kondisi hari ini, 2026';
    }
    if (rotatorBtn) {
      rotatorBtn.textContent = is2036 ? phrases2036[0] : phrases2026[0];
    }
    if (heroDesc) {
      heroDesc.textContent = is2036
        ? 'Selamat datang di tahun 2036! Atap sekolah menghasilkan listrik sendiri dari sinar matahari, sungai kota kembali jernih dan dihuni ikan, dan 95% sampah dipilah lalu dipakai ulang atau didaur ulang.'
        : 'Saat ini Indonesia menghasilkan sekitar 68,5 juta ton sampah setiap tahun, dan udara di kota-kota besar tercemar. Coba simulasi di bawah untuk melihat bagaimana aksi pelajar bisa mengubahnya sampai 2036.';
    }
    if (jumpLabel) {
      jumpLabel.textContent = is2036 ? 'Kembali ke 2026' : 'Lihat 2036';
    }
    if (bpQuickBtn) {
      bpQuickBtn.textContent = is2036 ? 'Lihat 2026 ⇄' : 'Bandingkan 2036 ⇄';
    }

    document.getElementById('metric-tag-1').textContent = is2036 ? 'Sampah terpilah' : 'sampah per tahun 2026';
    document.getElementById('hero-metric-1').textContent = is2036 ? '95% Terpilah' : '68,5 Juta Ton';
    document.getElementById('hero-label-1').textContent = is2036 ? 'Hampir nol sampah dibuang' : 'Per tahun di Indonesia';

    document.getElementById('metric-tag-2').textContent = is2036 ? 'Energi bersih sekolah' : 'porsi energi terbarukan';
    document.getElementById('hero-metric-2').textContent = is2036 ? '100% Surya' : '< 15% Terbarukan';
    document.getElementById('hero-label-2').textContent = is2036 ? 'Listrik berlebih untuk sekitar' : 'Mayoritas batu bara & minyak';

    document.getElementById('metric-tag-3').textContent = 'Kualitas udara (AQI)';
    document.getElementById('hero-metric-3').textContent = is2036 ? '18 AQI' : '142 AQI';
    document.getElementById('hero-label-3').textContent = is2036 ? 'Udara segar & bebas asap' : 'Kategori Tidak Sehat';

    if (bpFilename) bpFilename.textContent = is2036 ? 'Kawasan kota, 2036' : 'Kawasan kota, 2026';
    if (bpStatus) bpStatus.textContent = is2036 ? '2036' : '2026';
    if (bpTelemetry) {
      bpTelemetry.textContent = is2036
        ? 'Listrik surya berlebih, sungai jernih'
        : 'Emisi tinggi, sungai tercemar';
    }

    const sceneBefore = document.getElementById('bp-scene-before');
    const sceneAfter = document.getElementById('bp-scene-after');
    if (sceneBefore) sceneBefore.setAttribute('opacity', is2036 ? '0' : '1');
    if (sceneAfter) sceneAfter.setAttribute('opacity', is2036 ? '1' : '0');
  });
})();
