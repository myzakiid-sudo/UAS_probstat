"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Compass, Eye, EyeOff, Lightbulb, Printer } from "lucide-react";
import type { CriticalValueItem, StudyModule } from "@/data/types";
import { MathFormula } from "./MathFormula";

interface FormulaCheatSheetProps {
  modules: StudyModule[];
  criticalValues: CriticalValueItem[];
}

type GoalKey = "sampling" | "estimasi" | "uji-rata" | "chi" | "regresi" | "korelasi";

interface DecisionOption {
  label: string;
  formulaName: string;
  tex: string;
  note: string;
  href: string;
}

const DECISION_TREE: Record<GoalKey, { title: string; options: DecisionOption[] }> = {
  sampling: {
    title: "Menentukan Ukuran / Cara Tarik Sampel",
    options: [
      {
        label: "Populasi N diketahui & ada error e (mis. 5%)",
        formulaName: "Rumus Slovin",
        tex: "n = \\frac{N}{1 + N e^2}",
        note: "Ubah persen ke desimal dulu (5% = 0,05 -> e² = 0,0025). Bulatkan ke atas.",
        href: "/materi/teknik-sampling",
      },
      {
        label: "Populasi heterogen terbagi lapisan (strata)",
        formulaName: "Stratified Proporsional",
        tex: "n_i = \\frac{N_i}{N} \\times n",
        note: "Ambil sampel acak dari SETIAP strata sesuai proporsinya.",
        href: "/materi/teknik-sampling",
      },
    ],
  },
  estimasi: {
    title: "Pendugaan Parameter (Confidence Interval)",
    options: [
      {
        label: "Estimasi rata-rata μ dengan σ diketahui atau n > 30",
        formulaName: "CI Rata-Rata (Z)",
        tex: "\\bar{x} \\pm Z_{\\alpha/2} \\frac{\\sigma}{\\sqrt{n}}",
        note: "CI 95% selalu pakai Z_{0,025} = 1,96 (dua sisi).",
        href: "/materi/pendugaan-parameter",
      },
      {
        label: "Estimasi rata-rata μ dengan σ tak diketahui & n ≤ 30",
        formulaName: "CI Rata-Rata (t)",
        tex: "\\bar{x} \\pm t_{\\alpha/2;\\,n-1} \\frac{s}{\\sqrt{n}}",
        note: "Gunakan Tabel t dengan derajat kebebasan df = n - 1.",
        href: "/materi/pendugaan-parameter",
      },
      {
        label: "Estimasi persentase / proporsi p",
        formulaName: "CI Proporsi (Z)",
        tex: "\\hat{p} \\pm Z_{\\alpha/2} \\sqrt{\\frac{\\hat{p}(1 - \\hat{p})}{n}}",
        note: "Selalu memakai Z, tidak pernah memakai Tabel t.",
        href: "/materi/pendugaan-parameter",
      },
    ],
  },
  "uji-rata": {
    title: "Uji Hipotesis Rata-Rata (Z vs t)",
    options: [
      {
        label: "1 sampel, n > 30 dan σ diketahui",
        formulaName: "1-Sample Z-Test",
        tex: "Z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}",
        note: "1-arah α=0,05 -> Z=1,645 | 2-arah α=0,05 -> Z=±1,96.",
        href: "/materi/uji-rata-rata",
      },
      {
        label: "1 sampel, n ≤ 30 dan σ tidak diketahui",
        formulaName: "1-Sample t-Test",
        tex: "t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}, \\quad df = n - 1",
        note: "Cari nilai kritis di Tabel t dengan df = n - 1.",
        href: "/materi/uji-rata-rata",
      },
      {
        label: "2 sampel independen, n ≤ 30 (σ tak diketahui)",
        formulaName: "2-Sample t-Test (Variansi Gabungan)",
        tex: "S_p^2 = \\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}, \\quad t = \\frac{\\bar{x}_1 - \\bar{x}_2}{S_p\\sqrt{\\frac{1}{n_1}+\\frac{1}{n_2}}}",
        note: "Derajat kebebasan df = n₁ + n₂ - 2.",
        href: "/materi/uji-rata-rata",
      },
      {
        label: "2 pengukuran berpasangan (sebelum vs sesudah)",
        formulaName: "Paired t-Test",
        tex: "t = \\frac{\\bar{d}}{s_d / \\sqrt{n}}, \\quad df = n - 1",
        note: "n adalah jumlah pasangan data.",
        href: "/materi/uji-rata-rata",
      },
    ],
  },
  chi: {
    title: "Uji Data Kategorikal (Frekuensi O vs E)",
    options: [
      {
        label: "1 variabel (k kategori) diuji kecocokan / seragam",
        formulaName: "Chi-Square Goodness of Fit",
        tex: "\\chi^2 = \\sum \\frac{(O - E)^2}{E}, \\quad df = k - 1",
        note: "Tolak H₀ jika χ²_hitung > χ²_tabel.",
        href: "/materi/uji-chi-square",
      },
      {
        label: "2 variabel kategori pada tabel silang r × c",
        formulaName: "Chi-Square Independensi",
        tex: "E_{ij} = \\frac{\\text{Total Baris}_i \\times \\text{Total Kolom}_j}{N}, \\quad df = (r-1)(c-1)",
        note: "Baris/kolom Total tidak dihitung ke dalam r dan c.",
        href: "/materi/uji-chi-square",
      },
    ],
  },
  regresi: {
    title: "Pengaruh X terhadap Y & Prediksi Nilai Y",
    options: [
      {
        label: "Mencari persamaan garis Ŷ = a + bX",
        formulaName: "Regresi Linear Sederhana (OLS)",
        tex: "b = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{n\\sum X^2 - (\\sum X)^2}, \\qquad a = \\bar{Y} - b\\bar{X}",
        note: "Selalu hitung b terlebih dahulu, baru hitung a.",
        href: "/materi/regresi-linear",
      },
    ],
  },
  korelasi: {
    title: "Mengukur Kekuatan & Arah Hubungan",
    options: [
      {
        label: "Data angka (Interval/Rasio)",
        formulaName: "Korelasi Pearson & Determinasi R²",
        tex: "r = \\frac{n\\sum XY - (\\sum X)(\\sum Y)}{\\sqrt{[n\\sum X^2 - (\\sum X)^2][n\\sum Y^2 - (\\sum Y)^2]}}, \\quad R^2 = r^2 \\times 100\\%",
        note: "Nilai r selalu di [-1, +1].",
        href: "/materi/korelasi",
      },
      {
        label: "Data peringkat (Ordinal)",
        formulaName: "Korelasi Rank Spearman",
        tex: "\\rho = 1 - \\frac{6\\sum d_i^2}{n(n^2 - 1)}",
        note: "d_i adalah selisih ranking tiap pasangan.",
        href: "/materi/korelasi",
      },
    ],
  },
};

export function FormulaCheatSheet({ modules, criticalValues }: FormulaCheatSheetProps) {
  const [recallMode, setRecallMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [goal, setGoal] = useState<GoalKey>("uji-rata");
  const [selectedOptIdx, setSelectedOptIdx] = useState(0);

  const uasModules = modules.filter((m) => !m.isPrerequisite);
  const currentBranch = DECISION_TREE[goal];
  const currentDecision = currentBranch.options[Math.min(selectedOptIdx, currentBranch.options.length - 1)];

  const toggleReveal = (id: string) => {
    if (!recallMode) return;
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="no-print rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
              Lembar Hafalan Rumus Closed Book
            </h1>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Semua rumus Bab 1–6 UAS, nilai kritis wajib hafal, dan mode uji ingatan (Active Recall).
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                setRecallMode((prev) => !prev);
                setRevealedIds({});
              }}
              className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                recallMode
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)] hover:border-[var(--accent)]"
              }`}
            >
              {recallMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              <span>{recallMode ? "Matikan Mode Uji Hafalan" : "Mode Uji Hafalan (Blur Rumus)"}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-muted)]"
            >
              <Printer className="h-4 w-4" />
              <span>Cetak / PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Decision Tree */}
      <section className="no-print mt-6 rounded-2xl border border-[var(--accent)]/30 bg-[var(--surface)] p-5 sm:p-6">
        <div className="flex items-center gap-2 text-base font-bold text-[var(--text)]">
          <Compass className="h-5 w-5 text-[var(--accent)]" />
          <h2>Peta Keputusan: &ldquo;Soal Seperti Ini Pakai Rumus Apa?&rdquo;</h2>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              { key: "sampling", label: "1. Tarik / Ukuran Sampel" },
              { key: "estimasi", label: "2. Selang Kepercayaan (CI)" },
              { key: "uji-rata", label: "3. Uji Rata-Rata (Z vs t)" },
              { key: "chi", label: "4. Data Kategori (Chi-Square)" },
              { key: "regresi", label: "5. Prediksi & Pengaruh" },
              { key: "korelasi", label: "6. Keeratan Hubungan" },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setGoal(item.key);
                setSelectedOptIdx(0);
              }}
              className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                goal === item.key
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <span className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Pilih Kondisi Soal ({currentBranch.title}):
            </span>
            {currentBranch.options.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setSelectedOptIdx(idx)}
                className={`block w-full cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors sm:text-sm ${
                  selectedOptIdx === idx
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)] hover:border-[var(--accent)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--success)]">
                Rekomendasi Rumus
              </span>
              <h3 className="mt-1 text-base font-bold text-[var(--text)]">{currentDecision.formulaName}</h3>
              <div className="my-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
                <MathFormula tex={currentDecision.tex} block />
              </div>
              <p className="text-xs text-[var(--text-muted)]">{currentDecision.note}</p>
            </div>
            <Link
              href={currentDecision.href}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent)] hover:underline"
            >
              <span>Buka materi &amp; contoh soal bab ini</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Must Memorize Critical Values */}
      <section className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 print-card">
        <h2 className="text-lg font-bold text-[var(--text)]">Nilai Kritis &amp; Aturan df Wajib Hafal (Closed Book)</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {criticalValues.map((cv) => (
            <div key={cv.name} className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
              <h3 className="text-sm font-bold text-[var(--text)]">{cv.name}</h3>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">{cv.condition}</p>
              <p className="mt-2 font-mono text-sm font-bold text-[var(--accent)]">{cv.value}</p>
              <p className="mt-1.5 text-xs text-[var(--text-muted)]">{cv.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* All Formulas by Chapter */}
      <section className="mt-8 space-y-6">
        {uasModules.map((mod) => (
          <div key={mod.slug} className="space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
              <h2 className="text-lg font-bold text-[var(--text)]">
                {mod.badge}: {mod.title}
              </h2>
              <Link href={`/materi/${mod.slug}`} className="no-print text-xs font-semibold text-[var(--accent)] hover:underline">
                Detail Bab →
              </Link>
            </div>

            <div className="grid min-w-0 gap-4 md:grid-cols-2">
              {mod.formulas.map((f) => {
                const isHidden = recallMode && !revealedIds[f.id];
                return (
                  <div
                    key={f.id}
                    onClick={() => toggleReveal(f.id)}
                    role={recallMode ? "button" : undefined}
                    tabIndex={recallMode ? 0 : undefined}
                    onKeyDown={(e) => {
                      if (recallMode && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        toggleReveal(f.id);
                      }
                    }}
                    className={`print-card min-w-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-all ${
                      recallMode ? "cursor-pointer hover:border-[var(--accent)]" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[var(--text)]">{f.name}</h3>
                      {recallMode && (
                        <span className="text-[11px] font-semibold text-[var(--accent)]">
                          {isHidden ? "Klik untuk cek" : "Terbuka (klik tutup)"}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">{f.whenToUse}</p>

                    <div className="relative my-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5">
                      <div className={isHidden ? "select-none blur-md transition-all" : "transition-all"}>
                        <MathFormula tex={f.tex} block />
                      </div>
                      {isHidden && (
                        <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-[var(--surface)]/55 text-xs font-bold text-[var(--accent)]">
                          Coba ingat rumusnya dulu, lalu klik di sini
                        </div>
                      )}
                    </div>

                    <div className="flex items-start gap-2 rounded-lg bg-[var(--warning-soft)] px-3 py-2 text-xs text-[var(--text)]">
                      <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--warning)]" />
                      <span>{f.memoryTip}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
