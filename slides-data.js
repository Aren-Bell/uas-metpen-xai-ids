window.DECK_META = {
  course: "UAS Metodologi Penelitian · Informatika FIK UPN \"Veteran\" Jakarta",
  paperTitle: "Comparative Evaluation of SMOTE and Class Weighting on XGBoost Intrusion Detection Performance and SHAP Explanation Stability",
  paperSub: "Evaluasi komparatif SMOTE dan pembobotan kelas pada kinerja deteksi intrusi XGBoost serta stabilitas peringkat penjelasan TreeSHAP di dataset CICIoT2023.",
  advisor: {
    name: "Dr. Indra Permana Solihin",
    role: "Corresponding Author",
    email: "indrapermana@upnvj.ac.id"
  },
  speakers: [
    {
      id: "p1",
      num: 1,
      short: "Naura",
      full: "Naura Shakyna Dhida",
      nim: "2510511035",
      range: "01-05",
      slides: [1, 2, 3, 4, 5],
      domain: "Pendahuluan & Celah Riset",
      estTotal: "~3,5 menit"
    },
    {
      id: "p2",
      num: 2,
      short: "Sardenggan",
      full: "Sardenggan Samuel Gani Munte",
      nim: "2510511039",
      range: "06-10",
      slides: [6, 7, 8, 9, 10],
      domain: "Desain Eksperimen & Data",
      estTotal: "~3,5 menit"
    },
    {
      id: "p3",
      num: 3,
      short: "Given",
      full: "Given Elyada Bani",
      nim: "2510511046",
      range: "11-15",
      slides: [11, 12, 13, 14, 15],
      domain: "Protokol & Kinerja Deteksi",
      estTotal: "~3,5 menit"
    },
    {
      id: "p4",
      num: 4,
      short: "Adrian",
      full: "Adrian Bagas Wicaksono",
      nim: "2510511062",
      range: "16-20",
      slides: [16, 17, 18, 19, 20],
      domain: "Fitur Global & Stabilitas SHAP",
      estTotal: "~3,5 menit"
    },
    {
      id: "p5",
      num: 5,
      short: "Demas",
      full: "Demas Maheza Ramadhan",
      nim: "2510511063",
      range: "21-25",
      slides: [21, 22, 23, 24, 25],
      domain: "Reduksi Fitur, Batasan & Sintesis",
      estTotal: "~3,5 menit"
    }
  ]
};

window.SLIDES_DATA = [
  {
    id: 1,
    isCover: true,
    speakerId: "p1",
    section: "SAMPUL PRESENTASI",
    titlePlain: "Evaluasi Komparatif SMOTE dan Class Weighting pada IDS XGBoost serta Stabilitas SHAP",
    titleHtml: "Comparative Evaluation of <span class=\"hl-cover\">SMOTE and Class Weighting</span> on XGBoost Intrusion Detection and <span class=\"hl-cover-warm\">SHAP Stability</span>",
    footTopic: "Sampul & Pembagian Tim",
    footRef: "UAS Metodologi Penelitian · FIK UPN \"Veteran\" Jakarta",
    duration: "~35 detik",
    pointerCue: "Perkenalkan judul penelitian, dataset CICIoT2023, serta daftar 5 pembicara di baris bawah slide.",
    notes: "Selamat pagi atau siang Bapak Dosen dan rekan-rekan semua. Kami mempresentasikan artikel ilmiah UAS Metodologi Penelitian kami yang menguji perbandingan SMOTE dan pembobotan kelas pada deteksi intrusi jaringan berbasis XGBoost, sekaligus menilai stabilitas penjelasan TreeSHAP pada subset CICIoT2023. Presentasi ini dibagi rata menjadi lima blok untuk lima pembicara, dimulai dari saya, Naura, pada bagian pendahuluan.",
    handoff: "",
    bodyHtml: `
      <div class="cover-grid">
        <div class="stagger" style="--k:0">
          <p class="cover-meta">UAS METODOLOGI PENELITIAN · INFORMATIKA FIK UPN "VETERAN" JAKARTA</p>
          <h2 class="cover-title">Comparative Evaluation of <span class="hl-cover">SMOTE and Class Weighting</span> on XGBoost Intrusion Detection Performance and <span class="hl-cover-warm">SHAP Explanation Stability</span></h2>
          <p class="cover-sub">Menguji apakah strategi penanganan ketimpangan kelas dengan skor deteksi serupa juga menghasilkan peringkat fitur penjelasan yang sama konsistennya pada serangan DDoS-HTTP Flood di jaringan IoT.</p>
          <div class="cover-facts">
            <span class="fact-chip"><strong>40.000</strong> observasi CICIoT2023</span>
            <span class="fact-chip"><strong>4 rasio</strong> (50:50 s.d. 95:5)</span>
            <span class="fact-chip"><strong>60 model</strong> XGBoost (5-fold CV)</span>
            <span class="fact-chip"><strong>26 rujukan</strong> jurnal ilmiah</span>
          </div>
        </div>
        <div class="cover-art stagger" style="--k:1">
          <svg viewBox="0 0 420 270" width="420" height="270" role="img" aria-label="Skema dua lensa evaluasi: trafik jaringan timpang diproses XGBoost dengan Baseline, SMOTE, atau Class Weighting lalu dinilai dari kinerja deteksi dan stabilitas SHAP antar-fold.">
            <rect x="12" y="18" width="112" height="234" rx="10" fill="#0f172a" stroke="#3b4d6b"/>
            <text x="68" y="42" text-anchor="middle" fill="#93c5fd" font-size="11" font-weight="700">TRAFIK IoT</text>
            <rect x="24" y="56" width="88" height="122" rx="6" fill="#1e293b" stroke="#475569"/>
            <text x="68" y="114" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="600">Benign</text>
            <text x="68" y="132" text-anchor="middle" fill="#94a3b8" font-size="10">20.000 baris</text>
            <rect x="24" y="188" width="88" height="48" rx="6" fill="#450a0a" stroke="#f87171"/>
            <text x="68" y="210" text-anchor="middle" fill="#fecaca" font-size="11" font-weight="700">HTTP Flood</text>
            <text x="68" y="225" text-anchor="middle" fill="#fca5a5" font-size="10">50% ke 5%</text>

            <line x1="124" y1="135" x2="154" y2="135" stroke="#93c5fd" stroke-width="2"/>
            <rect x="154" y="54" width="114" height="162" rx="10" fill="#0f172a" stroke="#60a5fa"/>
            <text x="211" y="78" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">XGBOOST 5-FOLD</text>
            <rect x="166" y="92" width="90" height="28" rx="5" fill="#1e293b"/>
            <text x="211" y="110" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="600">1. Baseline (B)</text>
            <rect x="166" y="128" width="90" height="28" rx="5" fill="#172554" stroke="#3b82f6"/>
            <text x="211" y="146" text-anchor="middle" fill="#bfdbfe" font-size="10" font-weight="700">2. SMOTE (S)</text>
            <rect x="166" y="164" width="90" height="28" rx="5" fill="#431407" stroke="#f97316"/>
            <text x="211" y="182" text-anchor="middle" fill="#fed7aa" font-size="10" font-weight="700">3. Class Weight (W)</text>

            <line x1="268" y1="105" x2="298" y2="78" stroke="#93c5fd" stroke-width="2"/>
            <line x1="268" y1="165" x2="298" y2="192" stroke="#fdba74" stroke-width="2"/>

            <rect x="298" y="34" width="110" height="88" rx="10" fill="#172554" stroke="#60a5fa"/>
            <text x="353" y="58" text-anchor="middle" fill="#bfdbfe" font-size="11" font-weight="700">LENSA 1</text>
            <text x="353" y="76" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="600">Kinerja Deteksi</text>
            <text x="353" y="95" text-anchor="middle" fill="#93c5fd" font-size="9.5">Recall · FNR · F1-M</text>
            <text x="353" y="110" text-anchor="middle" fill="#93c5fd" font-size="9.5">AP · Waktu Latih</text>

            <rect x="298" y="148" width="110" height="88" rx="10" fill="#431407" stroke="#fdba74"/>
            <text x="353" y="172" text-anchor="middle" fill="#fed7aa" font-size="11" font-weight="700">LENSA 2</text>
            <text x="353" y="190" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="600">Stabilitas SHAP</text>
            <text x="353" y="209" text-anchor="middle" fill="#fdba74" font-size="9.5">Spearman · Kendall</text>
            <text x="353" y="224" text-anchor="middle" fill="#fdba74" font-size="9.5">Jaccard J5/J10 · Kos.</text>
          </svg>
        </div>
      </div>
      <div class="team-strip stagger" style="--k:2" role="group" aria-label="Pembagian slide anggota kelompok">
        <button type="button" class="team-card" data-goto="1">
          <span class="team-role">P1 · Slide 01-05</span>
          <span class="team-name">Naura Shakyna Dhida</span>
          <span class="team-nim">2510511035</span>
        </button>
        <button type="button" class="team-card" data-goto="6">
          <span class="team-role">P2 · Slide 06-10</span>
          <span class="team-name">Sardenggan S. G. Munte</span>
          <span class="team-nim">2510511039</span>
        </button>
        <button type="button" class="team-card" data-goto="11">
          <span class="team-role">P3 · Slide 11-15</span>
          <span class="team-name">Given Elyada Bani</span>
          <span class="team-nim">2510511046</span>
        </button>
        <button type="button" class="team-card" data-goto="16">
          <span class="team-role">P4 · Slide 16-20</span>
          <span class="team-name">Adrian Bagas Wicaksono</span>
          <span class="team-nim">2510511062</span>
        </button>
        <button type="button" class="team-card" data-goto="21">
          <span class="team-role">P5 · Slide 21-25</span>
          <span class="team-name">Demas Maheza Ramadhan</span>
          <span class="team-nim">2510511063</span>
        </button>
        <div class="team-card advisor">
          <span class="team-role">Corresponding Author</span>
          <span class="team-name">Dr. Indra Permana Solihin</span>
          <span class="team-nim">Dosen Pengampu</span>
        </div>
      </div>
    `
  },
  {
    id: 2,
    speakerId: "p1",
    section: "ALUR & PEMBAGIAN TIM",
    titlePlain: "Lima blok presentasi dan pembagian giliran bicara",
    titleHtml: "Lima blok presentasi dengan <span class=\"hl\">pembagian bacaan</span> per anggota",
    footTopic: "Peta presentasi",
    footRef: "25 slide · 5 slide per pembicara",
    duration: "~35 detik",
    pointerCue: "Tunjuk kelima kartu dari kiri ke kanan untuk menjelaskan pembagian tanggung jawab tiap pembicara.",
    notes: "Supaya alur pemaparan rapi, ke-25 slide kami bagi rata lima slide per orang. Saya, Naura, membuka latar belakang dan celah riset di slide 1 sampai 5. Sardenggan melanjutkan desain eksperimen dan prapemrosesan data di slide 6 sampai 10. Given memaparkan metrik dan hasil deteksi di slide 11 sampai 15. Adrian membahas peringkat fitur dan stabilitas TreeSHAP di slide 16 sampai 20. Terakhir, Demas menutup dengan eksperimen reduksi fitur, batasan validitas, serta kesimpulan di slide 21 sampai 25.",
    handoff: "",
    bodyHtml: `
      <div class="g5-timeline">
        <button type="button" class="card cobalt timeline-step stagger" style="--k:0" data-goto="1">
          <div class="tag-row"><span class="num-tag">BLOK 01</span><span class="mono">Slide 01-05</span></div>
          <h3>Naura Shakyna</h3>
          <p>Konteks IDS IoT, paradoks akurasi, trade-off class imbalance, dan celah dari studi acuan XAI-IDS.</p>
          <span class="mono">Pembicara 1 · ~3,5 mnt</span>
        </button>
        <button type="button" class="card timeline-step stagger" style="--k:1" data-goto="6">
          <div class="tag-row"><span class="num-tag">BLOK 02</span><span class="mono">Slide 06-10</span></div>
          <h3>Sardenggan S. G.</h3>
          <p>Matriks 60 pelatihan, alur bebas kebocoran data, pembersihan 35 fitur CICIoT2023, dan parameter XGBoost.</p>
          <span class="mono">Pembicara 2 · ~3,5 mnt</span>
        </button>
        <button type="button" class="card timeline-step stagger" style="--k:2" data-goto="11">
          <div class="tag-row"><span class="num-tag">BLOK 03</span><span class="mono">Slide 11-15</span></div>
          <h3>Given Elyada</h3>
          <p>Protokol dua lensa evaluasi, hasil Tabel II, tren penurunan recall, matriks konfusi 95:5, dan biaya waktu.</p>
          <span class="mono">Pembicara 3 · ~3,5 mnt</span>
        </button>
        <button type="button" class="card timeline-step stagger" style="--k:3" data-goto="16">
          <div class="tag-row"><span class="num-tag">BLOK 04</span><span class="mono">Slide 16-20</span></div>
          <h3>Adrian Bagas</h3>
          <p>Fitur global Top-10, pola lokal beeswarm, audit stabilitas Tabel IV, dan pemisahan F1 vs Spearman.</p>
          <span class="mono">Pembicara 4 · ~3,5 mnt</span>
        </button>
        <button type="button" class="card timeline-step stagger" style="--k:4" data-goto="21">
          <div class="tag-row"><span class="num-tag">BLOK 05</span><span class="mono">Slide 21-25</span></div>
          <h3>Demas Maheza</h3>
          <p>Reduksi fitur ANOVA+SHAP, panduan pemilihan model bagi analis, ancaman validitas, dan kesimpulan.</p>
          <span class="mono">Pembicara 5 · ~3,5 mnt</span>
        </button>
      </div>
      <div class="banner-note cobalt stagger" style="--k:5">
        <strong>Navigasi cepat:</strong> Klik kartu pembicara di atas atau buka panel <strong>Daftar isi</strong> di kanan atas untuk memfilter slide serta naskah bacaan khusus milik masing-masing anggota.
      </div>
    `
  },
  {
    id: 3,
    speakerId: "p1",
    section: "LATAR BELAKANG",
    titlePlain: "Saat serangan jarang, akurasi tinggi dapat menyamarkan serangan yang lolos",
    titleHtml: "Saat serangan jarang, <span class=\"hl\">akurasi 99%</span> dapat menyamarkan <span class=\"hl-warn\">serangan yang lolos</span>",
    footTopic: "Masalah ketimpangan kelas pada IDS IoT",
    footRef: "Bagian I naskah · Rujukan [1], [2], [3]",
    duration: "~45 detik",
    pointerCue: "Tunjuk perbandingan trafik di panel kiri terlebih dahulu, lalu arahkan ke dua kartu biaya kesalahan di kanan.",
    notes: "Sistem deteksi intrusi atau IDS berbasis pembelajaran mesin bertugas membedakan trafik normal dari aktivitas berbahaya pada jaringan. Di lingkungan IoT seperti dataset CICIoT2023 yang merekam 33 jenis serangan pada 105 perangkat, keragaman pola trafik membuat evaluasi deteksi menjadi menantang. Masalah utamanya muncul ketika proporsi serangan sangat kecil dibandingkan trafik normal. Pada kondisi timpang seperti 95 banding 5, model yang melewatkan sejumlah serangan tetap bisa mencatat akurasi di atas 99 persen. Padahal dalam operasional keamanan jaringan, kita harus memisahkan dua risiko yang berbeda: serangan yang lolos menunda respons insiden, sedangkan alarm palsu menambah beban kerja analis untuk memeriksa trafik normal.",
    handoff: "",
    bodyHtml: `
      <div class="split-asym">
        <div class="card stagger" style="--k:0">
          <div class="tag-row"><span class="num-tag">KONTEKS DATASET [2], [3]</span><span class="mono">CICIoT2023</span></div>
          <h3>Ilusi Akurasi pada Trafik Jaringan Timpang</h3>
          <p>Dataset CICIoT2023 mencakup <strong>33 jenis serangan</strong> dari <strong>105 perangkat IoT</strong>. Ketika trafik normal mendominasi, metrik akurasi keseluruhan didominasi oleh kelas mayoritas.</p>
          <svg class="svg-chart" viewBox="0 0 460 135" width="460" height="135" role="img" aria-label="Ilustrasi proporsi 95 persen trafik normal berbanding 5 persen serangan: meski semua serangan terlewat, tebakan mayoritas masih memberi akurasi 95 persen.">
            <text x="10" y="24" fill="var(--ink)" font-size="11.5" font-weight="700">Ilustrasi skenario 95:5 (20.000 Benign vs 1.053 Attack)</text>
            <rect x="10" y="36" width="418" height="30" rx="5" fill="var(--cobalt)"/>
            <rect x="428" y="36" width="22" height="30" rx="5" fill="var(--vermilion)"/>
            <text x="210" y="55" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">95% Trafik Normal (20.000)</text>
            <text x="439" y="82" text-anchor="middle" fill="var(--vermilion)" font-size="10.5" font-weight="700">5% Serangan</text>
            <rect x="10" y="96" width="440" height="30" rx="6" fill="var(--card-subtle)" stroke="var(--border-soft)"/>
            <text x="22" y="115" fill="var(--ink-body)" font-size="11">Pada eksperimen kami: Akurasi bertahan <strong>99,95%-99,99%</strong> padahal serangan lolos naik <strong>33x lipat</strong>.</text>
          </svg>
        </div>
        <div class="stack-col">
          <div class="card warn stagger" style="--k:1">
            <div class="tag-row"><span class="num-tag">KESALAHAN TIPE 1 · FN</span><span class="mono">Recall &amp; FNR</span></div>
            <h3>Serangan Lolos (False Negative)</h3>
            <p>Paket berbahaya gagal dikenali sebagai serangan sehingga menunda mitigasi insiden dan membiarkan layanan sasaran tetap terganggu oleh banjir trafik HTTP.</p>
          </div>
          <div class="card warm stagger" style="--k:2">
            <div class="tag-row"><span class="num-tag">KESALAHAN TIPE 2 · FP</span><span class="mono">Precision</span></div>
            <h3>Alarm Palsu (False Positive)</h3>
            <p>Trafik pengguna sah ditandai sebagai ancaman sehingga membebani tim operasional dengan investigasi berulang pada aktivitas jaringan yang sebenarnya normal.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 4,
    speakerId: "p1",
    section: "TINJAUAN PUSTAKA",
    titlePlain: "Dua strategi ketimpangan kelas dan kebutuhan stabilitas penjelasan XAI",
    titleHtml: "Menangani ketimpangan kelas perlu diuji bersama <span class=\"hl\">konsistensi penjelasan XAI</span>",
    footTopic: "Resampling, pembobotan biaya, dan XAI",
    footRef: "Bagian I naskah · Rujukan [4]-[10]",
    duration: "~45 detik",
    pointerCue: "Bandingkan kolom SMOTE di kiri dan Class Weighting di kanan, lalu tutup di kotak bawah tentang stabilitas SHAP.",
    notes: "Untuk mengatasi ketimpangan kelas pada IDS, literatur umumnya menempuh dua jalur. Jalur pertama adalah resampling seperti SMOTE yang membuat sampel sintetis di kelas minoritas, namun studi Bagui dan Li mengingatkan adanya potensi penurunan presisi serta tambahan waktu komputasi. Jalur kedua adalah pembelajaran peka-biaya atau class weighting yang memperbesar bobot kesalahan kelas serangan pada fungsi objektif tanpa mengubah jumlah baris data. Namun menurut Wainer dan studi framework LIMITS, keunggulan tiap strategi bergantung pada metrik yang dipakai. Di sisi lain, analis keamanan tidak cukup hanya diberi skor prediksi. Mereka membutuhkan Explainable AI seperti SHAP untuk melihat kontribusi fitur, dan sebagaimana ditekankan Sepulveda dkk., penjelasan model harus stabil agar peringkat fitur utamanya tidak berubah-ubah antar-sampel.",
    handoff: "",
    bodyHtml: `
      <div class="g2">
        <div class="card cobalt stagger" style="--k:0">
          <div class="tag-row"><span class="num-tag">PENDEKATAN DATA · RESAMPLING</span><span class="mono">SMOTE [4], [5]</span></div>
          <h3>Synthetic Minority Over-sampling</h3>
          <ul>
            <li>Membentuk observasi serangan sintetis lewat interpolasi antartetangga kelas minoritas pada data pelatihan.</li>
            <li>Menyeimbangkan jumlah baris kelas sebelum pohon XGBoost dibangun.</li>
            <li>Trade-off literatur: dapat menaikkan deteksi minoritas, namun berisiko menggeser presisi dan menambah durasi pelatihan.</li>
          </ul>
        </div>
        <div class="card warm stagger" style="--k:1">
          <div class="tag-row"><span class="num-tag">PENDEKATAN ALGORITMA · BIAYA</span><span class="mono">Class Weighting [6], [7]</span></div>
          <h3>Cost-Sensitive Scale Weighting</h3>
          <ul>
            <li>Mempertahankan ukuran data pelatihan asli tanpa membuat titik sampel sintetis baru.</li>
            <li>Memperbesar penalti salah klasifikasi kelas serangan melalui parameter <span class="code-inline">scale_pos_weight</span>.</li>
            <li>Trade-off literatur: efisien secara komputasi, tetapi pergeseran ambang efektif dapat memunculkan alarm palsu.</li>
          </ul>
        </div>
      </div>
      <div class="card ink-invert stagger" style="--k:2">
        <div class="tag-row"><span class="num-tag">KEBUTUHAN INTERPRETASI ANALIS</span><span class="mono">XAI &amp; TreeSHAP [8], [9], [10]</span></div>
        <h3>Mengapa Stabilitas Peringkat Fitur Penting?</h3>
        <p>SHAP mengukur kontribusi tiap atribut lalu lintas secara lokal maupun global. Namun kualitas interpretasi tidak berhenti pada kemampuan menampilkan grafik fitur: <strong>dua model dengan skor F1 identik belum tentu mengandalkan urutan fitur jaringan yang sama konsistennya antar-fold pengujian</strong>.</p>
      </div>
    `
  },
  {
    id: 5,
    speakerId: "p1",
    section: "CELAH PENELITIAN",
    titlePlain: "Dari studi acuan XAI-IDS menuju evaluasi multi-rasio secara simultan",
    titleHtml: "Dari studi acuan seimbang <span class=\"hl\">[11]</span> menuju uji <span class=\"hl-warn\">empat rasio timpang</span>",
    footTopic: "Celah riset & tujuan eksperimen",
    footRef: "Bagian I naskah · Rujukan [11], [12]",
    duration: "~45 detik",
    pointerCue: "Tunjuk tiga kartu berurutan: studi acuan Nugraha dkk. di kiri, celah riset di tengah, dan kontribusi studi kita di kanan.",
    notes: "Penelitian ini berangkat dari studi acuan Nugraha, Jnanashree, dan Bauschert tahun 2025 yang membangun framework XAI-IDS menggunakan XGBoost, ANOVA, SHAP, dan LIME. Meski performa deteksinya tinggi, evaluasi pada studi acuan tersebut dijalankan pada subset data dengan distribusi kelas yang relatif seimbang, sehingga SMOTE maupun pembobotan kelas belum diuji. Celah inilah yang kami jawab: apakah strategi yang menghasilkan kinerja deteksi serupa pada rasio 50 banding 50, 80 banding 20, 90 banding 10, hingga 95 banding 5 juga menghasilkan peringkat fitur TreeSHAP yang sama stabilnya?",
    handoff: "Operan bicara ke Pembicara 2: \"Selanjutnya rekan saya Sardenggan akan menjelaskan rancangan eksperimen dan prapemrosesan datanya.\"",
    bodyHtml: `
      <div class="g3">
        <div class="card stagger" style="--k:0">
          <div class="tag-row"><span class="num-tag">STUDI ACUAN [11]</span><span class="mono">Nugraha dkk., 2025</span></div>
          <h3>Framework XAI-IDS</h3>
          <p>Mengintegrasikan XGBoost, seleksi fitur ANOVA, SHAP, dan LIME untuk deteksi intrusi yang akurat sekaligus efisien.</p>
          <p><strong>Batasan:</strong> Dievaluasi pada distribusi kelas yang relatif seimbang tanpa resampling maupun pembobotan kelas.</p>
        </div>
        <div class="card warn stagger" style="--k:1">
          <div class="tag-row"><span class="num-tag">PERTANYAAN TERBUKA</span><span class="mono">Celah Literatur</span></div>
          <h3>Ketimpangan vs Konsistensi</h3>
          <p>Belum terjawab bagaimana penyusutan proporsi serangan memengaruhi performa klasifikasi <strong>dan</strong> kestabilan penjelasan SHAP secara bersamaan ketika SMOTE atau class weighting diterapkan.</p>
        </div>
        <div class="card cobalt stagger" style="--k:2">
          <div class="tag-row"><span class="num-tag">FOKUS PENELITIAN INI</span><span class="mono">XGBoost + TreeSHAP</span></div>
          <h3>Evaluasi Ganda Terkontrol</h3>
          <p>Membandingkan <strong>Baseline, SMOTE, dan Class Weighting</strong> pada subset DDoS-HTTP Flood CICIoT2023 di rasio <strong>50:50, 80:20, 90:10, dan 95:5</strong> untuk menguji konsistensi antar-fold serta pergeseran dari acuan seimbang.</p>
        </div>
      </div>
      <div class="banner-note stagger" style="--k:3">
        <strong>Hipotesis kerja yang diuji:</strong> Kemiripan skor deteksi (seperti Macro F1 atau jumlah kesalahan) tidak otomatis berarti kedua strategi menghasilkan urutan kepentingan fitur yang sama stabilnya.
      </div>
    `
  },
  {
    id: 6,
    speakerId: "p2",
    section: "METODOLOGI · DESAIN",
    titlePlain: "12 kombinasi perlakuan dalam 60 proses pelatihan berpasangan",
    titleHtml: "<span class=\"hl\">12 kombinasi perlakuan</span> dalam 60 pelatihan XGBoost berpasangan",
    footTopic: "Desain kuantitatif eksperimental",
    footRef: "Bagian II.A naskah · Rujukan [6], [7], [13]",
    duration: "~40 detik",
    pointerCue: "Tunjuk tiga faktor eksperimen di baris atas, lalu tekankan aturan perbandingan berpasangan pada kartu bawah.",
    notes: "Terima kasih, Naura. Saya Sardenggan akan memaparkan metodologi penelitian. Kami menggunakan pendekatan kuantitatif eksperimental dengan dua variabel perlakuan, yaitu empat tingkat rasio kelas benign terhadap attack serta tiga strategi penanganan ketimpangan: Baseline, SMOTE, dan Class Weighting. Seluruh 12 kombinasi tersebut dijalankan dengan stratified 5-fold cross-validation sehingga total terdapat 60 proses pelatihan model XGBoost. Kunci kontrol eksperimen kami adalah perbandingan berpasangan: pada setiap rasio, ketiga metode menerima indeks fold latih dan uji yang persis sama tanpa mengasumsikan salah satu metode selalu unggul.",
    handoff: " Sapaan pembuka dari Pembicara 1: \"Terima kasih, Naura.\"",
    bodyHtml: `
      <div class="g4">
        <div class="card cobalt stagger" style="--k:0">
          <span class="num-tag">FAKTOR 1 · RASIO KELAS</span>
          <div class="metric-big">4 Skenario</div>
          <p>50:50 (acuan seimbang), 80:20, 90:10, hingga 95:5 (serangan langka 5%).</p>
        </div>
        <div class="card warm stagger" style="--k:1">
          <span class="num-tag">FAKTOR 2 · STRATEGI</span>
          <div class="metric-big">3 Metode</div>
          <p>Baseline tanpa penyesuaian, SMOTE pada fold latih, dan Class Weighting.</p>
        </div>
        <div class="card stagger" style="--k:2">
          <span class="num-tag">VALIDASI SILANG</span>
          <div class="metric-big">5-Fold CV</div>
          <p>StratifiedKFold (<span class="code-inline">shuffle=True</span>, <span class="code-inline">seed=42</span>) menjaga proporsi tiap fold.</p>
        </div>
        <div class="card ink-invert stagger" style="--k:3">
          <span class="num-tag">TOTAL EKSPERIMEN UTAMA</span>
          <div class="metric-big" style="color:#93c5fd">60 Model</div>
          <p>12 kombinasi perlakuan dikali 5 fold pelatihan dan evaluasi TreeSHAP.</p>
        </div>
      </div>
      <div class="g2 stagger" style="--k:4">
        <div class="card subtle">
          <h3>Variabel Respons 1: Performa Klasifikasi</h3>
          <p>Accuracy, Precision, Recall serangan, F1-Attack, Macro F1, Average Precision (AP), False Negative Rate (FNR), serta waktu komputasi pelatihan.</p>
        </div>
        <div class="card subtle">
          <h3>Variabel Respons 2: Stabilitas Penjelasan SHAP</h3>
          <p>Konsistensi 10 pasangan vektor kepentingan antar-fold (Spearman, Kendall, Jaccard Top-5/Top-10, Cosine) serta pergeseran terhadap Baseline 50:50.</p>
        </div>
      </div>
    `
  },
  {
    id: 7,
    speakerId: "p2",
    section: "METODOLOGI · ALUR",
    titlePlain: "Gambar 1: Alur pelatihan dan evaluasi bebas kebocoran data",
    titleHtml: "SMOTE hanya diterapkan pada <span class=\"hl\">fold latih</span>, sedangkan <span class=\"hl-warm\">fold uji tetap murni</span>",
    footTopic: "Kontrol kebocoran data (data leakage)",
    footRef: "Gambar 1 naskah · Bagian II.A & II.D",
    duration: "~45 detik",
    pointerCue: "Ikuti panah diagram dari kiri ke kanan: pembagian fold identik, tiga cabang perlakuan latih, lalu penyatuan pada observasi uji yang sama.",
    notes: "Gambar 1 pada naskah merangkum cara kami mencegah kebocoran data atau data leakage. Setelah subset rasio terbentuk, Stratified 5-Fold membagi indeks menjadi empat fold pelatihan dan satu fold pengujian. Ketiga metode menerima potongan fold yang identik. Perlakuan SMOTE hanya menyentuh fold latih, sementara fold uji sama sekali tidak di-resample maupun diboboti agar mencerminkan prevalensi skenario aslinya. Lebih penting lagi, saat penghitungan TreeSHAP, ketiga model dalam satu fold menjelaskan subset observasi uji yang persis sama sehingga perbedaan penjelasan benar-benar berasal dari perlakuan pada data latih.",
    handoff: "",
    bodyHtml: `
      <div class="card stagger" style="--k:0">
        <svg class="svg-chart" viewBox="0 0 880 265" width="880" height="265" role="img" aria-label="Diagram alur Gambar 1: Subset rasio dibagi Stratified 5-Fold menjadi Fold Latih yang masuk ke Baseline, SMOTE, dan Class Weighting secara paralel, lalu ketiganya diuji pada Fold Uji asli dan subset TreeSHAP yang identik.">
          <rect x="14" y="88" width="136" height="88" rx="10" fill="var(--card-subtle)" stroke="var(--border-ctrl)" stroke-width="1.5"/>
          <text x="82" y="118" text-anchor="middle" fill="var(--ink)" font-size="12.5" font-weight="700">Subset Skenario</text>
          <text x="82" y="138" text-anchor="middle" fill="var(--ink-body)" font-size="11">50:50 / 80:20</text>
          <text x="82" y="154" text-anchor="middle" fill="var(--ink-body)" font-size="11">90:10 / 95:5</text>

          <line x1="150" y1="132" x2="184" y2="132" stroke="var(--ink-muted)" stroke-width="2"/>
          <rect x="184" y="76" width="146" height="112" rx="10" fill="var(--cobalt-tint)" stroke="var(--cobalt)" stroke-width="1.5"/>
          <text x="257" y="106" text-anchor="middle" fill="var(--cobalt-strong)" font-size="12.5" font-weight="700">Stratified 5-Fold</text>
          <text x="257" y="126" text-anchor="middle" fill="var(--ink-body)" font-size="11">Indeks identik (seed=42)</text>
          <text x="257" y="146" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="600">4 Fold Latih (80%)</text>
          <text x="257" y="166" text-anchor="middle" fill="var(--vermilion)" font-size="11" font-weight="700">1 Fold Uji Murni (20%)</text>

          <line x1="330" y1="112" x2="380" y2="48" stroke="var(--ink-muted)" stroke-width="1.8"/>
          <line x1="330" y1="122" x2="380" y2="122" stroke="var(--cobalt)" stroke-width="2"/>
          <line x1="330" y1="132" x2="380" y2="196" stroke="var(--ochre)" stroke-width="1.8"/>

          <rect x="380" y="18" width="192" height="58" rx="9" fill="var(--card)" stroke="var(--border-ctrl)"/>
          <text x="476" y="42" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">1. Baseline XGBoost</text>
          <text x="476" y="60" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">Data latih asli · weight = 1</text>

          <rect x="380" y="93" width="192" height="58" rx="9" fill="var(--cobalt-tint)" stroke="var(--cobalt)" stroke-width="1.6"/>
          <text x="476" y="117" text-anchor="middle" fill="var(--cobalt-strong)" font-size="12" font-weight="700">2. SMOTE + XGBoost</text>
          <text x="476" y="135" text-anchor="middle" fill="var(--ink-body)" font-size="10.5">Oversampling khusus fold latih</text>

          <rect x="380" y="168" width="192" height="58" rx="9" fill="var(--ochre-tint)" stroke="var(--ochre)" stroke-width="1.6"/>
          <text x="476" y="192" text-anchor="middle" fill="var(--ochre-strong)" font-size="12" font-weight="700">3. Class Weight XGBoost</text>
          <text x="476" y="210" text-anchor="middle" fill="var(--ink-body)" font-size="10.5">scale_pos_weight = n0 / n1 latih</text>

          <path d="M 257 188 L 257 246 L 675 246 L 675 216" fill="none" stroke="var(--vermilion)" stroke-width="1.8" stroke-dasharray="5,4"/>
          <text x="470" y="241" text-anchor="middle" fill="var(--vermilion)" font-size="10.5" font-weight="700">Fold uji tidak di-resample &amp; tidak diboboti</text>

          <line x1="572" y1="48" x2="622" y2="92" stroke="var(--ink-muted)" stroke-width="1.6"/>
          <line x1="572" y1="122" x2="622" y2="122" stroke="var(--cobalt)" stroke-width="1.8"/>
          <line x1="572" y1="196" x2="622" y2="152" stroke="var(--ochre)" stroke-width="1.6"/>

          <rect x="622" y="32" width="242" height="82" rx="10" fill="var(--card)" stroke="var(--border-ctrl)" stroke-width="1.5"/>
          <text x="743" y="58" text-anchor="middle" fill="var(--ink)" font-size="12.5" font-weight="700">Evaluasi Performa Uji</text>
          <text x="743" y="78" text-anchor="middle" fill="var(--ink-body)" font-size="11">Seluruh baris fold uji</text>
          <text x="743" y="96" text-anchor="middle" fill="var(--cobalt)" font-size="10.5" font-weight="600">Recall · FNR · F1-M · AP · Durasi</text>

          <rect x="622" y="132" width="242" height="84" rx="10" fill="var(--card)" stroke="var(--border-ctrl)" stroke-width="1.5"/>
          <text x="743" y="158" text-anchor="middle" fill="var(--ink)" font-size="12.5" font-weight="700">Evaluasi TreeSHAP</text>
          <text x="743" y="178" text-anchor="middle" fill="var(--ink-body)" font-size="11">Maks. 2.000 sampel uji berstrata</text>
          <text x="743" y="196" text-anchor="middle" fill="var(--ochre)" font-size="10.5" font-weight="600">Subset identik bagi B, S, dan W</text>
        </svg>
      </div>
    `
  },
  {
    id: 8,
    speakerId: "p2",
    section: "METODOLOGI · DATA",
    titlePlain: "Sumber data CICIoT2023 dan pembersihan dari 46 menjadi 35 fitur",
    titleHtml: "Dari <span class=\"hl\">40.000 baris &amp; 46 atribut</span> disaring menjadi <span class=\"hl-warm\">35 fitur aktif</span>",
    footTopic: "Sumber data & prapemrosesan",
    footRef: "Bagian II.B naskah · Rujukan [2], [11], [14]",
    duration: "~45 detik",
    pointerCue: "Jelaskan penyaringan bertahap di kolom kiri dari 46 fitur ke 35 fitur, lalu sebutkan dua catatan metodologis di kolom kanan.",
    notes: "Data sekunder kami ambil dari subset CICIoT2023 yang disediakan repositori XAI-IDS milik Nugraha dkk., berisi 40.000 observasi seimbang antara 20.000 trafik normal dan 20.000 serangan DDoS-HTTP Flood dengan 46 atribut numerik. Mengikuti prosedur studi acuan, atribut flow_duration dan Protocol Type dihapus terlebih dahulu. Setelah pemeriksaan nilai tak hingga, nilai kosong, dan baris duplikat, seluruh 40.000 baris terbukti bersih tanpa ada baris yang terbuang. Selanjutnya sembilan fitur bernilai konstan seperti Drate, Telnet, SMTP, SSH, hingga ICMP dihapus sehingga tersisa 35 fitur aktif. Perlu dicatat bahwa kami tidak menerapkan penskalaan fitur pada eksperimen utama, sehingga perbedaan rentang nilai antarfitur dapat memengaruhi perhitungan jarak tetangga pada SMOTE.",
    handoff: "",
    bodyHtml: `
      <div class="split-asym">
        <div class="stack-col">
          <div class="card stagger" style="--k:0">
            <div class="tag-row"><span class="num-tag">TAHAP 1 · BERKAS AWAL</span><span class="mono">40.000 x 47 kolom</span></div>
            <h3>Subset Biner Terkontrol CICIoT2023</h3>
            <p>Berkas <span class="code-inline">balanced_DDoS_HTTP_Flood_and_BenignTraffic.csv</span>: 20.000 <span class="code-inline">BenignTraffic</span> (label 0) dan 20.000 <span class="code-inline">DDoS-HTTP_Flood</span> (label positif 1).</p>
          </div>
          <div class="card stagger" style="--k:1">
            <div class="tag-row"><span class="num-tag">TAHAP 2 · PEMBERSIHAN BARIS &amp; ATRIBUT</span><span class="mono">40.000 x 45 kolom</span></div>
            <h3>Hapus 2 Kolom &amp; Audit Kualitas Baris [14]</h3>
            <p>Menghapus <span class="code-inline">flow_duration</span> serta <span class="code-inline">Protocol Type</span>; pemeriksaan nilai <span class="code-inline">inf</span>, kosong, dan duplikat menghasilkan <strong>0 baris terhapus</strong>.</p>
          </div>
          <div class="card cobalt stagger" style="--k:2">
            <div class="tag-row"><span class="num-tag">TAHAP 3 · SARING FITUR KONSTAN</span><span class="mono">35 Fitur Numerik</span></div>
            <h3>9 Fitur Tanpa Variasi Dihapus</h3>
            <p>Dihapus: <span class="code-inline">Drate</span>, <span class="code-inline">ece_flag_number</span>, <span class="code-inline">cwr_flag_number</span>, <span class="code-inline">Telnet</span>, <span class="code-inline">SMTP</span>, <span class="code-inline">SSH</span>, <span class="code-inline">IRC</span>, <span class="code-inline">DHCP</span>, dan <span class="code-inline">ICMP</span>.</p>
          </div>
        </div>
        <div class="stack-col">
          <div class="card warm stagger" style="--k:3">
            <span class="num-tag">CATATAN METODOLOGIS 1</span>
            <h3>Tanpa Penskalaan Fitur</h3>
            <p>Pohon keputusan XGBoost invarian terhadap skala monotonik, namun ketiadaan scaling membuat fitur berentang besar berpotensi mendominasi jarak Euclidean saat SMOTE memilih 5 tetangga terdekat.</p>
          </div>
          <div class="card subtle stagger" style="--k:4">
            <span class="num-tag">CATATAN METODOLOGIS 2</span>
            <h3>Batas Lingkup &amp; Saring Pra-CV</h3>
            <p>Penghapusan fitur konstan tidak memakai informasi label, tetapi dihitung pada seluruh subset bersih sebelum validasi silang. Hasil eksperimen dibatasi khusus pada serangan DDoS-HTTP Flood.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 9,
    speakerId: "p2",
    section: "METODOLOGI · SKENARIO",
    titlePlain: "Tabel I: Distribusi kelas sebelum validasi silang",
    titleHtml: "Trafik normal dikunci <span class=\"hl\">20.000 baris</span>, serangan dikurangi hingga <span class=\"hl-warn\">1.053 baris</span>",
    footTopic: "Simulasi ketimpangan kelas",
    footRef: "Tabel I naskah · Bagian II.C · Rujukan [15]",
    duration: "~40 detik",
    pointerCue: "Bacakan angka serangan pada Tabel I di kiri dari 20.000 turun ke 1.053, lalu tunjuk konsekuensi ukuran sampel di kanan.",
    notes: "Bagaimana keempat skenario ketimpangan dibentuk? Kami mempertahankan seluruh 20.000 observasi benign, lalu melakukan random undersampling tanpa pengembalian pada kelas serangan menggunakan seed 42. Sebagaimana terlihat di Tabel I, jumlah serangan berkurang dari 20.000 pada kondisi 50 banding 50 menjadi 5.000 pada 80 banding 20, lalu 2.222 pada 90 banding 10, dan tersisa 1.053 serangan pada rasio 95 banding 5. Undersampling di sini bukan metode yang dilombakan, melainkan mekanisme pembuat skenario. Konsekuensinya, ukuran total data dan prevalensi serangan di fold uji ikut berubah lintas rasio.",
    handoff: "",
    bodyHtml: `
      <div class="split-asym">
        <div class="card stagger" style="--k:0">
          <div class="tag-row"><span class="num-tag">TABEL I NASKAH</span><span class="mono">random_state = 42</span></div>
          <h3>Distribusi Kelas Sebelum Validasi Silang</h3>
          <div class="table-scroll">
            <table class="data-table" aria-label="Tabel I Distribusi kelas sebelum validasi silang">
              <thead>
                <tr>
                  <th class="left">Rasio</th>
                  <th>Benign (0)</th>
                  <th>Attack (1)</th>
                  <th>Total Baris</th>
                  <th>Porsi Attack</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="left"><strong>50:50</strong></td>
                  <td>20.000</td>
                  <td class="best">20.000</td>
                  <td>40.000</td>
                  <td>50,0%</td>
                </tr>
                <tr>
                  <td class="left"><strong>80:20</strong></td>
                  <td>20.000</td>
                  <td>5.000</td>
                  <td>25.000</td>
                  <td>20,0%</td>
                </tr>
                <tr>
                  <td class="left"><strong>90:10</strong></td>
                  <td>20.000</td>
                  <td>2.222</td>
                  <td>22.222</td>
                  <td>10,0%</td>
                </tr>
                <tr>
                  <td class="left"><strong>95:5</strong></td>
                  <td>20.000</td>
                  <td class="low">1.053</td>
                  <td>21.053</td>
                  <td class="low">5,0%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mono">Rumus ukuran kelas positif: n1 = min(N1, round(N0 * r / (1 - r)))</p>
        </div>
        <div class="card stagger" style="--k:1">
          <span class="num-tag">VISUALISASI KOMPOSISI SAMPEL</span>
          <h3>Penyusutan Kelas Minoritas</h3>
          <div class="bar-list">
            <div class="bar-item">
              <strong>50:50 (40rb)</strong>
              <div class="bar-track"><div class="bar-fill" style="width:50%"></div><div class="bar-fill warn" style="width:50%"></div></div>
              <span class="mono">20.000</span>
            </div>
            <div class="bar-item">
              <strong>80:20 (25rb)</strong>
              <div class="bar-track"><div class="bar-fill" style="width:50%"></div><div class="bar-fill warn" style="width:12.5%"></div></div>
              <span class="mono">5.000</span>
            </div>
            <div class="bar-item">
              <strong>90:10 (22,2rb)</strong>
              <div class="bar-track"><div class="bar-fill" style="width:50%"></div><div class="bar-fill warn" style="width:5.55%"></div></div>
              <span class="mono">2.222</span>
            </div>
            <div class="bar-item">
              <strong>95:5 (21,1rb)</strong>
              <div class="bar-track"><div class="bar-fill" style="width:50%"></div><div class="bar-fill warn" style="width:2.63%"></div></div>
              <span class="mono">1.053</span>
            </div>
          </div>
          <div class="banner-note warn">
            <strong>Implikasi pembacaan lintas rasio:</strong> Karena rasio dibentuk sebelum 5-fold CV, perbandingan antar-rasio mencerminkan perubahan proporsi kelas sekaligus penyusutan ukuran sampel latih dan uji.
          </div>
        </div>
      </div>
    `
  },
  {
    id: 10,
    speakerId: "p2",
    section: "METODOLOGI · MODEL",
    titlePlain: "Tiga strategi perlakuan dan konfigurasi seragam XGBClassifier",
    titleHtml: "Parameter pohon <span class=\"hl\">dikunci seragam</span>, hanya penanganan kelas yang berbeda",
    footTopic: "Spesifikasi metode & hyperparameter",
    footRef: "Bagian II.D & II.E naskah · Rujukan [4]-[7], [12]",
    duration: "~45 detik",
    pointerCue: "Tunjuk perbedaan mekanisme pada tiga kartu utama, lalu tunjuk pita parameter XGBoost di bagian bawah.",
    notes: "Agar perbandingan adil, seluruh model memakai konfigurasi XGBClassifier yang persis sama: max_depth 5, gamma 0,5, reg_lambda 1, alpha 0, dan eval_metric logloss. Yang berbeda hanya perlakuan ketimpangan kelasnya. Pada Baseline, data latih tidak diubah dan scale_pos_weight bernilai 1. Pada SMOTE, sampel minoritas sintetis dibangkitkan di tiap fold latih memakai 5 tetangga terdekat hingga jumlah kedua kelas seimbang. Sedangkan pada Class Weighting, jumlah baris data latih tetap apa adanya, namun scale_pos_weight dihitung dari rasio benign terhadap attack di fold latih, yakni mendekati 1, 4, 9, dan 19.",
    handoff: "Operan bicara ke Pembicara 3: \"Selanjutnya Given akan menjelaskan protokol metrik evaluasi beserta hasil kinerja deteksi dari ke-60 model tersebut.\"",
    bodyHtml: `
      <div class="g3">
        <div class="card stagger" style="--k:0">
          <div class="tag-row"><span class="num-tag">STRATEGI 1</span><span class="mono">Baseline (B)</span></div>
          <h3>Tanpa Penyesuaian Kelas</h3>
          <ul>
            <li>Melatih XGBoost langsung pada distribusi asli fold pelatihan.</li>
            <li>Parameter <span class="code-inline">scale_pos_weight = 1</span>.</li>
            <li>Menjadi tolok ukur dasar untuk mengukur manfaat bersih SMOTE dan pembobotan.</li>
          </ul>
        </div>
        <div class="card cobalt stagger" style="--k:1">
          <div class="tag-row"><span class="num-tag">STRATEGI 2</span><span class="mono">SMOTE (S)</span></div>
          <h3>Interpolasi Minoritas Latih</h3>
          <ul>
            <li>Rumus: <span class="code-inline">xs = xi + lambda * (xj - xi)</span> pada ruang fitur.</li>
            <li>Konfigurasi <span class="code-inline">k_neighbors = 5</span>, <span class="code-inline">seed = 42 + fold</span>.</li>
            <li>Menyeimbangkan kelas di fold latih dengan <span class="code-inline">scale_pos_weight = 1</span>.</li>
          </ul>
        </div>
        <div class="card warm stagger" style="--k:2">
          <div class="tag-row"><span class="num-tag">STRATEGI 3</span><span class="mono">Class Weighting (W)</span></div>
          <h3>Bobot Fungsi Objektif</h3>
          <ul>
            <li>Jumlah baris data latih tidak ditambah.</li>
            <li><span class="code-inline">scale_pos_weight = n0_train / n1_train</span> pada tiap fold.</li>
            <li>Bobot aktual mendekati <strong>1, 4, 9, dan 19</strong> untuk rasio 50:50 hingga 95:5.</li>
          </ul>
        </div>
      </div>
      <div class="banner-note stagger" style="--k:3">
        <strong>Parameter XGBClassifier dikunci identik [12]:</strong> <span class="code-inline">max_depth = 5</span> · <span class="code-inline">gamma = 0,5</span> · <span class="code-inline">alpha = 0</span> · <span class="code-inline">reg_lambda = 1</span> · <span class="code-inline">eval_metric = 'logloss'</span> · <span class="code-inline">random_state = 42</span> (Python 3.14.5 · notebook <span class="code-inline">XAI_IDS_SMOTE_ClassWeight_SHAP.ipynb</span>).
      </div>
    `
  },
  {
    id: 11,
    speakerId: "p3",
    section: "METODOLOGI · EVALUASI",
    titlePlain: "Protokol evaluasi ganda: metrik deteksi dan lima ukuran stabilitas SHAP",
    titleHtml: "Memasangkan <span class=\"hl\">metrik deteksi kelas minoritas</span> dengan <span class=\"hl-warm\">5 ukuran stabilitas SHAP</span>",
    footTopic: "Protokol evaluasi dua lensa",
    footRef: "Bagian II.F & II.G naskah · Rujukan [3], [9], [10], [16]-[18]",
    duration: "~45 detik",
    pointerCue: "Tunjuk kartu kiri untuk metrik klasifikasi, lalu kartu kanan untuk cara menghitung 10 pasangan vektor TreeSHAP.",
    notes: "Terima kasih, Sardenggan. Saya Given akan membahas protokol evaluasi dan temuan kinerja deteksi. Karena akurasi bias terhadap kelas mayoritas, lensa pertama kami menitikberatkan Recall serangan, False Negative Rate atau FNR, Macro F1 tanpa pembobotan kelas, serta Average Precision atau AP yang merangkum kurva precision-recall lintas ambang skor. Pada lensa kedua, kami menghitung nilai absolut rata-rata TreeSHAP untuk ke-35 fitur pada maksimal 2.000 sampel uji per fold. Dari lima fold terbentuk 10 pasangan vektor kepentingan yang kami ukur konsistensinya memakai korelasi urutan Spearman dan Kendall, kesamaan himpunan fitur teratas Jaccard Top-5 dan Top-10, serta keselarasan arah vektor Cosine Similarity.",
    handoff: "Sapaan pembuka dari Pembicara 2: \"Terima kasih, Sardenggan.\"",
    bodyHtml: `
      <div class="g2">
        <div class="card cobalt stagger" style="--k:0">
          <div class="tag-row"><span class="num-tag">LENSA 1 · PERFORMA DETEKSI [3], [16]</span><span class="mono">Rata-rata 5 Fold</span></div>
          <h3>Fokus pada Serangan Terlewat &amp; Ambang</h3>
          <ul>
            <li><strong>Recall &amp; FNR:</strong> <span class="code-inline">Recall = TP / (TP + FN)</span> dan <span class="code-inline">FNR = 1 - Recall</span> mengukur porsi serangan yang berhasil ditangkap vs lolos.</li>
            <li><strong>Precision &amp; Macro F1:</strong> Menjaga keseimbangan alarm palsu dengan rata-rata F1 kedua kelas tanpa bobot ukuran kelas.</li>
            <li><strong>Average Precision (AP):</strong> Dihitung dari skor probabilitas (<span class="code-inline">average_precision_score</span>), lebih peka terhadap ketimpangan dibanding ROC-AUC.</li>
            <li><strong>Efisiensi Waktu:</strong> Durasi latih (termasuk resampling SMOTE) dan waktu hitung SHAP dicatat dengan <span class="code-inline">time.perf_counter</span>.</li>
          </ul>
        </div>
        <div class="card warm stagger" style="--k:1">
          <div class="tag-row"><span class="num-tag">LENSA 2 · STABILITAS TREESHAP [9], [17], [18]</span><span class="mono">10 Pasangan Fold</span></div>
          <h3>Konsistensi Urutan vs Himpunan Fitur Puncak</h3>
          <ul>
            <li><strong>Vektor Global 35 Fitur:</strong> <span class="code-inline">g(f,j) = (1/m) * sum(|phi(i,j)|)</span> pada maks. 2.000 observasi uji berstrata per fold.</li>
            <li><strong>Spearman (rho) &amp; Kendall (tau):</strong> Mengukur kesesuaian peringkat seluruh 35 fitur antar-fold.</li>
            <li><strong>Jaccard Top-5 (J5) &amp; Top-10 (J10):</strong> <span class="code-inline">|A irisan B| / |A gabungan B|</span> untuk menguji apakah fitur terpenting selalu muncul kembali.</li>
            <li><strong>Cosine &amp; Acuan 50:50:</strong> Mengukur keselarasan besaran vektor serta pergeseran rata-rata terhadap Baseline seimbang.</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: 12,
    speakerId: "p3",
    section: "HASIL · DETEKSI",
    titlePlain: "Tabel II: Kinerja deteksi per rasio dan metode",
    titleHtml: "Akurasi tampak stabil <span class=\"hl\">&ge;99,95%</span>, tetapi pemenang recall bergeser di tiap rasio",
    footTopic: "Ringkasan kinerja klasifikasi",
    footRef: "Tabel II naskah · Bagian III.A",
    duration: "~50 detik",
    pointerCue: "Sorot baris 80:20 S, 90:10 S vs W, dan 95:5 B vs S pada Tabel II di kiri sambil merujuk ringkasan tiga temuan di kanan.",
    notes: "Tabel II memperlihatkan bukti nyata paradoks akurasi. Di seluruh 12 kombinasi, akurasi bergerak sangat sempit antara 99,95 hingga 99,99 persen. Namun lihat kolom Recall pada Baseline: saat serangan menyusut dari 50 persen ke 5 persen, recall turun dari 99,98 persen menjadi 99,34 persen, yang berarti proporsi serangan lolos melonjak dari 0,02 persen ke 0,66 persen. Pada rasio 80 banding 20, SMOTE tampil paling unggul dengan recall 99,96 persen tanpa mengorbankan presisi. Bergeser ke 90 banding 10, Class Weighting meraih recall tertinggi 99,68 persen dengan sedikit penurunan presisi ke 99,95 persen, sehingga Macro F1 SMOTE dan Class Weighting berakhir kembar di angka 0,9990. Menariknya, pada rasio ekstrem 95 banding 5, keunggulan SMOTE menghilang dan nilainya persis menyamai Baseline.",
    handoff: "",
    bodyHtml: `
      <div class="split-wide-table">
        <div class="table-scroll stagger" style="--k:0">
          <table class="data-table" aria-label="Tabel II Kinerja deteksi rata-rata lima fold per rasio dan metode">
            <thead>
              <tr>
                <th class="left">Kasus</th>
                <th>Akurasi</th>
                <th>Presisi</th>
                <th>Recall</th>
                <th>F1-S</th>
                <th>F1-M</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="left">50:50 Baseline</td><td class="best">0,9999</td><td class="best">0,9999</td><td class="best">0,9998</td><td class="best">0,9999</td><td class="best">0,9999</td></tr>
              <tr><td class="left">50:50 SMOTE</td><td class="best">0,9999</td><td class="best">0,9999</td><td class="best">0,9998</td><td class="best">0,9999</td><td class="best">0,9999</td></tr>
              <tr><td class="left">50:50 Weight</td><td class="best">0,9999</td><td class="best">0,9999</td><td class="best">0,9998</td><td class="best">0,9999</td><td class="best">0,9999</td></tr>
              <tr class="row-group-start"><td class="left">80:20 Baseline</td><td>0,9996</td><td class="best">0,9998</td><td>0,9982</td><td>0,9990</td><td>0,9994</td></tr>
              <tr><td class="left"><strong>80:20 SMOTE</strong></td><td class="best">0,9999</td><td class="best">0,9998</td><td class="best">0,9996</td><td class="best">0,9997</td><td class="best">0,9998</td></tr>
              <tr><td class="left">80:20 Weight</td><td>0,9996</td><td class="best">0,9998</td><td>0,9980</td><td>0,9989</td><td>0,9993</td></tr>
              <tr class="row-group-start"><td class="left">90:10 Baseline</td><td class="best">0,9996</td><td class="best">1,0000</td><td>0,9959</td><td>0,9980</td><td>0,9989</td></tr>
              <tr><td class="left"><strong>90:10 SMOTE</strong></td><td class="best">0,9996</td><td class="best">1,0000</td><td>0,9964</td><td class="best">0,9982</td><td class="best">0,9990</td></tr>
              <tr><td class="left"><strong>90:10 Weight</strong></td><td class="best">0,9996</td><td>0,9995</td><td class="best">0,9968</td><td class="best">0,9982</td><td class="best">0,9990</td></tr>
              <tr class="row-group-start"><td class="left"><strong>95:5 Baseline</strong></td><td class="best">0,9997</td><td class="best">1,0000</td><td class="best">0,9934</td><td class="best">0,9967</td><td class="best">0,9982</td></tr>
              <tr><td class="left"><strong>95:5 SMOTE</strong></td><td class="best">0,9997</td><td class="best">1,0000</td><td class="best">0,9934</td><td class="best">0,9967</td><td class="best">0,9982</td></tr>
              <tr><td class="left">95:5 Weight</td><td>0,9995</td><td>0,9990</td><td class="low">0,9905</td><td class="low">0,9947</td><td class="low">0,9972</td></tr>
            </tbody>
          </table>
        </div>
        <div class="stack-col">
          <div class="card cobalt stagger" style="--k:1">
            <span class="num-tag">TEMUAN 80:20</span>
            <h3>SMOTE Pangkas FNR 4,5x</h3>
            <p>Recall naik +0,14 poin persentase dibanding Baseline (99,82% ke <strong>99,96%</strong>); FNR turun dari 0,18% menjadi <strong>0,04%</strong>.</p>
          </div>
          <div class="card warm stagger" style="--k:2">
            <span class="num-tag">TEMUAN 90:10</span>
            <h3>Skor F1-M Kembar 99,90%</h3>
            <p>Class Weighting unggul Recall (<strong>99,68%</strong>), tetapi presisi turun ke 99,95%. SMOTE dan Weighting mencatat Macro F1 identik <strong>0,9990</strong>.</p>
          </div>
          <div class="card warn stagger" style="--k:3">
            <span class="num-tag">TEMUAN 95:5</span>
            <h3>SMOTE Imbang, Weighting Turun</h3>
            <p>Baseline dan SMOTE identik di semua metrik konfusi (Recall <strong>99,34%</strong>), sedangkan Recall Weighting turun ke <strong>99,05%</strong>.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 13,
    speakerId: "p3",
    section: "HASIL · TREN RASIO",
    titlePlain: "Gambar 2: Perubahan Recall dan False Negative Rate lintas rasio kelas",
    titleHtml: "Manfaat SMOTE <span class=\"hl\">paling tajam di 80:20</span> dan berimpit dengan Baseline di <span class=\"hl-warn\">95:5</span>",
    footTopic: "Visualisasi lintasan performa",
    footRef: "Gambar 2 naskah · Bagian III.A",
    duration: "~40 detik",
    pointerCue: "Tunjuk grafik Recall di panel kiri dan grafik lonjakan FNR di panel kanan untuk memperlihatkan titik persilangan antar-strategi.",
    notes: "Jika angka Tabel II tadi kita petakan seperti pada Gambar 2 di naskah dengan sumbu vertikal yang diperbesar, pola persilangannya langsung terlihat jelas. Pada panel kiri, garis biru SMOTE bertahan paling atas di rasio 80 banding 20, lalu disalip tipis oleh garis oranye Class Weighting di 90 banding 10, sebelum akhirnya titik SMOTE dan Baseline berimpit penuh di 95 banding 5. Sebaliknya pada panel kanan, False Negative Rate Class Weighting menanjak paling curam di 95 banding 5 hingga menyentuh 0,95 persen, dibandingkan 0,66 persen pada Baseline dan SMOTE.",
    handoff: "",
    bodyHtml: `
      <div class="g2">
        <div class="card stagger" style="--k:0">
          <div class="tag-row"><span class="num-tag">PANEL A · RECALL KELAS SERANGAN</span><span class="mono">Lebih tinggi lebih baik</span></div>
          <svg class="svg-chart" viewBox="0 0 425 220" width="425" height="220" role="img" aria-label="Grafik garis Recall kelas serangan dari 50:50 ke 95:5: semua 0,9998 di 50:50; SMOTE unggul 0,9996 di 80:20; Class Weight unggul 0,9968 di 90:10; Baseline dan SMOTE berimpit 0,9934 di 95:5 sedangkan Class Weight turun ke 0,9905.">
            <line x1="54" y1="24" x2="344" y2="24" stroke="var(--border-soft)" stroke-dasharray="3,3"/>
            <line x1="54" y1="78" x2="344" y2="78" stroke="var(--border-soft)" stroke-dasharray="3,3"/>
            <line x1="54" y1="132" x2="344" y2="132" stroke="var(--border-soft)" stroke-dasharray="3,3"/>
            <line x1="54" y1="186" x2="344" y2="186" stroke="var(--border-ctrl)"/>
            <text x="48" y="28" text-anchor="end" fill="var(--ink-muted)" font-size="10">1,000</text>
            <text x="48" y="82" text-anchor="end" fill="var(--ink-muted)" font-size="10">0,997</text>
            <text x="48" y="136" text-anchor="end" fill="var(--ink-muted)" font-size="10">0,994</text>
            <text x="48" y="190" text-anchor="end" fill="var(--ink-muted)" font-size="10">0,990</text>

            <text x="72" y="206" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">50:50</text>
            <text x="160" y="206" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">80:20</text>
            <text x="248" y="206" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">90:10</text>
            <text x="336" y="206" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">95:5</text>

            <polyline fill="none" stroke="var(--ink-muted)" stroke-width="2.4" stroke-dasharray="5,3" points="72,27 160,53 248,90 336,131"/>
            <polyline fill="none" stroke="var(--cobalt)" stroke-width="2.8" points="72,27 160,30 248,82 336,131"/>
            <polyline fill="none" stroke="var(--ochre)" stroke-width="2.6" points="72,27 160,56 248,76 336,178"/>

            <circle cx="160" cy="30" r="4.5" fill="var(--cobalt)"/>
            <text x="160" y="18" text-anchor="middle" fill="var(--cobalt)" font-size="9.5" font-weight="700">S: 99,96%</text>
            <circle cx="248" cy="76" r="4.5" fill="var(--ochre)"/>
            <text x="248" y="64" text-anchor="middle" fill="var(--ochre)" font-size="9.5" font-weight="700">W: 99,68%</text>
            <circle cx="336" cy="131" r="5" fill="var(--cobalt)"/>
            <text x="345" y="134" text-anchor="start" fill="var(--ink)" font-size="9.5" font-weight="700">B &amp; S: 99,34%</text>
            <circle cx="336" cy="178" r="4.5" fill="var(--vermilion)"/>
            <text x="345" y="181" text-anchor="start" fill="var(--vermilion)" font-size="9.5" font-weight="700">W: 99,05%</text>
          </svg>
        </div>
        <div class="card stagger" style="--k:1">
          <div class="tag-row"><span class="num-tag">PANEL B · FALSE NEGATIVE RATE (FNR)</span><span class="mono">Lebih rendah lebih baik</span></div>
          <svg class="svg-chart" viewBox="0 0 425 220" width="425" height="220" role="img" aria-label="Grafik garis FNR dari 50:50 ke 95:5: naik dari 0,0002 di 50:50 menjadi 0,0066 pada Baseline dan SMOTE serta 0,0095 pada Class Weighting di 95:5.">
            <line x1="54" y1="24" x2="344" y2="24" stroke="var(--border-soft)" stroke-dasharray="3,3"/>
            <line x1="54" y1="78" x2="344" y2="78" stroke="var(--border-soft)" stroke-dasharray="3,3"/>
            <line x1="54" y1="132" x2="344" y2="132" stroke="var(--border-soft)" stroke-dasharray="3,3"/>
            <line x1="54" y1="186" x2="344" y2="186" stroke="var(--border-ctrl)"/>
            <text x="48" y="28" text-anchor="end" fill="var(--ink-muted)" font-size="10">1,00%</text>
            <text x="48" y="82" text-anchor="end" fill="var(--ink-muted)" font-size="10">0,67%</text>
            <text x="48" y="136" text-anchor="end" fill="var(--ink-muted)" font-size="10">0,33%</text>
            <text x="48" y="190" text-anchor="end" fill="var(--ink-muted)" font-size="10">0,00%</text>

            <text x="72" y="206" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">50:50</text>
            <text x="160" y="206" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">80:20</text>
            <text x="248" y="206" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">90:10</text>
            <text x="336" y="206" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="700">95:5</text>

            <polyline fill="none" stroke="var(--ink-muted)" stroke-width="2.4" stroke-dasharray="5,3" points="72,183 160,157 248,120 336,79"/>
            <polyline fill="none" stroke="var(--cobalt)" stroke-width="2.8" points="72,183 160,180 248,128 336,79"/>
            <polyline fill="none" stroke="var(--ochre)" stroke-width="2.6" points="72,183 160,154 248,134 336,32"/>

            <circle cx="160" cy="180" r="4.5" fill="var(--cobalt)"/>
            <text x="166" y="175" fill="var(--cobalt)" font-size="9.5" font-weight="700">S: 0,04%</text>
            <circle cx="248" cy="134" r="4.5" fill="var(--ochre)"/>
            <text x="248" y="150" text-anchor="middle" fill="var(--ochre)" font-size="9.5" font-weight="700">W: 0,32%</text>
            <circle cx="336" cy="79" r="5" fill="var(--cobalt)"/>
            <text x="345" y="83" text-anchor="start" fill="var(--ink)" font-size="9.5" font-weight="700">B &amp; S: 0,66%</text>
            <circle cx="336" cy="32" r="4.5" fill="var(--vermilion)"/>
            <text x="345" y="36" text-anchor="start" fill="var(--vermilion)" font-size="9.5" font-weight="700">W: 0,95%</text>
          </svg>
        </div>
      </div>
      <div class="banner-note stagger" style="--k:2">
        <strong>Legenda seri:</strong> Garis putus-putus abu-abu = <strong>Baseline (B)</strong> · Garis utuh biru = <strong>SMOTE (S)</strong> · Garis utuh oranye-oker = <strong>Class Weighting (W)</strong>. Nilai merupakan rata-rata 5 fold uji.
      </div>
    `
  },
  {
    id: 14,
    speakerId: "p3",
    section: "HASIL · MATRIKS KONFUSI",
    titlePlain: "Gambar 3: Matriks konfusi agregat lima fold pada skenario 95:5",
    titleHtml: "Pada rasio 95:5, Baseline dan SMOTE sama-sama <span class=\"hl-warn\">melewatkan 7 serangan</span> tanpa alarm palsu",
    footTopic: "Hitungan kejadian aktual di 95:5",
    footRef: "Gambar 3 naskah · Bagian III.B",
    duration: "~40 detik",
    pointerCue: "Bandingkan sel merah kiri bawah (serangan lolos: 7 vs 7 vs 10) dan sel kanan atas (alarm palsu: 0 vs 0 vs 1) pada ketiga matriks.",
    notes: "Supaya selisih desimal tadi terasa dampaknya dalam jumlah paket nyata, Gambar 3 menjumlahkan matriks konfusi dari kelima fold uji pada skenario paling timpang, 95 banding 5. Dari total 20.000 trafik normal dan 1.053 serangan, Baseline maupun SMOTE sama-sama menangkap 1.046 serangan, melewatkan tepat 7 serangan, dan mencatat nol alarm palsu. Sebaliknya, Class Weighting menangkap 1.043 serangan, melewatkan 10 serangan, dan memicu 1 alarm palsu. Namun kami garis bawahi di naskah: kesamaan angka 7 kesalahan pada Baseline dan SMOTE belum membuktikan bahwa keduanya gagal pada baris observasi serangan yang persis sama.",
    handoff: "",
    bodyHtml: `
      <div class="g3">
        <div class="card stagger" style="--k:0">
          <div class="tag-row"><span class="num-tag">BASELINE (95:5)</span><span class="mono">FN = 7 · FP = 0</span></div>
          <h3>XGBoost Tanpa Penyesuaian</h3>
          <div class="cm-grid" role="table" aria-label="Matriks konfusi Baseline 95:5">
            <div></div><div class="cm-head">Pred Normal</div><div class="cm-head">Pred Serangan</div>
            <div class="cm-side">Aktual Normal</div>
            <div class="cm-cell"><strong>20.000</strong>TN</div>
            <div class="cm-cell"><strong>0</strong>FP</div>
            <div class="cm-side">Aktual Serangan</div>
            <div class="cm-cell fn"><strong>7</strong>FN (Lolos)</div>
            <div class="cm-cell tp"><strong>1.046</strong>TP</div>
          </div>
        </div>
        <div class="card cobalt stagger" style="--k:1">
          <div class="tag-row"><span class="num-tag">SMOTE (95:5)</span><span class="mono">FN = 7 · FP = 0</span></div>
          <h3>Oversampling Fold Latih</h3>
          <div class="cm-grid" role="table" aria-label="Matriks konfusi SMOTE 95:5">
            <div></div><div class="cm-head">Pred Normal</div><div class="cm-head">Pred Serangan</div>
            <div class="cm-side">Aktual Normal</div>
            <div class="cm-cell"><strong>20.000</strong>TN</div>
            <div class="cm-cell"><strong>0</strong>FP</div>
            <div class="cm-side">Aktual Serangan</div>
            <div class="cm-cell fn"><strong>7</strong>FN (Lolos)</div>
            <div class="cm-cell tp"><strong>1.046</strong>TP</div>
          </div>
        </div>
        <div class="card warm stagger" style="--k:2">
          <div class="tag-row"><span class="num-tag">CLASS WEIGHT (95:5)</span><span class="mono">FN = 10 · FP = 1</span></div>
          <h3>Bobot Kelas Positif (~19x)</h3>
          <div class="cm-grid" role="table" aria-label="Matriks konfusi Class Weighting 95:5">
            <div></div><div class="cm-head">Pred Normal</div><div class="cm-head">Pred Serangan</div>
            <div class="cm-side">Aktual Normal</div>
            <div class="cm-cell"><strong>19.999</strong>TN</div>
            <div class="cm-cell fn"><strong>1</strong>FP (Alarm)</div>
            <div class="cm-side">Aktual Serangan</div>
            <div class="cm-cell fn"><strong>10</strong>FN (Lolos)</div>
            <div class="cm-cell tp"><strong>1.043</strong>TP</div>
          </div>
        </div>
      </div>
      <div class="banner-note warn stagger" style="--k:3">
        <strong>Catatan interpretasi:</strong> Kesamaan jumlah kesalahan antara Baseline dan SMOTE (masing-masing 7 FN dari 1.053 serangan) belum memastikan kedua model keliru pada indeks observasi yang sama, dan di sinilah analisis fitur TreeSHAP akan membuka pembeda berikutnya.
      </div>
    `
  },
  {
    id: 15,
    speakerId: "p3",
    section: "HASIL · AP & KOMPUTASI",
    titlePlain: "Tabel III: Average Precision dan perbandingan waktu komputasi per fold",
    titleHtml: "SMOTE unggul tipis di AP 95:5, tetapi waktu latihnya <span class=\"hl-warn\">1,96 kali Baseline</span>",
    footTopic: "Pemeringkatan probabilitas & biaya waktu",
    footRef: "Tabel III naskah · Bagian III.B · Rujukan [16], [20]",
    duration: "~45 detik",
    pointerCue: "Tunjuk perbandingan batang durasi latih di kiri (0,3542 vs 0,1804 detik), lalu jelaskan selisih tipis AP 0,9999 vs 0,9998 di tabel kanan.",
    notes: "Tabel III melengkapi evaluasi deteksi dengan Average Precision dan durasi komputasi per fold. Walaupun jumlah kesalahan Baseline dan SMOTE sama-sama 7 di rasio 95 banding 5, nilai AP SMOTE tercatat 0,9999, unggul tipis 0,0001 atas Baseline 0,9998 karena AP menilai kualitas urutan skor probabilitas di seluruh ambang, bukan hanya satu titik potong. Namun keunggulan tipis tersebut dibayar dengan waktu pelatihan hampir dua kali lipat, yakni 0,3542 detik per fold akibat proses pencarian tetangga dan pembuatan sampel sintetis, dibanding 0,1804 detik pada Baseline dan 0,2006 detik pada Class Weighting. Sementara itu, waktu ekstraksi TreeSHAP relatif seragam di kisaran 0,061 hingga 0,074 detik per fold.",
    handoff: "Operan bicara ke Pembicara 4: \"Apakah model dengan kesalahan yang sama ini mengandalkan fitur yang sama? Selanjutnya Adrian akan mengupas temuan TreeSHAP dan stabilitas peringkatnya.\"",
    bodyHtml: `
      <div class="split-asym">
        <div class="card stagger" style="--k:0">
          <div class="tag-row"><span class="num-tag">BIAYA PELATIHAN PER FOLD</span><span class="mono">Termasuk resampling SMOTE</span></div>
          <h3>Perbandingan Waktu Latih &amp; Ekstraksi SHAP</h3>
          <div class="bar-list">
            <div class="bar-item">
              <span>80:20 Base</span>
              <div class="bar-track"><div class="bar-fill slate" style="width:44%"></div></div>
              <span class="mono">0,1898s</span>
            </div>
            <div class="bar-item">
              <strong>80:20 SMOTE</strong>
              <div class="bar-track"><div class="bar-fill warn" style="width:100%"></div></div>
              <span class="mono">0,4313s</span>
            </div>
            <div class="bar-item">
              <span>80:20 Weight</span>
              <div class="bar-track"><div class="bar-fill ochre" style="width:46%"></div></div>
              <span class="mono">0,1986s</span>
            </div>
            <div class="bar-item">
              <span>95:5 Base</span>
              <div class="bar-track"><div class="bar-fill slate" style="width:41.8%"></div></div>
              <span class="mono">0,1804s</span>
            </div>
            <div class="bar-item">
              <strong>95:5 SMOTE</strong>
              <div class="bar-track"><div class="bar-fill warn" style="width:82.1%"></div></div>
              <span class="mono">0,3542s</span>
            </div>
            <div class="bar-item">
              <span>95:5 Weight</span>
              <div class="bar-track"><div class="bar-fill ochre" style="width:46.5%"></div></div>
              <span class="mono">0,2006s</span>
            </div>
          </div>
          <p>Durasi hitung TreeSHAP stabil di seluruh skenario antara <strong>0,0613 s.d. 0,0736 detik/fold</strong>.</p>
        </div>
        <div class="card stagger" style="--k:1">
          <div class="tag-row"><span class="num-tag">TABEL III NASKAH (RINGKASAN)</span><span class="mono">AP &amp; FNR</span></div>
          <h3>Skor Probabilitas vs Ambang Keputusan</h3>
          <div class="table-scroll">
            <table class="data-table" aria-label="Kutipan Tabel III AP, FNR, waktu latih, dan waktu SHAP">
              <thead>
                <tr>
                  <th class="left">Kasus</th>
                  <th>AP</th>
                  <th>FNR</th>
                  <th>Latih (s)</th>
                  <th>SHAP (s)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td class="left">80:20 B / S / W</td><td>1,0000</td><td>0,0018 / <strong class="hl">0,0004</strong> / 0,0020</td><td>0,19 / 0,43 / 0,20</td><td>~0,064</td></tr>
                <tr><td class="left">90:10 B / S / W</td><td>1,0000</td><td>0,0041 / 0,0036 / <strong class="hl">0,0032</strong></td><td>0,20 / 0,36 / 0,20</td><td>~0,067</td></tr>
                <tr class="row-group-start"><td class="left">95:5 Baseline</td><td>0,9998</td><td class="best">0,0066</td><td class="best">0,1804</td><td>0,0736</td></tr>
                <tr><td class="left">95:5 SMOTE</td><td class="best">0,9999</td><td class="best">0,0066</td><td class="low">0,3542</td><td>0,0683</td></tr>
                <tr><td class="left">95:5 Weight</td><td>0,9995</td><td class="low">0,0095</td><td>0,2006</td><td class="best">0,0666</td></tr>
              </tbody>
            </table>
          </div>
          <p>Nilai AP <strong>1,0000</strong> setelah pembulatan empat desimal tetap dapat disertai kesalahan klasifikasi pada satu ambang.</p>
        </div>
      </div>
    `
  },
  {
    id: 16,
    speakerId: "p4",
    section: "STABILITAS SHAP · FITUR GLOBAL",
    titlePlain: "Gambar 4: Top-10 kepentingan fitur global pada rasio 95:5",
    titleHtml: "Dua fitur puncak seragam, tetapi <span class=\"hl-warn\">peringkat ketiga langsung bercabang</span> di 95:5",
    footTopic: "Urutan fitur global rerata |SHAP|",
    footRef: "Gambar 4 naskah · Bagian III.C",
    duration: "~45 detik",
    pointerCue: "Tunjuk baris #1 dan #2 yang sama (Number dan urg_count), lalu sorot baris #3 yang berbeda di masing-masing kolom (Weight, IAT, rst_count).",
    notes: "Terima kasih, Given. Saya Adrian akan mengulas analisis penjelasan TreeSHAP. Gambar 4 menampilkan sepuluh fitur dengan rata-rata nilai absolut SHAP terbesar dari lima fold pada rasio 95 banding 5. Ketiga metode sepakat menempatkan fitur Number di peringkat pertama dan urg_count di peringkat kedua. Namun tepat di peringkat ketiga, ketiganya langsung berpisah jalur: Baseline mengandalkan Weight, SMOTE mengangkat IAT atau waktu jeda antarpaket, sedangkan Class Weighting mengangkat rst_count. Ini membuktikan temuan penting: meskipun Baseline dan SMOTE sama-sama melewatkan 7 serangan, keduanya menyusun prioritas fitur pendukung yang berbeda.",
    handoff: "Sapaan pembuka dari Pembicara 3: \"Terima kasih, Given.\"",
    bodyHtml: `
      <div class="g3">
        <div class="card stagger" style="--k:0">
          <div class="tag-row"><span class="num-tag">PANEL (A) · BASELINE</span><span class="mono">Skala puncak ~1,68</span></div>
          <h3>#3 adalah <span class="code-inline">Weight</span></h3>
          <div class="bar-list">
            <div class="bar-item"><strong class="mono">1. Number</strong><div class="bar-track"><div class="bar-fill slate" style="width:100%"></div></div><span class="mono">~1,68</span></div>
            <div class="bar-item"><strong class="mono">2. urg_count</strong><div class="bar-track"><div class="bar-fill slate" style="width:45%"></div></div><span class="mono">~0,76</span></div>
            <div class="bar-item"><strong class="mono hl">3. Weight</strong><div class="bar-track"><div class="bar-fill" style="width:36%"></div></div><span class="mono">~0,60</span></div>
            <div class="bar-item"><span class="mono">4. Min</span><div class="bar-track"><div class="bar-fill slate" style="width:17%"></div></div><span class="mono">~0,29</span></div>
            <div class="bar-item"><span class="mono">5. fin_count</span><div class="bar-track"><div class="bar-fill slate" style="width:17%"></div></div><span class="mono">~0,29</span></div>
          </div>
          <p class="mono">6-10: IAT, rst_count, Rate, ack_count, HTTP</p>
        </div>
        <div class="card cobalt stagger" style="--k:1">
          <div class="tag-row"><span class="num-tag">PANEL (B) · SMOTE</span><span class="mono">Skala puncak ~3,58</span></div>
          <h3>#3 bergeser ke <span class="code-inline">IAT</span></h3>
          <div class="bar-list">
            <div class="bar-item"><strong class="mono">1. Number</strong><div class="bar-track"><div class="bar-fill" style="width:100%"></div></div><span class="mono">~3,58</span></div>
            <div class="bar-item"><strong class="mono">2. urg_count</strong><div class="bar-track"><div class="bar-fill" style="width:77%"></div></div><span class="mono">~2,77</span></div>
            <div class="bar-item"><strong class="mono hl-warn">3. IAT</strong><div class="bar-track"><div class="bar-fill warn" style="width:28%"></div></div><span class="mono">~1,00</span></div>
            <div class="bar-item"><span class="mono">4. fin_count</span><div class="bar-track"><div class="bar-fill" style="width:21%"></div></div><span class="mono">~0,75</span></div>
            <div class="bar-item"><span class="mono">5. Duration</span><div class="bar-track"><div class="bar-fill" style="width:16%"></div></div><span class="mono">~0,58</span></div>
          </div>
          <p class="mono">6-10: Variance, Weight, rst_count, HTTPS, syn_count</p>
        </div>
        <div class="card warm stagger" style="--k:2">
          <div class="tag-row"><span class="num-tag">PANEL (C) · CLASS WEIGHT</span><span class="mono">Skala puncak ~3,42</span></div>
          <h3>#3 bergeser ke <span class="code-inline">rst_count</span></h3>
          <div class="bar-list">
            <div class="bar-item"><strong class="mono">1. Number</strong><div class="bar-track"><div class="bar-fill ochre" style="width:100%"></div></div><span class="mono">~3,42</span></div>
            <div class="bar-item"><strong class="mono">2. urg_count</strong><div class="bar-track"><div class="bar-fill ochre" style="width:73%"></div></div><span class="mono">~2,50</span></div>
            <div class="bar-item"><strong class="mono hl-warm">3. rst_count</strong><div class="bar-track"><div class="bar-fill warn" style="width:36%"></div></div><span class="mono">~1,24</span></div>
            <div class="bar-item"><span class="mono">4. Duration</span><div class="bar-track"><div class="bar-fill ochre" style="width:18%"></div></div><span class="mono">~0,61</span></div>
            <div class="bar-item"><span class="mono">5. IAT</span><div class="bar-track"><div class="bar-fill ochre" style="width:18%"></div></div><span class="mono">~0,60</span></div>
          </div>
          <p class="mono">6-10: Weight, fin_count, HTTP, Rate, Variance</p>
        </div>
      </div>
      <div class="banner-note stagger" style="--k:3">
        <strong>Catatan skala Gambar 4:</strong> Besaran absolut sumbu horizontal meningkat pada SMOTE (~3,58) dan Class Weighting (~3,42) dibanding Baseline (~1,68) karena perubahan distribusi latih dan pembobotan log-odds pohon.
      </div>
    `
  },
  {
    id: 17,
    speakerId: "p4",
    section: "STABILITAS SHAP · POLA LOKAL",
    titlePlain: "Gambar 5: Distribusi Beeswarm TreeSHAP pada fold kelima rasio 95:5",
    titleHtml: "Nilai <span class=\"hl\">urg_count rendah</span> justru mendorong skor serangan ke arah positif",
    footTopic: "Arah kontribusi lokal per observasi",
    footRef: "Gambar 5 naskah · Bagian III.C · Rujukan [23]",
    duration: "~40 detik",
    pointerCue: "Tunjuk ekor titik biru fitur urg_count yang memanjang ke sisi kanan garis nol pada skema beeswarm di kiri.",
    notes: "Rata-rata nilai absolut pada grafik batang tadi belum memperlihatkan arah dorongan tiap fitur. Karena itu, Gambar 5 memeriksa sebaran lokal beeswarm pada 2.000 sampel uji di fold kelima. Di ketiga metode tampak pola asimetris yang menarik: pada fitur urg_count, kumpulan titik biru yang mewakili nilai fitur rendah justru memanjang jauh ke sisi positif hingga nilai SHAP plus 4, artinya ketiadaan flag urgent memperkuat kecurigaan serangan HTTP Flood pada model. Sebaliknya, nilai fin_count dan HTTP yang tinggi mendorong skor ke kanan. Kami juga mengingatkan bahwa SHAP menjelaskan perilaku internal model, bukan bukti hubungan kausal pada jaringan.",
    handoff: "",
    bodyHtml: `
      <div class="split-asym">
        <div class="card stagger" style="--k:0">
          <div class="tag-row"><span class="num-tag">GAMBAR 5 · POLA BEESWARM FOLD KE-5</span><span class="mono">2.000 observasi uji</span></div>
          <h3>Sebaran Arah Kontribusi terhadap Skor Serangan</h3>
          <svg class="svg-chart" viewBox="0 0 460 195" width="460" height="195" role="img" aria-label="Skema distribusi beeswarm TreeSHAP pada fold kelima: Number terpisah antara negatif dan klaster positif tinggi; urg_count bernilai rendah memanjang kuat ke arah positif; fin_count dan HTTP bernilai tinggi mendorong skor positif.">
            <line x1="185" y1="18" x2="185" y2="165" stroke="var(--border-ctrl)" stroke-width="1.5"/>
            <text x="185" y="13" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">SHAP = 0</text>
            <text x="115" y="184" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">&larr; Dorong ke Normal (-)</text>
            <text x="310" y="184" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">Dorong ke Serangan (+) &rarr;</text>

            <text x="88" y="42" text-anchor="end" fill="var(--ink)" font-size="11" font-family="var(--font-mono)" font-weight="700">Number</text>
            <rect x="112" y="33" width="58" height="12" rx="6" fill="var(--cobalt)" opacity="0.75"/>
            <circle cx="152" cy="39" r="6" fill="var(--vermilion)"/>
            <circle cx="385" cy="39" r="4.5" fill="var(--vermilion)"/>
            <circle cx="398" cy="39" r="4.5" fill="var(--cobalt)"/>
            <circle cx="410" cy="39" r="4.5" fill="var(--vermilion)"/>

            <text x="88" y="78" text-anchor="end" fill="var(--ink)" font-size="11" font-family="var(--font-mono)" font-weight="700">urg_count</text>
            <circle cx="176" cy="74" r="6.5" fill="var(--vermilion)"/>
            <rect x="188" y="69" width="160" height="10" rx="5" fill="var(--cobalt)"/>
            <text x="356" y="78" fill="var(--cobalt)" font-size="9.5" font-weight="700">Nilai rendah (+4)</text>

            <text x="88" y="114" text-anchor="end" fill="var(--ink)" font-size="11" font-family="var(--font-mono)" font-weight="700">fin_count</text>
            <circle cx="181" cy="110" r="6" fill="var(--cobalt)"/>
            <rect x="255" y="105" width="115" height="10" rx="5" fill="var(--vermilion)"/>
            <text x="378" y="114" fill="var(--vermilion)" font-size="9.5" font-weight="700">Nilai tinggi (+)</text>

            <text x="88" y="150" text-anchor="end" fill="var(--ink)" font-size="11" font-family="var(--font-mono)" font-weight="700">rst_count</text>
            <circle cx="179" cy="146" r="6" fill="var(--vermilion)"/>
            <rect x="188" y="141" width="96" height="10" rx="5" fill="var(--cobalt)"/>
          </svg>
        </div>
        <div class="stack-col">
          <div class="card cobalt stagger" style="--k:1">
            <span class="num-tag">INFORMASI DI BALIK RERATA</span>
            <h3>Asimetri Ekor Distribusi</h3>
            <p>Sebagian observasi dengan <span class="code-inline">urg_count</span> rendah memberi dorongan positif besar ke kelas serangan, pola yang tersembunyi bila analis hanya membaca grafik batang rerata <span class="code-inline">|SHAP|</span>.</p>
          </div>
          <div class="card warn stagger" style="--k:2">
            <span class="num-tag">KEHATI-HATIAN INTERPRETASI [23]</span>
            <h3>Bukan Bukti Kausalitas</h3>
            <p>Urutan fitur pada satu fold (misal <span class="code-inline">Min</span> naik ke #3 di Fold 5 Baseline) dapat berbeda dari agregat 5 fold, dan dominasi <span class="code-inline">Number</span> perlu diuji lintas sesi perekaman.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 18,
    speakerId: "p4",
    section: "STABILITAS SHAP · TABEL IV",
    titlePlain: "Tabel IV: Stabilitas peringkat SHAP antar-fold di lima metrik",
    titleHtml: "Pada rasio 90:10, <span class=\"hl-warm\">Class Weighting</span> menyapu bersih <span class=\"hl\">kelima metrik stabilitas</span>",
    footTopic: "Audit konsistensi 10 pasangan fold",
    footRef: "Tabel IV naskah · Bagian III.D · Rujukan [17], [18]",
    duration: "~50 detik",
    pointerCue: "Sorot blok baris 90:10 pada Tabel IV, khususnya perbandingan SMOTE vs Class Weighting pada kolom Spearman dan J10.",
    notes: "Sekarang kita masuk ke temuan inti pada Tabel IV yang merangkum rata-rata 10 pasangan fold. Ingat kembali bahwa pada rasio 90 banding 10 tadi, SMOTE dan Class Weighting memiliki Macro F1 yang persis sama, yakni 99,90 persen. Namun ketika kita uji stabilitas penjelasannya, Class Weighting unggul di kelima metrik sekaligus: Spearman mencapai 0,9262 berbanding 0,8816 pada SMOTE, dan kesamaan sepuluh fitur teratas atau J10 mencapai 0,9273 berbanding 0,6865, selisih lebih dari 24 poin persentase. Bahkan keselarasan kosinus SMOTE di 90 banding 10 anjlok ke 0,7893, sementara Class Weighting stabil di 0,9816.",
    handoff: "",
    bodyHtml: `
      <div class="split-wide-table">
        <div class="table-scroll stagger" style="--k:0">
          <table class="data-table" aria-label="Tabel IV Stabilitas SHAP antar-fold pada 10 pasangan">
            <thead>
              <tr>
                <th class="left">Kasus</th>
                <th>Spearman (&rho;)</th>
                <th>Kendall (&tau;)</th>
                <th>Jaccard J5</th>
                <th>Jaccard J10</th>
                <th>Kosinus</th>
              </tr>
            </thead>
            <tbody>
              <tr><td class="left">50:50 B / S / W</td><td class="best">0,9250</td><td class="best">0,8741</td><td class="best">0,8667</td><td class="best">0,8727</td><td class="best">0,9554</td></tr>
              <tr class="row-group-start"><td class="left">80:20 Baseline</td><td>0,9092</td><td>0,8218</td><td class="best">0,8667</td><td>0,8545</td><td>0,8590</td></tr>
              <tr><td class="left"><strong>80:20 SMOTE</strong></td><td class="best">0,9292</td><td class="best">0,8570</td><td>0,8000</td><td class="best">0,9273</td><td>0,8691</td></tr>
              <tr><td class="left">80:20 Weight</td><td>0,9014</td><td>0,8126</td><td>0,8000</td><td>0,8212</td><td class="best">0,9702</td></tr>
              <tr class="row-group-start"><td class="left">90:10 Baseline</td><td>0,9076</td><td>0,8020</td><td>0,6048</td><td>0,6562</td><td>0,9762</td></tr>
              <tr><td class="left">90:10 SMOTE</td><td class="low">0,8816</td><td class="low">0,7683</td><td class="low">0,5714</td><td>0,6865</td><td class="low">0,7893</td></tr>
              <tr><td class="left"><strong>90:10 Weight</strong></td><td class="best">0,9262</td><td class="best">0,8476</td><td class="best">0,7667</td><td class="best">0,9273</td><td class="best">0,9816</td></tr>
              <tr class="row-group-start"><td class="left">95:5 Baseline</td><td>0,8719</td><td class="best">0,7761</td><td class="low">0,4881</td><td class="best">0,7727</td><td>0,8544</td></tr>
              <tr><td class="left"><strong>95:5 SMOTE</strong></td><td class="best">0,8758</td><td>0,7692</td><td>0,5714</td><td class="low">0,6585</td><td class="best">0,8938</td></tr>
              <tr><td class="left"><strong>95:5 Weight</strong></td><td class="low">0,8423</td><td class="low">0,7379</td><td class="best">0,6286</td><td>0,7629</td><td class="low">0,8269</td></tr>
            </tbody>
          </table>
        </div>
        <div class="stack-col">
          <div class="card warm stagger" style="--k:1">
            <span class="num-tag">PEMBEDA UTAMA DI 90:10</span>
            <h3>Selisih J10 +0,2408 atas SMOTE</h3>
            <p>Meski Macro F1 keduanya sama (99,90%), Class Weighting jauh lebih konsisten menjaga 10 fitur puncak (<strong>0,9273</strong> vs 0,6865) dan urutan keseluruhan (&rho; <strong>0,9262</strong> vs 0,8816).</p>
          </div>
          <div class="card cobalt stagger" style="--k:2">
            <span class="num-tag">KEUNGGULAN SMOTE DI 80:20</span>
            <h3>Selaras dengan Kinerja Deteksi</h3>
            <p>Pada ketimpangan moderat 80:20, SMOTE memimpin Spearman (<strong>0,9292</strong>) dan J10 (<strong>0,9273</strong>), sejalan dengan keunggulan recall-nya.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 19,
    speakerId: "p4",
    section: "STABILITAS SHAP · CAKUPAN FITUR",
    titlePlain: "Gambar 6: Selisih stabilitas terhadap Baseline dan paradoks cakupan di 95:5",
    titleHtml: "Di rasio 95:5, pemenang stabilitas <span class=\"hl\">bergantung pada cakupan fitur</span> yang dinilai",
    footTopic: "Lima fitur puncak vs seluruh peringkat",
    footRef: "Gambar 6 naskah · Bagian III.D",
    duration: "~45 detik",
    pointerCue: "Tunjuk lonjakan J10 Class Weighting (+0,2711) di kiri, lalu tunjuk tiga pemenang berbeda pada cakupan J5, J10, dan Spearman di kanan.",
    notes: "Gambar 6 menghitung selisih stabilitas tiap metode terhadap Baseline pada rasio yang sama. Pada 90 banding 10, pembobotan kelas mendongkrak J10 sebesar plus 0,2711 di atas Baseline, sedangkan SMOTE justru menurunkan kesamaan kosinus sebesar 0,1869. Ketika ketimpangan makin ekstrem di 95 banding 5, muncul fenomena menarik yang kami sebut ketergantungan cakupan: tidak ada pemenang tunggal. Jika analis hanya memantau lima fitur teratas atau J5, Class Weighting paling stabil di 0,6286. Jika cakupannya sepuluh fitur teratas atau J10, Baseline memimpin di 0,7727. Namun jika seluruh 35 urutan fitur dihitung lewat Spearman, SMOTE menjadi yang tertinggi di 0,8758.",
    handoff: "",
    bodyHtml: `
      <div class="g2">
        <div class="card stagger" style="--k:0">
          <div class="tag-row"><span class="num-tag">GAMBAR 6 · SELISIH VS BASELINE</span><span class="mono">Skenario 90:10 &amp; 95:5</span></div>
          <h3>Arah Perubahan Tidak Selalu Searah</h3>
          <div class="table-scroll">
            <table class="data-table" aria-label="Selisih metrik stabilitas terhadap Baseline pada rasio 90:10 dan 95:5">
              <thead>
                <tr>
                  <th class="left">Perlakuan vs Base</th>
                  <th>&Delta;&rho;</th>
                  <th>&Delta;J5</th>
                  <th>&Delta;J10</th>
                  <th>&Delta;Kosinus</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="left">90:10 SMOTE</td>
                  <td class="low">-0,0260</td>
                  <td class="low">-0,0334</td>
                  <td class="best">+0,0303</td>
                  <td class="low">-0,1869</td>
                </tr>
                <tr>
                  <td class="left"><strong>90:10 Weight</strong></td>
                  <td class="best">+0,0186</td>
                  <td class="best">+0,1619</td>
                  <td class="best">+0,2711</td>
                  <td class="best">+0,0054</td>
                </tr>
                <tr class="row-group-start">
                  <td class="left">95:5 SMOTE</td>
                  <td class="best">+0,0039</td>
                  <td class="best">+0,0833</td>
                  <td class="low">-0,1142</td>
                  <td class="best">+0,0394</td>
                </tr>
                <tr>
                  <td class="left">95:5 Weight</td>
                  <td class="low">-0,0296</td>
                  <td class="best">+0,1405</td>
                  <td>-0,0098</td>
                  <td class="low">-0,0275</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Himpunan fitur puncak dapat lebih konsisten meskipun besaran vektor relatif antarfitur lebih berfluktuasi.</p>
        </div>
        <div class="stack-col">
          <div class="card warm stagger" style="--k:1">
            <div class="tag-row"><span class="num-tag">CAKUPAN 5 FITUR PUNCAK (J5 · 95:5)</span><span class="mono">Pemenang: Weighting</span></div>
            <h3>Class Weighting Unggul (0,6286)</h3>
            <p>Melampaui SMOTE (0,5714) dan Baseline (0,4881): lima indikator utama serangan paling sering muncul berulang antar-fold.</p>
          </div>
          <div class="card stagger" style="--k:2">
            <div class="tag-row"><span class="num-tag">CAKUPAN 10 FITUR PUNCAK (J10 · 95:5)</span><span class="mono">Pemenang: Baseline</span></div>
            <h3>Baseline Unggul (0,7727)</h3>
            <p>Diikuti rapat oleh Class Weighting (0,7629), sementara SMOTE tertinggal di 0,6585 akibat pergantian fitur urutan menengah.</p>
          </div>
          <div class="card cobalt stagger" style="--k:3">
            <div class="tag-row"><span class="num-tag">URUTAN PENUH 35 FITUR (&rho; · 95:5)</span><span class="mono">Pemenang: SMOTE</span></div>
            <h3>SMOTE Unggul Tipis (0,8758)</h3>
            <p>Unggul tipis atas Baseline (0,8719), sedangkan Class Weighting terendah (0,8423) karena fluktuasi fitur ekor berperingkat rendah.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 20,
    speakerId: "p4",
    section: "STABILITAS SHAP · SINTESIS & ACUAN",
    titlePlain: "Gambar 7: Peta Macro F1 vs Spearman serta pergeseran terhadap acuan 50:50",
    titleHtml: "Titik dengan <span class=\"hl\">Macro F1 identik</span> terpisah jelas pada <span class=\"hl-warm\">sumbu stabilitas</span>",
    footTopic: "Peta gabungan deteksi-stabilitas & pergeseran acuan",
    footRef: "Gambar 7 naskah · Bagian III.D",
    duration: "~45 detik",
    pointerCue: "Tunjuk dua titik 90:10 yang sejajar vertikal pada grafik pencar kiri, lalu tunjuk angka kecocokan 9/10 fitur acuan pada kartu kanan.",
    notes: "Sebagai penutup bagian SHAP, Gambar 7 memetakan Macro F1 di sumbu mendatar dan korelasi Spearman antar-fold di sumbu tegak untuk ke-12 kombinasi. Perhatikan garis vertikal di Macro F1 99,90 persen pada skenario 90 banding 10: titik Class Weighting berada jauh di atas titik SMOTE. Selain stabilitas internal antar-fold, kami juga mengukur seberapa jauh urutan fitur bergeser dari acuan model seimbang 50 banding 50. Pada rasio 95 banding 5, Class Weighting kembali paling dekat ke acuan seimbang dengan Spearman 0,9286 dan mempertahankan 9 dari 10 fitur utama acuan, sama seperti Baseline, sedangkan SMOTE hanya mempertahankan 7 dari 10 fitur acuan.",
    handoff: "Operan bicara ke Pembicara 5: \"Selanjutnya Demas akan memaparkan eksperimen reduksi fitur, implikasi praktis pemilihan model, serta kesimpulan akhir kami.\"",
    bodyHtml: `
      <div class="split-asym">
        <div class="card stagger" style="--k:0">
          <div class="tag-row"><span class="num-tag">GAMBAR 7 · MACRO F1 VS SPEARMAN (&rho;)</span><span class="mono">12 Kombinasi</span></div>
          <svg class="svg-chart" viewBox="0 0 450 215" width="450" height="215" role="img" aria-label="Diagram pencar Macro F1 terhadap Spearman antar-fold: pada Macro F1 0,9990 (rasio 90:10), Class Weighting berada di rho 0,9262 sedangkan SMOTE turun di 0,8816.">
            <line x1="56" y1="24" x2="424" y2="24" stroke="var(--border-soft)" stroke-dasharray="3,3"/>
            <line x1="56" y1="78" x2="424" y2="78" stroke="var(--border-soft)" stroke-dasharray="3,3"/>
            <line x1="56" y1="132" x2="424" y2="132" stroke="var(--border-soft)" stroke-dasharray="3,3"/>
            <line x1="56" y1="180" x2="424" y2="180" stroke="var(--border-ctrl)"/>
            <line x1="56" y1="20" x2="56" y2="180" stroke="var(--border-ctrl)"/>

            <text x="50" y="28" text-anchor="end" fill="var(--ink-muted)" font-size="9.5">0,94</text>
            <text x="50" y="82" text-anchor="end" fill="var(--ink-muted)" font-size="9.5">0,90</text>
            <text x="50" y="136" text-anchor="end" fill="var(--ink-muted)" font-size="9.5">0,86</text>
            <text x="50" y="183" text-anchor="end" fill="var(--ink-muted)" font-size="9.5">0,83</text>

            <text x="90" y="198" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">0,9970</text>
            <text x="210" y="198" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">0,9985</text>
            <text x="330" y="198" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">0,9995</text>
            <text x="405" y="198" text-anchor="middle" fill="var(--ink-muted)" font-size="9.5">1,0000</text>

            <line x1="270" y1="36" x2="270" y2="112" stroke="var(--ochre)" stroke-width="1.8" stroke-dasharray="4,3"/>

            <circle cx="394" cy="44" r="6.5" fill="var(--ink-muted)"/>
            <text x="382" y="38" text-anchor="end" fill="var(--ink)" font-size="9.5" font-weight="700">50:50 (B,S,W)</text>

            <circle cx="380" cy="38" r="5.5" fill="var(--cobalt)"/>
            <text x="376" y="58" text-anchor="end" fill="var(--cobalt)" font-size="9" font-weight="700">80:20 S</text>
            <circle cx="320" cy="66" r="5" fill="var(--ink-muted)"/>
            <circle cx="308" cy="76" r="5" fill="var(--ochre)"/>

            <circle cx="270" cy="42" r="6" fill="var(--ochre)"/>
            <text x="262" y="36" text-anchor="end" fill="var(--ochre)" font-size="9.5" font-weight="700">90:10 W (0,9262)</text>
            <circle cx="270" cy="104" r="6" fill="var(--cobalt)"/>
            <text x="262" y="118" text-anchor="end" fill="var(--cobalt)" font-size="9.5" font-weight="700">90:10 S (0,8816)</text>
            <circle cx="258" cy="68" r="5" fill="var(--ink-muted)"/>

            <circle cx="186" cy="111" r="5.5" fill="var(--cobalt)"/>
            <circle cx="186" cy="119" r="5" fill="var(--ink-muted)"/>
            <text x="196" y="117" fill="var(--ink)" font-size="9" font-weight="600">95:5 B &amp; S</text>
            <circle cx="104" cy="160" r="5.5" fill="var(--vermilion)"/>
            <text x="114" y="163" fill="var(--vermilion)" font-size="9" font-weight="700">95:5 W (0,8423)</text>
          </svg>
        </div>
        <div class="stack-col">
          <div class="card warm stagger" style="--k:1">
            <span class="num-tag">PERGESERAN DARI ACUAN 50:50 (PADA 95:5)</span>
            <h3>Kedekatan dengan Model Seimbang</h3>
            <ul>
              <li><strong>Class Weighting:</strong> Spearman vs acuan tertinggi (<strong>0,9286</strong>), mempertahankan <strong>9/10 fitur</strong> utama (Jaccard 0,8182).</li>
              <li><strong>Baseline:</strong> Spearman vs acuan 0,8620, tetap mempertahankan <strong>9/10 fitur</strong> utama (Jaccard 0,8182).</li>
              <li><strong>SMOTE:</strong> Spearman vs acuan 0,8872, hanya mempertahankan <strong>7/10 fitur</strong> utama (Jaccard <strong>0,5385</strong>).</li>
            </ul>
          </div>
          <div class="banner-note stagger" style="--k:2">
            Kedekatan rata-rata 5 fold dengan acuan seimbang (Class Weighting 95:5) dapat berjalan beriringan dengan variasi urutan antar-fold yang lebih lebar (&rho; = 0,8423).
          </div>
        </div>
      </div>
    `
  },
  {
    id: 21,
    speakerId: "p5",
    section: "EKSPERIMEN TAMBAHAN",
    titlePlain: "Reduksi 35 ke 10 fitur dengan skor gabungan ANOVA dan SHAP pada rasio 95:5",
    titleHtml: "Seleksi 10 fitur <span class=\"hl\">ANOVA + SHAP</span> justru menaikkan recall <span class=\"hl-warm\">Class Weighting</span>",
    footTopic: "Uji reduksi dimensi bebas bocor data",
    footRef: "Bagian II.H & III.E naskah · Rujukan [11], [19], [24], [25]",
    duration: "~45 detik",
    pointerCue: "Tunjuk rumus bobot 0,4 ANOVA + 0,6 SHAP di atas, lalu bandingkan arah panah perubahan recall pada ketiga kartu metode.",
    notes: "Terima kasih, Adrian. Saya Demas akan menyampaikan bagian terakhir. Pada skenario tersulit 95 banding 5, kami menjalankan eksperimen tambahan menggunakan pembagian holdout terpisah 80 banding 20 untuk menguji apakah pemangkasan dari 35 menjadi 10 fitur mampu menjaga kinerja deteksi. Mengadaptasi formula Nugraha dkk., skor ANOVA dan skor SHAP absolut dinormalisasi secara terpisah pada data latih lalu digabung dengan bobot 0,4 ANOVA ditambah 0,6 SHAP. Hasilnya menunjukkan arah yang kontras: recall Baseline dan SMOTE masing-masing turun sekitar 0,95 poin persentase, sementara recall Class Weighting justru naik dari 98,10 persen menjadi 98,58 persen. Meski begitu, karena pengujian ini baru memakai satu pembagian holdout, kami tidak mengklaim 10 fitur selalu dapat menggantikan 35 fitur secara umum.",
    handoff: "Sapaan pembuka dari Pembicara 4: \"Terima kasih, Adrian.\"",
    bodyHtml: `
      <div class="banner-note cobalt stagger" style="--k:0">
        <strong>Protokol Seleksi Fitur Holdout 95:5 (test_size = 0,2 · seed = 42):</strong> Skor dihitung murni pada data latih dengan rumus <span class="code-inline">Sj = 0,4 * ANOVA_norm + 0,6 * SHAP_norm</span> [11], [19], lalu 10 fitur tertinggi dipakai melatih ulang XGBoost.
      </div>
      <div class="g3">
        <div class="card stagger" style="--k:1">
          <div class="tag-row"><span class="num-tag">BASELINE · 35 &rarr; 10 FITUR</span><span class="mono">Recall Turun</span></div>
          <div class="metric-big">99,05% &rarr; 98,10%</div>
          <p>Macro F1 bergerak dari <strong>0,9975</strong> menjadi <strong>0,9950</strong>. Tiga fitur puncak gabungan: <span class="code-inline">Number</span>, <span class="code-inline">HTTP</span>, <span class="code-inline">urg_count</span>.</p>
        </div>
        <div class="card cobalt stagger" style="--k:2">
          <div class="tag-row"><span class="num-tag">SMOTE · 35 &rarr; 10 FITUR</span><span class="mono">Recall Turun</span></div>
          <div class="metric-big">100,0% &rarr; 99,05%</div>
          <p>Macro F1 bergerak dari <strong>1,0000</strong> menjadi <strong>0,9975</strong>, tetap tertinggi di holdout ini (<span class="code-inline">Number</span>, <span class="code-inline">urg_count</span>, <span class="code-inline">HTTP</span>).</p>
        </div>
        <div class="card warm stagger" style="--k:3">
          <div class="tag-row"><span class="num-tag">CLASS WEIGHT · 35 &rarr; 10 FITUR</span><span class="mono">Recall Naik +0,48%</span></div>
          <div class="metric-big">98,10% &rarr; 98,58%</div>
          <p>Macro F1 meningkat dari <strong>0,9950</strong> menjadi <strong>0,9962</strong> setelah pembuangan 25 fitur berperingkat rendah.</p>
        </div>
      </div>
      <div class="banner-note stagger" style="--k:4">
        <strong>Batas tafsir:</strong> Eksperimen tambahan memakai satu holdout terpisah (bukan 5-fold CV) sehingga berfungsi sebagai uji eksploratif ketahanan dimensi, bukan pengganti kesimpulan eksperimen utama.
      </div>
    `
  },
  {
    id: 22,
    speakerId: "p5",
    section: "IMPLIKASI PRAKTIS",
    titlePlain: "Panduan pemilihan strategi bagi analis IDS berdasarkan rasio dan prioritas",
    titleHtml: "Pemilihan metode ditentukan oleh <span class=\"hl\">biaya salah deteksi</span> dan <span class=\"hl-warm\">kebutuhan audit fitur</span>",
    footTopic: "Sintesis keputusan operasional",
    footRef: "Bagian III.A-III.E naskah · Rujukan [6], [7], [26]",
    duration: "~45 detik",
    pointerCue: "Bacakan tiga baris rekomendasi skenario dari atas ke bawah: ketimpangan moderat 80:20, tinggi 90:10, dan ekstrem 95:5.",
    notes: "Apa arti seluruh angka ini bagi praktisi atau analis SOC yang hendak memilih strategi pelatihan IDS? Kami merangkumnya dalam matriks keputusan berbasis bukti eksperimen. Pertama, pada ketimpangan moderat 80 banding 20, SMOTE layak dipilih karena memberi recall tertinggi sekaligus stabilitas peringkat Spearman terbaik. Kedua, pada ketimpangan 90 banding 10 di mana Macro F1 SMOTE dan Class Weighting berimpit, Class Weighting jauh lebih unggul karena memberi recall tertinggi, waktu latih lebih cepat, dan stabilitas penjelasan tertinggi di kelima metrik. Ketiga, pada ketimpangan ekstrem 95 banding 5, Baseline justru paling efisien karena menyamai ketepatan SMOTE tanpa tambahan waktu latih dua kali lipat, kecuali analis secara khusus membutuhkan konsistensi 5 fitur puncak pada Class Weighting.",
    handoff: "",
    bodyHtml: `
      <div class="compare-head stagger" style="--k:0">
        <div class="card subtle"><strong>Kondisi &amp; Prioritas Deteksi</strong></div>
        <div class="compare-axis">SKENARIO</div>
        <div class="card subtle"><strong>Pertimbangan Stabilitas SHAP &amp; Waktu</strong></div>
      </div>
      <div class="compare-row stagger" style="--k:1">
        <div class="card cobalt">
          <h3>Pilih SMOTE: Recall 99,96% &amp; FNR 0,04%</h3>
          <p>Menangkap serangan lebih banyak dibanding Baseline (99,82%) dan Weighting (99,80%) dengan presisi tetap 99,98%.</p>
        </div>
        <div class="compare-axis">80 : 20</div>
        <div class="card">
          <h3>Stabilitas Urutan Tertinggi (&rho; = 0,9292)</h3>
          <p>Konsistensi J10 mencapai 0,9273; kompensasinya durasi latih naik menjadi 0,4313 detik/fold.</p>
        </div>
      </div>
      <div class="compare-row stagger" style="--k:2">
        <div class="card warm">
          <h3>Pilih Class Weighting saat F1-M Seri (99,90%)</h3>
          <p>Recall tertinggi (99,68%) dengan kompromi tipis pada presisi (99,95%); durasi latih tetap ringan (0,2004 detik).</p>
        </div>
        <div class="compare-axis">90 : 10</div>
        <div class="card warm">
          <h3>Sapu Bersih 5 Metrik Stabilitas</h3>
          <p>Unggul telak atas SMOTE pada J10 (+0,2408) dan Kosinus (0,9816 vs 0,7893), memudahkan audit fitur lintas sampel.</p>
        </div>
      </div>
      <div class="compare-row stagger" style="--k:3">
        <div class="card">
          <h3>Pilih Baseline untuk Efisiensi (7 FN, 0 FP)</h3>
          <p>Menyamai hasil konfusi SMOTE dalam separuh waktu latih (0,1804 vs 0,3542 detik) dan menjaga 9/10 fitur acuan.</p>
        </div>
        <div class="compare-axis">95 : 5</div>
        <div class="card subtle">
          <h3>Trade-off Fokus 5 Fitur Utama</h3>
          <p>Class Weighting hanya dipilih bila konsistensi 5 fitur puncak (J5 = 0,6286) lebih diutamakan dibanding tambahan 3 FN dan 1 FP.</p>
        </div>
      </div>
    `
  },
  {
    id: 23,
    speakerId: "p5",
    section: "ANCAMAN VALIDITAS",
    titlePlain: "Empat keterbatasan metodologis dan ancaman validitas yang dicatat transparan",
    titleHtml: "Empat <span class=\"hl-warn\">batasan validitas</span> agar temuan tidak digeneralisasi melampaui bukti",
    footTopic: "Transparansi metodologi",
    footRef: "Bagian II.I & III.F naskah · Rujukan [14], [26]",
    duration: "~45 detik",
    pointerCue: "Tunjuk keempat kartu batasan secara ringkas untuk menunjukkan ketelitian audit metodologi kelompok.",
    notes: "Dalam metodologi penelitian yang jujur, kami mencatat empat batasan validitas secara eksplisit. Pertama, cakupan data baru menguji klasifikasi biner trafik normal terhadap DDoS-HTTP Flood dengan satu seed dasar serta pemisahan acak, sehingga belum menguji generalisasi lintas waktu perekaman atau perangkat IoT berbeda. Kedua, pembentukan skenario sebelum validasi silang membuat ukuran sampel dan prevalensi serangan di data uji ikut berubah lintas rasio. Ketiga, penyaringan sembilan fitur konstan dilakukan sebelum pembagian fold dan ketiadaan scaling dapat memengaruhi jarak tetangga SMOTE. Keempat, pada sepuluh pasangan fold, setiap fold muncul empat kali sehingga angka korelasi bersifat deskriptif, bukan sepuluh pengamatan statistik yang saling bebas.",
    handoff: "",
    bodyHtml: `
      <div class="g4">
        <div class="card warn stagger" style="--k:0">
          <span class="num-tag">BATASAN 01</span>
          <h3>Satu Jenis Serangan &amp; Pemisahan Acak</h3>
          <p>Hasil hanya berlaku pada subset DDoS-HTTP Flood CICIoT2023 dengan satu konfigurasi seed dasar (<span class="code-inline">seed=42</span>); belum menguji generalisasi lintas sesi jaringan atau latensi inferensi perangkat edge IoT [14], [26].</p>
        </div>
        <div class="card stagger" style="--k:1">
          <span class="num-tag">BATASAN 02</span>
          <h3>Perubahan Ukuran &amp; Prevalensi Uji</h3>
          <p>Undersampling pra-CV menurunkan jumlah contoh serangan dari 20.000 ke 1.053 sekaligus mengubah prevalensi fold uji, sehingga selisih AP antar-rasio tidak berasal murni dari metode latih.</p>
        </div>
        <div class="card stagger" style="--k:2">
          <span class="num-tag">BATASAN 03</span>
          <h3>Saring Konstan Pra-CV &amp; Tanpa Scaling</h3>
          <p>Penghapusan 9 fitur konstan dilakukan pada subset penuh sebelum CV, dan fitur numerik berentang besar tanpa penskalaan dapat mendominasi pemilihan tetangga terdekat SMOTE.</p>
        </div>
        <div class="card warn stagger" style="--k:3">
          <span class="num-tag">BATASAN 04</span>
          <h3>Pasangan Fold Tidak Saling Bebas</h3>
          <p>Tiap fold hadir di 4 dari 10 pasangan dan sampel uji SHAP berganti antar-fold. Selisih stabilitas bersifat deskriptif, serta konsistensi SHAP tidak membuktikan kausalitas fitur.</p>
        </div>
      </div>
    `
  },
  {
    id: 24,
    speakerId: "p5",
    section: "KESIMPULAN & SARAN",
    titlePlain: "Kesimpulan utama dan tiga agenda penelitian lanjutan",
    titleHtml: "Kemiripan skor deteksi <span class=\"hl-warn\">tidak menjamin</span> kestabilan penjelasan model yang setara",
    footTopic: "Sintesis akhir & riset lanjutan",
    footRef: "Bagian IV (Conclusion) naskah",
    duration: "~45 detik",
    pointerCue: "Bacakan tiga poin kesimpulan empiris di kartu gelap kiri, lalu arahkan ke tiga rancangan perbaikan untuk riset lanjutan di kanan.",
    notes: "Sebagai kesimpulan utama: pertama, penyusutan serangan dari 50 persen ke 5 persen menurunkan recall Baseline dari 99,98 menjadi 99,34 persen yang tertutupi oleh tingginya akurasi. Kedua, strategi dengan kinerja deteksi kembar terbukti dapat memiliki stabilitas penjelasan yang berbeda nyata, terlihat jelas pada rasio 90 banding 10 di mana Class Weighting mencapai Spearman 0,9262 dibanding SMOTE 0,8816 pada Macro F1 yang sama-sama 99,90 persen. Ketiga, pada rasio ekstrem 95 banding 5, peringkat stabilitas bergantung pada apakah analis meninjau 5 fitur puncak atau seluruh 35 fitur. Untuk penelitian selanjutnya, kami merekomendasikan perluasan ke jenis serangan IoT lain, penggunaan multi-seed, serta penguncian satu data uji dan sampel evaluasi SHAP eksternal yang tetap saat rasio data latih divariasikan.",
    handoff: "",
    bodyHtml: `
      <div class="g2">
        <div class="card ink-invert stagger" style="--k:0">
          <span class="num-tag">TIGA KESIMPULAN EMPIRIS</span>
          <h3>Temuan Utama Penelitian</h3>
          <ul>
            <li><strong>Pergeseran keunggulan deteksi:</strong> SMOTE mencatat recall tertinggi di 80:20 (99,96%), Class Weighting di 90:10 (99,68%), sedangkan di 95:5 Baseline dan SMOTE berimpit (masing-masing 7 serangan lolos, 0 alarm palsu).</li>
            <li><strong>Stabilitas membedakan skor kembar:</strong> Pada 90:10 (Macro F1 sama-sama 99,90%), Class Weighting unggul di seluruh ukuran stabilitas (&rho; = 0,9262 vs 0,8816; J10 = 0,9273 vs 0,6865).</li>
            <li><strong>Ketergantungan cakupan di 95:5:</strong> Class Weighting unggul pada konsistensi 5 fitur utama (J5 = 0,6286), Baseline pada 10 fitur (J10 = 0,7727), dan SMOTE pada urutan penuh (&rho; = 0,8758).</li>
          </ul>
        </div>
        <div class="stack-col">
          <div class="card cobalt stagger" style="--k:1">
            <span class="num-tag">AGENDA LANJUTAN 01</span>
            <h3>Kunci Data Uji &amp; Sampel Evaluasi SHAP</h3>
            <p>Variasikan rasio ketimpangan hanya pada himpunan latih sambil mempertahankan satu data uji dan satu himpunan observasi SHAP eksternal yang identik untuk memisahkan variasi model dari variasi sampel.</p>
          </div>
          <div class="card stagger" style="--k:2">
            <span class="num-tag">AGENDA LANJUTAN 02</span>
            <h3>Multi-Serangan, Multi-Seed &amp; Pipeline Dalam-Fold</h3>
            <p>Uji jenis serangan CICIoT2023 lainnya (selain HTTP Flood) dengan pengulangan beberapa seed independen, prapemrosesan penuh di dalam fold latih, serta uji efek penskalaan pada SMOTE.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 25,
    isCover: true,
    speakerId: "p5",
    section: "PENUTUP",
    titlePlain: "Terima kasih dan sesi tanya jawab",
    titleHtml: "Terima kasih · <span class=\"hl-cover\">Sesi Diskusi</span> &amp; <span class=\"hl-cover-warm\">Tanya Jawab</span>",
    footTopic: "Penutup presentasi",
    footRef: "Informatika FIK UPN \"Veteran\" Jakarta · 2026",
    duration: "~25 detik",
    pointerCue: "Persilakan dosen penguji dan rekan-rekan mengajukan pertanyaan; gunakan tombol pintas tabel bila ada pertanyaan terkait angka detail.",
    notes: "Sekian pemaparan hasil penelitian dari kelompok kami mengenai evaluasi SMOTE dan Class Weighting terhadap kinerja deteksi XGBoost serta stabilitas penjelasan TreeSHAP. Di layar juga tersedia tombol pintas menuju Tabel II, matriks konfusi Gambar 3, dan Tabel IV apabila Bapak Dosen atau rekan-rekan ingin meninjau angka tertentu selama sesi diskusi. Terima kasih, waktu dan tempat kami kembalikan untuk sesi tanya jawab.",
    handoff: "",
    bodyHtml: `
      <div class="cover-grid">
        <div class="stagger" style="--k:0">
          <p class="cover-meta">DISKUSI &amp; VERIFIKASI DATA EKSPERIMEN</p>
          <h2 class="cover-title">Terima kasih atas perhatian Bapak Dosen &amp; rekan-rekan</h2>
          <p class="cover-sub">Seluruh kode eksperimen, pemeriksaan prapemrosesan 40.000 observasi, serta keluaran kelima fold tersimpan secara reproduktibel pada notebook <span class="mono">XAI_IDS_SMOTE_ClassWeight_SHAP.ipynb</span> dengan atribusi dataset kepada Canadian Institute for Cybersecurity (CICIoT2023) dan repositori XAI-IDS.</p>
          <div class="cover-facts" role="group" aria-label="Pintas rujukan data saat tanya jawab">
            <button type="button" class="jump-btn" data-goto="9">Buka Tabel I (Rasio Data)</button>
            <button type="button" class="jump-btn" data-goto="12">Buka Tabel II (Deteksi)</button>
            <button type="button" class="jump-btn" data-goto="14">Buka Gambar 3 (Konfusi 95:5)</button>
            <button type="button" class="jump-btn" data-goto="18">Buka Tabel IV (Stabilitas SHAP)</button>
          </div>
        </div>
        <div class="cover-art stagger" style="--k:1">
          <div class="stack-col">
            <div class="fact-chip"><strong>Dataset:</strong> CICIoT2023 (Neto dkk., 2023) · Subset DLTeamTUC/XAI-IDS (Nugraha dkk., 2025)</div>
            <div class="fact-chip"><strong>Model &amp; Penjelasan:</strong> XGBClassifier (Chen &amp; Guestrin) + TreeExplainer (Lundberg dkk.)</div>
            <div class="fact-chip"><strong>Korespondensi:</strong> Dr. Indra Permana Solihin (<span class="mono">indrapermana@upnvj.ac.id</span>)</div>
            <div class="fact-chip"><strong>Daftar Pustaka:</strong> 26 artikel jurnal ilmiah internasional bereputasi (2002-2026)</div>
          </div>
        </div>
      </div>
      <div class="team-strip stagger" style="--k:2" role="group" aria-label="Ringkasan peran kelima pembicara">
        <button type="button" class="team-card" data-goto="1">
          <span class="team-role">Pendahuluan · 01-05</span>
          <span class="team-name">Naura Shakyna Dhida</span>
          <span class="team-nim">2510511035</span>
        </button>
        <button type="button" class="team-card" data-goto="6">
          <span class="team-role">Metodologi · 06-10</span>
          <span class="team-name">Sardenggan S. G. Munte</span>
          <span class="team-nim">2510511039</span>
        </button>
        <button type="button" class="team-card" data-goto="11">
          <span class="team-role">Kinerja Deteksi · 11-15</span>
          <span class="team-name">Given Elyada Bani</span>
          <span class="team-nim">2510511046</span>
        </button>
        <button type="button" class="team-card" data-goto="16">
          <span class="team-role">Stabilitas SHAP · 16-20</span>
          <span class="team-name">Adrian Bagas Wicaksono</span>
          <span class="team-nim">2510511062</span>
        </button>
        <button type="button" class="team-card" data-goto="21">
          <span class="team-role">Reduksi &amp; Sintesis · 21-25</span>
          <span class="team-name">Demas Maheza Ramadhan</span>
          <span class="team-nim">2510511063</span>
        </button>
        <a class="team-card advisor" href="mailto:indrapermana@upnvj.ac.id">
          <span class="team-role">Corresponding Author</span>
          <span class="team-name">Dr. Indra Permana Solihin</span>
          <span class="team-nim">indrapermana@upnvj.ac.id</span>
        </a>
      </div>
    `
  }
];
