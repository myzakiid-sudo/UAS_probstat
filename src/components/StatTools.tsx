"use client";

import { useMemo, useState } from "react";
import { Calculator, Info, Plus, Table2, Trash2 } from "lucide-react";
import {
  CHI_ALPHAS,
  CHI_SQUARE_TABLE_ROWS,
  normalCDF,
  normalFromZero,
  T_ALPHA_ONE_TAIL,
  T_ALPHA_TWO_TAIL,
  T_TABLE_ROWS,
  Z_TABLE_ROWS,
} from "@/data/statTables";
import { MathFormula } from "./MathFormula";

type MainTab = "z-table" | "t-chi-table" | "calculator";
type CalcSubTab = "z-t-test" | "chi2-2x2" | "reg-corr";

export function StatTools() {
  const [mainTab, setMainTab] = useState<MainTab>("z-table");

  // --- Z Table state ---
  const [zInput, setZInput] = useState<string>("1.96");
  const zVal = Number.isFinite(Number(zInput)) ? Math.max(-3.49, Math.min(3.49, Number(zInput))) : 0;
  const zRounded = Math.round(zVal * 100) / 100;
  const zRowTarget =
    zRounded < 0 && zRounded > -0.1
      ? "-0.0"
      : (Math.trunc(zRounded * 10) / 10).toFixed(1);
  const zColTarget = Math.abs(Math.round((zRounded - Math.trunc(zRounded * 10) / 10) * 100)) % 10;

  // --- t & Chi-Square state ---
  const [tTail, setTTail] = useState<"one" | "two">("two");
  const [tAlphaIdx, setTAlphaIdx] = useState<number>(2); // 0.05 2-tail / 0.025 1-tail
  const [tDf, setTDf] = useState<number | "∞">(14);

  const [chiAlphaIdx, setChiAlphaIdx] = useState<number>(1); // 0.05
  const [chiDf, setChiDf] = useState<number>(3);

  const selectedTRow = T_TABLE_ROWS.find((r) => r.df === tDf) ?? T_TABLE_ROWS[13];
  const selectedChiRow = CHI_SQUARE_TABLE_ROWS.find((r) => r.df === chiDf) ?? CHI_SQUARE_TABLE_ROWS[2];

  // --- Calculator sub-tabs ---
  const [calcTab, setCalcTab] = useState<CalcSubTab>("z-t-test");

  // 1) Z / t 1-sample calc
  const [testKind, setTestKind] = useState<"z" | "t">("z");
  const [testDir, setTestDir] = useState<"two" | "right" | "left">("two");
  const [testAlpha, setTestAlpha] = useState<0.1 | 0.05 | 0.01>(0.05);
  const [xBar, setXBar] = useState<string>("792");
  const [mu0, setMu0] = useState<string>("800");
  const [sdVal, setSdVal] = useState<string>("60");
  const [nVal, setNVal] = useState<string>("50");

  const ztResult = useMemo(() => {
    const xb = Number(xBar);
    const m0 = Number(mu0);
    const sd = Number(sdVal);
    const n = Number(nVal);
    if (!Number.isFinite(xb) || !Number.isFinite(m0) || !Number.isFinite(sd) || !Number.isFinite(n) || sd <= 0 || n <= 1) {
      return null;
    }
    const se = sd / Math.sqrt(n);
    const stat = (xb - m0) / se;
    let crit = 1.96;
    if (testKind === "z") {
      if (testDir === "two") crit = testAlpha === 0.1 ? 1.645 : testAlpha === 0.05 ? 1.96 : 2.576;
      else crit = testAlpha === 0.1 ? 1.282 : testAlpha === 0.05 ? 1.645 : 2.326;
    } else {
      const df = Math.round(n) - 1;
      const row = T_TABLE_ROWS.find((r) => r.df === df) ?? T_TABLE_ROWS.find((r) => typeof r.df === "number" && r.df >= df) ?? T_TABLE_ROWS[T_TABLE_ROWS.length - 1];
      if (testDir === "two") {
        const colIdx = testAlpha === 0.1 ? 1 : testAlpha === 0.05 ? 2 : 4;
        crit = row.values[colIdx];
      } else {
        const colIdx = testAlpha === 0.1 ? 0 : testAlpha === 0.05 ? 1 : 3;
        crit = row.values[colIdx];
      }
    }
    const signedCrit = testDir === "left" ? -crit : crit;
    const rejected =
      testDir === "two" ? Math.abs(stat) > crit : testDir === "right" ? stat > crit : stat < -crit;
    return { xb, m0, sd, n, se, stat, crit, signedCrit, rejected, df: Math.round(n) - 1 };
  }, [xBar, mu0, sdVal, nVal, testKind, testDir, testAlpha]);

  // 2) Chi-Square 2x2 calc
  const [cA, setCA] = useState<string>("70");
  const [cB, setCB] = useState<string>("30");
  const [cC, setCC] = useState<string>("50");
  const [cD, setCD] = useState<string>("50");
  const [cAlphaIdx, setCAlphaIdx] = useState<number>(1); // 0.05

  const chi2Result = useMemo(() => {
    const a = Number(cA);
    const b = Number(cB);
    const c = Number(cC);
    const d = Number(cD);
    if ([a, b, c, d].some((v) => !Number.isFinite(v) || v < 0)) return null;
    const r1 = a + b;
    const r2 = c + d;
    const col1 = a + c;
    const col2 = b + d;
    const N = r1 + r2;
    if (N <= 0 || r1 === 0 || r2 === 0 || col1 === 0 || col2 === 0) return null;
    const eA = (r1 * col1) / N;
    const eB = (r1 * col2) / N;
    const eC = (r2 * col1) / N;
    const eD = (r2 * col2) / N;
    const chi2 =
      (a - eA) ** 2 / eA + (b - eB) ** 2 / eB + (c - eC) ** 2 / eC + (d - eD) ** 2 / eD;
    const crit = CHI_SQUARE_TABLE_ROWS[0].values[cAlphaIdx];
    return { a, b, c, d, r1, r2, col1, col2, N, eA, eB, eC, eD, chi2, crit, rejected: chi2 > crit };
  }, [cA, cB, cC, cD, cAlphaIdx]);

  // 3) Regression & Correlation calc
  const [pairs, setPairs] = useState<{ x: string; y: string }[]>([
    { x: "2", y: "5" },
    { x: "4", y: "6" },
    { x: "5", y: "8" },
    { x: "7", y: "10" },
    { x: "8", y: "11" },
  ]);
  const [xPredInput, setXPredInput] = useState<string>("10");

  const regResult = useMemo(() => {
    const parsed = pairs
      .map((p) => ({ x: Number(p.x), y: Number(p.y) }))
      .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
    const n = parsed.length;
    if (n < 2) return null;
    let sumX = 0;
    let sumY = 0;
    let sumX2 = 0;
    let sumY2 = 0;
    let sumXY = 0;
    for (const p of parsed) {
      sumX += p.x;
      sumY += p.y;
      sumX2 += p.x * p.x;
      sumY2 += p.y * p.y;
      sumXY += p.x * p.y;
    }
    const denomX = n * sumX2 - sumX * sumX;
    const denomY = n * sumY2 - sumY * sumY;
    const num = n * sumXY - sumX * sumY;
    if (denomX === 0) return null;
    const b = num / denomX;
    const a = sumY / n - b * (sumX / n);
    const r = denomY > 0 ? num / Math.sqrt(denomX * denomY) : 0;
    const r2 = r * r * 100;
    const xPred = Number(xPredInput);
    const yPred = Number.isFinite(xPred) ? a + b * xPred : null;
    return { n, sumX, sumY, sumX2, sumY2, sumXY, b, a, r, r2, xPred, yPred };
  }, [pairs, xPredInput]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header & Main Tabs */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs">
        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
          Tabel Statistika Interaktif &amp; Kalkulator Latihan
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Cek nilai kritis Tabel Z, Tabel t, dan Tabel Chi-Square dari materi kuliahmu, serta verifikasi hitungan
          manualmu langkah demi langkah.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {(
            [
              { id: "z-table", label: "Tabel Z (Normal Baku)", icon: Table2 },
              { id: "t-chi-table", label: "Tabel t & Chi-Square (χ²)", icon: Table2 },
              { id: "calculator", label: "Kalkulator Step-by-Step", icon: Calculator },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMainTab(tab.id)}
                className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  mainTab === tab.id
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: Z TABLE */}
      {mainTab === "z-table" && (
        <section className="mt-6 space-y-5">
          <div className="grid gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:grid-cols-2">
            <div>
              <label htmlFor="z-lookup-input" className="block text-sm font-bold text-[var(--text)]">
                Masukkan Nilai Z (antara -3,49 sampai +3,49)
              </label>
              <div className="mt-2 flex items-center gap-3">
                <input
                  id="z-lookup-input"
                  type="number"
                  step="0.01"
                  min="-3.49"
                  max="3.49"
                  value={zInput}
                  onChange={(e) => setZInput(e.target.value)}
                  className="w-36 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-base font-bold text-[var(--text)]"
                />
                <div className="flex flex-wrap gap-1.5">
                  {["-0.94", "1.645", "1.84", "1.96", "2.576"].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setZInput(preset)}
                      className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {preset.replace(".", ",")}
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-2 text-xs text-[var(--text-muted)]">
                Baris dan kolom yang sesuai pada tabel kumulatif di bawah otomatis disorot biru.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                <span className="block text-[11px] font-semibold text-[var(--text-muted)]">P(Z &lt; z) Kiri</span>
                <span className="mt-1 block font-mono text-lg font-extrabold text-[var(--accent)]">
                  {normalCDF(zVal).toFixed(4).replace(".", ",")}
                </span>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                <span className="block text-[11px] font-semibold text-[var(--text-muted)]">P(Z &gt; z) Kanan</span>
                <span className="mt-1 block font-mono text-lg font-extrabold text-[var(--success)]">
                  {(1 - normalCDF(zVal)).toFixed(4).replace(".", ",")}
                </span>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                <span className="block text-[11px] font-semibold text-[var(--text-muted)]">P(0 &lt; Z &lt; |z|)</span>
                <span className="mt-1 block font-mono text-lg font-extrabold text-[var(--text)]">
                  {normalFromZero(zVal).toFixed(4).replace(".", ",")}
                </span>
              </div>
            </div>
          </div>

          <div className="max-h-[460px] overflow-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
            <table className="w-full min-w-[680px] border-collapse text-center font-mono text-xs tabular-nums">
              <thead className="sticky top-0 z-10 bg-[var(--surface-muted)]">
                <tr className="border-b border-[var(--border)]">
                  <th className="px-3 py-2.5 text-left font-bold text-[var(--text)]">Z</th>
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((c) => (
                    <th
                      key={c}
                      className={`px-2 py-2.5 font-bold ${
                        c === zColTarget ? "bg-[var(--accent-soft)] text-[var(--accent)]" : "text-[var(--text)]"
                      }`}
                    >
                      0,0{c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {Z_TABLE_ROWS.map((row) => {
                  const isRowMatch = row.zBase === zRowTarget;
                  return (
                    <tr key={row.zBase} className={isRowMatch ? "bg-[var(--accent-soft)]/40" : ""}>
                      <td className="px-3 py-1.5 text-left font-bold text-[var(--text)]">{row.zBase.replace(".", ",")}</td>
                      {row.cols.map((val, cIdx) => {
                        const isCell = isRowMatch && cIdx === zColTarget;
                        return (
                          <td
                            key={cIdx}
                            className={`px-2 py-1.5 ${
                              isCell
                                ? "bg-[var(--accent)] font-bold text-white"
                                : "text-[var(--text-muted)]"
                            }`}
                          >
                            {val.toFixed(4).replace(".", ",")}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 2: T & CHI-SQUARE TABLES */}
      {mainTab === "t-chi-table" && (
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Student t Table */}
          <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[var(--text)]">Tabel Distribusi t (Student)</h2>
              <div className="flex rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setTTail("one")}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-semibold ${
                    tTail === "one" ? "bg-[var(--surface)] text-[var(--accent)]" : "text-[var(--text-muted)]"
                  }`}
                >
                  1-Arah
                </button>
                <button
                  type="button"
                  onClick={() => setTTail("two")}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-semibold ${
                    tTail === "two" ? "bg-[var(--surface)] text-[var(--accent)]" : "text-[var(--text-muted)]"
                  }`}
                >
                  2-Arah
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)]">Pilih df</label>
                <select
                  value={String(tDf)}
                  onChange={(e) => setTDf(e.target.value === "∞" ? "∞" : Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm text-[var(--text)]"
                >
                  {T_TABLE_ROWS.map((r) => (
                    <option key={String(r.df)} value={String(r.df)}>
                      df = {r.df}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)]">
                  Taraf Nyata (α {tTail === "one" ? "1-arah" : "2-arah"})
                </label>
                <select
                  value={tAlphaIdx}
                  onChange={(e) => setTAlphaIdx(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm text-[var(--text)]"
                >
                  {(tTail === "one" ? T_ALPHA_ONE_TAIL : T_ALPHA_TWO_TAIL).map((a, idx) => (
                    <option key={a} value={idx}>
                      α = {a.toString().replace(".", ",")}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-xl bg-[var(--accent-soft)] p-3.5 text-center">
              <span className="text-xs font-semibold text-[var(--text-muted)]">Nilai Kritis t_tabel:</span>
              <span className="ml-2 font-mono text-xl font-extrabold text-[var(--accent)]">
                {selectedTRow.values[tAlphaIdx].toFixed(3).replace(".", ",")}
              </span>
            </div>

            <div className="max-h-[360px] overflow-auto rounded-xl border border-[var(--border)]">
              <table className="w-full border-collapse text-center font-mono text-xs tabular-nums">
                <thead className="sticky top-0 bg-[var(--surface-muted)]">
                  <tr className="border-b border-[var(--border)]">
                    <th className="px-2.5 py-2 text-left text-[var(--text)]">df</th>
                    {(tTail === "one" ? T_ALPHA_ONE_TAIL : T_ALPHA_TWO_TAIL).map((a, idx) => (
                      <th
                        key={a}
                        className={`px-2 py-2 ${idx === tAlphaIdx ? "bg-[var(--accent-soft)] text-[var(--accent)]" : ""}`}
                      >
                        {a.toString().replace(".", ",")}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {T_TABLE_ROWS.map((row) => (
                    <tr key={String(row.df)} className={row.df === tDf ? "bg-[var(--accent-soft)]/40" : ""}>
                      <td className="px-2.5 py-1.5 text-left font-bold text-[var(--text)]">{row.df}</td>
                      {row.values.map((v, idx) => (
                        <td
                          key={idx}
                          className={`px-2 py-1.5 ${
                            row.df === tDf && idx === tAlphaIdx
                              ? "bg-[var(--accent)] font-bold text-white"
                              : "text-[var(--text-muted)]"
                          }`}
                        >
                          {v.toFixed(3).replace(".", ",")}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Chi-Square Table */}
          <div className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs">
            <h2 className="text-lg font-bold text-[var(--text)]">Tabel Nilai Kritis Chi-Square (χ²)</h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)]">Pilih df</label>
                <select
                  value={chiDf}
                  onChange={(e) => setChiDf(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm text-[var(--text)]"
                >
                  {CHI_SQUARE_TABLE_ROWS.map((r) => (
                    <option key={r.df} value={r.df}>
                      df = {r.df}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)]">Taraf Nyata (α)</label>
                <select
                  value={chiAlphaIdx}
                  onChange={(e) => setChiAlphaIdx(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm text-[var(--text)]"
                >
                  {CHI_ALPHAS.map((a, idx) => (
                    <option key={a} value={idx}>
                      α = {a.toString().replace(".", ",")}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-xl bg-[var(--accent-soft)] p-3.5 text-center">
              <span className="text-xs font-semibold text-[var(--text-muted)]">Nilai Kritis χ²_tabel:</span>
              <span className="ml-2 font-mono text-xl font-extrabold text-[var(--accent)]">
                {selectedChiRow.values[chiAlphaIdx].toFixed(3).replace(".", ",")}
              </span>
            </div>

            <div className="flex items-start gap-2 rounded-lg bg-[var(--warning-soft)] p-2.5 text-[11px] text-[var(--text)]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--warning)]" />
              <span>
                Catatan PDF tabel kuliah: kolom ke-4 tertulis 0,001 padahal nilainya adalah α = <strong>0,01</strong>{" "}
                (di sini sudah diperbaiki).
              </span>
            </div>

            <div className="max-h-[310px] overflow-auto rounded-xl border border-[var(--border)]">
              <table className="w-full border-collapse text-center font-mono text-xs tabular-nums">
                <thead className="sticky top-0 bg-[var(--surface-muted)]">
                  <tr className="border-b border-[var(--border)]">
                    <th className="px-2.5 py-2 text-left text-[var(--text)]">df</th>
                    {CHI_ALPHAS.map((a, idx) => (
                      <th
                        key={a}
                        className={`px-2 py-2 ${idx === chiAlphaIdx ? "bg-[var(--accent-soft)] text-[var(--accent)]" : ""}`}
                      >
                        {a.toString().replace(".", ",")}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {CHI_SQUARE_TABLE_ROWS.map((row) => (
                    <tr key={row.df} className={row.df === chiDf ? "bg-[var(--accent-soft)]/40" : ""}>
                      <td className="px-2.5 py-1.5 text-left font-bold text-[var(--text)]">{row.df}</td>
                      {row.values.map((v, idx) => (
                        <td
                          key={idx}
                          className={`px-2 py-1.5 ${
                            row.df === chiDf && idx === chiAlphaIdx
                              ? "bg-[var(--accent)] font-bold text-white"
                              : "text-[var(--text-muted)]"
                          }`}
                        >
                          {v.toFixed(3).replace(".", ",")}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: STEP-BY-STEP CALCULATORS */}
      {mainTab === "calculator" && (
        <section className="mt-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "z-t-test", label: "Uji Z / Uji t (1-Sampel)" },
                { id: "chi2-2x2", label: "Uji Chi-Square 2×2" },
                { id: "reg-corr", label: "Regresi Linear & Korelasi" },
              ] as const
            ).map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => setCalcTab(sub.id)}
                className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  calcTab === sub.id
                    ? "border-[var(--text)] bg-[var(--text)] text-[var(--bg)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>

          {/* Calculator 1: Z / t 1-sample */}
          {calcTab === "z-t-test" && (
            <div className="grid gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:grid-cols-2">
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[var(--text)]">Kalkulator Uji Rata-Rata 1 Sampel</h2>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">Jenis Uji</label>
                    <select
                      value={testKind}
                      onChange={(e) => setTestKind(e.target.value as "z" | "t")}
                      className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)]"
                    >
                      <option value="z">1-Sample Z-Test (σ diketahui / n&gt;30)</option>
                      <option value="t">1-Sample t-Test (n≤30 / pakai s)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">Arah Uji (H₁)</label>
                    <select
                      value={testDir}
                      onChange={(e) => setTestDir(e.target.value as "two" | "right" | "left")}
                      className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)]"
                    >
                      <option value="two">2-Arah (μ ≠ μ₀)</option>
                      <option value="right">1-Arah Kanan (μ &gt; μ₀)</option>
                      <option value="left">1-Arah Kiri (μ &lt; μ₀)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">x̄ (Sampel)</label>
                    <input
                      type="number"
                      step="any"
                      value={xBar}
                      onChange={(e) => setXBar(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm text-[var(--text)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">μ₀ (Hipotesis)</label>
                    <input
                      type="number"
                      step="any"
                      value={mu0}
                      onChange={(e) => setMu0(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm text-[var(--text)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">
                      {testKind === "z" ? "σ (Populasi)" : "s (Sampel)"}
                    </label>
                    <input
                      type="number"
                      step="any"
                      value={sdVal}
                      onChange={(e) => setSdVal(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm text-[var(--text)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">n (Sampel)</label>
                    <input
                      type="number"
                      min="2"
                      value={nVal}
                      onChange={(e) => setNVal(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm text-[var(--text)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">α (Taraf Nyata)</label>
                    <select
                      value={testAlpha}
                      onChange={(e) => setTestAlpha(Number(e.target.value) as 0.1 | 0.05 | 0.01)}
                      className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm text-[var(--text)]"
                    >
                      <option value={0.1}>0,10</option>
                      <option value={0.05}>0,05</option>
                      <option value={0.01}>0,01</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
                <h3 className="text-sm font-bold text-[var(--text)]">Langkah Substitusi &amp; Keputusan</h3>
                {!ztResult ? (
                  <p className="text-xs text-[var(--danger)]">Pastikan semua nilai valid dan σ/s &gt; 0, n &gt; 1.</p>
                ) : (
                  <>
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
                      <MathFormula
                        block
                        tex={`${testKind === "z" ? "Z" : "t"}_{\\text{hitung}} = \\frac{${ztResult.xb} - ${ztResult.m0}}{${ztResult.sd} / \\sqrt{${ztResult.n}}} = \\frac{${(ztResult.xb - ztResult.m0).toFixed(3)}}{${ztResult.se.toFixed(4)}} = ${ztResult.stat.toFixed(3)}`}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="rounded-lg bg-[var(--surface)] p-2.5">
                        <span className="block text-[var(--text-muted)]">Nilai Kritis Tabel</span>
                        <strong className="font-mono text-sm text-[var(--text)]">
                          {testDir === "two" ? `±${ztResult.crit}` : ztResult.signedCrit}
                          {testKind === "t" ? ` (df=${ztResult.df})` : ""}
                        </strong>
                      </div>
                      <div
                        className={`rounded-lg p-2.5 ${
                          ztResult.rejected
                            ? "bg-[var(--danger-soft)] text-[var(--danger)]"
                            : "bg-[var(--success-soft)] text-[var(--success)]"
                        }`}
                      >
                        <span className="block opacity-85">Keputusan</span>
                        <strong className="text-sm">
                          {ztResult.rejected ? "Tolak H₀ (Signifikan)" : "Terima H₀ (Tidak Signifikan)"}
                        </strong>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Calculator 2: Chi-Square 2x2 */}
          {calcTab === "chi2-2x2" && (
            <div className="grid gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:grid-cols-2">
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[var(--text)]">Kalkulator Chi-Square Tabel Kontingensi 2×2</h2>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">Sel Baris 1, Kolom 1</label>
                    <input
                      type="number"
                      min="0"
                      value={cA}
                      onChange={(e) => setCA(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">Sel Baris 1, Kolom 2</label>
                    <input
                      type="number"
                      min="0"
                      value={cB}
                      onChange={(e) => setCB(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">Sel Baris 2, Kolom 1</label>
                    <input
                      type="number"
                      min="0"
                      value={cC}
                      onChange={(e) => setCC(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-muted)]">Sel Baris 2, Kolom 2</label>
                    <input
                      type="number"
                      min="0"
                      value={cD}
                      onChange={(e) => setCD(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-muted)]">Taraf Nyata α (df = 1)</label>
                  <select
                    value={cAlphaIdx}
                    onChange={(e) => setCAlphaIdx(Number(e.target.value))}
                    className="mt-1 w-40 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-sm"
                  >
                    {CHI_ALPHAS.map((a, idx) => (
                      <option key={a} value={idx}>
                        α = {a.toString().replace(".", ",")}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
                <h3 className="text-sm font-bold text-[var(--text)]">Frekuensi Harapan (E) &amp; Hasil χ²</h3>
                {!chi2Result ? (
                  <p className="text-xs text-[var(--danger)]">Pastikan setiap baris dan kolom memiliki total &gt; 0.</p>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                      <div className="rounded-lg bg-[var(--surface)] p-2">
                        E₁₁ = {chi2Result.eA.toFixed(2)} (O={chi2Result.a})
                      </div>
                      <div className="rounded-lg bg-[var(--surface)] p-2">
                        E₁₂ = {chi2Result.eB.toFixed(2)} (O={chi2Result.b})
                      </div>
                      <div className="rounded-lg bg-[var(--surface)] p-2">
                        E₂₁ = {chi2Result.eC.toFixed(2)} (O={chi2Result.c})
                      </div>
                      <div className="rounded-lg bg-[var(--surface)] p-2">
                        E₂₂ = {chi2Result.eD.toFixed(2)} (O={chi2Result.d})
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="rounded-lg bg-[var(--surface)] p-2.5">
                        <span className="block text-[var(--text-muted)]">χ²_hitung</span>
                        <strong className="font-mono text-sm text-[var(--accent)]">
                          {chi2Result.chi2.toFixed(3)}
                        </strong>
                      </div>
                      <div className="rounded-lg bg-[var(--surface)] p-2.5">
                        <span className="block text-[var(--text-muted)]">χ²_tabel (df=1)</span>
                        <strong className="font-mono text-sm text-[var(--text)]">
                          {chi2Result.crit.toFixed(3)}
                        </strong>
                      </div>
                      <div
                        className={`rounded-lg p-2.5 ${
                          chi2Result.rejected
                            ? "bg-[var(--danger-soft)] text-[var(--danger)]"
                            : "bg-[var(--success-soft)] text-[var(--success)]"
                        }`}
                      >
                        <span className="block opacity-85">Keputusan</span>
                        <strong className="text-sm">{chi2Result.rejected ? "Tolak H₀" : "Terima H₀"}</strong>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Calculator 3: Regression & Correlation */}
          {calcTab === "reg-corr" && (
            <div className="grid gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:grid-cols-2">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-[var(--text)]">Kalkulator Regresi &amp; Korelasi</h2>
                  <button
                    type="button"
                    onClick={() =>
                      setPairs((prev) => [...prev, { x: "0", y: "0" }])
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)]"
                  >
                    <Plus className="h-3.5 w-3.5" /> Tambah Baris
                  </button>
                </div>

                <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                  {pairs.map((p, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-6 font-mono text-xs text-[var(--text-muted)]">#{idx + 1}</span>
                      <input
                        type="number"
                        step="any"
                        aria-label={`Nilai X baris ${idx + 1}`}
                        value={p.x}
                        onChange={(e) =>
                          setPairs((prev) => prev.map((it, i) => (i === idx ? { ...it, x: e.target.value } : it)))
                        }
                        className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-sm"
                        placeholder="X"
                      />
                      <input
                        type="number"
                        step="any"
                        aria-label={`Nilai Y baris ${idx + 1}`}
                        value={p.y}
                        onChange={(e) =>
                          setPairs((prev) => prev.map((it, i) => (i === idx ? { ...it, y: e.target.value } : it)))
                        }
                        className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-sm"
                        placeholder="Y"
                      />
                      {pairs.length > 2 && (
                        <button
                          type="button"
                          aria-label={`Hapus baris ${idx + 1}`}
                          onClick={() => setPairs((prev) => prev.filter((_, i) => i !== idx))}
                          className="cursor-pointer rounded-lg p-1.5 text-[var(--danger)] hover:bg-[var(--danger-soft)]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-muted)]">
                    Nilai X untuk Prediksi Ŷ
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={xPredInput}
                    onChange={(e) => setXPredInput(e.target.value)}
                    className="mt-1 w-36 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-sm"
                  />
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
                <h3 className="text-sm font-bold text-[var(--text)]">Ringkasan Sigma, Regresi &amp; Korelasi</h3>
                {!regResult ? (
                  <p className="text-xs text-[var(--danger)]">Masukkan minimal 2 pasang data X yang tidak identik.</p>
                ) : (
                  <>
                    <div className="grid grid-cols-3 gap-2 font-mono text-xs sm:grid-cols-5">
                      <div className="rounded bg-[var(--surface)] p-2">ΣX={regResult.sumX}</div>
                      <div className="rounded bg-[var(--surface)] p-2">ΣY={regResult.sumY}</div>
                      <div className="rounded bg-[var(--surface)] p-2">ΣX²={regResult.sumX2}</div>
                      <div className="rounded bg-[var(--surface)] p-2">ΣY²={regResult.sumY2}</div>
                      <div className="rounded bg-[var(--surface)] p-2">ΣXY={regResult.sumXY}</div>
                    </div>

                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
                      <MathFormula
                        block
                        tex={`\\hat{Y} = ${regResult.a.toFixed(3)} ${regResult.b >= 0 ? "+" : "-"} ${Math.abs(regResult.b).toFixed(3)}X`}
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="rounded-lg bg-[var(--surface)] p-2.5">
                        <span className="block text-[var(--text-muted)]">Korelasi (r)</span>
                        <strong className="font-mono text-sm text-[var(--accent)]">
                          {regResult.r.toFixed(4)}
                        </strong>
                      </div>
                      <div className="rounded-lg bg-[var(--surface)] p-2.5">
                        <span className="block text-[var(--text-muted)]">Determinasi (R²)</span>
                        <strong className="font-mono text-sm text-[var(--success)]">
                          {regResult.r2.toFixed(2)}%
                        </strong>
                      </div>
                      <div className="rounded-lg bg-[var(--surface)] p-2.5">
                        <span className="block text-[var(--text-muted)]">Prediksi Ŷ</span>
                        <strong className="font-mono text-sm text-[var(--text)]">
                          {regResult.yPred !== null ? regResult.yPred.toFixed(3) : "-"}
                        </strong>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
