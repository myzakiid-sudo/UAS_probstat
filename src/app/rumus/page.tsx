import { STUDY_MODULES } from "@/data/modules";
import { MUST_MEMORIZE_CRITICAL_VALUES } from "@/data/statTables";
import { FormulaCheatSheet } from "@/components/FormulaCheatSheet";

export const metadata = {
  title: "Rumus Closed Book & Peta Keputusan — ProbStat UAS",
  description:
    "Kumpulan seluruh rumus UAS Probabilitas & Statistika Bab 1–6, nilai kritis wajib hafal, peta keputusan rumus, dan mode uji hafalan (Active Recall).",
};

export default function RumusPage() {
  return <FormulaCheatSheet modules={STUDY_MODULES} criticalValues={MUST_MEMORIZE_CRITICAL_VALUES} />;
}
