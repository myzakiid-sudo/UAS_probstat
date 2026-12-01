"use client";

import { useState, useSyncExternalStore } from "react";
import { Calculator, CheckCircle2, ChevronDown, ChevronUp, Circle, Eye, EyeOff } from "lucide-react";
import {
  getCompletedModulesServerSnapshot,
  getCompletedModulesSnapshot,
  subscribeStorage,
  toggleModuleCompleted,
} from "@/lib/storage";
import type { WorkedExample } from "@/data/types";
import { MathFormula } from "./MathFormula";

export function ModuleCompletionButton({ slug }: { slug: string }) {
  const completedModules = useSyncExternalStore(
    subscribeStorage,
    getCompletedModulesSnapshot,
    getCompletedModulesServerSnapshot
  );
  const completed = completedModules.includes(slug);

  const handleToggle = () => {
    toggleModuleCompleted(slug);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
        completed
          ? "border-[var(--success)] bg-[var(--success-soft)] text-[var(--success)]"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
      }`}
    >
      {completed ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
      <span>{completed ? "Sudah Paham Bab Ini" : "Tandai Bab Ini Sudah Paham"}</span>
    </button>
  );
}

export function WorkedExamplesList({ examples }: { examples: WorkedExample[] }) {
  const [practiceMode, setPracticeMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const isRevealed = (id: string) => (!practiceMode ? true : Boolean(revealedIds[id]));

  const toggleOne = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3.5">
        <div className="text-xs sm:text-sm">
          <span className="font-semibold text-[var(--text)]">Mode Latihan Mandiri: </span>
          <span className="text-[var(--text-muted)]">
            Sembunyikan langkah hitung untuk mencoba dengan kalkulator dulu sebelum melihat solusi.
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setPracticeMode((prev) => !prev);
            setRevealedIds({});
          }}
          className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
            practiceMode
              ? "border-[var(--accent)] bg-[var(--accent)] text-white"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--bg)]"
          }`}
        >
          {practiceMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          <span>{practiceMode ? "Tampilkan Semua Solusi" : "Sembunyikan Solusi"}</span>
        </button>
      </div>

      {examples.map((ex, idx) => {
        const open = isRevealed(ex.id);
        return (
          <article
            key={ex.id}
            className="min-w-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                  Contoh Soal {idx + 1}
                </span>
                <h3 className="mt-0.5 text-base font-bold text-[var(--text)] sm:text-lg">{ex.title}</h3>
              </div>
              {ex.sourceNote && (
                <span className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)]">
                  {ex.sourceNote}
                </span>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text)]">{ex.problem}</p>

            {/* Given parameters */}
            <div className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
              <span className="block text-xs font-bold text-[var(--text-muted)]">Diketahui:</span>
              <ul className="mt-1.5 flex flex-wrap gap-2">
                {ex.given.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--text)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {practiceMode && (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => toggleOne(ex.id)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-white"
                >
                  {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  <span>{open ? "Tutup Langkah Pembahasan" : "Buka Langkah Hitung & Jawaban"}</span>
                </button>
              </div>
            )}

            {open && (
              <div className="mt-4 space-y-3 border-t border-[var(--border)] pt-4">
                {ex.steps.map((step, sIdx) => (
                  <div
                    key={step.title}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] font-mono text-xs font-bold text-white">
                        {sIdx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-bold text-[var(--text)]">{step.title}</h4>
                        <p className="mt-1 text-sm text-[var(--text-muted)]">{step.explanation}</p>
                        {step.tex && (
                          <div className="mt-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
                            <MathFormula tex={step.tex} block />
                          </div>
                        )}
                        {step.calculatorHint && (
                          <div className="mt-2 flex items-start gap-2 rounded-md bg-[var(--warning-soft)] px-3 py-2 text-xs text-[var(--text)]">
                            <Calculator className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--warning)]" />
                            <span>
                              <strong>Urutan Kalkulator:</strong>{" "}
                              <span className="font-mono">{step.calculatorHint}</span>
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                <div className="rounded-lg border border-[var(--success)]/30 bg-[var(--success-soft)] p-3.5 text-sm">
                  <strong className="text-[var(--success)]">Kesimpulan: </strong>
                  <span className="text-[var(--text)]">{ex.conclusion}</span>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
