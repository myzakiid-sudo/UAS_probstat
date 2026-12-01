"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  CheckSquare,
  Clock,
  FileSpreadsheet,
  Lock,
  Sparkles,
  Target,
} from "lucide-react";
import {
  getCompletedModulesServerSnapshot,
  getCompletedModulesSnapshot,
  getSavedQuizServerSnapshot,
  getSavedQuizSnapshot,
  subscribeStorage,
} from "@/lib/storage";
import type { ModuleSlug } from "@/data/types";

export interface ModuleCardSummary {
  slug: ModuleSlug;
  order: number;
  badge: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  examWeight: string;
  isPrerequisite?: boolean;
  formulaCount: number;
  exampleCount: number;
  sectionTitles: string[];
}

interface DashboardClientProps {
  modules: ModuleCardSummary[];
  totalQuestions: number;
}

export function DashboardClient({ modules, totalQuestions }: DashboardClientProps) {
  const completedSlugs = useSyncExternalStore(
    subscribeStorage,
    getCompletedModulesSnapshot,
    getCompletedModulesServerSnapshot
  );
  const quizState = useSyncExternalStore(
    subscribeStorage,
    getSavedQuizSnapshot,
    getSavedQuizServerSnapshot
  );
  const answeredCount = Object.keys(quizState.answers).length;

  const uasModules = modules.filter((m) => !m.isPrerequisite);
  const prereqModule = modules.find((m) => m.isPrerequisite);
  const completedUasCount = uasModules.filter((m) => completedSlugs.includes(m.slug)).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Hero Section */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Persiapan UAS Probabilitas & Statistika · SI Semester 3</span>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
              Kuasai 6 Materi UAS &amp; Latihan 40 Soal Berpembahasan Instan
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Dirangkum dari materi kuliahmu mulai dari fondasi dasar sampai Korelasi, lengkap dengan rumus
              KaTeX, trik hafal <strong className="text-[var(--text)]">closed book</strong>, cara pencet kalkulator
              step-by-step, serta bank 40 soal pilgan yang langsung menampilkan jawaban dan pembahasan saat diklik.
            </p>

            {/* Exam specs badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-semibold text-[var(--text)]">
                <CheckSquare className="h-3.5 w-3.5 text-[var(--accent)]" />
                40 Soal Pilihan Ganda
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-semibold text-[var(--text)]">
                <Clock className="h-3.5 w-3.5 text-[var(--accent)]" />
                Durasi 90 Menit (~2,25 mnt/soal)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-semibold text-[var(--text)]">
                <Calculator className="h-3.5 w-3.5 text-[var(--success)]" />
                Boleh Kalkulator
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-semibold text-[var(--text)]">
                <Lock className="h-3.5 w-3.5 text-[var(--warning)]" />
                Closed Book
              </span>
            </div>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/materi/teknik-sampling"
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                <BookOpen className="h-4 w-4" />
                <span>Mulai Belajar Bab 1</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/latihan"
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Target className="h-4 w-4" />
                <span>Latihan 40 Soal PG</span>
              </Link>
              <Link
                href="/rumus"
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
              >
                <FileSpreadsheet className="h-4 w-4" />
                <span>Hafalan Closed Book</span>
              </Link>
            </div>
          </div>

          {/* Live Progress Panel */}
          <div className="w-full shrink-0 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-5 lg:w-80">
            <h2 className="text-sm font-bold text-[var(--text)]">Progress Belajarmu</h2>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">Tersimpan otomatis di browser ini</p>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[var(--text-muted)]">Materi Inti UAS</span>
                  <span className="font-mono text-[var(--text)]">
                    {completedUasCount}/{uasModules.length} Bab
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[var(--border)]">
                  <div
                    className="h-full rounded-full bg-[var(--success)] transition-all"
                    style={{ width: `${(completedUasCount / uasModules.length) * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[var(--text-muted)]">Latihan Soal Dijawab</span>
                  <span className="font-mono text-[var(--text)]">
                    {answeredCount}/{totalQuestions} Soal
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[var(--border)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all"
                    style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
                  />
                </div>
              </div>

              <div className="border-t border-[var(--border)] pt-3 text-xs text-[var(--text-muted)]">
                Tips ujian 90 menit: Kerjakan soal konsep dulu (~45 detik/soal), sisakan waktu ekstra untuk soal
                hitungan berkalkulator (Regresi, Korelasi, Uji t).
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bab 0 Prasyarat Banner */}
      {prereqModule && (
        <section className="mt-6">
          <Link
            href={`/materi/${prereqModule.slug}`}
            className="group flex flex-col justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)] sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[var(--warning-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--warning)]">
                  {prereqModule.badge}
                </span>
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  {prereqModule.estimatedMinutes} menit baca · Dari slide Pra-UTS
                </span>
                {completedSlugs.includes(prereqModule.slug) && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--success)]">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Sudah Paham
                  </span>
                )}
              </div>
              <h2 className="text-base font-bold text-[var(--text)] group-hover:text-[var(--accent)] sm:text-lg">
                {prereqModule.title}
              </h2>
              <p className="text-sm text-[var(--text-muted)]">{prereqModule.subtitle}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--accent)]">
              <span>Pelajari Fondasi</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </section>
      )}

      {/* 6 Core UAS Modules Grid */}
      <section className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
              6 Materi Inti UAS Probabilitas &amp; Statistika
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Klik bab mana saja untuk membaca rangkuman lengkap, rumus KaTeX, dan contoh hitung step-by-step.
            </p>
          </div>
          <Link
            href="/tabel"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            <Calculator className="h-4 w-4" />
            <span>Buka Tabel Z / t / χ² &amp; Kalkulator</span>
          </Link>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {uasModules.map((mod) => {
            const isDone = completedSlugs.includes(mod.slug);
            return (
              <div
                key={mod.slug}
                className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all hover:border-[var(--accent)] hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent)]">
                      {mod.badge}
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--success-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--success)]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Paham
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-[var(--text-muted)]">{mod.examWeight}</span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[var(--text)]">
                    <Link href={`/materi/${mod.slug}`} className="hover:text-[var(--accent)]">
                      {mod.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">{mod.subtitle}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-3 text-xs text-[var(--text-muted)]">
                    {mod.sectionTitles.map((secTitle) => (
                      <li key={secTitle} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{secTitle}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {mod.formulaCount} Rumus · {mod.exampleCount} Contoh
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/latihan?bab=${mod.slug}`}
                      className="rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                    >
                      Soal Bab
                    </Link>
                    <Link
                      href={`/materi/${mod.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <span>Pelajari</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
