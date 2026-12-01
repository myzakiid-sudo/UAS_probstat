import type { StudyModule } from "./types";

export const STUDY_MODULES: StudyModule[] = [
  {
    slug: "prasyarat-fondasi",
    order: 0,
    badge: "Bab 0 · Prasyarat",
    title: "Fondasi Wajib UAS (Ringkasan Pra-UTS)",
    subtitle:
      "Intisari materi awal kuliah yang langsung dipakai sebagai dasar perhitungan di 6 bab UAS: Skala Data, Variansi/Simpangan Baku, dan Kurva Normal Baku (Z).",
    estimatedMinutes: 15,
    examWeight: "Dasar semua soal UAS",
    isPrerequisite: true,
    keyTakeaways: [
      "Skala pengukuran menentukan alat uji: Nominal/Ordinal -> Chi-Square/Spearman; Interval/Rasio -> Uji Z, Uji t, Regresi, Pearson.",
      "Sesuai konvensi slide FILKOM UB: sampel kecil (n <= 30) memakai pembagi (n - 1) pada variansi sampel, sedangkan sampel besar (n > 30) memakai pembagi n.",
      "Transformasi Z = (x - mu) / sigma mengubah sebaran normal apa pun ke Normal Baku (mean = 0, SD = 1) agar bisa dibaca di Tabel Z.",
      "Luas total di bawah kurva normal selalu 1 (simetris di Z = 0, kiri = 0,5 dan kanan = 0,5).",
    ],
    sections: [
      {
        id: "skala-data",
        title: "1. Skala Pengukuran Data & Pemilihan Uji UAS",
        summary:
          "Saat membaca soal cerita UAS, langkah pertama adalah mengenali jenis skala data variabelnya agar tidak salah memilih uji statistik.",
        table: {
          caption: "Hubungan Skala Data (Pertemuan 1) dengan Materi UAS",
          headers: ["Skala", "Ciri Utama", "Contoh di SI", "Uji UAS yang Cocok"],
          rows: [
            ["Nominal", "Hanya label/kategori, tidak ada urutan", "Jenis kelamin, metode login (SSO/Email)", "Uji Chi-Square, Proporsi"],
            ["Ordinal", "Kategori berurutan, jarak tidak sama", "Tingkat kepuasan (Buruk, Cukup, Baik)", "Chi-Square, Rank Spearman"],
            ["Interval", "Ada jarak sama, tidak punya nol mutlak", "Suhu (°C), skor kuesioner skala Likert", "Uji Z/t, Regresi, Pearson"],
            ["Rasio", "Punya nol mutlak, bisa dibandingkan kali lipat", "Waktu respon (ms), omzet, jumlah tiket", "Uji Z/t, Regresi, Pearson"],
          ],
        },
        callout: {
          type: "tip",
          title: "Cara Cepat Membedakan di Soal",
          content:
            "Jika datanya berupa frekuensi/cacahan kategori (misal: setuju vs tidak setuju), hampir pasti pakai Uji Chi-Square atau CI Proporsi. Jika datanya angka pengukuran rata-rata atau hubungan dua angka kontinu, pakai Uji Rata-rata (Z/t), Regresi, atau Korelasi.",
        },
      },
      {
        id: "ukuran-penyebaran",
        title: "2. Rata-Rata (Mean), Variansi, dan Standar Deviasi",
        summary:
          "Dalam Pendugaan Parameter dan Uji Rata-rata, kamu wajib paham simbol populasi (mu, sigma) vs sampel (x-bar, s) serta rumus dasar variansi jika soal memberikan data mentah.",
        bullets: [
          "Parameter Populasi: rata-rata (mu), variansi (sigma^2), simpangan baku (sigma).",
          "Statistik Sampel: rata-rata (x-bar), variansi (s^2), simpangan baku (s).",
          "Di slide Pertemuan 3 FILKOM UB: untuk sampel kecil (n <= 30) dipakai pembagi (n - 1) untuk mengoreksi bias, sedangkan sampel besar (n > 30) kadang langsung memakai pembagi n.",
        ],
      },
      {
        id: "normal-baku",
        title: "3. Distribusi Normal Baku (Kurva Z)",
        summary:
          "Tabel Z pada slide/tabel kuliah biasanya berbentuk kumulatif kiri P(Z < z) (dari -tak hingga sampai z) atau dari tengah P(0 < Z < z). Kenali jenis tabel sebelum membaca angkanya.",
        bullets: [
          "Kurva simetris di z = 0, sehingga P(Z < 0) = 0,5 dan P(Z > 0) = 0,5.",
          "Peluang ekor kanan: P(Z > z) = 1 - P(Z < z).",
          "Peluang antara dua nilai: P(z1 < Z < z2) = P(Z < z2) - P(Z < z1).",
          "Sifat simetri: P(Z < -z) = P(Z > z) = 1 - P(Z < z).",
        ],
      },
    ],
    formulas: [
      {
        id: "f-mean-sd",
        name: "Mean & Simpangan Baku Sampel Kecil (n ≤ 30)",
        tex: "\\bar{x} = \\frac{\\sum x_i}{n}, \\qquad s = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{n - 1}}",
        whenToUse: "Menghitung rata-rata dan standar deviasi sampel jika diberikan data mentah.",
        symbols: [
          { symbol: "\\bar{x}", meaning: "Rata-rata sampel" },
          { symbol: "s", meaning: "Simpangan baku (standar deviasi) sampel" },
          { symbol: "n", meaning: "Jumlah data sampel" },
        ],
        memoryTip: "Sampel kecil selalu dibagi (n - 1) agar dugaan tidak underestimate.",
      },
      {
        id: "f-z-score",
        name: "Transformasi Nilai Z (Normal Baku)",
        tex: "Z = \\frac{x - \\mu}{\\sigma}",
        whenToUse: "Mengubah nilai data X menjadi skor standar Z agar bisa dicari luas peluangnya di Tabel Z.",
        symbols: [
          { symbol: "x", meaning: "Nilai pengamatan" },
          { symbol: "\\mu", meaning: "Rata-rata populasi" },
          { symbol: "\\sigma", meaning: "Simpangan baku populasi" },
        ],
        memoryTip: "Nilai dikurangi rata-rata, lalu dibagi simpangan baku (selalu 'data - pusat' per 'sebaran').",
      },
    ],
    workedExamples: [
      {
        id: "ex-bab0-normal",
        title: "Membaca Luas Daerah di Bawah Kurva Normal Baku",
        sourceNote: "Contoh asli Slide Pertemuan 6 (Distribusi Peluang)",
        problem:
          "Diberikan distribusi normal baku Z. Hitunglah luas daerah di bawah kurva yang dibatasi: (a) sebelah kanan z = 1,84, dan (b) antara z = -1,97 dan z = 0,86.",
        given: [
          "Dari Tabel Z kumulatif kiri: P(Z < 1,84) = 0,9671",
          "Dari Tabel Z kumulatif kiri: P(Z < 0,86) = 0,8051",
          "Dari Tabel Z kumulatif kiri: P(Z < -1,97) = 0,0244",
        ],
        steps: [
          {
            title: "Bagian (a): Luas sebelah kanan z = 1,84",
            explanation:
              "Tabel kumulatif memberikan luas dari -∞ sampai z (sebelah kiri). Karena luas total kurva = 1, maka luas sebelah kanan adalah 1 dikurangi luas sebelah kiri.",
            tex: "P(Z > 1{,}84) = 1 - P(Z < 1{,}84) = 1 - 0{,}9671 = 0{,}0329",
            calculatorHint: "1 - 0.9671 = 0.0329 (atau 3,29%)",
          },
          {
            title: "Bagian (b): Luas antara z = -1,97 dan z = 0,86",
            explanation:
              "Luas di antara dua batas adalah luas kumulatif batas kanan dikurangi luas kumulatif batas kiri.",
            tex: "P(-1{,}97 < Z < 0{,}86) = F(0{,}86) - F(-1{,}97) = 0{,}8051 - 0{,}0244 = 0{,}7807",
            calculatorHint: "0.8051 - 0.0244 = 0.7807 (atau 78,07%)",
          },
        ],
        conclusion: "Luas sebelah kanan z = 1,84 adalah 0,0329, sedangkan luas antara -1,97 dan 0,86 adalah 0,7807.",
      },
    ],
    commonTraps: [
      "Tertukar jenis Tabel Z: ada tabel yang isinya P(-∞ < Z < z) (nilai untuk z=0 adalah 0,5000) dan ada yang isinya P(0 < Z < z) (nilai untuk z=0 adalah 0,0000).",
      "Lupa tanda negatif saat menghitung P(Z < -z): nilai kumulatifnya harus kurang dari 0,5.",
    ],
  },
  {
    slug: "teknik-sampling",
    order: 1,
    badge: "Bab 1 · Materi UAS",
    title: "Teknik Sampling",
    subtitle:
      "Cara memilih sebagian anggota populasi agar representatif, membedakan Probability vs Non-Probability Sampling, dan menghitung ukuran sampel (Slovin & Strata).",
    estimatedMinutes: 20,
    examWeight: "± 6 soal PG di UAS",
    keyTakeaways: [
      "Probability Sampling memberi peluang yang diketahui dan sama/terukur bagi setiap anggota populasi untuk terpilih (bisa digeneralisasi secara statistik).",
      "Non-Probability Sampling memilih sampel berdasarkan pertimbangan tertentu tanpa peluang acak (rawan bias seleksi, cocok untuk eksplorasi awal).",
      "Stratified Random Sampling digunakan jika populasi heterogen dan terbagi dalam lapisan/strata (misal angkatan/jurusan), mengambil sampel dari SETIAP strata.",
      "Cluster Sampling membagi populasi menjadi kelompok/wilayah heterogen, lalu memilih beberapa kelompok secara acak dan mengambil SEMUA anggota di kelompok terpilih.",
    ],
    sections: [
      {
        id: "populasi-sampel",
        title: "1. Populasi, Sampel, Sensus & Kerangka Sampling",
        summary:
          "Sensus memeriksa seluruh anggota populasi (N), sedangkan sampling mengambil sebagian elemen populasi (n) karena keterbatasan waktu, biaya, dan tenaga.",
        bullets: [
          "Populasi (N): keseluruhan objek atau subjek yang memiliki karakteristik tertentu yang ingin diteliti.",
          "Sampel (n): bagian dari populasi yang diambil menggunakan metode tertentu untuk mewakili populasi.",
          "Kerangka Sampling (Sampling Frame): daftar lengkap seluruh elemen populasi yang menjadi acuan penarikan sampel acak.",
          "Sampling Error: selisih antara statistik sampel dan parameter populasi karena hanya meneliti sebagian data (bisa diperkecil dengan memperbesar n).",
          "Non-Sampling Error: kesalahan di luar penarikan sampel, seperti salah input, pertanyaan kuesioner bias, atau responden tidak jujur.",
        ],
      },
      {
        id: "probability-vs-nonprobability",
        title: "2. Probability vs Non-Probability Sampling",
        summary:
          "Ini materi paling sering keluar di soal konsep UAS! Hafalkan ciri khas tiap teknik melalui kata kuncinya.",
        table: {
          caption: "Perbandingan Lengkap 8 Teknik Sampling Utama",
          headers: ["Kategori", "Teknik Sampling", "Ciri & Cara Kerja", "Contoh Kasus Sistem Informasi"],
          rows: [
            [
              "Probability (Acak)",
              "Simple Random Sampling",
              "Setiap anggota punya peluang sama; diundi/random number generator dari populasi homogen.",
              "Mengundi 50 NIM secara acak dari daftar seluruh 500 mahasiswa SI.",
            ],
            [
              "Probability (Acak)",
              "Systematic Sampling",
              "Pilih 1 titik awal acak r, lalu ambil setiap kelipatan interval k = N/n.",
              "Mengambil log transaksi ke-5, 25, 45, 65, ... dari urutan log server.",
            ],
            [
              "Probability (Acak)",
              "Stratified Random Sampling",
              "Populasi heterogen dibagi menjadi strata homogen, lalu ambil acak dari TIAP strata secara proporsional.",
              "Mengambil sampel mahasiswa proporsional per angkatan (2023, 2024, 2025).",
            ],
            [
              "Probability (Acak)",
              "Cluster Sampling",
              "Populasi dibagi menjadi klaster (biasanya area), pilih beberapa klaster acak, semua anggota di klaster terpilih disurvei.",
              "Memilih acak 3 fakultas di UB, lalu menyurvei seluruh mahasiswa di 3 fakultas itu.",
            ],
            [
              "Non-Probability",
              "Convenience / Accidental",
              "Siapa saja yang kebetulan ditemui atau paling mudah diakses peneliti.",
              "Menyebar Google Form di grup chat yang kebetulan aktif saat itu.",
            ],
            [
              "Non-Probability",
              "Purposive / Judgmental",
              "Dipilih sengaja berdasarkan kriteria/syarat khusus sesuai tujuan riset.",
              "Memilih hanya pengguna yang sudah bertransaksi minimal 5 kali di aplikasi.",
            ],
            [
              "Non-Probability",
              "Quota Sampling",
              "Menetapkan jatah jumlah tiap kategori, tetapi pengisiannya tidak acak (siapa cepat/mudah).",
              "Target 30 pria dan 30 wanita pengunjung website tanpa pengundian acak.",
            ],
            [
              "Non-Probability",
              "Snowball Sampling",
              "Sampel awal merekomendasikan responden berikutnya (populasi sulit ditemukan).",
              "Riset keamanan siber mewawancarai bug hunter lewat referensi rekan sesama komunitas.",
            ],
          ],
        },
        callout: {
          type: "warning",
          title: "Beda Stratified vs Cluster (Langganan Soal Jebakan!)",
          content:
            "Stratified: dalam 1 strata sifatnya HOMOGEN, lalu ambil perwakilan dari SEMUA strata. Cluster: dalam 1 klaster sifatnya HETEROGEN (mirip miniatur populasi), lalu pilih BEBERAPA klaster saja dan ambil semua isinya.",
        },
      },
    ],
    formulas: [
      {
        id: "f-slovin",
        name: "Rumus Slovin (Ukuran Sampel Minimum)",
        tex: "n = \\frac{N}{1 + N e^2}",
        whenToUse: "Menentukan jumlah sampel n ketika ukuran populasi N diketahui dan tingkat kelonggaran error e ditentukan.",
        symbols: [
          { symbol: "n", meaning: "Ukuran sampel minimum (dibulatkan ke atas)" },
          { symbol: "N", meaning: "Ukuran populasi total" },
          { symbol: "e", meaning: "Batas toleransi kesalahan (desimal, misal 5% = 0,05)" },
        ],
        memoryTip: "Slovin = N dibagi (1 + N kali e kuadrat). Jangan lupa 5% harus diubah jadi 0,05 sebelum dikuadratkan (= 0,0025)!",
      },
      {
        id: "f-stratified",
        name: "Alokasi Sampel Stratified Proporsional",
        tex: "n_i = \\frac{N_i}{N} \\times n",
        whenToUse: "Membagi total sampel n ke masing-masing strata secara proporsional.",
        symbols: [
          { symbol: "n_i", meaning: "Jumlah sampel pada strata ke-i" },
          { symbol: "N_i", meaning: "Jumlah populasi pada strata ke-i" },
          { symbol: "N", meaning: "Total seluruh populasi" },
          { symbol: "n", meaning: "Total sampel yang dibutuhkan" },
        ],
        memoryTip: "Bagian per total, lalu dikali target sampel n.",
      },
      {
        id: "f-systematic",
        name: "Interval Systematic Sampling",
        tex: "k = \\frac{N}{n}",
        whenToUse: "Menentukan jarak/kelipatan pengambilan sampel pada Systematic Sampling.",
        symbols: [
          { symbol: "k", meaning: "Interval / kelipatan pengambilan" },
          { symbol: "N", meaning: "Ukuran populasi" },
          { symbol: "n", meaning: "Ukuran sampel" },
        ],
        memoryTip: "Jarak lompatan = Populasi dibagi Sampel. Sampel berikutnya selalu +k dari titik awal acak r.",
      },
    ],
    workedExamples: [
      {
        id: "ex-sampling-slovin",
        title: "Hitung Sampel Slovin + Alokasi Stratified Proporsional",
        problem:
          "Populasi mahasiswa Sistem Informasi berjumlah N = 1.000 orang yang terdiri dari Angkatan 2024 (400 orang), Angkatan 2025 (350 orang), dan Angkatan 2026 (250 orang). Jika digunakan batas kesalahan e = 5%, tentukan total sampel dengan rumus Slovin dan jumlah sampel tiap angkatan!",
        given: [
          "N = 1.000 (N₁ = 400, N₂ = 350, N₃ = 250)",
          "e = 5% = 0,05 sehingga e² = 0,0025",
        ],
        steps: [
          {
            title: "Hitung total sampel n dengan rumus Slovin",
            explanation: "Substitusikan N = 1.000 dan e = 0,05 ke rumus Slovin.",
            tex: "n = \\frac{1000}{1 + 1000(0{,}05)^2} = \\frac{1000}{1 + 2{,}5} = \\frac{1000}{3{,}5} = 285{,}71 \\approx 286",
            calculatorHint: "0.05 x² × 1000 + 1 = 3.5 -> 1000 ÷ 3.5 = 285.714 -> bulatkan ke atas jadi 286",
          },
          {
            title: "Hitung alokasi proporsional tiap angkatan",
            explanation: "Kalikan proporsi masing-masing angkatan (N_i / N) dengan total sampel n = 286.",
            tex: "n_1 = \\frac{400}{1000}\\times 286 = 114{,}4 \\approx 114, \\quad n_2 = \\frac{350}{1000}\\times 286 = 100{,}1 \\approx 100, \\quad n_3 = \\frac{250}{1000}\\times 286 = 71{,}5 \\approx 72",
            calculatorHint: "Cek total: 114 + 100 + 72 = 286 (pas!)",
          },
        ],
        conclusion: "Dibutuhkan 286 sampel: 114 dari Angkatan 2024, 100 dari Angkatan 2025, dan 72 dari Angkatan 2026.",
      },
      {
        id: "ex-sampling-sys",
        title: "Menentukan Nomor Urut pada Systematic Sampling",
        problem:
          "Dari 600 tiket helpdesk yang terurut nomor 1 sampai 600, analis ingin mengambil 30 tiket secara systematic sampling. Jika angka acak pertama terpilih r = 7, sebutkan 4 nomor tiket pertama yang terpilih dan nomor tiket terakhirnya!",
        given: ["N = 600", "n = 30", "Titik awal acak r = 7"],
        steps: [
          {
            title: "Hitung interval k",
            explanation: "Bagi ukuran populasi N dengan jumlah sampel n.",
            tex: "k = \\frac{N}{n} = \\frac{600}{30} = 20",
          },
          {
            title: "Susun barisan aritmetika sampel",
            explanation: "Mulai dari r = 7, lalu tambahkan kelipatan 20 sebanyak (n - 1) kali untuk suku ke-30.",
            tex: "\\text{Sampel: } 7,\\ 27,\\ 47,\\ 67,\\ \\dots,\\ 7 + (30-1)\\times 20 = 587",
            calculatorHint: "7 + 29 × 20 = 587",
          },
        ],
        conclusion: "4 tiket pertama adalah nomor 7, 27, 47, 67 dan tiket ke-30 bernomor 587.",
      },
    ],
    commonTraps: [
      "Memasukkan e = 5 langsung ke rumus Slovin bukannya e = 0,05 (hasilnya bakal meleset jauh!).",
      "Mengira Stratified Sampling dan Quota Sampling itu sama — padahal Stratified pakai pengacakan di tiap strata, sedangkan Quota tidak acak.",
      "Membulatkan ukuran sampel ke bawah: secara statistik ukuran sampel minimum sebaiknya dibulatkan ke atas agar margin error tetap terjaga.",
    ],
  },
  {
    slug: "pendugaan-parameter",
    order: 2,
    badge: "Bab 2 · Materi UAS",
    title: "Pendugaan Parameter",
    subtitle:
      "Menaksir nilai populasi (rata-rata & proporsi) menggunakan estimasi titik dan selang kepercayaan (Confidence Interval), serta menghitung ukuran sampel minimum.",
    estimatedMinutes: 25,
    examWeight: "± 6 soal PG di UAS",
    keyTakeaways: [
      "Pendugaan titik menghasilkan 1 angka tunggal (x-bar untuk mu, p-hat untuk p), sedangkan pendugaan interval menghasilkan rentang [batas bawah, batas atas] dengan tingkat kepercayaan (1 - alpha).",
      "Kapan pakai Z vs t pada CI rata-rata? Pakai Z jika sigma populasi diketahui (atau n > 30); pakai t (df = n - 1) jika sigma tidak diketahui dan n <= 30.",
      "Rumus umum Confidence Interval selalu berbentuk: Statistik Sampel ± (Nilai Kritis × Standard Error).",
      "Memperbesar tingkat kepercayaan (misal 95% -> 99%) memperlebar interval; memperbesar ukuran sampel n mempersempit interval (lebih presisi).",
    ],
    sections: [
      {
        id: "konsep-estimator",
        title: "1. Estimasi Titik, Estimasi Interval & Syarat Estimator Baik",
        summary:
          "Karena kita jarang mengukur seluruh populasi, parameter populasi (seperti rata-rata waktu muat halaman seluruh pengguna) diduga dari data sampel.",
        bullets: [
          "Tak Bias (Unbiased): nilai harapan estimator sama dengan parameter populasi yang diduga, misal E(x-bar) = mu.",
          "Efisien (Efficient): memiliki variansi paling kecil di antara estimator tak bias lainnya.",
          "Konsisten (Consistent): semakin besar ukuran sampel n, nilai estimator semakin mendekati parameter sebenarnya.",
          "Margin of Error (E): setengah lebar interval kepercayaan = Nilai Kritis × Standard Error.",
        ],
      },
      {
        id: "aturan-z-vs-t-ci",
        title: "2. Kapan Pakai Tabel Z vs Tabel t untuk CI?",
        summary:
          "Pemilihan distribusi kritis Z atau t menjadi penentu benar-salahnya soal hitungan Pendugaan Parameter.",
        table: {
          caption: "Panduan Cepat Memilih Rumus Interval Kepercayaan",
          headers: ["Parameter yang Diduga", "Kondisi", "Distribusi Kritis", "Standard Error (SE)"],
          rows: [
            ["Rata-rata (μ)", "σ diketahui ATAU n > 30", "Z_{α/2}", "σ / √n (atau s / √n jika n > 30)"],
            ["Rata-rata (μ)", "σ tidak diketahui DAN n ≤ 30", "t_{α/2; df = n - 1}", "s / √n"],
            ["Proporsi (p)", "Selalu (sampel besar np̂ ≥ 5, nq̂ ≥ 5)", "Z_{α/2}", "√(p̂(1 - p̂) / n)"],
          ],
        },
        callout: {
          type: "info",
          title: "Nilai Z_{α/2} yang Wajib Hafal untuk Closed Book",
          content:
            "Interval kepercayaan selalu 2-sisi (memiliki batas bawah dan batas atas), sehingga nilai alpha dibagi dua: CI 90% -> Z = 1,645 | CI 95% -> Z = 1,96 | CI 99% -> Z = 2,576.",
        },
      },
    ],
    formulas: [
      {
        id: "f-ci-mean-z",
        name: "Selang Kepercayaan Rata-Rata (Pakai Z)",
        tex: "\\bar{x} - Z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}} < \\mu < \\bar{x} + Z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}",
        whenToUse: "Menaksir rata-rata populasi μ jika σ diketahui atau ukuran sampel besar (n > 30).",
        symbols: [
          { symbol: "\\bar{x}", meaning: "Rata-rata sampel" },
          { symbol: "Z_{\\alpha/2}", meaning: "Nilai Z kritis 2-arah (1,645 utk 90%; 1,96 utk 95%; 2,576 utk 99%)" },
          { symbol: "\\sigma", meaning: "Simpangan baku populasi (ganti s jika σ tak diketahui dan n > 30)" },
          { symbol: "n", meaning: "Jumlah sampel" },
        ],
        memoryTip: "x-bar ± Z × (sigma per akar n). Bagian kanan tanda ± disebut Margin of Error (E).",
      },
      {
        id: "f-ci-mean-t",
        name: "Selang Kepercayaan Rata-Rata (Pakai t)",
        tex: "\\bar{x} - t_{\\alpha/2;\\,n-1}\\frac{s}{\\sqrt{n}} < \\mu < \\bar{x} + t_{\\alpha/2;\\,n-1}\\frac{s}{\\sqrt{n}}",
        whenToUse: "Menaksir rata-rata populasi μ jika σ TIDAK diketahui dan sampel kecil (n ≤ 30).",
        symbols: [
          { symbol: "t_{\\alpha/2;\\,n-1}", meaning: "Nilai t tabel 2-arah dengan derajat kebebasan df = n - 1" },
          { symbol: "s", meaning: "Simpangan baku sampel" },
        ],
        memoryTip: "Sama persis dengan rumus Z, hanya Z diganti t (dengan df = n - 1) dan σ diganti s.",
      },
      {
        id: "f-ci-prop",
        name: "Selang Kepercayaan Proporsi Populasi (p)",
        tex: "\\hat{p} - Z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}} < p < \\hat{p} + Z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}}",
        whenToUse: "Menaksir persentase/proporsi populasi (misal proporsi user yang klik tombol checkout).",
        symbols: [
          { symbol: "\\hat{p} = x/n", meaning: "Proporsi sukses pada sampel" },
          { symbol: "1 - \\hat{p}", meaning: "Proporsi gagal pada sampel (sering ditulis q̂)" },
        ],
        memoryTip: "Proporsi SELALU pakai Z (bukan t), dan akar p-hat kali (1 - p-hat) dibagi n berada di dalam satu akar besar.",
      },
      {
        id: "f-sample-size-ci",
        name: "Ukuran Sampel Minimum dari Margin of Error (E)",
        tex: "n = \\left(\\frac{Z_{\\alpha/2} \\cdot \\sigma}{E}\\right)^2 \\qquad \\text{atau} \\qquad n = \\frac{Z_{\\alpha/2}^2 \\cdot \\hat{p}(1 - \\hat{p})}{E^2}",
        whenToUse: "Mencari jumlah sampel minimal agar error pendugaan tidak melebihi E. Jika p̂ belum diketahui, gunakan p̂ = 0,5.",
        symbols: [
          { symbol: "E", meaning: "Margin of error maksimal yang diinginkan" },
          { symbol: "\\hat{p}", meaning: "Dugaan proporsi awal (pakai 0,5 jika tidak ada info)" },
        ],
        memoryTip: "Didapat dengan membalik rumus E = Z × SE. Selalu bulatkan hasil akhir ke atas (ceil)!",
      },
    ],
    workedExamples: [
      {
        id: "ex-ci-z",
        title: "Menghitung CI 95% Rata-Rata Waktu Respon Server (n > 30)",
        problem:
          "Dari sampel acak 36 request API sistem akademik diperoleh rata-rata waktu respon 240 ms. Diketahui simpangan baku populasi σ = 30 ms. Tentukan selang kepercayaan 95% untuk rata-rata waktu respon sebenarnya!",
        given: ["n = 36", "x̄ = 240 ms", "σ = 30 ms", "Kepercayaan 95% -> α = 0,05 -> Z_{0,025} = 1,96"],
        steps: [
          {
            title: "Hitung Standard Error (SE)",
            explanation: "Bagi σ dengan akar n.",
            tex: "SE = \\frac{\\sigma}{\\sqrt{n}} = \\frac{30}{\\sqrt{36}} = \\frac{30}{6} = 5",
          },
          {
            title: "Hitung Margin of Error (E)",
            explanation: "Kalikan nilai kritis Z_{0,025} = 1,96 dengan SE.",
            tex: "E = 1{,}96 \\times 5 = 9{,}8",
            calculatorHint: "1.96 × 5 = 9.8",
          },
          {
            title: "Bentuk Selang Kepercayaan",
            explanation: "Kurangkan dan tambahkan E terhadap rata-rata sampel x̄ = 240.",
            tex: "240 - 9{,}8 < \\mu < 240 + 9{,}8 \\implies 230{,}2 < \\mu < 249{,}8",
          },
        ],
        conclusion:
          "Dengan tingkat kepercayaan 95%, rata-rata waktu respon API sebenarnya berada di antara 230,2 ms hingga 249,8 ms.",
      },
      {
        id: "ex-ci-t",
        title: "Menghitung CI 95% dengan Sampel Kecil (n ≤ 30, Pakai t)",
        problem:
          "Seorang peneliti UX menguji 16 responden untuk mengukur skor SUS aplikasi mobile. Diperoleh rata-rata x̄ = 82 dan simpangan baku sampel s = 8. Hitung selang kepercayaan 95% untuk rata-rata skor SUS populasi (diketahui t_{0,025;15} = 2,131)!",
        given: ["n = 16 (n ≤ 30, σ tak diketahui -> pakai t)", "df = 16 - 1 = 15", "x̄ = 82, s = 8", "t_{0,025;15} = 2,131"],
        steps: [
          {
            title: "Hitung Standard Error & Margin of Error",
            explanation: "Gunakan s dan nilai tabel t dengan df = 15.",
            tex: "E = t_{0{,}025;15} \\cdot \\frac{s}{\\sqrt{n}} = 2{,}131 \\times \\frac{8}{\\sqrt{16}} = 2{,}131 \\times 2 = 4{,}262",
            calculatorHint: "8 ÷ √16 = 2 -> 2 × 2.131 = 4.262",
          },
          {
            title: "Hitung Batas Bawah & Batas Atas",
            explanation: "Kurangkan dan tambahkan 4,262 terhadap 82.",
            tex: "82 - 4{,}262 = 77{,}738 \\qquad \\text{dan} \\qquad 82 + 4{,}262 = 86{,}262",
          },
        ],
        conclusion: "Selang kepercayaan 95% untuk rata-rata skor SUS adalah [77,738 ; 86,262].",
      },
      {
        id: "ex-ci-prop",
        title: "CI Proporsi & Ukuran Sampel Minimum",
        problem:
          "Dari 100 pengguna aplikasi kasir yang disurvei, 60 orang menyatakan puas. (a) Hitung CI 95% untuk proporsi pengguna yang puas! (b) Jika survei ulang ingin menghasilkan margin of error maksimal E = 5% pada tingkat kepercayaan 95% tanpa dugaan awal p̂, berapa ukuran sampel minimumnya?",
        given: ["n = 100, x = 60 -> p̂ = 60/100 = 0,6", "CI 95% -> Z_{0,025} = 1,96", "Bagian (b): E = 0,05 dan p̂ = 0,5 (kasus terburuk)"],
        steps: [
          {
            title: "Bagian (a): Hitung CI Proporsi 95%",
            explanation: "Hitung standard error proporsi terlebih dahulu lalu kalikan 1,96.",
            tex: "E_p = 1{,}96 \\sqrt{\\frac{0{,}6(1 - 0{,}6)}{100}} = 1{,}96 \\sqrt{0{,}0024} = 1{,}96 \\times 0{,}04899 = 0{,}096",
            calculatorHint: "0.6 × 0.4 ÷ 100 = 0.0024 -> √0.0024 × 1.96 = 0.0960",
          },
          {
            title: "Tentukan Batas Interval Proporsi",
            explanation: "Rentang proporsi sekitar p̂ = 0,60.",
            tex: "0{,}60 - 0{,}096 < p < 0{,}60 + 0{,}096 \\implies 0{,}504 < p < 0{,}696",
          },
          {
            title: "Bagian (b): Hitung Sampel Minimum (p̂ = 0,5)",
            explanation: "Jika proporsi awal tidak diketahui, p̂(1 - p̂) mencapai nilai maksimum saat p̂ = 0,5 yaitu 0,25.",
            tex: "n = \\frac{(1{,}96)^2 \\cdot 0{,}5(0{,}5)}{(0{,}05)^2} = \\frac{3{,}8416 \\times 0{,}25}{0{,}0025} = \\frac{0{,}9604}{0{,}0025} = 384{,}16 \\approx 385",
            calculatorHint: "1.96 x² × 0.25 ÷ (0.05 x²) = 384.16 -> bulatkan ke atas = 385",
          },
        ],
        conclusion:
          "(a) Proporsi kepuasan berada di antara 50,4% hingga 69,6%. (b) Dibutuhkan minimal 385 responden.",
      },
    ],
    commonTraps: [
      "Menggunakan Z = 1,645 untuk CI 95%! Hati-hati: CI SELALU dua sisi, jadi untuk 95% gunakan Z_{0,025} = 1,96 (bukan 1,645).",
      "Lupa membagi dua alpha saat mencari t_{α/2; df} di tabel t (jika di tabel memakai baris 'two-tails', langsung baca kolom α = 0,05).",
      "Pada rumus sampel minimum, hasil 384,16 dibulatkan jadi 384 — seharusnya dibulatkan ke ATAS menjadi 385.",
    ],
  },
  {
    slug: "uji-rata-rata",
    order: 3,
    badge: "Bab 3 · Materi UAS",
    title: "Uji Rata-Rata (Uji Hipotesis)",
    subtitle:
      "7 Langkah Uji Hipotesis dari slide Pengujian Hipotesis: membedakan uji 1-arah vs 2-arah, memilih Uji Z vs Uji t (1 sampel, 2 sampel independen, dan berpasangan).",
    estimatedMinutes: 30,
    examWeight: "± 8 soal PG di UAS (Bobot Terbesar!)",
    keyTakeaways: [
      "H₀ selalu memuat tanda '=' (tidak berbeda / tidak ada pengaruh). H₁ menentukan arah uji: '≠' (2-arah), '>' (1-arah kanan), atau '<' (1-arah kiri).",
      "Pilih 1-sample Z jika n > 30 dan σ diketahui; pilih 1-sample t jika n ≤ 30 atau σ tidak diketahui.",
      "Untuk 2 sampel independen kecil (n ≤ 30), hitung dulu variansi gabungan S_p² baru hitung t_hitung dengan df = n₁ + n₂ - 2.",
      "Aturan keputusan universal: Tolak H₀ jika |nilai hitung| > |nilai kritis tabel| (nilai hitung jatuh di area arsiran ekor kurva).",
    ],
    sections: [
      {
        id: "h0-h1-arah",
        title: "1. Hipotesis Nol (H₀), Alternatif (H₁), Arah Uji & Galat",
        summary:
          "Berdasarkan slide Pengujian Hipotesis: hipotesis adalah pernyataan sementara yang harus dievaluasi dengan bukti data sampel.",
        bullets: [
          "Hipotesis Nol (H₀): diasumsikan benar sampai ada bukti kuat membantahnya; selalu mengandung '=' (sama dengan, tidak ada pengaruh, tidak berbeda).",
          "Hipotesis Alternatif (H₁): pernyataan tandingan yang diterima jika H₀ ditolak; mengandung '≠' (berubah/berbeda), '>' (lebih besar/meningkat), atau '<' (lebih kecil/menurun).",
          "Uji Dua Arah (Two-Tail, H₁: μ ≠ μ₀): alpha dibagi dua ke kiri dan kanan (α/2 di tiap ekor).",
          "Uji Satu Arah (One-Tail, H₁: μ > μ₀ atau μ < μ₀): seluruh alpha ditaruh di satu sisi ekor saja.",
          "Galat Tipe I (α / Taraf Nyata): menolak H₀ padahal H₀ benar. Galat Tipe II (β): gagal menolak H₀ padahal H₀ salah.",
        ],
      },
      {
        id: "tujuh-langkah",
        title: "2. 7 Langkah Wajib Uji Hipotesis (Sesuai Slide Kuliah)",
        summary:
          "Urutan pengerjaan di bawah ini persis mengikuti slide Pertemuan Pengujian Hipotesis FILKOM UB.",
        bullets: [
          "1. Tentukan formulasi H₀ dan H₁ (sekalian tentukan 1-arah atau 2-arah).",
          "2. Tentukan tingkat kepercayaan (1 - α), misal 95% = 0,95.",
          "3. Tentukan taraf nyata (α / level of significance), misal α = 0,05.",
          "4. Tentukan nilai kritis (Z_tabel atau t_tabel) sesuai α, arah uji, dan df.",
          "5. Hitung nilai statistik uji (Z_hitung atau t_hitung).",
          "6. Pengambilan keputusan (bandingkan nilai hitung dengan nilai tabel -> Tolak H₀ atau Terima H₀).",
          "7. Pengambilan kesimpulan sesuai konteks kalimat soal.",
        ],
      },
      {
        id: "peta-uji-rata",
        title: "3. Peta Memilih Statistik Uji Rata-Rata",
        summary:
          "Periksa jumlah sampel yang dibandingkan, apakah datanya berpasangan, ukuran sampel n, dan apakah simpangan baku populasi (σ) diketahui.",
        table: {
          caption: "Tabel Keputusan Uji Rata-Rata",
          headers: ["Jenis Uji", "Syarat Pemakaian", "Derajat Kebebasan (df)"],
          rows: [
            ["1-sample z-test", "1 kelompok sampel, n > 30 dan σ diketahui", "Pakai Tabel Z (tanpa df)"],
            ["2-sample z-test", "2 kelompok sampel independen, n₁,n₂ > 30 atau σ₁,σ₂ diketahui", "Pakai Tabel Z (tanpa df)"],
            ["1-sample t-test", "1 kelompok sampel, n ≤ 30 dan σ tidak diketahui (pakai s)", "df = n - 1"],
            ["2-sample t-test", "2 kelompok sampel independen, n ≤ 30 dan σ tak diketahui", "df = n₁ + n₂ - 2"],
            ["Paired t-test", "2 pengukuran berpasangan pada subjek yang sama (sebelum vs sesudah)", "df = n - 1 (n = jumlah pasang)"],
          ],
        },
      },
    ],
    formulas: [
      {
        id: "f-z-1sample",
        name: "1-Sample Z-Test",
        tex: "Z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}",
        whenToUse: "Menguji 1 rata-rata sampel terhadap target μ₀ dengan n > 30 dan σ diketahui.",
        symbols: [
          { symbol: "\\bar{x}", meaning: "Rata-rata sampel" },
          { symbol: "\\mu_0", meaning: "Nilai rata-rata pembanding pada H₀" },
          { symbol: "\\sigma", meaning: "Simpangan baku populasi" },
          { symbol: "n", meaning: "Jumlah sampel" },
        ],
        memoryTip: "(Rata-rata sampel - target H₀) dibagi (sigma per akar n).",
      },
      {
        id: "f-z-2sample",
        name: "2-Sample Z-Test",
        tex: "Z = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{\\frac{\\sigma_1^2}{n_1} + \\frac{\\sigma_2^2}{n_2}}}",
        whenToUse: "Membandingkan rata-rata 2 kelompok independen ketika n besar (>30) dan σ₁, σ₂ diketahui.",
        symbols: [
          { symbol: "\\bar{x}_1, \\bar{x}_2", meaning: "Rata-rata sampel kelompok 1 dan 2" },
          { symbol: "\\sigma_1^2, \\sigma_2^2", meaning: "Variansi populasi kelompok 1 dan 2" },
        ],
        memoryTip: "Selisih rata-rata dibagi akar dari penjumlahan (variansi per n) kedua kelompok.",
      },
      {
        id: "f-t-1sample",
        name: "1-Sample t-Test",
        tex: "t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}, \\qquad df = n - 1",
        whenToUse: "Menguji 1 rata-rata sampel terhadap target μ₀ jika n ≤ 30 dan σ tidak diketahui (memakai s).",
        symbols: [
          { symbol: "s", meaning: "Simpangan baku sampel" },
          { symbol: "df", meaning: "Derajat kebebasan = n - 1" },
        ],
        memoryTip: "Sama persis seperti 1-sample Z, hanya σ diganti s dan lihat Tabel t dengan df = n - 1.",
      },
      {
        id: "f-t-2sample",
        name: "2-Sample t-Test (Variansi Gabungan S_p²)",
        tex: "S_p^2 = \\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}, \\qquad t = \\frac{(\\bar{x}_1 - \\bar{x}_2) - d_0}{S_p \\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}}",
        whenToUse: "Membandingkan 2 sampel independen kecil (n ≤ 30) dengan asumsi variansi sama; df = n₁ + n₂ - 2.",
        symbols: [
          { symbol: "S_p", meaning: "Simpangan baku gabungan (pooled standard deviation) = √(S_p²)" },
          { symbol: "d_0", meaning: "Selisih rata-rata hipotesis nol (umumnya 0)" },
        ],
        memoryTip: "Hitung S_p² dulu (rata-rata tertimbang dari s₁² dan s₂²), akarkan jadi S_p, baru masukkan ke rumus t!",
      },
      {
        id: "f-t-paired",
        name: "Paired t-Test (Uji Pasangan t)",
        tex: "t = \\frac{\\bar{d}}{s_d / \\sqrt{n}}, \\qquad df = n - 1",
        whenToUse: "Membandingkan data berpasangan (misal waktu pengerjaan sebelum vs sesudah pakai sistem baru pada orang yang sama).",
        symbols: [
          { symbol: "\\bar{d}", meaning: "Rata-rata selisih tiap pasangan (d_i = x_{sesudah} - x_{sebelum})" },
          { symbol: "s_d", meaning: "Simpangan baku dari nilai selisih d_i" },
          { symbol: "n", meaning: "Jumlah pasangan data" },
        ],
        memoryTip: "Kurangi dulu tiap pasangan jadi kolom selisih d, lalu perlakukan persis seperti 1-sample t-test terhadap d!",
      },
    ],
    workedExamples: [
      {
        id: "ex-uji-lampu",
        title: "Kasus 1: Kualitas Lampu A (1-Sample Z-Test, 2-Arah)",
        sourceNote: "Contoh Soal 1 asli dari Slide Pengujian Hipotesis",
        problem:
          "Perusahaan lampu A mengatakan lampunya tahan pakai sekitar 800 jam. Akhir-akhir ini timbul dugaan bahwa masa pakai lampu berubah. Diuji 50 lampu, ternyata rata-ratanya 792 jam dengan simpangan baku 60 jam. Dengan α = 5%, apakah kualitas lampu mengalami perubahan?",
        given: ["μ₀ = 800 jam", "n = 50 (n > 30)", "x̄ = 792 jam", "σ = 60 jam", "α = 0,05"],
        steps: [
          {
            title: "Langkah 1–3: Hipotesis & Taraf Nyata",
            explanation: "Kata kunci 'berubah' tidak menyebut arah naik/turun -> gunakan uji 2 arah (≠) dengan α = 0,05.",
            tex: "H_0: \\mu = 800 \\qquad \\text{vs} \\qquad H_1: \\mu \\neq 800 \\quad (\\text{2 arah, } \\alpha = 0{,}05)",
          },
          {
            title: "Langkah 4: Nilai Kritis (Tabel Z)",
            explanation: "Karena 2 arah, α dibagi 2 menjadi α/2 = 0,025. Dari Tabel Z didapat Z kritis = ±1,96.",
            tex: "Z_{\\text{tabel}} = \\pm 1{,}96",
          },
          {
            title: "Langkah 5: Hitung Z_hitung",
            explanation: "Karena n = 50 (>30) dan simpangan baku diketahui, gunakan 1-sample Z-test.",
            tex: "Z_{\\text{hitung}} = \\frac{792 - 800}{60 / \\sqrt{50}} = \\frac{-8}{8{,}4853} = -0{,}94",
            calculatorHint: "60 ÷ √50 = 8.4853 -> -8 ÷ 8.4853 = -0.9428 (≈ -0.94)",
          },
          {
            title: "Langkah 6: Keputusan",
            explanation: "Nilai Z_hitung = -0,94 berada di antara -1,96 dan +1,96 (area penerimaan H₀).",
            tex: "-1{,}96 < -0{,}94 < 1{,}96 \\implies \\text{Terima } H_0",
          },
        ],
        conclusion: "Dengan tingkat kepercayaan 95%, kualitas lampu TIDAK mengalami perubahan yang signifikan.",
      },
      {
        id: "ex-uji-mesin",
        title: "Kasus 2: Mesin Baru vs Mesin Lama (2-Sample t-Test, 1-Arah)",
        sourceNote: "Contoh Soal 2 asli dari Slide Pengujian Hipotesis",
        problem:
          "Mesin baru memproduksi rata-rata 550 unit/jam selama 8 jam percobaan dengan simpangan baku 25 unit. Mesin lama memproduksi rata-rata 500 unit/jam selama 8 jam dengan simpangan baku 20 unit. Pada α = 5%, apakah mesin baru lebih baik dari mesin lama?",
        given: [
          "Mesin Baru (1): x̄₁ = 550, n₁ = 8, s₁ = 25",
          "Mesin Lama (2): x̄₂ = 500, n₂ = 8, s₂ = 20",
          "α = 0,05 (1-arah kanan karena 'lebih baik')",
        ],
        steps: [
          {
            title: "Langkah 1–4: Hipotesis & Nilai Kritis Tabel t",
            explanation: "Sampel kecil (n₁ = 8, n₂ = 8 ≤ 30) membandingkan 2 sampel independen -> 2-sample t-test dengan df = n₁ + n₂ - 2.",
            tex: "H_0: \\mu_1 = \\mu_2, \\quad H_1: \\mu_1 > \\mu_2 \\quad (\\text{1 arah}), \\quad df = 8 + 8 - 2 = 14 \\implies t_{\\text{tabel}} = 1{,}761",
          },
          {
            title: "Langkah 5a: Hitung Variansi Gabungan (S_p² & S_p)",
            explanation: "Hitung dulu S_p² sebelum masuk ke rumus t_hitung.",
            tex: "S_p^2 = \\frac{(8-1)(25)^2 + (8-1)(20)^2}{8 + 8 - 2} = \\frac{4375 + 2800}{14} = 512{,}5 \\implies S_p = \\sqrt{512{,}5} \\approx 22{,}638",
            calculatorHint: "7×625 + 7×400 = 7175 -> 7175 ÷ 14 = 512.5 -> √512.5 = 22.638 (di slide dibulatkan 22,63)",
          },
          {
            title: "Langkah 5b: Hitung t_hitung",
            explanation: "Substitusikan S_p ke rumus 2-sample t-test (dengan S_p = 22,63 sesuai slide menghasilkan 4,418).",
            tex: "t_{\\text{hitung}} = \\frac{(550 - 500) - 0}{22{,}63 \\sqrt{\\frac{1}{8} + \\frac{1}{8}}} = \\frac{50}{22{,}63 \\times 0{,}5} = 4{,}418",
            calculatorHint: "1/8 + 1/8 = 0.25 -> √0.25 = 0.5 -> 22.63 × 0.5 = 11.315 -> 50 ÷ 11.315 = 4.419 (≈ 4,418)",
          },
          {
            title: "Langkah 6: Keputusan",
            explanation: "Bandingkan t_hitung dengan t_tabel.",
            tex: "t_{\\text{hitung}} = 4{,}418 > t_{\\text{tabel}} = 1{,}761 \\implies \\text{Tolak } H_0",
          },
        ],
        conclusion: "Dengan tingkat kesalahan 5%, disimpulkan bahwa mesin baru lebih baik daripada mesin lama.",
      },
      {
        id: "ex-uji-latihan1",
        title: "Latihan Slide 1: Nilai Ujian Statistika (1-Sample Z, 1-Arah)",
        sourceNote: "Latihan No. 1 asli dari Slide Pengujian Hipotesis (halaman 25)",
        problem:
          "Universitas menyatakan rata-rata nilai ujian Statistika adalah 75. Dosen menduga metode berbasis proyek meningkatkan rata-rata menjadi lebih dari 75. Diambil sampel 100 mahasiswa dengan rata-rata 78 dan diketahui simpangan baku populasi 10. Ujilah pada α = 5%!",
        given: ["μ₀ = 75", "n = 100", "x̄ = 78", "σ = 10", "α = 0,05 (1-arah kanan)"],
        steps: [
          {
            title: "Hipotesis & Nilai Kritis",
            explanation: "Kata kunci 'meningkatkan / lebih dari 75' -> uji 1-arah kanan. Untuk α = 0,05 1-arah, Z_tabel = 1,645.",
            tex: "H_0: \\mu = 75, \\quad H_1: \\mu > 75 \\implies Z_{\\text{tabel}} = 1{,}645",
          },
          {
            title: "Hitung Z_hitung & Keputusan",
            explanation: "Gunakan 1-sample Z-test karena n = 100 > 30 dan σ diketahui.",
            tex: "Z_{\\text{hitung}} = \\frac{78 - 75}{10 / \\sqrt{100}} = \\frac{3}{1} = 3{,}00 > 1{,}645 \\implies \\text{Tolak } H_0",
            calculatorHint: "10 ÷ √100 = 1 -> (78 - 75) ÷ 1 = 3",
          },
        ],
        conclusion: "Terdapat cukup bukti pada α = 5% bahwa rata-rata nilai ujian mahasiswa meningkat lebih dari 75.",
      },
      {
        id: "ex-uji-helpdesk",
        title: "Latihan Slide 2: Helpdesk Information System (1-Sample t, 2-Arah)",
        sourceNote: "Latihan No. 2 asli dari Slide Pengujian Hipotesis (halaman 25)",
        problem:
          "Perusahaan menetapkan rata-rata penyelesaian tiket Helpdesk Information System adalah 60 menit. Analis mengambil sampel 12 tiket dan mendapat rata-rata 65 menit dengan simpangan baku sampel 8 menit. Pada α = 5%, ujilah apakah rata-rata waktu penyelesaian berbeda secara signifikan dari 60 menit!",
        given: ["μ₀ = 60 menit", "n = 12 (n ≤ 30, σ tak diketahui)", "x̄ = 65 menit", "s = 8 menit", "α = 0,05 (2-arah)"],
        steps: [
          {
            title: "Hipotesis & Nilai Kritis Tabel t",
            explanation: "Kata kunci 'berbeda secara signifikan' -> uji 2-arah. Karena n = 12 dan memakai s, gunakan Tabel t dengan df = 12 - 1 = 11 dan α 2-arah = 0,05.",
            tex: "H_0: \\mu = 60, \\quad H_1: \\mu \\neq 60, \\quad df = 11 \\implies t_{\\text{tabel}} = \\pm 2{,}201",
          },
          {
            title: "Hitung t_hitung & Keputusan",
            explanation: "Hitung statistik uji t satu sampel.",
            tex: "t_{\\text{hitung}} = \\frac{65 - 60}{8 / \\sqrt{12}} = \\frac{5}{2{,}3094} = 2{,}165",
            calculatorHint: "8 ÷ √12 = 2.3094 -> 5 ÷ 2.3094 = 2.165",
          },
          {
            title: "Bandingkan t_hitung dengan t_tabel",
            explanation: "Karena 2,165 masih lebih kecil dari 2,201 (berada di dalam daerah penerimaan).",
            tex: "-2{,}201 < 2{,}165 < 2{,}201 \\implies \\text{Terima (Gagal Tolak) } H_0",
          },
        ],
        conclusion: "Pada taraf signifikansi 5%, rata-rata waktu penyelesaian tiket TIDAK berbeda secara signifikan dari 60 menit.",
      },
    ],
    commonTraps: [
      "Lupa menentukan 1-arah vs 2-arah: kata 'berubah / berbeda' = 2-arah (α/2), kata 'meningkat / lebih baik / lebih cepat / menurun' = 1-arah (α penuh).",
      "Memakai Z = 1,96 saat n ≤ 30 dan σ tidak diketahui — seharusnya pakai Tabel t dengan df = n - 1.",
      "Tertukar antara 2-sample t independen (2 kelompok berbeda) dan Paired t-test (1 kelompok diukur sebelum & sesudah).",
    ],
  },
  {
    slug: "uji-chi-square",
    order: 4,
    badge: "Bab 4 · Materi UAS",
    title: "Uji Chi-Square (χ²)",
    subtitle:
      "Uji non-parametrik untuk data kategorikal: Uji Kecocokan (Goodness of Fit) dan Uji Independensi pada Tabel Kontingensi r × c.",
    estimatedMinutes: 25,
    examWeight: "± 7 soal PG di UAS",
    keyTakeaways: [
      "Chi-Square menguji data kategori (frekuensi observasi O vs frekuensi harapan E), bukan rata-rata.",
      "Nilai χ² selalu bernilai >= 0 (tidak pernah negatif) dan uji Chi-Square selalu menggunakan ekor kanan: Tolak H₀ jika χ²_hitung > χ²_tabel.",
      "Goodness of Fit membandingkan 1 variabel dengan k kategori: df = k - 1.",
      "Uji Independensi (Tabel Kontingensi r × c) menguji hubungan 2 variabel kategori: E_ij = (Total Baris_i × Total Kolom_j) / N, dengan df = (r - 1)(c - 1).",
    ],
    sections: [
      {
        id: "jenis-chi-square",
        title: "1. Dua Jenis Utama Uji Chi-Square di UAS",
        summary:
          "Walau rumusnya sama yaitu membandingkan frekuensi pengamatan (O = Observed) dan frekuensi harapan (E = Expected), konteks dan cara mencari df berbeda.",
        table: {
          caption: "Perbandingan Goodness of Fit vs Uji Independensi",
          headers: ["Aspek", "Goodness of Fit (Kecocokan)", "Uji Independensi (Kontingensi)"],
          rows: [
            ["Jumlah Variabel", "1 variabel kategorikal (k kategori)", "2 variabel kategorikal (r baris × c kolom)"],
            ["Tujuan", "Menguji apakah distribusi sesuai proporsi teori/merata", "Menguji apakah kedua variabel saling bebas atau berhubungan"],
            ["H₀", "Proporsi data sesuai harapan / seragam", "Kedua variabel independen (tidak ada hubungan)"],
            ["H₁", "Minimal ada satu kategori tidak sesuai harapan", "Kedua variabel dependen (ada hubungan)"],
            ["Cara Hitung E", "E_i = N × p_i (atau N / k jika seragam)", "E_{ij} = (Total Baris_i × Total Kolom_j) / N"],
            ["Derajat Kebebasan (df)", "df = k - 1", "df = (r - 1)(c - 1)"],
          ],
        },
        callout: {
          type: "warning",
          title: "Catatan Penting dari Tabel Chi-Square PDF Kuliah!",
          content:
            "Pada file Tabel Nilai Kritis Chi-Square yang kamu upload, kolom ke-4 tertulis '0,001' namun angka-angkanya (misal df=1 -> 6,635; df=2 -> 9,210) sebenarnya adalah taraf nyata α = 0,01! Jangan tertukar dengan kolom ke-5 (α = 0,005).",
        },
      },
      {
        id: "syarat-chi-square",
        title: "2. Syarat & Aturan Keputusan Chi-Square",
        summary:
          "Perhatikan syarat validitas sel dan cara menentukan tolak/terima H₀.",
        bullets: [
          "Data harus berupa frekuensi (jumlah cacahan), bukan persentase atau nilai rata-rata.",
          "Setiap frekuensi harapan (E_ij) sebaiknya minimal 5 (E_ij ≥ 5).",
          "Aturan Keputusan: Jika χ²_hitung > χ²_tabel -> Tolak H₀. Jika χ²_hitung ≤ χ²_tabel -> Gagal Tolak (Terima) H₀.",
        ],
      },
    ],
    formulas: [
      {
        id: "f-chi-stat",
        name: "Statistik Uji Chi-Square (χ²)",
        tex: "\\chi^2_{\\text{hitung}} = \\sum \\frac{(O - E)^2}{E}",
        whenToUse: "Berlaku untuk Goodness of Fit maupun Tabel Kontingensi.",
        symbols: [
          { symbol: "O", meaning: "Frekuensi observasi (hasil pengamatan di soal)" },
          { symbol: "E", meaning: "Frekuensi harapan (expected frequency)" },
        ],
        memoryTip: "Kurangi O dengan E, kuadratkan, lalu bagi E (bukan dibagi O!). Jumlahkan semua sel.",
      },
      {
        id: "f-chi-expected-contingency",
        name: "Frekuensi Harapan & df Tabel Kontingensi",
        tex: "E_{ij} = \\frac{\\text{Total Baris}_i \\times \\text{Total Kolom}_j}{N}, \\qquad df = (r - 1)(c - 1)",
        whenToUse: "Mencari nilai E pada setiap sel tabel silang berukuran r baris × c kolom.",
        symbols: [
          { symbol: "N", meaning: "Grand total seluruh observasi" },
          { symbol: "r, c", meaning: "Banyaknya baris kategori (r) dan kolom kategori (c) — bukan termasuk baris/kolom Total!" },
        ],
        memoryTip: "Total Baris kali Total Kolom dibagi Grand Total. Untuk tabel 2×2, df selalu = (2-1)(2-1) = 1.",
      },
    ],
    workedExamples: [
      {
        id: "ex-chi-gof",
        title: "Goodness of Fit: Preferensi Metode Pembayaran E-Commerce",
        problem:
          "Dari 200 mahasiswa, preferensi metode pembayaran adalah: QRIS = 70, Virtual Account = 55, E-Wallet = 45, dan Kartu Debit = 30. Pada α = 5%, ujilah apakah keempat metode disukai secara merata (sama banyak)!",
        given: [
          "N = 200, k = 4 kategori",
          "O = [70, 55, 45, 30]",
          "H₀: Keempat metode disukai merata (E = 200 / 4 = 50 tiap kategori)",
          "α = 0,05, df = 4 - 1 = 3 -> χ²_tabel = 7,815",
        ],
        steps: [
          {
            title: "Hitung (O - E)² / E untuk tiap kategori",
            explanation: "Gunakan E = 50 untuk setiap kategori.",
            tex: "\\frac{(70-50)^2}{50} + \\frac{(55-50)^2}{50} + \\frac{(45-50)^2}{50} + \\frac{(30-50)^2}{50} = \\frac{400 + 25 + 25 + 400}{50} = \\frac{850}{50} = 17{,}0",
            calculatorHint: "(400 + 25 + 25 + 400) ÷ 50 = 17",
          },
          {
            title: "Bandingkan dengan Nilai Kritis Tabel",
            explanation: "Pada df = 3 dan α = 0,05, χ²_tabel = 7,815.",
            tex: "\\chi^2_{\\text{hitung}} = 17{,}0 > \\chi^2_{\\text{tabel}} = 7{,}815 \\implies \\text{Tolak } H_0",
          },
        ],
        conclusion: "Preferensi metode pembayaran TIDAK merata secara signifikan (QRIS paling dominan).",
      },
      {
        id: "ex-chi-indep",
        title: "Uji Independensi (2×2): Tema UI vs Keberhasilan Checkout",
        problem:
          "Pengujian A/B pada 200 sesi pengguna: Pengguna Dark Mode: 70 berhasil, 30 batal (Total 100). Pengguna Light Mode: 50 berhasil, 50 batal (Total 100). Pada α = 5%, apakah terdapat hubungan antara tema UI dan keberhasilan checkout?",
        given: [
          "N = 200; Baris Dark = 100, Light = 100; Kolom Berhasil = 120, Batal = 80",
          "df = (2 - 1)(2 - 1) = 1 -> χ²_{0,05; 1} = 3,841",
        ],
        steps: [
          {
            title: "Hitung Frekuensi Harapan (E) untuk ke-4 sel",
            explanation: "E = (Total Baris × Total Kolom) / 200.",
            tex: "E_{\\text{Dark,Berhasil}} = E_{\\text{Light,Berhasil}} = \\frac{100 \\times 120}{200} = 60, \\qquad E_{\\text{Dark,Batal}} = E_{\\text{Light,Batal}} = \\frac{100 \\times 80}{200} = 40",
          },
          {
            title: "Hitung χ²_hitung",
            explanation: "Jumlahkan (O - E)² / E dari keempat sel.",
            tex: "\\chi^2 = \\frac{(70-60)^2}{60} + \\frac{(30-40)^2}{40} + \\frac{(50-60)^2}{60} + \\frac{(50-40)^2}{40} = 1{,}667 + 2{,}5 + 1{,}667 + 2{,}5 = 8{,}333",
            calculatorHint: "(100÷60) + (100÷40) + (100÷60) + (100÷40) = 8.333",
          },
          {
            title: "Pengambilan Keputusan",
            explanation: "Bandingkan χ²_hitung = 8,333 dengan χ²_tabel = 3,841.",
            tex: "8{,}333 > 3{,}841 \\implies \\text{Tolak } H_0",
          },
        ],
        conclusion: "Ada hubungan yang signifikan antara tema UI dan keberhasilan checkout pada taraf nyata 5%.",
      },
    ],
    commonTraps: [
      "Membagi (O - E)² dengan O padahal seharusnya dibagi dengan E!",
      "Menghitung df tabel kontingensi dengan ikut memasukkan baris/kolom Total — baris/kolom Total TIDAK dihitung dalam r dan c.",
      "Mengira nilai χ² bisa negatif seperti Z atau t — karena pembilang (O - E)² dikuadratkan dan E positif, χ² tidak mungkin negatif.",
    ],
  },
  {
    slug: "regresi-linear",
    order: 5,
    badge: "Bab 5 · Materi UAS",
    title: "Regresi Linear Sederhana",
    subtitle:
      "Memodelkan pengaruh variabel bebas X terhadap variabel terikat Y dengan persamaan garis Y = a + bX (Ordinary Least Squares) untuk melakukan prediksi.",
    estimatedMinutes: 25,
    examWeight: "± 7 soal PG di UAS",
    keyTakeaways: [
      "Regresi mengukur PENGARUH X terhadap Y sekaligus memprediksi nilai Y, berbeda dengan korelasi yang hanya mengukur kekuatan hubungan.",
      "X adalah variabel bebas/independen/prediktor (sumbu horizontal); Y adalah variabel terikat/dependen/respon (sumbu vertikal).",
      "Hitung slope (b) TERLEBIH DAHULU, baru hitung intercept (a) menggunakan nilai b tersebut.",
      "Tanda b menunjukkan arah pengaruh: b > 0 pengaruh positif (X naik -> Y naik), b < 0 pengaruh negatif (X naik -> Y turun).",
    ],
    sections: [
      {
        id: "konsep-regresi",
        title: "1. Variabel X vs Y dan Makna Koefisien a & b",
        summary:
          "Sesuai slide Analisis Regresi Linier Pertemuan 14: garis regresi adalah garis taksiran terbaik yang mewakili pola sebaran data (metode kuadrat terkecil).",
        bullets: [
          "X (Variabel Bebas / Prediktor / Input): variabel yang mempengaruhi, misal Biaya Promosi atau Pengalaman Kerja.",
          "Y (Variabel Terikat / Respon / Output): variabel yang dipengaruhi, misal Volume Penjualan atau Omzet.",
          "a (Konstanta / Intercept): nilai prediksi Y ketika X = 0 (titik potong sumbu Y).",
          "b (Koefisien Regresi / Slope): besarnya perubahan nilai Y setiap kali X naik 1 satuan.",
        ],
      },
      {
        id: "tabel-bantu-regresi",
        title: "2. Trik Cepat Hitung Pakai Tabel Bantu & Kalkulator",
        summary:
          "Jika soal memberikan data tabel X dan Y (biasanya n = 5 sampai 8), buat kolom bantu: X², Y² (jika sekalian ditanya korelasi), dan X·Y lalu jumlahkan masing-masing kolom.",
        callout: {
          type: "tip",
          title: "Urutan Pencet Kalkulator Agar Tidak Salah",
          content:
            "1) Cari ΣX, ΣY, ΣX², dan ΣXY. 2) Hitung pembilang b = n·ΣXY - (ΣX)(ΣY). 3) Hitung penyebut b = n·ΣX² - (ΣX)². 4) Bagi pembilang/penyebut -> dapat b. 5) Hitung a = (ΣY - b·ΣX)/n. Simpan nilai b lengkap di memori kalkulator sebelum menghitung a!",
        },
      },
    ],
    formulas: [
      {
        id: "f-regresi-eq",
        name: "Persamaan Umum Regresi Linear Sederhana",
        tex: "\\hat{Y} = a + bX",
        whenToUse: "Menuliskan model persamaan atau memprediksi nilai Y jika X diketahui.",
        symbols: [
          { symbol: "\\hat{Y}", meaning: "Nilai dugaan/prediksi variabel terikat Y" },
          { symbol: "a", meaning: "Konstanta (intercept sumbu Y)" },
          { symbol: "b", meaning: "Kemiringan garis (slope / koefisien regresi)" },
          { symbol: "X", meaning: "Nilai variabel bebas (prediktor)" },
        ],
        memoryTip: "Y topi = a + bX (a sendirian, b menempel dengan X).",
      },
      {
        id: "f-regresi-b",
        name: "Rumus Koefisien Regresi / Slope (b)",
        tex: "b = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{n\\sum X^2 - (\\sum X)^2}",
        whenToUse: "Langkah pertama mencari parameter regresi dari ringkasan sigma.",
        symbols: [
          { symbol: "n", meaning: "Banyaknya pasangan data (X, Y)" },
          { symbol: "\\sum XY", meaning: "Jumlah hasil kali tiap pasangan X_i · Y_i" },
          { symbol: "\\sum X^2", meaning: "Jumlah kuadrat nilai X (masing-masing dikuadratkan lalu dijumlah)" },
          { symbol: "(\\sum X)^2", meaning: "Jumlah X dikuadratkan totalnya" },
        ],
        memoryTip: "Hati-hati! ΣX² berbeda dengan (ΣX)². Yang bawah hanya memuat variabel X (tanpa Y).",
      },
      {
        id: "f-regresi-a",
        name: "Rumus Konstanta / Intercept (a)",
        tex: "a = \\frac{\\sum Y - b\\sum X}{n} = \\bar{Y} - b\\bar{X}",
        whenToUse: "Langkah kedua setelah nilai b ditemukan.",
        symbols: [
          { symbol: "\\bar{Y}", meaning: "Rata-rata nilai Y = ΣY / n" },
          { symbol: "\\bar{X}", meaning: "Rata-rata nilai X = ΣX / n" },
        ],
        memoryTip: "Garis regresi selalu melewati titik pusat (X-bar, Y-bar), jadi a = Y-bar - b·X-bar.",
      },
    ],
    workedExamples: [
      {
        id: "ex-regresi-roti",
        title: "Kasus 1: Biaya Promosi vs Volume Penjualan Roti",
        sourceNote: "Contoh asli Slide Pertemuan 14 (Analisis Regresi Linier)",
        problem:
          "Diketahui data 5 tahun biaya promosi X (juta rupiah) dan volume penjualan roti Y (ratusan potong): (2,5), (4,6), (5,8), (7,10), (8,11). Tentukan persamaan regresinya dan prediksi volume penjualan jika biaya promosi X = 10 juta!",
        given: [
          "n = 5",
          "ΣX = 2 + 4 + 5 + 7 + 8 = 26",
          "ΣY = 5 + 6 + 8 + 10 + 11 = 40",
          "ΣX² = 4 + 16 + 25 + 49 + 64 = 158",
          "ΣXY = 10 + 24 + 40 + 70 + 88 = 232",
        ],
        steps: [
          {
            title: "Hitung slope b",
            explanation: "Masukkan nilai sigma ke rumus b.",
            tex: "b = \\frac{5(232) - (26)(40)}{5(158) - (26)^2} = \\frac{1160 - 1040}{790 - 676} = \\frac{120}{114} = 1{,}0526 \\approx 1{,}053",
            calculatorHint: "(5×232 - 26×40) ÷ (5×158 - 26²) = 120 ÷ 114 = 1.0526",
          },
          {
            title: "Hitung intercept a",
            explanation: "Gunakan rata-rata Ȳ = 40/5 = 8 dan X̄ = 26/5 = 5,2.",
            tex: "a = 8 - (1{,}0526 \\times 5{,}2) = 8 - 5{,}4737 = 2{,}5263 \\approx 2{,}530",
            calculatorHint: "8 - (1.05263 × 5.2) = 2.5263 (di slide ditulis 2,530 karena pembulatan)",
          },
          {
            title: "Prediksi Volume Penjualan saat X = 10 juta",
            explanation: "Substitusikan X = 10 ke persamaan Y = 2,530 + 1,053X.",
            tex: "\\hat{Y} = 2{,}530 + 1{,}053(10) = 13{,}06\\text{ ratusan potong} = 1.306\\text{ potong roti}",
            calculatorHint: "Catatan: di slide tertulis 1300,06 (salah ketik dari 13,06 × 100 = 1.306 potong).",
          },
        ],
        conclusion:
          "Persamaannya Y = 2,530 + 1,053X. Setiap kenaikan biaya promosi 1 juta meningkatkan penjualan sebesar 105,3 potong roti, dan pada promosi 10 juta diprediksi terjual ~1.306 potong roti.",
      },
      {
        id: "ex-regresi-omzet",
        title: "Kasus 2: Pengalaman Kerja vs Omzet Penjualan",
        sourceNote: "Soal Latihan asli Slide Pertemuan 14 (halaman 13–14)",
        problem:
          "Diketahui 8 data pengalaman kerja X (tahun) dan omzet Y (ribuan): (2,5), (3,8), (2,8), (5,7), (6,11), (1,3), (4,10), (1,4). Tentukan a, b, persamaan regresi, dan omzet karyawan berpengalaman 3,5 tahun!",
        given: [
          "n = 8",
          "ΣX = 24, ΣY = 56",
          "ΣX² = 96, ΣY² = 448, ΣXY = 198",
        ],
        steps: [
          {
            title: "Hitung nilai b",
            explanation: "Substitusikan ringkasan sigma ke rumus b.",
            tex: "b = \\frac{8(198) - (24)(56)}{8(96) - 24^2} = \\frac{1584 - 1344}{768 - 576} = \\frac{240}{192} = 1{,}25",
            calculatorHint: "240 ÷ 192 = 1.25",
          },
          {
            title: "Hitung nilai a",
            explanation: "Gunakan Ȳ = 56/8 = 7 dan X̄ = 24/8 = 3.",
            tex: "a = 7 - 1{,}25(3) = 7 - 3{,}75 = 3{,}25",
          },
          {
            title: "Prediksi untuk X = 3,5 tahun",
            explanation: "Masukkan X = 3,5 ke persamaan Y = 3,25 + 1,25X.",
            tex: "\\hat{Y} = 3{,}25 + 1{,}25(3{,}5) = 3{,}25 + 4{,}375 = 7{,}625",
          },
        ],
        conclusion: "Persamaan regresi adalah Y = 3,25 + 1,25X dan dugaan omzet untuk X = 3,5 tahun adalah 7,625 (ribuan).",
      },
    ],
    commonTraps: [
      "Tertukar menghitung nilai a dulu sebelum b — secara rumus b tidak membutuhkan a, tapi a membutuhkan b!",
      "Mengkuadratkan (ΣX)² tetapi lupa bahwa ΣX² artinya kuadratkan tiap X dulu baru dijumlah.",
      "Salah menentukan X dan Y di soal cerita: selalu cari mana yang menjadi 'penyebab/prediktor' (X) dan mana yang menjadi 'akibat/target prediksi' (Y).",
    ],
  },
  {
    slug: "korelasi",
    order: 6,
    badge: "Bab 6 · Materi UAS",
    title: "Korelasi (Pearson, Determinasi & Spearman)",
    subtitle:
      "Mengukur derajat keeratan dan arah hubungan linear antar dua variabel (r), kontribusi keragaman (R²), uji signifikansi t, serta korelasi rank Spearman.",
    estimatedMinutes: 25,
    examWeight: "± 6 soal PG di UAS",
    keyTakeaways: [
      "Nilai koefisien korelasi Pearson (r) SELALU berada di rentang -1 <= r <= +1 (jika dihitung > 1 atau < -1 berarti pasti salah hitung!).",
      "Tanda r (+ atau -) menunjukkan ARAH hubungan; besarnya |r| menunjukkan KEKUATAN hubungan. r = -0,90 lebih kuat daripada r = +0,65!",
      "Koefisien Determinasi R² = r² × 100% menyatakan persentase variasi Y yang dapat dijelaskan oleh X.",
      "Korelasi tinggi TIDAK otomatis membuktikan hubungan sebab-akibat (kausalitas).",
    ],
    sections: [
      {
        id: "interpretasi-r",
        title: "1. Interpretasi Nilai Koefisien Korelasi (r)",
        summary:
          "Korelasi menjawab 'seberapa erat hubungan linear dua variabel dan ke arah mana', tanpa harus menentukan mana penyebabnya.",
        table: {
          caption: "Pedoman Interpretasi Kekuatan Korelasi |r|",
          headers: ["Rentang |r|", "Tingkat Hubungan", "Makna"],
          rows: [
            ["0,00 – 0,199", "Sangat lemah / hampir tidak ada", "Titik pencar acak, tidak membentuk pola garis"],
            ["0,20 – 0,399", "Lemah", "Pola garis samar, sebaran masih sangat melebar"],
            ["0,40 – 0,599", "Sedang / cukup kuat", "Pola arah mulai tampak jelas"],
            ["0,60 – 0,799", "Kuat", "Titik data mengelompok cukup rapat mengikuti garis"],
            ["0,80 – 1,000", "Sangat kuat (sempurna jika ±1)", "Titik hampir tepat berada pada garis lurus"],
          ],
        },
        callout: {
          type: "tip",
          title: "Hubungan Tanda Slope Regresi (b) dan Korelasi (r)",
          content:
            "Perhatikan pembilang rumus b dan r: KEDUANYA SAMA PERSIS yaitu n·ΣXY - (ΣX)(ΣY)! Artinya jika b bertanda positif maka r PASTI positif, dan jika b negatif maka r PASTI negatif.",
        },
      },
      {
        id: "pearson-vs-spearman",
        title: "2. Pearson Product Moment vs Rank Spearman",
        summary:
          "Gunakan Pearson untuk data numerik (Interval/Rasio) yang berdistribusi normal, dan gunakan Rank Spearman jika datanya berupa peringkat (Ordinal) atau tidak normal.",
        bullets: [
          "Pearson (r): menghitung langsung nilai angka X dan Y.",
          "Koefisien Determinasi (R²): r² × 100%. Sisanya (100% - R²) dijelaskan oleh faktor lain di luar model.",
          "Rank Spearman (ρ): mengubah data menjadi ranking 1..n terlebih dahulu, lalu menghitung selisih ranking d_i = R(X_i) - R(Y_i).",
        ],
      },
    ],
    formulas: [
      {
        id: "f-pearson-r",
        name: "Korelasi Pearson Product Moment (r)",
        tex: "r = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{\\sqrt{\\left[n\\sum X^2 - (\\sum X)^2\\right]\\left[n\\sum Y^2 - (\\sum Y)^2\\right]}}",
        whenToUse: "Mengukur kekuatan dan arah hubungan linear dua variabel skala Interval/Rasio.",
        symbols: [
          { symbol: "r", meaning: "Koefisien korelasi Pearson (-1 ≤ r ≤ 1)" },
          { symbol: "\\sum Y^2", meaning: "Jumlah kuadrat nilai Y" },
        ],
        memoryTip: "Pembilangnya sama persis dengan slope b! Penyebutnya adalah akar dari (bagian bawah X) dikali (bagian bawah Y).",
      },
      {
        id: "f-r-squared",
        name: "Koefisien Determinasi (R²)",
        tex: "R^2 = r^2 \\times 100\\%",
        whenToUse: "Mengetahui berapa persen keragaman variabel Y yang mampu dijelaskan oleh variabel X.",
        symbols: [
          { symbol: "R^2", meaning: "Koefisien determinasi (0% sampai 100%)" },
        ],
        memoryTip: "Tinggal kuadratkan r lalu kali 100%. Misal r = -0,8 -> R² = 0,64 = 64% (selalu positif!).",
      },
      {
        id: "f-t-corr",
        name: "Uji Signifikansi Korelasi (Uji t)",
        tex: "t_{\\text{hitung}} = \\frac{r\\sqrt{n - 2}}{\\sqrt{1 - r^2}}, \\qquad df = n - 2",
        whenToUse: "Menguji H₀: ρ = 0 (tidak ada korelasi di populasi) vs H₁: ρ ≠ 0.",
        symbols: [
          { symbol: "n - 2", meaning: "Derajat kebebasan (df) untuk korelasi" },
        ],
        memoryTip: "Ingat df korelasi adalah n - 2 (karena ada 2 parameter regresi/variabel).",
      },
      {
        id: "f-spearman",
        name: "Korelasi Rank Spearman (ρ)",
        tex: "\\rho = 1 - \\frac{6\\sum d_i^2}{n(n^2 - 1)}",
        whenToUse: "Mengukur korelasi data berskala Ordinal (peringkat) atau sampel kecil tidak normal.",
        symbols: [
          { symbol: "d_i", meaning: "Selisih peringkat X dan peringkat Y pada objek ke-i" },
          { symbol: "n", meaning: "Jumlah pasangan peringkat" },
        ],
        memoryTip: "1 dikurangi (6 kali jumlah d kuadrat) dibagi n(n² - 1).",
      },
    ],
    workedExamples: [
      {
        id: "ex-korelasi-pearson",
        title: "Hitung Pearson r, Determinasi R², dan Uji t (Data Omzet Bab 5)",
        problem:
          "Melanjutkan data Pengalaman Kerja (X) dan Omzet (Y) dari Bab 5 (n = 8, ΣX = 24, ΣY = 56, ΣX² = 96, ΣY² = 448, ΣXY = 198). Hitung koefisien korelasi Pearson (r), koefisien determinasi (R²), dan uji signifikansinya pada α = 5% (t_{0,025; 6} = 2,447)!",
        given: [
          "n = 8, ΣX = 24, ΣY = 56",
          "ΣX² = 96, ΣY² = 448, ΣXY = 198",
          "df = 8 - 2 = 6 -> t_{0,025; 6} = 2,447",
        ],
        steps: [
          {
            title: "Hitung Koefisien Korelasi Pearson (r)",
            explanation: "Hitung pembilang dan penyebut secara terpisah agar rapi di kalkulator.",
            tex: "r = \\frac{8(198) - (24)(56)}{\\sqrt{[8(96) - 24^2][8(448) - 56^2]}} = \\frac{240}{\\sqrt{192 \\times 448}} = \\frac{240}{\\sqrt{86016}} = \\frac{240}{293{,}285} = 0{,}818",
            calculatorHint: "192 × 448 = 86016 -> √86016 = 293.2848 -> 240 ÷ 293.2848 = 0.8183",
          },
          {
            title: "Hitung Koefisien Determinasi (R²)",
            explanation: "Kuadratkan nilai r lalu kalikan 100%.",
            tex: "R^2 = (0{,}8183)^2 \\times 100\\% = 0{,}6696 \\times 100\\% = 66{,}96\\%",
            calculatorHint: "0.8183 x² = 0.6696 -> 66,96% (sisanya 33,04% faktor lain)",
          },
          {
            title: "Uji Signifikansi Korelasi (t_hitung)",
            explanation: "Uji H₀: ρ = 0 vs H₁: ρ ≠ 0 dengan df = 6.",
            tex: "t_{\\text{hitung}} = \\frac{0{,}8183\\sqrt{8 - 2}}{\\sqrt{1 - 0{,}6696}} = \\frac{2{,}0044}{0{,}5748} = 3{,}487 > 2{,}447 \\implies \\text{Tolak } H_0",
          },
        ],
        conclusion:
          "Korelasi sangat kuat dan positif (r = 0,818) serta signifikan secara statistik. Pengalaman kerja menjelaskan 66,96% variasi omzet penjualan, sementara 33,04% dipengaruhi faktor lain.",
      },
      {
        id: "ex-korelasi-spearman",
        title: "Hitung Korelasi Rank Spearman (Data Peringkat)",
        problem:
          "Lima aplikasi e-learning dinilai oleh 2 juri (UI dan UX) dengan peringkat masing-masing: App A(1,1), B(2,3), C(3,2), D(4,5), E(5,4). Hitung koefisien korelasi Rank Spearman (ρ)!",
        given: [
          "n = 5",
          "Selisih peringkat d = [1-1, 2-3, 3-2, 4-5, 5-4] = [0, -1, 1, -1, 1]",
          "Σd² = 0 + 1 + 1 + 1 + 1 = 4",
        ],
        steps: [
          {
            title: "Masukkan ke rumus Spearman",
            explanation: "Substitusikan n = 5 dan Σd² = 4.",
            tex: "\\rho = 1 - \\frac{6(4)}{5(5^2 - 1)} = 1 - \\frac{24}{5 \\times 24} = 1 - \\frac{24}{120} = 1 - 0{,}20 = 0{,}80",
            calculatorHint: "6×4 = 24; 5×(25-1) = 120 -> 1 - (24÷120) = 0.80",
          },
        ],
        conclusion: "Terdapat korelasi positif yang sangat kuat (ρ = 0,80) antara penilaian peringkat UI dan UX.",
      },
    ],
    commonTraps: [
      "Menganggap korelasi r = -0,85 lebih lemah daripada r = +0,60 — tanda minus hanya arah berlawanan, kekuatannya tetap dilihat dari nilai mutlak |r| = 0,85.",
      "Mendapat hasil |r| > 1 di kalkulator (misal 1,24) namun langsung dipilih: korelasi tidak pernah di luar [-1, +1], periksa lagi tanda kurung di penyebut!",
      "Mengira R² = 0,64 berarti 64% mahasiswa lulus — R² bermakna '64% variasi/keragaman nilai Y dijelaskan oleh X'.",
    ],
  },
];

export function getModuleBySlug(slug: string): StudyModule | undefined {
  return STUDY_MODULES.find((mod) => mod.slug === slug);
}
