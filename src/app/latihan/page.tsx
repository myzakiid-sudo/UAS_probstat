import { Suspense } from "react";
import { QUIZ_QUESTIONS } from "@/data/questions";
import { QuizEngine } from "@/components/QuizEngine";

export const metadata = {
  title: "Latihan 40 Soal Pilihan Ganda — ProbStat UAS",
  description:
    "Bank 40 soal pilihan ganda UAS Probabilitas & Statistika (6 bab) dengan pembahasan instan saat diklik dan mode simulasi 90 menit.",
};

export default function LatihanPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-sm text-[var(--text-muted)]">
          Memuat 40 soal latihan UAS...
        </div>
      }
    >
      <QuizEngine questions={QUIZ_QUESTIONS} />
    </Suspense>
  );
}
