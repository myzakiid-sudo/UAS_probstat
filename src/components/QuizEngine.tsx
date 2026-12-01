"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Shuffle,
  XCircle,
} from "lucide-react";
import type { QuizQuestion, UasTopicSlug } from "@/data/types";
import {
  clearQuizState,
  getSavedQuizServerSnapshot,
  getSavedQuizSnapshot,
  saveQuizState,
  subscribeStorage,
  type QuizSavedState,
} from "@/lib/storage";
import { MathFormula } from "./MathFormula";

interface QuizEngineProps {
  questions: QuizQuestion[];
}

const TOPIC_FILTERS: { slug: "all" | UasTopicSlug; label: string }[] = [
  { slug: "all", label: "Semua (40)" },
  { slug: "teknik-sampling", label: "1. Sampling" },
  { slug: "pendugaan-parameter", label: "2. Pendugaan" },
  { slug: "uji-rata-rata", label: "3. Uji Rata²" },
  { slug: "uji-chi-square", label: "4. Chi-Square" },
  { slug: "regresi-linear", label: "5. Regresi" },
  { slug: "korelasi", label: "6. Korelasi" },
];

type StatusFilter = "all" | "unanswered" | "wrong" | "flagged";

function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function QuizEngine({ questions }: QuizEngineProps) {
  const searchParams = useSearchParams();
  const initialBab = searchParams.get("bab");

  const state = useSyncExternalStore(
    subscribeStorage,
    getSavedQuizSnapshot,
    getSavedQuizServerSnapshot
  );
  const [manualTopic, setManualTopic] = useState<"all" | UasTopicSlug | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const urlTopic = TOPIC_FILTERS.find((t) => t.slug === initialBab)?.slug ?? "all";
  const topicFilter = manualTopic ?? urlTopic;

  const updateQuizState = (updater: (prev: QuizSavedState) => QuizSavedState) => {
    const next = updater(getSavedQuizSnapshot());
    saveQuizState(next);
  };

  // Countdown timer in Simulasi mode
  useEffect(() => {
    if (state.mode !== "simulasi" || state.submitted) return;
    const interval = window.setInterval(() => {
      const prev = getSavedQuizSnapshot();
      if (prev.mode !== "simulasi" || prev.submitted) return;
      if (prev.remainingSeconds <= 1) {
        saveQuizState({ ...prev, remainingSeconds: 0, submitted: true });
      } else {
        saveQuizState({ ...prev, remainingSeconds: prev.remainingSeconds - 1 });
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [state.mode, state.submitted]);

  const orderedQuestions = useMemo(() => {
    if (!state.shuffledOrder) return questions;
    const byId = new Map(questions.map((q) => [q.id, q]));
    const mapped = state.shuffledOrder
      .map((id) => byId.get(id))
      .filter((q): q is QuizQuestion => Boolean(q));
    return mapped.length === questions.length ? mapped : questions;
  }, [questions, state.shuffledOrder]);

  const filteredQuestions = useMemo(() => {
    return orderedQuestions.filter((q) => {
      if (topicFilter !== "all" && q.moduleSlug !== topicFilter) return false;
      const ans = state.answers[q.id];
      if (statusFilter === "unanswered") return ans === undefined;
      if (statusFilter === "wrong") return ans !== undefined && ans !== q.correctIndex;
      if (statusFilter === "flagged") return state.flaggedIds.includes(q.id);
      return true;
    });
  }, [orderedQuestions, topicFilter, statusFilter, state.answers, state.flaggedIds]);

  const safeIndex = Math.min(state.currentIndex, Math.max(0, filteredQuestions.length - 1));
  const activeQuestion = filteredQuestions[safeIndex];

  // Keyboard navigation Left/Right
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight") {
        updateQuizState((prev) => ({
          ...prev,
          currentIndex: Math.min(filteredQuestions.length - 1, safeIndex + 1),
        }));
      } else if (e.key === "ArrowLeft") {
        updateQuizState((prev) => ({
          ...prev,
          currentIndex: Math.max(0, safeIndex - 1),
        }));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filteredQuestions.length, safeIndex]);

  const totalAnswered = Object.keys(state.answers).length;
  const totalCorrect = questions.reduce(
    (acc, q) => (state.answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    if (state.mode === "simulasi" && state.submitted) return;
    updateQuizState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: optionIndex },
    }));
  };

  const handleToggleFlag = (questionId: number) => {
    updateQuizState((prev) => {
      const exists = prev.flaggedIds.includes(questionId);
      return {
        ...prev,
        flaggedIds: exists
          ? prev.flaggedIds.filter((id) => id !== questionId)
          : [...prev.flaggedIds, questionId],
      };
    });
  };

  const handleShuffle = () => {
    const ids = questions.map((q) => q.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    updateQuizState((prev) => ({ ...prev, shuffledOrder: ids, currentIndex: 0 }));
  };

  const handleReset = () => {
    clearQuizState();
    setManualTopic("all");
    setStatusFilter("all");
  };

  const switchMode = (mode: "belajar" | "simulasi") => {
    updateQuizState((prev) => ({
      ...prev,
      mode,
      submitted: false,
      remainingSeconds: 90 * 60,
      currentIndex: 0,
    }));
  };

  // Per-module breakdown for summary / Simulasi result
  const moduleBreakdown = useMemo(() => {
    return TOPIC_FILTERS.filter((t) => t.slug !== "all").map((topic) => {
      const qs = questions.filter((q) => q.moduleSlug === topic.slug);
      const correct = qs.filter((q) => state.answers[q.id] === q.correctIndex).length;
      const answered = qs.filter((q) => state.answers[q.id] !== undefined).length;
      return { ...topic, total: qs.length, correct, answered };
    });
  }, [questions, state.answers]);

  const showInstantFeedback =
    activeQuestion &&
    state.answers[activeQuestion.id] !== undefined &&
    (state.mode === "belajar" || state.submitted);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Control Header */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[var(--text)] sm:text-2xl">
              Latihan 40 Soal UAS Probabilitas &amp; Statistika
            </h1>
            <p className="mt-1 text-xs text-[var(--text-muted)] sm:text-sm">
              {state.mode === "belajar"
                ? "Mode Belajar Aktif: klik pilihan A–E untuk langsung melihat benar/salah & pembahasan lengkap."
                : "Mode Simulasi UAS (90 Menit): pembahasan disembunyikan sampai kamu menekan Selesai & Nilai."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Mode Switcher */}
            <div className="flex rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-1">
              <button
                type="button"
                onClick={() => switchMode("belajar")}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  state.mode === "belajar"
                    ? "bg-[var(--surface)] text-[var(--accent)] shadow-xs"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                Mode Belajar (Instan)
              </button>
              <button
                type="button"
                onClick={() => switchMode("simulasi")}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  state.mode === "simulasi"
                    ? "bg-[var(--surface)] text-[var(--accent)] shadow-xs"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                Simulasi 90 Menit
              </button>
            </div>

            {state.mode === "simulasi" && (
              <div
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs font-bold ${
                  state.remainingSeconds < 600
                    ? "border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)]"
                    : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)]"
                }`}
              >
                <Clock className="h-3.5 w-3.5" />
                <span>{formatClock(state.remainingSeconds)}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] hover:bg-[var(--surface-muted)]"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Acak</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--danger)] hover:bg-[var(--danger-soft)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Topic & Status Filters */}
        <div className="mt-4 flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {TOPIC_FILTERS.map((t) => (
              <button
                key={t.slug}
                type="button"
                onClick={() => {
                  setManualTopic(t.slug);
                  updateQuizState((prev) => ({ ...prev, currentIndex: 0 }));
                }}
                className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  topicFilter === t.slug
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: "Semua" },
                { id: "unanswered", label: "Belum Dijawab" },
                { id: "wrong", label: "Salah" },
                { id: "flagged", label: "Ragu-ragu" },
              ] as const
            ).map((sf) => (
              <button
                key={sf.id}
                type="button"
                onClick={() => {
                  setStatusFilter(sf.id);
                  updateQuizState((prev) => ({ ...prev, currentIndex: 0 }));
                }}
                className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  statusFilter === sf.id
                    ? "border-[var(--text)] bg-[var(--text)] text-[var(--bg)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {sf.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Simulation Submitted Score Summary */}
      {state.mode === "simulasi" && state.submitted && (
        <section className="mt-6 rounded-2xl border border-[var(--accent)]/40 bg-[var(--surface)] p-6 shadow-xs">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[var(--text)]">Hasil Simulasi UAS</h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Skor akhir dihitung dari 40 soal · Pembahasan seluruh soal sekarang terbuka.
                </p>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <span className="font-mono text-3xl font-extrabold text-[var(--accent)]">
                {Math.round((totalCorrect / questions.length) * 100)}
              </span>
              <span className="ml-1 text-sm text-[var(--text-muted)]">/ 100 ({totalCorrect}/40 benar)</span>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {moduleBreakdown.map((item) => {
              const pct = Math.round((item.correct / item.total) * 100);
              return (
                <div
                  key={item.slug}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3"
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[var(--text)]">{item.label}</span>
                    <span className="font-mono text-[var(--text-muted)]">
                      {item.correct}/{item.total} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--border)]">
                    <div
                      className={`h-full rounded-full ${pct >= 70 ? "bg-[var(--success)]" : "bg-[var(--warning)]"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Main Quiz Area + Navigator */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* Question Card */}
        <div className="min-w-0">
          {!activeQuestion ? (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
              <HelpCircle className="mx-auto h-10 w-10 text-[var(--text-muted)]" />
              <h2 className="mt-3 text-base font-bold text-[var(--text)]">Tidak ada soal pada filter ini</h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Ubah filter status atau bab untuk menampilkan soal lainnya.
              </p>
              <button
                type="button"
                onClick={() => {
                  setManualTopic("all");
                  setStatusFilter("all");
                }}
                className="mt-4 cursor-pointer rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
              >
                Tampilkan Semua 40 Soal
              </button>
            </div>
          ) : (
            <article className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs sm:p-7">
              {/* Meta Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--accent)]">
                    Soal #{activeQuestion.id}
                  </span>
                  <span className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-semibold text-[var(--text)]">
                    {activeQuestion.moduleName}
                  </span>
                  <span className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-medium capitalize text-[var(--text-muted)]">
                    {activeQuestion.type} · {activeQuestion.difficulty}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleFlag(activeQuestion.id)}
                  className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    state.flaggedIds.includes(activeQuestion.id)
                      ? "border-[var(--warning)] bg-[var(--warning-soft)] text-[var(--warning)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>{state.flaggedIds.includes(activeQuestion.id) ? "Ditandai Ragu" : "Tandai Ragu"}</span>
                </button>
              </div>

              {/* Question Stem */}
              <div className="mt-5">
                <p className="text-base leading-relaxed font-medium text-[var(--text)] sm:text-lg">
                  {activeQuestion.question}
                </p>

                {activeQuestion.questionTex && (
                  <div className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5">
                    <MathFormula tex={activeQuestion.questionTex} block />
                  </div>
                )}

                {activeQuestion.tableData && (
                  <div className="mt-4 overflow-x-auto rounded-xl border border-[var(--border)]">
                    <table className="w-full min-w-[420px] border-collapse text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)]">
                          {activeQuestion.tableData.headers.map((h) => (
                            <th key={h} className="px-3 py-2 font-bold text-[var(--text)]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {activeQuestion.tableData.rows.map((row, idx) => (
                          <tr key={idx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3 py-2 font-mono ${
                                  cIdx === 0 ? "font-sans font-semibold text-[var(--text)]" : "text-[var(--text-muted)]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* 5 Multiple Choice Options */}
              <div className="mt-6 space-y-2.5" role="radiogroup" aria-label={`Pilihan jawaban soal ${activeQuestion.id}`}>
                {activeQuestion.options.map((opt, idx) => {
                  const selected = state.answers[activeQuestion.id] === idx;
                  const isCorrectOpt = activeQuestion.correctIndex === idx;

                  let styleClass =
                    "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--surface-muted)]/60";

                  if (showInstantFeedback) {
                    if (isCorrectOpt) {
                      styleClass =
                        "border-[var(--success)] bg-[var(--success-soft)] text-[var(--text)] ring-1 ring-[var(--success)]";
                    } else if (selected && !isCorrectOpt) {
                      styleClass =
                        "border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--text)] ring-1 ring-[var(--danger)]";
                    } else {
                      styleClass = "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] opacity-75";
                    }
                  } else if (selected) {
                    styleClass =
                      "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)] ring-1 ring-[var(--accent)]";
                  }

                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleSelectOption(activeQuestion.id, idx)}
                      className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${styleClass}`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                            showInstantFeedback && isCorrectOpt
                              ? "bg-[var(--success)] text-white"
                              : showInstantFeedback && selected && !isCorrectOpt
                                ? "bg-[var(--danger)] text-white"
                                : selected
                                  ? "bg-[var(--accent)] text-white"
                                  : "bg-[var(--surface-muted)] text-[var(--text)]"
                          }`}
                        >
                          {opt.label}
                        </span>
                        <span className="leading-relaxed">
                          {opt.text}
                          {opt.tex && <MathFormula tex={opt.tex} className="ml-2" />}
                        </span>
                      </div>

                      {showInstantFeedback && isCorrectOpt && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--success)]" />
                      )}
                      {showInstantFeedback && selected && !isCorrectOpt && (
                        <XCircle className="h-5 w-5 shrink-0 text-[var(--danger)]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Explanation Panel */}
              {showInstantFeedback && (
                <div className="mt-6 space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
                  <div className="flex items-center justify-between gap-2">
                    {state.answers[activeQuestion.id] === activeQuestion.correctIndex ? (
                      <div className="flex items-center gap-2 text-sm font-bold text-[var(--success)]">
                        <CheckCircle2 className="h-5 w-5" />
                        <span>Jawaban Kamu Benar! ({activeQuestion.options[activeQuestion.correctIndex].label})</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-sm font-bold text-[var(--danger)]">
                        <XCircle className="h-5 w-5" />
                        <span>
                          Kurang Tepat — Jawaban Benar: {activeQuestion.options[activeQuestion.correctIndex].label}
                        </span>
                      </div>
                    )}
                  </div>

                  <p className="text-sm font-medium text-[var(--text)]">{activeQuestion.explanationSummary}</p>

                  <div className="space-y-2.5">
                    {activeQuestion.explanationSteps.map((step, sIdx) => (
                      <div key={step.title} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                          Langkah {sIdx + 1}: {step.title}
                        </h4>
                        <p className="mt-1 text-sm text-[var(--text-muted)]">{step.detail}</p>
                        {step.tex && (
                          <div className="mt-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                            <MathFormula tex={step.tex} block />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-start gap-2 rounded-lg bg-[var(--warning-soft)] px-3.5 py-2.5 text-xs text-[var(--text)]">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warning)]" />
                    <span>
                      <strong>Trik Cepat Ujian:</strong> {activeQuestion.quickTip}
                    </span>
                  </div>
                </div>
              )}

              {/* Bottom Prev/Next Navigation */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                <button
                  type="button"
                  disabled={safeIndex === 0}
                  onClick={() => updateQuizState((prev) => ({ ...prev, currentIndex: Math.max(0, safeIndex - 1) }))}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:bg-[var(--surface-muted)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Sebelumnya</span>
                </button>

                <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                  {safeIndex + 1} / {filteredQuestions.length}
                </span>

                <button
                  type="button"
                  disabled={safeIndex >= filteredQuestions.length - 1}
                  onClick={() =>
                    updateQuizState((prev) => ({
                      ...prev,
                      currentIndex: Math.min(filteredQuestions.length - 1, safeIndex + 1),
                    }))
                  }
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>Berikutnya</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          )}
        </div>

        {/* Right Sidebar: 1-40 Question Grid & Stats */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[var(--text)]">Navigasi Nomor Soal</h2>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {totalAnswered}/40 dijawab
              </span>
            </div>

            {state.mode === "belajar" && (
              <div className="mt-2 flex items-center justify-between rounded-lg bg-[var(--surface-muted)] px-3 py-2 text-xs">
                <span className="text-[var(--text-muted)]">Skor Saat Ini:</span>
                <span className="font-mono font-bold text-[var(--success)]">
                  {totalCorrect} benar ({totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0}%)
                </span>
              </div>
            )}

            <div className="mt-4 grid grid-cols-5 gap-1.5">
              {filteredQuestions.map((q, idx) => {
                const ans = state.answers[q.id];
                const isCurrent = idx === safeIndex;
                const isFlagged = state.flaggedIds.includes(q.id);
                const revealed = ans !== undefined && (state.mode === "belajar" || state.submitted);

                let btnClass = "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-muted)]";
                if (revealed) {
                  btnClass =
                    ans === q.correctIndex
                      ? "border-[var(--success)] bg-[var(--success-soft)] text-[var(--success)] font-bold"
                      : "border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)] font-bold";
                } else if (ans !== undefined) {
                  btnClass = "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold";
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => updateQuizState((prev) => ({ ...prev, currentIndex: idx }))}
                    aria-label={`Buka soal ${q.id}`}
                    className={`relative flex h-9 cursor-pointer items-center justify-center rounded-lg border font-mono text-xs transition-all ${btnClass} ${
                      isCurrent ? "ring-2 ring-[var(--accent)] ring-offset-1 ring-offset-[var(--surface)]" : ""
                    }`}
                  >
                    {q.id}
                    {isFlagged && (
                      <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-[var(--warning)]" />
                    )}
                  </button>
                );
              })}
            </div>

            {state.mode === "simulasi" && !state.submitted && (
              <button
                type="button"
                onClick={() => updateQuizState((prev) => ({ ...prev, submitted: true }))}
                className="mt-4 w-full cursor-pointer rounded-xl bg-[var(--success)] px-4 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                Selesai &amp; Lihat Nilai
              </button>
            )}

            <div className="mt-4 flex flex-wrap gap-3 border-t border-[var(--border)] pt-3 text-[11px] text-[var(--text-muted)]">
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-[var(--success-soft)] border border-[var(--success)]" /> Benar
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-[var(--danger-soft)] border border-[var(--danger)]" /> Salah
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--warning)]" /> Ragu
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
