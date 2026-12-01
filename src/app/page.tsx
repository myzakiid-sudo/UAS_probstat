import { STUDY_MODULES } from "@/data/modules";
import { QUIZ_QUESTIONS } from "@/data/questions";
import { DashboardClient, type ModuleCardSummary } from "@/components/DashboardClient";

export default function HomePage() {
  const summaries: ModuleCardSummary[] = STUDY_MODULES.map((mod) => ({
    slug: mod.slug,
    order: mod.order,
    badge: mod.badge,
    title: mod.title,
    subtitle: mod.subtitle,
    estimatedMinutes: mod.estimatedMinutes,
    examWeight: mod.examWeight,
    isPrerequisite: mod.isPrerequisite,
    formulaCount: mod.formulas.length,
    exampleCount: mod.workedExamples.length,
    sectionTitles: mod.sections.map((s) => s.title),
  }));

  return <DashboardClient modules={summaries} totalQuestions={QUIZ_QUESTIONS.length} />;
}
