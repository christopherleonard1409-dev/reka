(function initRoadmapAndQuiz() {
  const phases = {
    '2026': {
      pill: 'Tahap awal: mulai & mengecek',
      title: '2026: Membangun Kebiasaan & Mengumpulkan Data',
      items: [
        '<strong>Cek Sampah & Listrik Sekolah:</strong> Mencatat banyaknya plastik kantin dan jam saat listrik kelas paling banyak dipakai.',
        '<strong>Gerakan Bawa Tumbler:</strong> Mengurangi 70% sampah kemasan minuman sekali pakai di sekolah.',
        '<strong>Mulai Bank Sampah QR:</strong> Poin dari sampah yang didaur ulang bisa ditabung di koperasi siswa.'
      ]
    },
    '2030': {
      pill: 'Tahap membangun fasilitas',
      title: '2030: Panel Surya & Kantin Ramah Lingkungan',
      items: [
        '<strong>Panel Surya di 50% Ruang Kelas:</strong> Mengurangi listrik dari bahan bakar fosil hingga separuhnya saat siang hari, ketika listrik paling banyak dipakai.',
        '<strong>Komposter & Kebun Hidroponik (menanam tanpa tanah):</strong> Semua sampah organik kantin diolah jadi pupuk untuk kebun sayur sekolah.',
        '<strong>Jalur Aman Bike-Bus:</strong> Jalur sepeda yang terlindungi menghubungkan sekolah dengan permukiman dalam radius 3 km.'
      ]
    },
    '2036': {
      pill: 'Tahap tujuan akhir: emisi nol',
      title: '2036: Sekolah Punya Listrik Sendiri & Kota Hijau',
      items: [
        '<strong>100% Energi Bersih & Listrik Berlebih:</strong> Kelebihan listrik dari panel surya sekolah dialirkan ke lingkungan sekitar.',
        '<strong>95% Sampah Terkelola:</strong> Hampir tidak ada sampah sisa yang dikirim ke Tempat Pemrosesan Akhir (TPA).',
        '<strong>Udara Sehat (AQI di bawah 20):</strong> Suhu sekitar turun hingga 7°C berkat hutan vertikal (tanaman di dinding gedung) dan pepohonan rindang.'
      ]
    }
  };

  const phaseDisplay = document.getElementById('phase-display');
  const phaseTabs = Array.from(document.querySelectorAll('.phase-tab'));
  const phaseRail = document.querySelector('.phase-tabs');

  
  function syncTimeline(activeTab) {
    const idx = phaseTabs.indexOf(activeTab);
    phaseTabs.forEach((t, i) => {
      t.dataset.state = i < idx ? 'done' : i === idx ? 'active' : 'upcoming';
      t.setAttribute('aria-selected', String(i === idx));
    });
    if (phaseRail && phaseTabs.length > 1) phaseRail.style.setProperty('--phase-p', String(Math.max(0, idx) / (phaseTabs.length - 1)));
  }
  syncTimeline(phaseTabs.find((t) => t.classList.contains('active')) || phaseTabs[0]);

  phaseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.phase-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      syncTimeline(tab);
      const data = phases[tab.dataset.phase];
      if (data && phaseDisplay) {
        phaseDisplay.innerHTML = `
          <span class="status-pill">${data.pill}</span>
          <h3>${data.title}</h3>
          <ul class="phase-list">${data.items.map((li) => `<li>${li}</li>`).join('')}</ul>
        `;
      }
    });
  });

  const questions = [
    {
      q: 'Mengapa sisa makanan yang menumpuk di TPA berbahaya bagi iklim?',
      right: 'Menghasilkan gas metana (CH₄) yang menahan panas jauh lebih kuat daripada CO₂',
      wrong: ['Membuat air hujan berubah menjadi asam sulfat', 'Menghambat sinyal seluler di kota'],
      info: 'Sisa makanan yang menumpuk di TPA membusuk tanpa oksigen dan melepas metana, yang menahan panas sekitar 28 kali lebih kuat daripada CO₂ (dihitung dalam 100 tahun).'
    },
    {
      q: 'Rata-rata, berapa banyak energi matahari yang diterima tiap 1 m² di Indonesia?',
      right: 'Sekitar 4,8 kWh/m² per hari',
      wrong: ['Sekitar 1,1 kWh/m² per hari', 'Sekitar 0,4 kWh/m² per hari'],
      info: 'Indonesia dilalui garis khatulistiwa, jadi matahari bersinar hampir sepanjang tahun dan atap sekolah cocok dipasangi panel surya. (kWh adalah satuan energi listrik, seperti di tagihan listrik.)'
    },
    {
      q: 'Apa prinsip utama ekonomi sirkular?',
      right: 'Mengurangi, memakai ulang, dan mendaur ulang barang agar terus terpakai',
      wrong: ['Ambil bahan, pakai, lalu buang ke TPA', 'Membakar sampah plastik tiap akhir pekan'],
      info: 'Ekonomi sirkular menjaga barang dan bahan tetap terpakai selama mungkin (reduce, reuse, recycle), jadi sampahnya sedikit.'
    },
    {
      q: 'Untuk perjalanan ke sekolah yang jaraknya dekat, pilihan mana yang paling sedikit melepas gas karbon (emisi)?',
      right: 'Jalan kaki atau bersepeda',
      wrong: ['Diantar mobil pribadi', 'Naik motor sendiri'],
      info: 'Jalan kaki dan sepeda hampir tidak menghasilkan emisi, dan jalur aman membuatnya lebih mudah dipilih.'
    },
    {
      q: 'Mengapa sampah perlu dipilah sejak awal, dari rumah atau sekolah?',
      right: 'Sampah organik bisa dikomposkan dan material kering lebih mudah didaur ulang',
      wrong: ['Supaya tong sampah terlihat lebih penuh', 'Supaya sampah tidak perlu diangkut lagi'],
      info: 'Sampah yang bercampur sulit diolah. Dipilah sejak awal, lebih sedikit yang berakhir di TPA.'
    }
  ];

  let qIdx = 0;
  let score = 0;
  let locked = false;

  const qText = document.getElementById('quiz-question');
  const qOpts = document.getElementById('quiz-options');
  const qFeed = document.getElementById('quiz-feedback');
  const qPill = document.getElementById('quiz-progress-pill');

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function finish() {
    const total = questions.length;
    qPill.textContent = `Skor ${score} dari ${total}`;
    qText.textContent = `Selesai! Kamu menjawab benar ${score} dari ${total} pertanyaan.`;
    qOpts.innerHTML = '<button type="button" id="quiz-restart-btn" class="btn-tactile btn-accent btn-sm">Ulangi Kuis ↻</button>';
    qFeed.textContent = score === total
      ? 'Predikat: Duta Lingkungan 2036!'
      : 'Coba lagi setelah menjelajahi simulasi di atas untuk skor sempurna.';
    document.getElementById('quiz-restart-btn').addEventListener('click', () => {
      qIdx = 0;
      score = 0;
      renderQuestion();
    });
  }

  function renderQuestion() {
    if (!qText || !qOpts) return;
    locked = false;
    const item = questions[qIdx];
    const choices = shuffle([{ text: item.right, ok: true }].concat(item.wrong.map((text) => ({ text, ok: false }))));
    qPill.textContent = `Soal ${qIdx + 1} dari ${questions.length}`;
    qText.textContent = item.q;
    qFeed.textContent = '';
    qOpts.innerHTML = choices
      .map((c, idx) => `<button type="button" class="quiz-opt-btn" data-ok="${c.ok}">${String.fromCharCode(65 + idx)}. ${c.text}</button>`)
      .join('');

    qOpts.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked) return;
        locked = true;
        if (btn.dataset.ok === 'true') {
          btn.classList.add('correct');
          score++;
          TactileAudio.playSuccess();
        } else {
          btn.classList.add('wrong');
          qOpts.querySelector('[data-ok="true"]').classList.add('correct');
          TactileAudio.playClick();
        }
        qFeed.textContent = item.info;

        const next = document.createElement('button');
        next.type = 'button';
        next.className = 'btn-tactile btn-accent btn-sm quiz-next';
        next.style.marginTop = '0.75rem';
        next.textContent = qIdx + 1 < questions.length ? 'Soal berikutnya →' : 'Lihat hasil →';
        next.addEventListener('click', () => {
          qIdx++;
          if (qIdx < questions.length) renderQuestion();
          else finish();
        });
        qOpts.append(next);
        next.focus();
      });
    });
  }

  renderQuestion();
})();
