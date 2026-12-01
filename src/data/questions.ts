import type { QuizQuestion } from "./types";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // =========================================================
  // BAB 1: TEKNIK SAMPLING (Soal 1 - 6)
  // =========================================================
  {
    id: 1,
    moduleSlug: "teknik-sampling",
    moduleName: "Teknik Sampling",
    difficulty: "mudah",
    type: "konsep",
    question:
      "Seorang peneliti Sistem Informasi ingin mengevaluasi kepuasan mahasiswa UB terhadap portal SIAKAD. Karena kondisi tiap fakultas heterogen tetapi mahasiswa di dalam masing-masing fakultas memiliki pola penggunaan yang mirip, ia mengelompokkan populasi berdasarkan fakultas lalu mengambil sampel secara acak dari SETIAP fakultas secara proporsional. Teknik yang digunakan adalah...",
    options: [
      { label: "A", text: "Cluster Random Sampling" },
      { label: "B", text: "Stratified Random Sampling" },
      { label: "C", text: "Systematic Random Sampling" },
      { label: "D", text: "Quota Sampling" },
      { label: "E", text: "Convenience Sampling" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Stratified Random Sampling mengambil sampel acak dari SETIAP strata (fakultas) secara proporsional.",
    explanationSteps: [
      {
        title: "Identifikasi kata kunci",
        detail:
          "Populasi dibagi menjadi beberapa kelompok/strata (fakultas) dan diambil sampel acak dari SETIAP strata secara proporsional.",
      },
      {
        title: "Bedakan dengan Cluster & Quota",
        detail:
          "Cluster hanya memilih beberapa kelompok lalu mengambil semua anggotanya. Quota tidak menggunakan pengacakan. Jadi jawaban tepat adalah Stratified Random Sampling.",
      },
    ],
    quickTip: "Kata kunci 'ambil perwakilan acak dari SETIAP kelompok/lapisan' = Stratified.",
  },
  {
    id: 2,
    moduleSlug: "teknik-sampling",
    moduleName: "Teknik Sampling",
    difficulty: "mudah",
    type: "konsep",
    question:
      "Manakah di bawah ini yang termasuk teknik Non-Probability Sampling dan paling tepat digunakan ketika meneliti komunitas pengguna yang sulit ditemukan (misalnya pelaku peretasan etis / bug bounty hunter) melalui referensi responden awal?",
    options: [
      { label: "A", text: "Simple Random Sampling" },
      { label: "B", text: "Cluster Sampling" },
      { label: "C", text: "Snowball Sampling" },
      { label: "D", text: "Systematic Sampling" },
      { label: "E", text: "Stratified Sampling" },
    ],
    correctIndex: 2,
    explanationSummary:
      "Snowball Sampling menggunakan teknik rujukan berantai dari responden awal ke responden berikutnya untuk populasi tersembunyi/sulit dijangkau.",
    explanationSteps: [
      {
        title: "Cek kategori teknik",
        detail:
          "Simple Random, Cluster, Systematic, dan Stratified adalah Probability Sampling. Satu-satunya Non-Probability pada opsi adalah Snowball Sampling.",
      },
      {
        title: "Kesesuaian kasus",
        detail:
          "Snowball Sampling bekerja seperti bola salju yang membesar melalui rekomendasi responden awal.",
      },
    ],
    quickTip: "Populasi langka/sulit diakses + lewat referensi teman = Snowball Sampling.",
  },
  {
    id: 3,
    moduleSlug: "teknik-sampling",
    moduleName: "Teknik Sampling",
    difficulty: "mudah",
    type: "hitungan",
    question:
      "Populasi pengguna aktif sistem informasi akademik di sebuah kampus berjumlah N = 800 mahasiswa. Jika peneliti menetapkan batas toleransi kesalahan (margin of error) sebesar e = 5%, berapakah jumlah sampel minimal menggunakan rumus Slovin?",
    questionTex: "n = \\frac{N}{1 + N e^2}",
    options: [
      { label: "A", text: "200 mahasiswa" },
      { label: "B", text: "267 mahasiswa" },
      { label: "C", text: "320 mahasiswa" },
      { label: "D", text: "384 mahasiswa" },
      { label: "E", text: "400 mahasiswa" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Dengan N = 800 dan e = 0,05, rumus Slovin menghasilkan 266,67 yang dibulatkan ke atas menjadi 267 mahasiswa.",
    explanationSteps: [
      {
        title: "Ubah persen ke desimal",
        detail: "e = 5% = 0,05 sehingga e² = 0,0025.",
      },
      {
        title: "Hitung rumus Slovin",
        detail: "Substitusi N = 800 dan e² = 0,0025.",
        tex: "n = \\frac{800}{1 + 800(0{,}0025)} = \\frac{800}{1 + 2} = \\frac{800}{3} = 266{,}67 \\approx 267",
      },
    ],
    quickTip: "Ingat: N×e² untuk e = 5% adalah N × 0,0025 = N / 400. Jadi 800/400 = 2 -> 800 / (1+2) = 267.",
  },
  {
    id: 4,
    moduleSlug: "teknik-sampling",
    moduleName: "Teknik Sampling",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Fakultas Ilmu Komputer memiliki 500 mahasiswa yang terdiri dari Prodi Sistem Informasi (200), Teknik Informatika (150), dan Pendidikan TI (150). Jika akan diambil 60 sampel secara Stratified Proporsional, berapa jumlah sampel dari Prodi Sistem Informasi?",
    options: [
      { label: "A", text: "18 mahasiswa" },
      { label: "B", text: "20 mahasiswa" },
      { label: "C", text: "24 mahasiswa" },
      { label: "D", text: "25 mahasiswa" },
      { label: "E", text: "30 mahasiswa" },
    ],
    correctIndex: 2,
    explanationSummary:
      "Alokasi proporsional Prodi SI adalah (200/500) × 60 = 24 mahasiswa.",
    explanationSteps: [
      {
        title: "Hitung proporsi strata Prodi SI",
        detail: "N_SI = 200 dari total N = 500.",
        tex: "n_{\\text{SI}} = \\frac{N_{\\text{SI}}}{N} \\times n = \\frac{200}{500} \\times 60 = 0{,}4 \\times 60 = 24",
      },
    ],
    quickTip: "200/500 = 2/5 = 40%. 40% dari 60 adalah 24.",
  },
  {
    id: 5,
    moduleSlug: "teknik-sampling",
    moduleName: "Teknik Sampling",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Dari 1.200 log transaksi yang terurut dari 1 hingga 1.200, seorang analis ingin menarik 40 sampel menggunakan Systematic Sampling. Jika titik awal acak terpilih pada nomor urut r = 12, berapakah nomor urut sampel ke-5 yang terpilih?",
    options: [
      { label: "A", text: "102" },
      { label: "B", text: "120" },
      { label: "C", text: "132" },
      { label: "D", text: "150" },
      { label: "E", text: "162" },
    ],
    correctIndex: 2,
    explanationSummary:
      "Interval k = 1.200 / 40 = 30. Sampel ke-5 = 12 + (5 - 1) × 30 = 132.",
    explanationSteps: [
      {
        title: "Cari interval pengambilan k",
        detail: "Bagi total populasi N = 1.200 dengan ukuran sampel n = 40.",
        tex: "k = \\frac{1200}{40} = 30",
      },
      {
        title: "Hitung suku ke-5",
        detail: "Sampel ke-1 = 12, ke-2 = 42, ke-3 = 72, ke-4 = 102, ke-5 = 132.",
        tex: "U_5 = 12 + (5 - 1) \\times 30 = 12 + 120 = 132",
      },
    ],
    quickTip: "Sampel ke-m = r + (m - 1)k, jangan dikali m langsung!",
  },
  {
    id: 6,
    moduleSlug: "teknik-sampling",
    moduleName: "Teknik Sampling",
    difficulty: "sedang",
    type: "konsep",
    question:
      "Perbedaan mendasar antara Sampling Error dan Non-Sampling Error adalah...",
    options: [
      { label: "A", text: "Sampling error terjadi akibat kesalahan input data, sedangkan non-sampling error akibat jumlah sampel terlalu besar" },
      { label: "B", text: "Sampling error muncul karena hanya meneliti sebagian populasi dan dapat diperkecil dengan menambah ukuran sampel, sedangkan non-sampling error berasal dari kesalahan desain kuesioner, pengukuran, atau pencatatan" },
      { label: "C", text: "Sampling error hanya terjadi pada sensus, sedangkan non-sampling error hanya terjadi pada random sampling" },
      { label: "D", text: "Sampling error tidak dapat dihindari bahkan pada sensus 100%, sedangkan non-sampling error nol pada sensus" },
      { label: "E", text: "Keduanya hanya dapat dikurangi dengan memperkecil ukuran sampel n" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Sampling error adalah variasi alami karena mengambil sampel sebagian (bukan sensus), sedangkan non-sampling error berasal dari proses pengumpulan/pengolahan data.",
    explanationSteps: [
      {
        title: "Analisis sifat Sampling Error",
        detail:
          "Sampling error muncul karena statistik sampel ≠ parameter populasi; nilainya mengecil jika n diperbesar (dan menjadi 0 saat sensus).",
      },
      {
        title: "Analisis sifat Non-Sampling Error",
        detail:
          "Non-sampling error (bias pertanyaan, responden bohong, salah ketik) bisa terjadi baik pada sampling maupun sensus.",
      },
    ],
    quickTip: "Sensus punya Sampling Error = 0, tapi tetap bisa punya Non-Sampling Error!",
  },

  // =========================================================
  // BAB 2: PENDUGAAN PARAMETER (Soal 7 - 12)
  // =========================================================
  {
    id: 7,
    moduleSlug: "pendugaan-parameter",
    moduleName: "Pendugaan Parameter",
    difficulty: "mudah",
    type: "konsep",
    question:
      "Sebuah estimator dikatakan sebagai penduga tak bias (unbiased estimator) apabila...",
    options: [
      { label: "A", text: "Memiliki variansi paling besar di antara semua penduga" },
      { label: "B", text: "Nilai harapannya (rata-rata dari semua kemungkinan sampel) sama dengan parameter populasi yang diduga" },
      { label: "C", text: "Nilainya selalu lebih besar daripada parameter populasi" },
      { label: "D", text: "Hanya dihitung dari sampel berukuran kurang dari 30" },
      { label: "E", text: "Margin of error-nya selalu bernilai nol" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Syarat penduga tak bias adalah E(θ̂) = θ, artinya nilai harapan statistik sampel sama dengan parameter populasi.",
    explanationSteps: [
      {
        title: "Tiga sifat estimator baik",
        detail:
          "1) Tak bias: E(θ̂) = θ. 2) Efisien: variansi terkecil. 3) Konsisten: mendekati parameter saat n -> ∞.",
      },
    ],
    quickTip: "Tak bias = tepat sasaran di rata-rata; Efisien = variansi terkecil; Konsisten = n makin besar makin tepat.",
  },
  {
    id: 8,
    moduleSlug: "pendugaan-parameter",
    moduleName: "Pendugaan Parameter",
    difficulty: "sedang",
    type: "konsep",
    question:
      "Jika faktor lain dianggap tetap, apa yang terjadi pada lebar Selang Kepercayaan (Confidence Interval) apabila ukuran sampel n diperbesar dari 36 menjadi 144?",
    options: [
      { label: "A", text: "Lebar interval menjadi dua kali lebih lebar" },
      { label: "B", text: "Lebar interval menyempit menjadi setengahnya (presisi meningkat)" },
      { label: "C", text: "Lebar interval menyempit menjadi seperempatnya" },
      { label: "D", text: "Lebar interval tidak berubah sama sekali" },
      { label: "E", text: "Nilai kritis Z_α/2 ikut berubah menjadi setengahnya" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Karena Margin of Error berbanding terbalik dengan √n, memperbesar n menjadi 4 kali lipat (36 -> 144) membuat √n naik 2 kali lipat sehingga lebar interval menyempit jadi 1/2-nya.",
    explanationSteps: [
      {
        title: "Cek ketergantungan terhadap n",
        detail: "Rumus E = Z_{α/2} · (σ / √n).",
        tex: "\\frac{E_{\\text{baru}}}{E_{\\text{lama}}} = \\frac{\\sqrt{36}}{\\sqrt{144}} = \\frac{6}{12} = \\frac{1}{2}",
      },
    ],
    quickTip: "n dikali 4 -> lebar CI dibagi √4 = 2. Sebaliknya, menaikkan kepercayaan (95% -> 99%) memperlebar CI.",
  },
  {
    id: 9,
    moduleSlug: "pendugaan-parameter",
    moduleName: "Pendugaan Parameter",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Sampel acak 64 mahasiswa memiliki rata-rata skor literasi digital x̄ = 72. Diketahui simpangan baku populasi σ = 16. Tentukan Selang Kepercayaan 95% (Z_{0,025} = 1,96) untuk rata-rata skor literasi digital seluruh mahasiswa!",
    options: [
      { label: "A", text: "68,08 < μ < 75,92" },
      { label: "B", text: "68,71 < μ < 75,29" },
      { label: "C", text: "70,04 < μ < 73,96" },
      { label: "D", text: "66,85 < μ < 77,15" },
      { label: "E", text: "69,00 < μ < 75,00" },
    ],
    correctIndex: 0,
    explanationSummary:
      "SE = 16 / √64 = 2, Margin of Error E = 1,96 × 2 = 3,92, sehingga CI = [72 - 3,92 ; 72 + 3,92] = [68,08 ; 75,92].",
    explanationSteps: [
      {
        title: "Hitung Standard Error (SE)",
        detail: "n = 64, σ = 16 -> SE = 16 / 8 = 2.",
        tex: "SE = \\frac{16}{\\sqrt{64}} = 2",
      },
      {
        title: "Hitung Margin of Error & Interval",
        detail: "Kalikan SE dengan Z_{0,025} = 1,96.",
        tex: "E = 1{,}96 \\times 2 = 3{,}92 \\implies 72 \\pm 3{,}92 = [68{,}08\\ ;\\ 75{,}92]",
      },
    ],
    quickTip: "Selalu cek akar n dulu: √64 = 8, 16/8 = 2, 2 × 1,96 = 3,92.",
  },
  {
    id: 10,
    moduleSlug: "pendugaan-parameter",
    moduleName: "Pendugaan Parameter",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Seorang analis mengambil sampel 25 transaksi dan memperoleh rata-rata waktu proses x̄ = 50 detik dengan simpangan baku sampel s = 10 detik. Jika simpangan baku populasi tidak diketahui dan digunakan tingkat kepercayaan 95% (t_{0,025; 24} = 2,064), selang kepercayaan untuk μ adalah...",
    options: [
      { label: "A", text: "46,080 < μ < 53,920" },
      { label: "B", text: "45,872 < μ < 54,128" },
      { label: "C", text: "47,936 < μ < 52,064" },
      { label: "D", text: "44,840 < μ < 55,160" },
      { label: "E", text: "45,000 < μ < 55,000" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Karena n ≤ 30 dan σ tak diketahui, dipakai t_{0,025;24} = 2,064. E = 2,064 × (10/√25) = 4,128 -> CI = [45,872 ; 54,128].",
    explanationSteps: [
      {
        title: "Pilih distribusi kritis yang tepat",
        detail: "n = 25 (≤ 30) dan σ tidak diketahui -> gunakan Tabel t dengan df = 25 - 1 = 24.",
      },
      {
        title: "Hitung Margin of Error dan batas interval",
        detail: "SE = 10 / √25 = 2.",
        tex: "E = 2{,}064 \\times \\frac{10}{\\sqrt{25}} = 2{,}064 \\times 2 = 4{,}128 \\implies 50 \\pm 4{,}128 = [45{,}872\\ ;\\ 54{,}128]",
      },
    ],
    quickTip: "Jangan tergoda memakai Z = 1,96 (opsi A = 50 ± 3,92 adalah jebakan!) saat n ≤ 30 dan σ tak diketahui.",
  },
  {
    id: 11,
    moduleSlug: "pendugaan-parameter",
    moduleName: "Pendugaan Parameter",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Dari 200 pengunjung website e-commerce, 120 orang menyatakan tampilan checkout mudah dipahami. Tentukan selang kepercayaan 95% (Z = 1,96) untuk proporsi seluruh pengunjung yang merasa checkout mudah dipahami!",
    options: [
      { label: "A", text: "0,552 < p < 0,648" },
      { label: "B", text: "0,514 < p < 0,686" },
      { label: "C", text: "0,532 < p < 0,668" },
      { label: "D", text: "0,565 < p < 0,635" },
      { label: "E", text: "0,500 < p < 0,700" },
    ],
    correctIndex: 2,
    explanationSummary:
      "p̂ = 120/200 = 0,60; SE = √(0,6×0,4/200) = 0,03464; E = 1,96 × 0,03464 ≈ 0,068 -> CI = [0,532 ; 0,668].",
    explanationSteps: [
      {
        title: "Hitung proporsi sampel p̂",
        detail: "p̂ = 120 / 200 = 0,60 dan 1 - p̂ = 0,40.",
      },
      {
        title: "Hitung Standard Error & Margin of Error",
        detail: "Gunakan rumus CI proporsi.",
        tex: "E = 1{,}96\\sqrt{\\frac{0{,}60 \\times 0{,}40}{200}} = 1{,}96\\sqrt{0{,}0012} = 1{,}96(0{,}03464) = 0{,}0679 \\approx 0{,}068",
      },
      {
        title: "Bentuk interval",
        detail: "0,60 ± 0,068 -> [0,532 ; 0,668].",
      },
    ],
    quickTip: "SE proporsi = √(p̂·q̂ / n). Jangan lupa akarkan hasil pembagiannya sebelum dikali 1,96.",
  },
  {
    id: 12,
    moduleSlug: "pendugaan-parameter",
    moduleName: "Pendugaan Parameter",
    difficulty: "hots",
    type: "hitungan",
    question:
      "Seorang peneliti ingin menaksir rata-rata waktu belajar mahasiswa SI dengan tingkat kepercayaan 95% (Z = 1,96) dan margin of error maksimal E = 3 jam. Jika dari studi sebelumnya diketahui σ = 15 jam, berapakah ukuran sampel minimal yang harus diambil?",
    options: [
      { label: "A", text: "68 mahasiswa" },
      { label: "B", text: "96 mahasiswa" },
      { label: "C", text: "97 mahasiswa" },
      { label: "D", text: "100 mahasiswa" },
      { label: "E", text: "120 mahasiswa" },
    ],
    correctIndex: 2,
    explanationSummary:
      "n = (1,96 × 15 / 3)² = (9,8)² = 96,04, yang wajib dibulatkan ke atas menjadi 97 mahasiswa.",
    explanationSteps: [
      {
        title: "Substitusi ke rumus ukuran sampel minimum",
        detail: "Gunakan n = (Z·σ / E)².",
        tex: "n = \\left(\\frac{1{,}96 \\times 15}{3}\\right)^2 = (1{,}96 \\times 5)^2 = (9{,}8)^2 = 96{,}04 \\implies 97",
      },
    ],
    quickTip: "Walaupun komanya kecil (96,04), ukuran sampel minimum SELALU dibulatkan ke ATAS (97, bukan 96)!",
  },

  // =========================================================
  // BAB 3: UJI RATA-RATA / UJI HIPOTESIS (Soal 13 - 20)
  // =========================================================
  {
    id: 13,
    moduleSlug: "uji-rata-rata",
    moduleName: "Uji Rata-Rata",
    difficulty: "mudah",
    type: "konsep",
    question:
      "Pernyataan mana yang PALING tepat mengenai Hipotesis Nol (H₀) dan Hipotesis Alternatif (H₁) dalam pengujian hipotesis?",
    options: [
      { label: "A", text: "H₀ selalu menggunakan tanda < atau > sedangkan H₁ menggunakan tanda =" },
      { label: "B", text: "H₀ selalu mengandung pernyataan 'sama dengan' (=) dan diasumsikan benar kecuali ada bukti kuat membantahnya, sedangkan H₁ menggunakan ≠, >, atau <" },
      { label: "C", text: "H₁ selalu diasumsikan benar sebelum data sampel dikumpulkan" },
      { label: "D", text: "Jika nilai Z_hitung lebih kecil dari Z_tabel pada uji ekor kanan, maka H₀ ditolak" },
      { label: "E", text: "Pengujian dua arah hanya boleh dilakukan jika n ≤ 30" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Sesuai slide Pengujian Hipotesis: H₀ selalu mengandung tanda '=' (tidak ada perbedaan/pengaruh) dan menjadi dasar praduga awal.",
    explanationSteps: [
      {
        title: "Aturan formulasi H₀ dan H₁",
        detail:
          "H₀ selalu memuat '=' (=, tidak berbeda, tidak ada pengaruh). H₁ menentukan arah uji: ≠ (2-arah), > (1-arah kanan), atau < (1-arah kiri).",
      },
    ],
    quickTip: "Ingat: tanda '=' selalu milik H₀; tidak pernah ada '=' di H₁.",
  },
  {
    id: 14,
    moduleSlug: "uji-rata-rata",
    moduleName: "Uji Rata-Rata",
    difficulty: "sedang",
    type: "konsep",
    question:
      "Dalam pengujian hipotesis dengan taraf nyata α = 0,05, arti dari Galat Tipe I (α) adalah...",
    options: [
      { label: "A", text: "Menerima H₀ padahal kenyataannya H₀ salah" },
      { label: "B", text: "Peluang menolak H₀ padahal kenyataannya H₀ benar" },
      { label: "C", text: "Peluang bahwa H₁ bernilai benar sebesar 95%" },
      { label: "D", text: "Kesalahan karena ukuran sampel melebihi 30" },
      { label: "E", text: "Selisih antara rata-rata sampel dan rata-rata populasi" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Galat Tipe I (α) adalah kesalahan menolak H₀ ketika H₀ sebenarnya benar; Galat Tipe II (β) adalah gagal menolak H₀ ketika H₀ salah.",
    explanationSteps: [
      {
        title: "Definisi α vs β",
        detail:
          "α = P(Tolak H₀ | H₀ benar) disebut juga taraf nyata / risiko alpha. β = P(Terima H₀ | H₀ salah).",
      },
    ],
    quickTip: "Tipe I (α) = False Positive (menolak H₀ yang benar). Tipe II (β) = False Negative.",
  },
  {
    id: 15,
    moduleSlug: "uji-rata-rata",
    moduleName: "Uji Rata-Rata",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Sebuah universitas menyatakan rata-rata nilai Statistika mahasiswa adalah 75. Seorang dosen menduga metode berbasis proyek meningkatkan rata-rata menjadi lebih dari 75. Dari sampel 100 mahasiswa diperoleh rata-rata 78 dan diketahui simpangan baku populasi σ = 10. Dengan α = 5% (Z_{0,05} = 1,645), nilai Z_hitung dan keputusannya adalah...",
    options: [
      { label: "A", text: "Z_hitung = 0,30; Terima H₀" },
      { label: "B", text: "Z_hitung = 1,50; Terima H₀" },
      { label: "C", text: "Z_hitung = 3,00; Tolak H₀ (rata-rata > 75)" },
      { label: "D", text: "Z_hitung = 3,00; Terima H₀" },
      { label: "E", text: "Z_hitung = -3,00; Tolak H₀" },
    ],
    correctIndex: 2,
    explanationSummary:
      "Z_hitung = (78 - 75) / (10 / √100) = 3 / 1 = 3,00. Karena 3,00 > 1,645 (uji 1-arah kanan), maka Tolak H₀.",
    explanationSteps: [
      {
        title: "Tentukan hipotesis & nilai kritis",
        detail: "H₀: μ = 75 vs H₁: μ > 75 (1-arah kanan, Z_tabel = 1,645).",
      },
      {
        title: "Hitung Z_hitung",
        detail: "n = 100 > 30 dan σ = 10 diketahui -> 1-sample Z-test.",
        tex: "Z = \\frac{78 - 75}{10 / \\sqrt{100}} = \\frac{3}{1} = 3{,}00 > 1{,}645 \\implies \\text{Tolak } H_0",
      },
    ],
    quickTip: "Ini adalah Latihan No. 1 dari slide Pengujian Hipotesis! Pastikan √100 = 10 ada di penyebut.",
  },
  {
    id: 16,
    moduleSlug: "uji-rata-rata",
    moduleName: "Uji Rata-Rata",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Perusahaan menetapkan rata-rata waktu penyelesaian tiket Helpdesk Information System adalah 60 menit. Seorang analis mengambil sampel 12 tiket dan mendapat rata-rata 65 menit dengan simpangan baku sampel s = 8 menit. Pada α = 5% uji dua arah (t_{0,025; 11} = 2,201), bagaimana nilai t_hitung dan keputusannya?",
    options: [
      { label: "A", text: "t_hitung = 2,165; Terima H₀ (tidak berbeda signifikan dari 60 menit)" },
      { label: "B", text: "t_hitung = 2,165; Tolak H₀ (berbeda signifikan dari 60 menit)" },
      { label: "C", text: "t_hitung = 2,425; Tolak H₀" },
      { label: "D", text: "t_hitung = 0,625; Terima H₀" },
      { label: "E", text: "t_hitung = 2,718; Tolak H₀" },
    ],
    correctIndex: 0,
    explanationSummary:
      "t_hitung = (65 - 60) / (8 / √12) = 5 / 2,3094 = 2,165. Karena 2,165 < 2,201 (t_tabel), maka Terima H₀.",
    explanationSteps: [
      {
        title: "Identifikasi uji yang dipakai",
        detail: "n = 12 (≤ 30) dan σ tak diketahui -> 1-sample t-test, df = 11, uji 2-arah (t_tabel = ±2,201).",
      },
      {
        title: "Hitung t_hitung",
        detail: "SE = 8 / √12 = 8 / 3,4641 = 2,3094.",
        tex: "t = \\frac{65 - 60}{8 / \\sqrt{12}} = \\frac{5}{2{,}3094} = 2{,}165 < 2{,}201 \\implies \\text{Terima } H_0",
      },
    ],
    quickTip: "Ini adalah Latihan No. 2 dari slide Pengujian Hipotesis! Angkanya tipis sekali (2,165 vs 2,201) jadi hitung teliti.",
  },
  {
    id: 17,
    moduleSlug: "uji-rata-rata",
    moduleName: "Uji Rata-Rata",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Dua kelompok mahasiswa diuji kemampuan basis datanya. Kelas A (n₁ = 36) memperoleh x̄₁ = 82 dengan σ₁ = 6, sedangkan Kelas B (n₂ = 36) memperoleh x̄₂ = 78 dengan σ₂ = 8. Jika dilakukan 2-sample Z-test, berapakah nilai Z_hitung?",
    questionTex: "Z = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{\\frac{\\sigma_1^2}{n_1} + \\frac{\\sigma_2^2}{n_2}}}",
    options: [
      { label: "A", text: "1,44" },
      { label: "B", text: "2,00" },
      { label: "C", text: "2,40" },
      { label: "D", text: "2,80" },
      { label: "E", text: "4,00" },
    ],
    correctIndex: 2,
    explanationSummary:
      "SE = √(36/36 + 64/36) = √(100/36) = 10/6 = 1,667. Maka Z = (82 - 78) / (10/6) = 4 × 0,6 = 2,40.",
    explanationSteps: [
      {
        title: "Hitung Standard Error selisih dua rata-rata",
        detail: "Kuadratkan σ₁ = 6 dan σ₂ = 8 terlebih dahulu.",
        tex: "\\sigma_{\\bar{x}_1 - \\bar{x}_2} = \\sqrt{\\frac{6^2}{36} + \\frac{8^2}{36}} = \\sqrt{\\frac{36 + 64}{36}} = \\sqrt{\\frac{100}{36}} = \\frac{10}{6}",
      },
      {
        title: "Hitung Z_hitung",
        detail: "Bagi selisih rata-rata (82 - 78 = 4) dengan 10/6.",
        tex: "Z = \\frac{82 - 78}{10/6} = \\frac{4 \\times 6}{10} = 2{,}40",
      },
    ],
    quickTip: "Tripel Pythagoras 6-8-10 membuat √(36+64) = 10, jadi perhitungannya bersih!",
  },
  {
    id: 18,
    moduleSlug: "uji-rata-rata",
    moduleName: "Uji Rata-Rata",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Dalam uji 2-sample t-test independen dengan asumsi variansi sama, sampel 1 memiliki n₁ = 6 dan simpangan baku s₁ = 4, sedangkan sampel 2 memiliki n₂ = 6 dan simpangan baku s₂ = 6. Berapakah nilai variansi gabungan (S_p²)?",
    options: [
      { label: "A", text: "10" },
      { label: "B", text: "21,67" },
      { label: "C", text: "26" },
      { label: "D", text: "31,2" },
      { label: "E", text: "52" },
    ],
    correctIndex: 2,
    explanationSummary:
      "S_p² = [(6-1)(4²) + (6-1)(6²)] / (6 + 6 - 2) = (80 + 180) / 10 = 26.",
    explanationSteps: [
      {
        title: "Substitusi ke rumus S_p²",
        detail: "Gunakan s₁² = 16, s₂² = 36, dan df = 6 + 6 - 2 = 10.",
        tex: "S_p^2 = \\frac{(6-1)(4)^2 + (6-1)(6)^2}{6 + 6 - 2} = \\frac{5(16) + 5(36)}{10} = \\frac{80 + 180}{10} = \\frac{260}{10} = 26",
      },
    ],
    quickTip: "Yang ditanya S_p² (variansi gabungan), bukan S_p (akarnya), dan s₁, s₂ harus dikuadratkan dulu!",
  },
  {
    id: 19,
    moduleSlug: "uji-rata-rata",
    moduleName: "Uji Rata-Rata",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Seorang peneliti mengukur waktu pengisian formulir (dalam detik) dari 9 pengguna yang sama SEBELUM dan SESUDAH desain ulang UI. Rata-rata selisih (d̄ = sesudah - sebelum) adalah -4,5 detik dengan simpangan baku selisih s_d = 3 detik. Berapakah nilai t_hitung dan derajat kebebasan (df) untuk Paired t-test ini?",
    options: [
      { label: "A", text: "t = -1,50 dengan df = 8" },
      { label: "B", text: "t = -4,50 dengan df = 8" },
      { label: "C", text: "t = -4,50 dengan df = 16" },
      { label: "D", text: "t = -3,00 dengan df = 9" },
      { label: "E", text: "t = -13,50 dengan df = 8" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Paired t-test memakai t = d̄ / (s_d / √n) = -4,5 / (3 / √9) = -4,5 / 1 = -4,50, dengan df = n - 1 = 8.",
    explanationSteps: [
      {
        title: "Hitung t_hitung & df",
        detail: "n = 9 pasang, sehingga df = 9 - 1 = 8 dan √9 = 3.",
        tex: "t = \\frac{\\bar{d}}{s_d / \\sqrt{n}} = \\frac{-4{,}5}{3 / \\sqrt{9}} = \\frac{-4{,}5}{1} = -4{,}50, \\qquad df = 9 - 1 = 8",
      },
    ],
    quickTip: "Pada Paired t-test, n adalah jumlah PASANGAN, sehingga df = n - 1 (bukan 2n - 2).",
  },
  {
    id: 20,
    moduleSlug: "uji-rata-rata",
    moduleName: "Uji Rata-Rata",
    difficulty: "hots",
    type: "konsep",
    question:
      "Seorang engineer ingin menguji apakah rata-rata kapasitas baterai baru (μ₁) LEBIH TINGGI daripada baterai lama (μ₂) pada α = 5%. Sampel masing-masing berukuran n₁ = 10 dan n₂ = 12 (σ tidak diketahui). Manakah pasangan hipotesis dan nilai df yang benar?",
    options: [
      { label: "A", text: "H₀: μ₁ = μ₂ vs H₁: μ₁ ≠ μ₂, dengan df = 22" },
      { label: "B", text: "H₀: μ₁ = μ₂ vs H₁: μ₁ > μ₂, dengan df = 20 (uji 1-arah)" },
      { label: "C", text: "H₀: μ₁ > μ₂ vs H₁: μ₁ = μ₂, dengan df = 20 (uji 1-arah)" },
      { label: "D", text: "H₀: μ₁ = μ₂ vs H₁: μ₁ > μ₂, dengan df = 21 (uji 2-arah)" },
      { label: "E", text: "H₀: μ₁ = μ₂ vs H₁: μ₁ < μ₂, dengan df = 20 (uji 1-arah)" },
    ],
    correctIndex: 1,
    explanationSummary:
      "'Lebih tinggi' berarti uji 1-arah kanan H₁: μ₁ > μ₂, dan 2-sample t-test independen memiliki df = n₁ + n₂ - 2 = 10 + 12 - 2 = 20.",
    explanationSteps: [
      {
        title: "Formulasi Hipotesis",
        detail: "H₀: μ₁ = μ₂ dan H₁: μ₁ > μ₂ (1-arah kanan).",
      },
      {
        title: "Derajat Kebebasan",
        detail: "df = n₁ + n₂ - 2 = 10 + 12 - 2 = 20.",
      },
    ],
    quickTip: "Selalu kurangi 2 untuk 2-sample t-test independen: df = n₁ + n₂ - 2.",
  },

  // =========================================================
  // BAB 4: UJI CHI-SQUARE (Soal 21 - 27)
  // =========================================================
  {
    id: 21,
    moduleSlug: "uji-chi-square",
    moduleName: "Uji Chi-Square",
    difficulty: "mudah",
    type: "konsep",
    question:
      "Karakteristik berikut yang BENAR mengenai distribusi dan uji statistik Chi-Square (χ²) adalah...",
    options: [
      { label: "A", text: "Nilai χ²_hitung dapat bernilai negatif jika frekuensi observasi lebih kecil dari harapan" },
      { label: "B", text: "Uji Chi-Square hanya digunakan untuk menguji rata-rata data berskala rasio" },
      { label: "C", text: "Nilai χ² selalu bernilai non-negatif (≥ 0) dan penolakan H₀ terjadi jika χ²_hitung > χ²_tabel" },
      { label: "D", text: "Kurva distribusi Chi-Square selalu simetris seperti distribusi normal Z" },
      { label: "E", text: "H₀ ditolak apabila χ²_hitung < χ²_tabel" },
    ],
    correctIndex: 2,
    explanationSummary:
      "Karena pembilang (O - E)² dikuadratkan dan E > 0, nilai χ² tidak pernah negatif, kurvanya menceng kanan, dan H₀ ditolak jika χ²_hitung > χ²_tabel.",
    explanationSteps: [
      {
        title: "Sifat dasar Chi-Square",
        detail:
          "χ² = Σ(O - E)²/E selalu ≥ 0, digunakan untuk data kategorikal (frekuensi), kurva menceng kanan, dan daerah tolak H₀ selalu berada di ekor kanan.",
      },
    ],
    quickTip: "Chi-Square selalu >= 0 dan selalu Tolak H₀ kalau hitung > tabel!",
  },
  {
    id: 22,
    moduleSlug: "uji-chi-square",
    moduleName: "Uji Chi-Square",
    difficulty: "mudah",
    type: "konsep",
    question:
      "Sebuah tabel kontingensi meneliti hubungan antara 'Jenis Perangkat' (Mobile, Desktop, Tablet) dengan 'Status Pembelian' (Beli, Batal). Berapakah derajat kebebasan (df) untuk uji independensi Chi-Square tabel tersebut?",
    options: [
      { label: "A", text: "1" },
      { label: "B", text: "2" },
      { label: "C", text: "3" },
      { label: "D", text: "5" },
      { label: "E", text: "6" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Terdapat r = 3 baris perangkat dan c = 2 kolom status pembelian, sehingga df = (3 - 1)(2 - 1) = 2.",
    explanationSteps: [
      {
        title: "Hitung df tabel kontingensi",
        detail: "Gunakan df = (r - 1)(c - 1) tanpa menghitung baris/kolom Total.",
        tex: "df = (3 - 1)(2 - 1) = 2 \\times 1 = 2",
      },
    ],
    quickTip: "df = (jumlah kategori baris - 1) × (jumlah kategori kolom - 1).",
  },
  {
    id: 23,
    moduleSlug: "uji-chi-square",
    moduleName: "Uji Chi-Square",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Dari 120 pengguna portal belajar, preferensi browser yang tercatat adalah: Chrome = 55, Firefox = 35, dan Edge = 30. Jika diuji dengan Goodness of Fit apakah ketiga browser digunakan secara sama rata pada α = 5% (χ²_{0,05; 2} = 5,991), berapakah nilai χ²_hitung dan keputusannya?",
    options: [
      { label: "A", text: "χ² = 5,25; Terima H₀" },
      { label: "B", text: "χ² = 8,75; Tolak H₀ (tidak sama rata)" },
      { label: "C", text: "χ² = 8,75; Terima H₀" },
      { label: "D", text: "χ² = 10,50; Tolak H₀" },
      { label: "E", text: "χ² = 6,25; Tolak H₀" },
    ],
    correctIndex: 1,
    explanationSummary:
      "E = 120 / 3 = 40 tiap browser. χ² = (55-40)²/40 + (35-40)²/40 + (30-40)²/40 = 350/40 = 8,75 > 5,991 -> Tolak H₀.",
    explanationSteps: [
      {
        title: "Tentukan frekuensi harapan E",
        detail: "Jika merata di 3 kategori dari 120 data, E = 120 / 3 = 40.",
      },
      {
        title: "Hitung χ²_hitung",
        detail: "Jumlahkan (O - 40)² / 40 untuk ketiga kategori.",
        tex: "\\chi^2 = \\frac{(55-40)^2 + (35-40)^2 + (30-40)^2}{40} = \\frac{225 + 25 + 100}{40} = \\frac{350}{40} = 8{,}75",
      },
      {
        title: "Keputusan",
        detail: "df = 3 - 1 = 2, χ²_tabel = 5,991. Karena 8,75 > 5,991 -> Tolak H₀.",
      },
    ],
    quickTip: "Jika E semua kategori sama (Goodness of Fit seragam), cukup jumlahkan (O-E)² dulu baru bagi E sekali di akhir!",
  },
  {
    id: 24,
    moduleSlug: "uji-chi-square",
    moduleName: "Uji Chi-Square",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Diketahui tabel kontingensi survei kepuasan 150 responden berikut. Berapakah frekuensi harapan (E) untuk sel 'Metode A - Setuju'?",
    tableData: {
      headers: ["Metode", "Setuju", "Netral", "Tidak Setuju", "Total Baris"],
      rows: [
        ["Metode A", "30", "20", "10", "60"],
        ["Metode B", "20", "40", "30", "90"],
        ["Total Kolom", "50", "60", "40", "150"],
      ],
    },
    options: [
      { label: "A", text: "15" },
      { label: "B", text: "20" },
      { label: "C", text: "25" },
      { label: "D", text: "30" },
      { label: "E", text: "36" },
    ],
    correctIndex: 1,
    explanationSummary:
      "E = (Total Baris Metode A × Total Kolom Setuju) / Grand Total = (60 × 50) / 150 = 20.",
    explanationSteps: [
      {
        title: "Gunakan rumus frekuensi harapan sel kontingensi",
        detail: "Ambil Total Baris = 60, Total Kolom = 50, dan N = 150.",
        tex: "E = \\frac{60 \\times 50}{150} = \\frac{3000}{150} = 20",
      },
    ],
    quickTip: "Jangan pernah pakai angka observasi sel (30) untuk mencari E! Selalu pakai Total Baris × Total Kolom / Grand Total.",
  },
  {
    id: 25,
    moduleSlug: "uji-chi-square",
    moduleName: "Uji Chi-Square",
    difficulty: "hots",
    type: "hitungan",
    question:
      "Dilakukan uji independensi pada 100 pengguna mengenai Fitur Baru vs Fitur Lama terhadap status transaksi. Berapakah nilai χ²_hitung dari tabel di bawah ini?",
    tableData: {
      headers: ["Versi Fitur", "Sukses", "Gagal", "Total"],
      rows: [
        ["Fitur Baru", "40", "10", "50"],
        ["Fitur Lama", "20", "30", "50"],
        ["Total", "60", "40", "100"],
      ],
    },
    options: [
      { label: "A", text: "8,33" },
      { label: "B", text: "12,50" },
      { label: "C", text: "16,67" },
      { label: "D", text: "20,00" },
      { label: "E", text: "33,33" },
    ],
    correctIndex: 2,
    explanationSummary:
      "E_Sukses = (50×60)/100 = 30 dan E_Gagal = (50×40)/100 = 20 untuk kedua baris. χ² = 100/30 + 100/20 + 100/30 + 100/20 = 16,67.",
    explanationSteps: [
      {
        title: "Hitung E untuk keempat sel",
        detail: "Karena kedua baris bertotal 50, E untuk kolom Sukses = 30 dan kolom Gagal = 20 pada kedua baris.",
      },
      {
        title: "Hitung χ²_hitung",
        detail: "Selisih |O - E| semua sel sama yaitu 10, jadi (O - E)² = 100.",
        tex: "\\chi^2 = \\frac{100}{30} + \\frac{100}{20} + \\frac{100}{30} + \\frac{100}{20} = 3{,}333 + 5 + 3{,}333 + 5 = 16{,}667 \\approx 16{,}67",
      },
    ],
    quickTip: "Pada tabel 2×2, nilai |O - E| untuk keempat sel selalu sama besar!",
  },
  {
    id: 26,
    moduleSlug: "uji-chi-square",
    moduleName: "Uji Chi-Square",
    difficulty: "mudah",
    type: "konsep",
    question:
      "Sebuah penelitian ingin menguji apakah tingkat kepuasan pengguna (Puas, Cukup, Tidak Puas) berbeda antar 4 fakultas (FILKOM, FEB, FT, FH). Berapakah derajat kebebasan (df) untuk menguji hipotesis ini?",
    options: [
      { label: "A", text: "3" },
      { label: "B", text: "4" },
      { label: "C", text: "6" },
      { label: "D", text: "7" },
      { label: "E", text: "12" },
    ],
    correctIndex: 2,
    explanationSummary:
      "Tabel memiliki 4 baris (fakultas) dan 3 kolom (kepuasan) -> df = (4 - 1)(3 - 1) = 6.",
    explanationSteps: [
      {
        title: "Hitung df = (r - 1)(c - 1)",
        detail: "r = 4, c = 3.",
        tex: "df = (4 - 1)(3 - 1) = 3 \\times 2 = 6",
      },
    ],
    quickTip: "4 kategori × 3 kategori -> (4-1)×(3-1) = 6.",
  },
  {
    id: 27,
    moduleSlug: "uji-chi-square",
    moduleName: "Uji Chi-Square",
    difficulty: "sedang",
    type: "konsep",
    question:
      "Diketahui pada suatu uji Chi-Square dengan df = 4 dan taraf nyata α = 0,05 diperoleh nilai χ²_tabel = 9,488. Apabila hasil perhitungan dari data sampel menghasilkan χ²_hitung = 7,820, maka kesimpulan yang tepat adalah...",
    options: [
      { label: "A", text: "Tolak H₀ karena χ²_hitung < χ²_tabel" },
      { label: "B", text: "Gagal menolak (Terima) H₀ karena χ²_hitung berada di daerah penerimaan (7,820 < 9,488)" },
      { label: "C", text: "Tolak H₀ karena 7,820 > 4" },
      { label: "D", text: "Data tidak valid karena χ²_hitung harus lebih besar dari α" },
      { label: "E", text: "Gunakan uji dua arah dengan membagi χ²_tabel menjadi 4,744" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Aturan keputusan Chi-Square: Tolak H₀ hanya jika χ²_hitung > χ²_tabel. Karena 7,820 < 9,488, maka Terima (Gagal Tolak) H₀.",
    explanationSteps: [
      {
        title: "Bandingkan hitung vs tabel",
        detail: "7,820 < 9,488 berada di sebelah kiri titik kritis (area penerimaan H₀).",
      },
    ],
    quickTip: "Di Chi-Square, tidak ada pembagian 2 untuk α dan penolakan selalu jika Hitung > Tabel.",
  },

  // =========================================================
  // BAB 5: REGRESI LINEAR SEDERHANA (Soal 28 - 34)
  // =========================================================
  {
    id: 28,
    moduleSlug: "regresi-linear",
    moduleName: "Regresi Linear Sederhana",
    difficulty: "mudah",
    type: "konsep",
    question:
      "Seorang mahasiswa SI meneliti pengaruh 'Waktu Loading Halaman (detik)' terhadap 'Tingkat Konversi Pembelian (%)'. Dalam persamaan regresi linear sederhana Y = a + bX, manakah yang berperan sebagai variabel independen (X) dan dependen (Y)?",
    options: [
      { label: "A", text: "X = Tingkat Konversi Pembelian, Y = Waktu Loading Halaman" },
      { label: "B", text: "X = Waktu Loading Halaman, Y = Tingkat Konversi Pembelian" },
      { label: "C", text: "Keduanya merupakan variabel dependen" },
      { label: "D", text: "X = konstanta a, Y = kemiringan b" },
      { label: "E", text: "Penentuan X dan Y tidak berpengaruh pada hasil persamaan regresi" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Variabel yang mempengaruhi (prediktor/input) adalah X (Waktu Loading), dan variabel yang dipengaruhi (respon/output) adalah Y (Tingkat Konversi).",
    explanationSteps: [
      {
        title: "Identifikasi peran variabel",
        detail: "Pola kalimat: 'pengaruh [X] terhadap [Y]'. Jadi X = Waktu Loading, Y = Tingkat Konversi.",
      },
    ],
    quickTip: "Ingat pola: 'Pengaruh X terhadap Y' -> yang disebut sebelum 'terhadap' adalah X!",
  },
  {
    id: 29,
    moduleSlug: "regresi-linear",
    moduleName: "Regresi Linear Sederhana",
    difficulty: "mudah",
    type: "konsep",
    question:
      "Diketahui persamaan regresi linear sederhana hubungan antara biaya iklan X (juta rupiah) dan penjualan Y (unit) adalah Ŷ = 25 + 8,5X. Makna dari koefisien regresi b = 8,5 adalah...",
    options: [
      { label: "A", text: "Jika biaya iklan 8,5 juta, penjualan pasti 25 unit" },
      { label: "B", text: "Setiap kenaikan biaya iklan sebesar 1 juta rupiah diprediksi meningkatkan penjualan rata-rata sebesar 8,5 unit" },
      { label: "C", text: "Jika penjualan naik 1 unit, biaya iklan naik 8,5 juta" },
      { label: "D", text: "Hubungan iklan dan penjualan bersifat negatif" },
      { label: "E", text: "8,5% variasi penjualan dijelaskan oleh iklan" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Slope b menunjukkan besar perubahan Y yang diprediksi ketika X bertambah 1 satuan (tanda '+' artinya meningkat).",
    explanationSteps: [
      {
        title: "Interpretasi a dan b",
        detail: "a = 25 adalah nilai Y saat X = 0. b = +8,5 berarti setiap ΔX = +1 menaikkan Ŷ sebesar 8,5 satuan.",
      },
    ],
    quickTip: "b = perubahan Y per +1 satuan X. Jangan kebalik X dan Y, dan jangan tertukar dengan R²!",
  },
  {
    id: 30,
    moduleSlug: "regresi-linear",
    moduleName: "Regresi Linear Sederhana",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Dari 5 data pengamatan (n = 5) diperoleh ringkasan: ΣX = 15, ΣY = 35, ΣX² = 55, dan ΣXY = 125. Tentukan persamaan regresi linear sederhana Ŷ = a + bX!",
    options: [
      { label: "A", text: "Ŷ = 1 + 2X" },
      { label: "B", text: "Ŷ = 2 + 1X" },
      { label: "C", text: "Ŷ = 3 + 1,5X" },
      { label: "D", text: "Ŷ = 1 + 2,5X" },
      { label: "E", text: "Ŷ = -1 + 2X" },
    ],
    correctIndex: 0,
    explanationSummary:
      "b = (5×125 - 15×35)/(5×55 - 15²) = 100/50 = 2, dan a = (35 - 2×15)/5 = 1, sehingga Ŷ = 1 + 2X.",
    explanationSteps: [
      {
        title: "Hitung slope b",
        detail: "Substitusi ke rumus OLS untuk b.",
        tex: "b = \\frac{5(125) - (15)(35)}{5(55) - 15^2} = \\frac{625 - 525}{275 - 225} = \\frac{100}{50} = 2",
      },
      {
        title: "Hitung intercept a",
        detail: "Ȳ = 35/5 = 7 dan X̄ = 15/5 = 3.",
        tex: "a = 7 - 2(3) = 1 \\implies \\hat{Y} = 1 + 2X",
      },
    ],
    quickTip: "Selalu cek balik: masukkan X̄ = 3 ke persamaan 1 + 2(3) = 7 = Ȳ! Garis regresi wajib lewat (X̄, Ȳ).",
  },
  {
    id: 31,
    moduleSlug: "regresi-linear",
    moduleName: "Regresi Linear Sederhana",
    difficulty: "mudah",
    type: "hitungan",
    question:
      "Persamaan regresi untuk memprediksi nilai UAS (Y) berdasarkan lama belajar per minggu dalam jam (X) adalah Ŷ = 45 + 4,5X. Berapakah prediksi nilai UAS seorang mahasiswa yang belajar 8 jam per minggu?",
    options: [
      { label: "A", text: "75" },
      { label: "B", text: "78,5" },
      { label: "C", text: "81" },
      { label: "D", text: "85,5" },
      { label: "E", text: "90" },
    ],
    correctIndex: 2,
    explanationSummary:
      "Substitusikan X = 8 ke Ŷ = 45 + 4,5(8) = 45 + 36 = 81.",
    explanationSteps: [
      {
        title: "Substitusi X = 8",
        detail: "Kalikan 4,5 dengan 8 terlebih dahulu, lalu tambahkan 45.",
        tex: "\\hat{Y} = 45 + 4{,}5(8) = 45 + 36 = 81",
      },
    ],
    quickTip: "Perhatikan satuan X dan Y di soal saat melakukan prediksi!",
  },
  {
    id: 32,
    moduleSlug: "regresi-linear",
    moduleName: "Regresi Linear Sederhana",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Suatu model regresi linear sederhana diketahui memiliki rata-rata X̄ = 10, rata-rata Ȳ = 50, dan kemiringan garis b = -1,5. Berapakah nilai konstanta (a) dari persamaan regresinya?",
    options: [
      { label: "A", text: "35" },
      { label: "B", text: "45" },
      { label: "C", text: "55" },
      { label: "D", text: "65" },
      { label: "E", text: "-35" },
    ],
    correctIndex: 3,
    explanationSummary:
      "a = Ȳ - b·X̄ = 50 - (-1,5)(10) = 50 + 15 = 65.",
    explanationSteps: [
      {
        title: "Hitung a dengan rumus rata-rata",
        detail: "Hati-hati dengan tanda negatif ganda: dikurangi (-1,5 × 10) menjadi +15.",
        tex: "a = \\bar{Y} - b\\bar{X} = 50 - (-1{,}5)(10) = 50 + 15 = 65",
      },
    ],
    quickTip: "Tanda minus ketemu minus jadi PLUS! 50 - (-15) = 65.",
  },
  {
    id: 33,
    moduleSlug: "regresi-linear",
    moduleName: "Regresi Linear Sederhana",
    difficulty: "hots",
    type: "hitungan",
    question:
      "Diberikan 4 pasang data (X, Y) yaitu: (1, 2), (2, 4), (3, 5), dan (4, 9). Berapakah nilai koefisien regresi (b) dan konstanta (a) yang tepat?",
    options: [
      { label: "A", text: "a = -0,5 dan b = 2,2" },
      { label: "B", text: "a = 0,5 dan b = 2,2" },
      { label: "C", text: "a = 0 dan b = 2,0" },
      { label: "D", text: "a = -1,0 dan b = 2,4" },
      { label: "E", text: "a = 1,0 dan b = 1,8" },
    ],
    correctIndex: 0,
    explanationSummary:
      "ΣX = 10, ΣY = 20, ΣX² = 30, ΣXY = 61 -> b = (4×61 - 10×20)/(4×30 - 10²) = 44/20 = 2,2; a = 5 - 2,2(2,5) = -0,5.",
    explanationSteps: [
      {
        title: "Hitung ringkasan sigma",
        detail: "ΣX = 1+2+3+4 = 10; ΣY = 2+4+5+9 = 20; ΣX² = 1+4+9+16 = 30; ΣXY = 2+8+15+36 = 61.",
      },
      {
        title: "Hitung b dan a",
        detail: "n = 4, X̄ = 2,5, Ȳ = 5.",
        tex: "b = \\frac{4(61) - 10(20)}{4(30) - 100} = \\frac{44}{20} = 2{,}2, \\qquad a = 5 - 2{,}2(2{,}5) = -0{,}5",
      },
    ],
    quickTip: "Cek titik rata-rata: -0,5 + 2,2(2,5) = 5 = Ȳ (benar!).",
  },
  {
    id: 34,
    moduleSlug: "regresi-linear",
    moduleName: "Regresi Linear Sederhana",
    difficulty: "sedang",
    type: "konsep",
    question:
      "Apabila suatu persamaan regresi bernilai Ŷ = 120 - 4,2X (dengan X = jumlah bug pada modul, Y = rating kepuasan pengguna), kesimpulan yang tepat adalah...",
    options: [
      { label: "A", text: "Tidak ada pengaruh antara jumlah bug dan rating kepuasan" },
      { label: "B", text: "Jumlah bug berpengaruh negatif: setiap tambahan 1 bug diprediksi menurunkan rating kepuasan sebesar 4,2 poin" },
      { label: "C", text: "Nilai korelasi r antara X dan Y pasti bertanda positif" },
      { label: "D", text: "Semakin banyak bug, rating kepuasan akan semakin tinggi" },
      { label: "E", text: "Persamaan salah karena koefisien b tidak boleh negatif" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Koefisien b = -4,2 (< 0) menandakan pengaruh negatif: jika X bertambah 1, maka Ŷ turun sebesar 4,2.",
    explanationSteps: [
      {
        title: "Baca tanda koefisien b",
        detail: "b < 0 artinya arah berlawanan (pengaruh negatif), dan korelasi r juga pasti negatif.",
      },
    ],
    quickTip: "b negatif sah-sah saja dan berarti hubungan berlawanan arah (X naik -> Y turun).",
  },

  // =========================================================
  // BAB 6: KORELASI (Soal 35 - 40)
  // =========================================================
  {
    id: 35,
    moduleSlug: "korelasi",
    moduleName: "Korelasi",
    difficulty: "mudah",
    type: "konsep",
    question:
      "Diketahui tiga pasangan variabel memiliki koefisien korelasi Pearson masing-masing: Pasangan 1 (r = +0,62), Pasangan 2 (r = -0,85), dan Pasangan 3 (r = +0,18). Pernyataan yang BENAR mengenai kekuatan hubungan linearnya adalah...",
    options: [
      { label: "A", text: "Pasangan 1 memiliki korelasi paling kuat karena bernilai positif" },
      { label: "B", text: "Pasangan 2 memiliki hubungan terlemah karena nilainya di bawah nol" },
      { label: "C", text: "Pasangan 2 memiliki korelasi paling kuat (|r| = 0,85) dengan arah hubungan berlawanan" },
      { label: "D", text: "Pasangan 3 memiliki korelasi kuat" },
      { label: "E", text: "Pasangan 2 bernilai tidak valid karena korelasi tidak boleh negatif" },
    ],
    correctIndex: 2,
    explanationSummary:
      "Kekuatan korelasi dilihat dari nilai mutlak |r|. |-0,85| = 0,85 (sangat kuat), lebih besar dari |0,62| dan |0,18|.",
    explanationSteps: [
      {
        title: "Pisahkan arti tanda dan besar angka",
        detail:
          "Tanda (+/-) hanya menunjukkan arah searah vs berlawanan. Kekuatan ditentukan oleh kedekatan |r| terhadap 1.",
      },
    ],
    quickTip: "Bandingkan nilai mutlaknya! r = -0,85 jauh lebih kuat daripada r = +0,62.",
  },
  {
    id: 36,
    moduleSlug: "korelasi",
    moduleName: "Korelasi",
    difficulty: "mudah",
    type: "hitungan",
    question:
      "Analisis antara waktu antrean sistem (X) dan skor kepuasan pengguna (Y) menghasilkan koefisien korelasi Pearson r = -0,80. Berapakah Koefisien Determinasi (R²) dan bagaimana interpretasinya?",
    options: [
      { label: "A", text: "R² = -64%; kepuasan turun 64% setiap waktu antrean naik" },
      { label: "B", text: "R² = 80%; 80% pengguna tidak puas karena antrean" },
      { label: "C", text: "R² = 64%; sebesar 64% variasi skor kepuasan pengguna dijelaskan oleh waktu antrean, sedangkan 36% oleh faktor lain" },
      { label: "D", text: "R² = 36%; sebesar 36% variasi skor kepuasan dijelaskan oleh waktu antrean" },
      { label: "E", text: "R² = 16%; hubungan sangat lemah" },
    ],
    correctIndex: 2,
    explanationSummary:
      "R² = (-0,80)² × 100% = 0,64 = 64%. Artinya 64% keragaman Y dijelaskan oleh X dan sisanya 36% oleh faktor lain.",
    explanationSteps: [
      {
        title: "Hitung R² = r² × 100%",
        detail: "Bilangan negatif jika dikuadratkan menjadi positif.",
        tex: "R^2 = (-0{,}80)^2 \\times 100\\% = 0{,}64 \\times 100\\% = 64\\%",
      },
    ],
    quickTip: "R² tidak pernah negatif! Selalu kuadratkan r lalu ubah jadi persen.",
  },
  {
    id: 37,
    moduleSlug: "korelasi",
    moduleName: "Korelasi",
    difficulty: "hots",
    type: "hitungan",
    question:
      "Diketahui data 6 pengamatan (n = 6) dengan ΣX = 18, ΣY = 30, ΣX² = 70, ΣY² = 175, dan ΣXY = 102. Berapakah nilai koefisien korelasi Pearson (r)?",
    questionTex:
      "r = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{\\sqrt{[n\\sum X^2 - (\\sum X)^2][n\\sum Y^2 - (\\sum Y)^2]}}",
    options: [
      { label: "A", text: "0,50" },
      { label: "B", text: "0,60" },
      { label: "C", text: "0,72" },
      { label: "D", text: "0,80" },
      { label: "E", text: "0,85" },
    ],
    correctIndex: 1,
    explanationSummary:
      "Pembilang = 6(102) - 18(30) = 72. Penyebut = √(96 × 150) = √14400 = 120. Maka r = 72 / 120 = 0,60.",
    explanationSteps: [
      {
        title: "Hitung pembilang",
        detail: "n·ΣXY - (ΣX)(ΣY) = 6(102) - (18)(30) = 612 - 540 = 72.",
      },
      {
        title: "Hitung penyebut",
        detail: "Bagian X = 6(70) - 18² = 420 - 324 = 96. Bagian Y = 6(175) - 30² = 1050 - 900 = 150.",
        tex: "r = \\frac{72}{\\sqrt{96 \\times 150}} = \\frac{72}{\\sqrt{14400}} = \\frac{72}{120} = 0{,}60",
      },
    ],
    quickTip: "Hitung pembilang, bagian X, dan bagian Y terpisah lalu catat — sangat menghemat kesalahan tanda kurung di kalkulator.",
  },
  {
    id: 38,
    moduleSlug: "korelasi",
    moduleName: "Korelasi",
    difficulty: "mudah",
    type: "konsep",
    question:
      "Ditemukan korelasi sangat kuat (r = +0,92) antara jumlah penjualan es krim dan jumlah kasus tenggelam di kolam renang selama 12 bulan. Kesimpulan ilmiah yang PALING tepat adalah...",
    options: [
      { label: "A", text: "Makan es krim menyebabkan orang tenggelam di kolam renang" },
      { label: "B", text: "Melarang penjualan es krim akan mengurangi kasus tenggelam sebesar 92%" },
      { label: "C", text: "Keduanya memiliki hubungan linear kuat, namun tidak otomatis berarti sebab-akibat (bisa dipengaruhi variabel ketiga seperti musim panas/cuaca)" },
      { label: "D", text: "Nilai r = 0,92 salah hitung karena terlalu mendekati 1" },
      { label: "E", text: "Kasus tenggelam menyebabkan kenaikan penjualan es krim" },
    ],
    correctIndex: 2,
    explanationSummary:
      "Prinsip utama statistik: 'Correlation does not imply causation' — korelasi tinggi bisa disebabkan oleh variabel perancu (confounding variable).",
    explanationSteps: [
      {
        title: "Analisis kausalitas",
        detail:
          "Cuaca panas membuat lebih banyak orang berenang DAN lebih banyak orang membeli es krim secara bersamaan.",
      },
    ],
    quickTip: "Hati-hati pada opsi yang mengklaim 'menyebabkan' hanya dari nilai korelasi r!",
  },
  {
    id: 39,
    moduleSlug: "korelasi",
    moduleName: "Korelasi",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Dari n = 18 sampel diperoleh koefisien korelasi Pearson r = 0,60. Untuk menguji apakah korelasi signifikan di populasi (H₀: ρ = 0 vs H₁: ρ ≠ 0), berapakah nilai statistik uji t_hitung?",
    questionTex: "t = \\frac{r\\sqrt{n - 2}}{\\sqrt{1 - r^2}}",
    options: [
      { label: "A", text: "2,40" },
      { label: "B", text: "2,55" },
      { label: "C", text: "3,00" },
      { label: "D", text: "3,20" },
      { label: "E", text: "4,00" },
    ],
    correctIndex: 2,
    explanationSummary:
      "t = (0,60 × √(18 - 2)) / √(1 - 0,36) = (0,60 × 4) / √0,64 = 2,40 / 0,80 = 3,00.",
    explanationSteps: [
      {
        title: "Hitung pembilang dan penyebut",
        detail: "n - 2 = 16 -> √16 = 4. r² = 0,36 -> 1 - r² = 0,64 -> √0,64 = 0,8.",
        tex: "t = \\frac{0{,}60 \\times \\sqrt{16}}{\\sqrt{1 - 0{,}36}} = \\frac{2{,}4}{0{,}8} = 3{,}00",
      },
    ],
    quickTip: "Ingat df uji t korelasi = n - 2, sehingga angka di dalam akar pembilang adalah n - 2!",
  },
  {
    id: 40,
    moduleSlug: "korelasi",
    moduleName: "Korelasi",
    difficulty: "sedang",
    type: "hitungan",
    question:
      "Sebanyak n = 6 kandidat sistem ERP diberi peringkat oleh dua orang ahli IT. Jumlah kuadrat selisih peringkat kedua ahli adalah Σd² = 14. Hitunglah koefisien korelasi Rank Spearman (ρ)!",
    questionTex: "\\rho = 1 - \\frac{6\\sum d^2}{n(n^2 - 1)}",
    options: [
      { label: "A", text: "0,40" },
      { label: "B", text: "0,50" },
      { label: "C", text: "0,60" },
      { label: "D", text: "0,75" },
      { label: "E", text: "0,80" },
    ],
    correctIndex: 2,
    explanationSummary:
      "ρ = 1 - (6 × 14) / [6 × (36 - 1)] = 1 - 84 / 210 = 1 - 0,40 = 0,60.",
    explanationSteps: [
      {
        title: "Substitusi n = 6 dan Σd² = 14",
        detail: "n(n² - 1) = 6 × 35 = 210.",
        tex: "\\rho = 1 - \\frac{6(14)}{6(6^2 - 1)} = 1 - \\frac{84}{210} = 1 - 0{,}40 = 0{,}60",
      },
    ],
    quickTip: "Angka 6 di pembilang dan n = 6 bisa langsung dicoret: 14 / 35 = 2 / 5 = 0,4 -> 1 - 0,4 = 0,6!",
  },
];
