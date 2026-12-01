import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckSquare,
  Info,
  Lightbulb,
  Target,
} from "lucide-react";
import { getModuleBySlug, STUDY_MODULES } from "@/data/modules";
import { MathFormula } from "@/components/MathFormula";
import { ModuleCompletionButton, WorkedExamplesList } from "@/components/ModuleInteractive";
import { HypothesisCurveDiagram, RegressionScatterDiagram } from "@/components/VisualDiagrams";

export function generateStaticParams() {
  return STUDY_MODULES.map((mod) => ({ slug: mod.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const mod = getModuleBySlug(slug);
  if (!mod) {
    return { title: "Materi Tidak Ditemukan — ProbStat UAS" };
  }
  return {
    title: `${mod.badge}: ${mod.title} — ProbStat UAS`,
    description: mod.subtitle,
  };
}

export default async function MateriDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = getModuleBySlug(slug);

  if (!mod) {
    notFound();
  }

  const currentIdx = STUDY_MODULES.findIndex((m) => m.slug === mod.slug);
  const prevMod = currentIdx > 0 ? STUDY_MODULES[currentIdx - 1] : null;
  const nextMod = currentIdx < STUDY_MODULES.length - 1 ? STUDY_MODULES[currentIdx + 1] : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Left Sidebar Navigation */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-5">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <span className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Daftar Materi
              </span>
              <nav aria-label="Daftar bab materi" className="mt-3 space-y-1">
                {STUDY_MODULES.map((item) => {
                  const active = item.slug === mod.slug;
                  return (
                    <Link
                      key={item.slug}
                      href={`/materi/${item.slug}`}
                      className={`block rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                        active
                          ? "bg-[var(--accent-soft)] text-[var(--accent)] font-bold"
                          : "text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                      }`}
                    >
                      <span className="block text-[10px] opacity-75">{item.badge}</span>
                      <span className="block truncate">{item.title}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <span className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Navigasi Halaman
              </span>
              <ul className="mt-2.5 space-y-1.5 text-xs">
                <li>
                  <a href="#intisari" className="block text-[var(--text-muted)] hover:text-[var(--accent)]">
                    Intisari Bab
                  </a>
                </li>
                <li>
                  <a href="#konsep" className="block text-[var(--text-muted)] hover:text-[var(--accent)]">
                    Rangkuman Konsep
                  </a>
                </li>
                <li>
                  <a href="#rumus" className="block text-[var(--text-muted)] hover:text-[var(--accent)]">
                    Rumus &amp; Tips Hafal ({mod.formulas.length})
                  </a>
                </li>
                <li>
                  <a href="#contoh" className="block text-[var(--text-muted)] hover:text-[var(--accent)]">
                    Contoh Hitung ({mod.workedExamples.length})
                  </a>
                </li>
                <li>
                  <a href="#jebakan" className="block text-[var(--text-muted)] hover:text-[var(--accent)]">
                    Jebakan Umum UAS
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </aside>

        {/* Main Article Column */}
        <div className="min-w-0 space-y-8">
          {/* Mobile Bab Switcher */}
          <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {STUDY_MODULES.map((item) => (
              <Link
                key={item.slug}
                href={`/materi/${item.slug}`}
                className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  item.slug === mod.slug
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                }`}
              >
                {item.badge}
              </Link>
            ))}
          </div>

          {/* Header */}
          <header className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent)]">
                {mod.badge}
              </span>
              <span className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]">
                {mod.estimatedMinutes} menit belajar
              </span>
              <span className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]">
                {mod.examWeight}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
              {mod.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">{mod.subtitle}</p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <ModuleCompletionButton slug={mod.slug} />
              {!mod.isPrerequisite && (
                <Link
                  href={`/latihan?bab=${mod.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <CheckSquare className="h-4 w-4" />
                  <span>Latihan Soal Bab Ini</span>
                </Link>
              )}
            </div>
          </header>

          {/* Key Takeaways */}
          <section
            id="intisari"
            className="scroll-mt-24 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-5"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--accent)]">
              <Target className="h-4 w-4" />
              <h2>Intisari Wajib Ingat (Closed Book)</h2>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text)]">
              {mod.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Concept Sections */}
          <section id="konsep" className="scroll-mt-24 space-y-5">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[var(--accent)]" />
              <h2 className="text-xl font-bold text-[var(--text)]">Rangkuman Materi</h2>
            </div>

            {mod.sections.map((sec) => (
              <div
                key={sec.id}
                className="min-w-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
              >
                <h3 className="text-base font-bold text-[var(--text)] sm:text-lg">{sec.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{sec.summary}</p>

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mt-3 space-y-2 text-sm text-[var(--text)]">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.table && (
                  <div className="mt-4 overflow-x-auto rounded-lg border border-[var(--border)]">
                    <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
                      {sec.table.caption && (
                        <caption className="bg-[var(--surface-muted)] px-3 py-2 text-left text-xs font-semibold text-[var(--text-muted)]">
                          {sec.table.caption}
                        </caption>
                      )}
                      <thead>
                        <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)]">
                          {sec.table.headers.map((h) => (
                            <th key={h} className="px-3 py-2.5 font-bold text-[var(--text)]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[var(--surface-muted)]/50">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3 py-2.5 align-top ${
                                  cIdx === 0 ? "font-semibold text-[var(--text)]" : "text-[var(--text-muted)]"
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

                {sec.callout && (
                  <div
                    className={`mt-4 flex items-start gap-3 rounded-lg border p-3.5 text-xs sm:text-sm ${
                      sec.callout.type === "warning"
                        ? "border-[var(--warning)]/40 bg-[var(--warning-soft)]"
                        : sec.callout.type === "tip"
                          ? "border-[var(--success)]/40 bg-[var(--success-soft)]"
                          : "border-[var(--accent)]/40 bg-[var(--accent-soft)]"
                    }`}
                  >
                    {sec.callout.type === "warning" ? (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warning)]" />
                    ) : sec.callout.type === "tip" ? (
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                    ) : (
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    )}
                    <div>
                      <strong className="block text-[var(--text)]">{sec.callout.title}</strong>
                      <p className="mt-0.5 text-[var(--text-muted)]">{sec.callout.content}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </section>

          {/* Interactive Diagrams for Bab 3, 5, 6 */}
          {mod.slug === "uji-rata-rata" && (
            <section className="space-y-3">
              <HypothesisCurveDiagram />
            </section>
          )}
          {(mod.slug === "regresi-linear" || mod.slug === "korelasi") && (
            <section className="space-y-3">
              <RegressionScatterDiagram defaultPreset="bread" />
            </section>
          )}

          {/* Formulas Section */}
          <section id="rumus" className="scroll-mt-24 space-y-4 min-w-0">
            <h2 className="text-xl font-bold text-[var(--text)]">Rumus &amp; Trik Hafal Closed Book</h2>
            <div className="grid min-w-0 gap-4">
              {mod.formulas.map((f) => (
                <div
                  key={f.id}
                  className="min-w-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[var(--text)]">{f.name}</h3>
                    <span className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]">
                      {f.whenToUse}
                    </span>
                  </div>

                  <div className="my-3 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3">
                    <MathFormula tex={f.tex} block />
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {f.symbols.map((sym) => (
                      <div key={sym.symbol} className="flex items-baseline gap-2 text-xs">
                        <span className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 font-semibold text-[var(--text)]">
                          <MathFormula tex={sym.symbol} />
                        </span>
                        <span className="text-[var(--text-muted)]">= {sym.meaning}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex items-start gap-2 rounded-lg bg-[var(--warning-soft)] px-3 py-2 text-xs text-[var(--text)]">
                    <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--warning)]" />
                    <span>
                      <strong>Cara Menghafal:</strong> {f.memoryTip}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Worked Examples */}
          <section id="contoh" className="scroll-mt-24 space-y-4">
            <h2 className="text-xl font-bold text-[var(--text)]">Contoh Soal &amp; Cara Menghitung</h2>
            <WorkedExamplesList examples={mod.workedExamples} />
          </section>

          {/* Common Traps */}
          <section
            id="jebakan"
            className="scroll-mt-24 rounded-xl border border-[var(--danger)]/30 bg-[var(--danger-soft)] p-5"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--danger)]">
              <AlertTriangle className="h-4 w-4" />
              <h2>Jebakan Umum Saat Ujian</h2>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text)]">
              {mod.commonTraps.map((trap) => (
                <li key={trap} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--danger)]" />
                  <span>{trap}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Bottom Prev / Next / Quiz Navigation */}
          <nav
            aria-label="Navigasi antar bab"
            className="flex flex-col justify-between gap-3 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center"
          >
            {prevMod ? (
              <Link
                href={`/materi/${prevMod.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{prevMod.badge}</span>
              </Link>
            ) : (
              <span />
            )}

            <div className="flex flex-wrap gap-2">
              {!mod.isPrerequisite && (
                <Link
                  href={`/latihan?bab=${mod.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-white"
                >
                  <CheckSquare className="h-4 w-4" />
                  <span>Uji Pemahaman Bab Ini</span>
                </Link>
              )}

              {nextMod && (
                <Link
                  href={`/materi/${nextMod.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <span>Lanjut {nextMod.badge}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
