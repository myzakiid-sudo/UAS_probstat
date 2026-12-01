"use client";

import { useState } from "react";

type TestDirection = "two" | "right" | "left";

const Z_CRIT_MAP: Record<TestDirection, Record<"0.10" | "0.05" | "0.01", number>> = {
  two: { "0.10": 1.645, "0.05": 1.96, "0.01": 2.576 },
  right: { "0.10": 1.282, "0.05": 1.645, "0.01": 2.326 },
  left: { "0.10": -1.282, "0.05": -1.645, "0.01": -2.326 },
};

function normalPDF(x: number): number {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

export function HypothesisCurveDiagram() {
  const [direction, setDirection] = useState<TestDirection>("two");
  const [alpha, setAlpha] = useState<"0.10" | "0.05" | "0.01">("0.05");
  const [zTest, setZTest] = useState<number>(-0.94);

  const zCrit = Z_CRIT_MAP[direction][alpha];

  const isRejected =
    direction === "two"
      ? Math.abs(zTest) > zCrit
      : direction === "right"
        ? zTest > zCrit
        : zTest < zCrit;

  // SVG coordinate helpers: z in [-3.5, 3.5] -> x in [24, 576], y in [20, 175]
  const width = 600;
  const height = 210;
  const baseline = 170;
  const padX = 24;
  const zMin = -3.5;
  const zMax = 3.5;

  const toX = (z: number) => padX + ((z - zMin) / (zMax - zMin)) * (width - 2 * padX);
  const toY = (pdf: number) => baseline - (pdf / 0.4) * 140;

  const buildCurvePath = (startZ: number, endZ: number, closed: boolean) => {
    const steps = 60;
    const pts: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const z = startZ + ((endZ - startZ) * i) / steps;
      pts.push(`${i === 0 ? "M" : "L"}${toX(z).toFixed(1)},${toY(normalPDF(z)).toFixed(1)}`);
    }
    if (closed) {
      pts.push(`L${toX(endZ).toFixed(1)},${baseline}`);
      pts.push(`L${toX(startZ).toFixed(1)},${baseline} Z`);
    }
    return pts.join(" ");
  };

  const fullCurvePath = buildCurvePath(zMin, zMax, false);
  const zTestClamped = Math.max(zMin, Math.min(zMax, zTest));

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-[var(--text)] sm:text-base">
            Simulator Kurva Daerah Tolak H₀ (1-Arah vs 2-Arah)
          </h4>
          <p className="text-xs text-[var(--text-muted)]">
            Ubah arah uji, α, dan geser nilai Z_hitung untuk melihat posisi terhadap titik kritis.
          </p>
        </div>
        <span
          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
            isRejected
              ? "bg-[var(--danger-soft)] text-[var(--danger)]"
              : "bg-[var(--success-soft)] text-[var(--success)]"
          }`}
        >
          {isRejected ? "Tolak H₀ (Di Area Merah)" : "Terima H₀ (Di Area Aman)"}
        </span>
      </div>

      {/* Controls */}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div>
          <span className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">Arah Pengujian</span>
          <div className="flex rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-1">
            {(
              [
                { id: "left", label: "Kiri (<)" },
                { id: "two", label: "2-Arah (≠)" },
                { id: "right", label: "Kanan (>)" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setDirection(item.id)}
                className={`flex-1 cursor-pointer rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                  direction === item.id
                    ? "bg-[var(--surface)] text-[var(--accent)] shadow-xs font-semibold"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">Taraf Nyata (α)</span>
          <div className="flex rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-1">
            {(["0.10", "0.05", "0.01"] as const).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAlpha(a)}
                className={`flex-1 cursor-pointer rounded-md px-2 py-1.5 text-xs font-mono font-medium transition-colors ${
                  alpha === a
                    ? "bg-[var(--surface)] text-[var(--accent)] shadow-xs font-semibold"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {a.replace(".", ",")}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-semibold text-[var(--text-muted)]">Geser Z_hitung</span>
            <span className="font-mono font-bold text-[var(--accent)]">
              {zTest.toFixed(2).replace(".", ",")}
            </span>
          </div>
          <input
            type="range"
            min={-3.2}
            max={3.2}
            step={0.02}
            value={zTest}
            onChange={(e) => setZTest(Number(e.target.value))}
            aria-label="Nilai Z hitung"
            className="h-2 w-full cursor-pointer accent-[var(--accent)]"
          />
          <div className="mt-1 flex justify-between text-[10px] font-mono text-[var(--text-muted)]">
            <button
              type="button"
              onClick={() => setZTest(-0.94)}
              className="cursor-pointer underline hover:text-[var(--accent)]"
            >
              Lampu (-0,94)
            </button>
            <button
              type="button"
              onClick={() => setZTest(3.0)}
              className="cursor-pointer underline hover:text-[var(--accent)]"
            >
              Statistika (3,00)
            </button>
          </div>
        </div>
      </div>

      {/* SVG Curve */}
      <div className="mt-4 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Kurva normal uji hipotesis">
          {/* Rejection Regions */}
          {direction === "two" && (
            <>
              <path d={buildCurvePath(zMin, -zCrit, true)} fill="rgba(220, 38, 38, 0.25)" />
              <path d={buildCurvePath(zCrit, zMax, true)} fill="rgba(220, 38, 38, 0.25)" />
            </>
          )}
          {direction === "right" && (
            <path d={buildCurvePath(zCrit, zMax, true)} fill="rgba(220, 38, 38, 0.25)" />
          )}
          {direction === "left" && (
            <path d={buildCurvePath(zMin, zCrit, true)} fill="rgba(220, 38, 38, 0.25)" />
          )}

          {/* Baseline & center */}
          <line x1={padX} y1={baseline} x2={width - padX} y2={baseline} stroke="currentColor" strokeOpacity={0.3} />
          <line
            x1={toX(0)}
            y1={28}
            x2={toX(0)}
            y2={baseline}
            stroke="currentColor"
            strokeOpacity={0.25}
            strokeDasharray="4 4"
          />
          <text x={toX(0)} y={baseline + 16} textAnchor="middle" fontSize="11" fill="currentColor" opacity={0.7}>
            0
          </text>

          {/* Main Bell Curve */}
          <path d={fullCurvePath} fill="none" stroke="var(--text)" strokeWidth="2.2" />

          {/* Critical Lines */}
          {direction === "two" ? (
            <>
              <line x1={toX(-zCrit)} y1={45} x2={toX(-zCrit)} y2={baseline} stroke="#dc2626" strokeWidth="2" />
              <text x={toX(-zCrit)} y={baseline + 16} textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
                -{zCrit.toString().replace(".", ",")}
              </text>
              <line x1={toX(zCrit)} y1={45} x2={toX(zCrit)} y2={baseline} stroke="#dc2626" strokeWidth="2" />
              <text x={toX(zCrit)} y={baseline + 16} textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
                +{zCrit.toString().replace(".", ",")}
              </text>
            </>
          ) : (
            <>
              <line x1={toX(zCrit)} y1={45} x2={toX(zCrit)} y2={baseline} stroke="#dc2626" strokeWidth="2" />
              <text x={toX(zCrit)} y={baseline + 16} textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
                {zCrit > 0 ? `+${zCrit}` : zCrit}
              </text>
            </>
          )}

          {/* Z_hitung Marker */}
          <line
            x1={toX(zTestClamped)}
            y1={20}
            x2={toX(zTestClamped)}
            y2={baseline}
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeDasharray="5 3"
          />
          <circle cx={toX(zTestClamped)} cy={20} r="4.5" fill="var(--accent)" />
          <text
            x={toX(zTestClamped)}
            y={14}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="var(--accent)"
          >
            Z={zTest.toFixed(2).replace(".", ",")}
          </text>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span>
          Nilai kritis:{" "}
          <strong className="font-mono text-[var(--text)]">
            {direction === "two"
              ? `±${zCrit.toString().replace(".", ",")}`
              : zCrit.toString().replace(".", ",")}
          </strong>
        </span>
        <span>Area merah = daerah penolakan H₀ ({direction === "two" ? "α/2 tiap ekor" : "α penuh di 1 ekor"})</span>
      </div>
    </div>
  );
}

const BREAD_DATA = [
  { x: 2, y: 5 },
  { x: 4, y: 6 },
  { x: 5, y: 8 },
  { x: 7, y: 10 },
  { x: 8, y: 11 },
];

type CorrPreset = "bread" | "negative" | "weak";

const PRESETS: Record<
  CorrPreset,
  {
    label: string;
    points: { x: number; y: number }[];
    a: number;
    b: number;
    r: number;
    r2: number;
    xLabel: string;
    yLabel: string;
  }
> = {
  bread: {
    label: "Promosi vs Penjualan Roti (Slide)",
    points: BREAD_DATA,
    a: 2.5263,
    b: 1.0526,
    r: 0.986,
    r2: 97.2,
    xLabel: "Promosi (juta)",
    yLabel: "Penjualan (ratusan)",
  },
  negative: {
    label: "Korelasi Negatif Kuat (r = -0,95)",
    points: [
      { x: 2, y: 12 },
      { x: 4, y: 9.5 },
      { x: 6, y: 8 },
      { x: 8, y: 5.5 },
      { x: 10, y: 3 },
    ],
    a: 14.2,
    b: -1.1,
    r: -0.996,
    r2: 99.2,
    xLabel: "Jumlah Bug (X)",
    yLabel: "Rating UI (Y)",
  },
  weak: {
    label: "Korelasi Sangat Lemah (r ≈ 0)",
    points: [
      { x: 2, y: 8 },
      { x: 4, y: 4 },
      { x: 6, y: 10 },
      { x: 8, y: 5 },
      { x: 10, y: 7 },
    ],
    a: 6.8,
    b: 0.0,
    r: 0.0,
    r2: 0.0,
    xLabel: "Variabel X",
    yLabel: "Variabel Y",
  },
};

export function RegressionScatterDiagram({ defaultPreset = "bread" }: { defaultPreset?: CorrPreset }) {
  const [preset, setPreset] = useState<CorrPreset>(defaultPreset);
  const [xInput, setXInput] = useState<number>(10);

  const current = PRESETS[preset];
  const yPred = current.a + current.b * xInput;

  const width = 560;
  const height = 240;
  const padL = 46;
  const padR = 24;
  const padT = 20;
  const padB = 34;

  const xMax = 12;
  const yMax = 16;

  const toX = (x: number) => padL + (x / xMax) * (width - padL - padR);
  const toY = (y: number) => height - padB - (Math.max(0, Math.min(yMax, y)) / yMax) * (height - padT - padB);

  const yAt0 = current.a;
  const yAt12 = current.a + current.b * 12;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-bold text-[var(--text)] sm:text-base">
            Visualisasi Garis Regresi & Arah Korelasi
          </h4>
          <p className="text-xs text-[var(--text-muted)]">
            Amati bagaimana kemiringan garis (b) selalu sejalan dengan tanda korelasi (r).
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(PRESETS) as CorrPreset[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setPreset(key)}
              className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                preset === key
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                  : "border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {PRESETS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2 md:col-span-2">
          <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Diagram pencar dan garis regresi">
            {/* Grid horizontal */}
            {[0, 4, 8, 12, 16].map((tick) => (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={toY(tick)}
                  x2={width - padR}
                  y2={toY(tick)}
                  stroke="currentColor"
                  strokeOpacity={0.12}
                />
                <text
                  x={padL - 8}
                  y={toY(tick) + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="currentColor"
                  opacity={0.65}
                >
                  {tick}
                </text>
              </g>
            ))}

            {/* Grid vertical */}
            {[0, 2, 4, 6, 8, 10, 12].map((tick) => (
              <g key={tick}>
                <line
                  x1={toX(tick)}
                  y1={padT}
                  x2={toX(tick)}
                  y2={height - padB}
                  stroke="currentColor"
                  strokeOpacity={0.12}
                />
                <text
                  x={toX(tick)}
                  y={height - padB + 15}
                  textAnchor="middle"
                  fontSize="10"
                  fill="currentColor"
                  opacity={0.65}
                >
                  {tick}
                </text>
              </g>
            ))}

            {/* Regression line */}
            <line
              x1={toX(0)}
              y1={toY(yAt0)}
              x2={toX(12)}
              y2={toY(yAt12)}
              stroke="var(--accent)"
              strokeWidth="2.5"
            />

            {/* Data points */}
            {current.points.map((pt, idx) => (
              <circle
                key={idx}
                cx={toX(pt.x)}
                cy={toY(pt.y)}
                r="5"
                fill="var(--text)"
                stroke="var(--surface)"
                strokeWidth="1.5"
              />
            ))}

            {/* Predicted point */}
            <circle cx={toX(xInput)} cy={toY(yPred)} r="6" fill="#059669" stroke="#ffffff" strokeWidth="2" />
            <text
              x={Math.min(toX(xInput), width - 90)}
              y={Math.max(16, toY(yPred) - 10)}
              fontSize="11"
              fontWeight="700"
              fill="#059669"
            >
              Ŷ={yPred.toFixed(2).replace(".", ",")}
            </text>

            <text x={width / 2} y={height - 4} textAnchor="middle" fontSize="11" fill="currentColor" opacity={0.75}>
              {current.xLabel}
            </text>
          </svg>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3.5 text-xs">
          <div className="space-y-2">
            <div>
              <span className="block text-[var(--text-muted)]">Persamaan Regresi</span>
              <span className="font-mono text-sm font-bold text-[var(--text)]">
                Ŷ = {current.a.toFixed(2).replace(".", ",")} {current.b >= 0 ? "+" : "-"}{" "}
                {Math.abs(current.b).toFixed(2).replace(".", ",")}X
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="rounded-md bg-[var(--surface)] p-2">
                <span className="block text-[10px] text-[var(--text-muted)]">Korelasi (r)</span>
                <span className="font-mono text-sm font-bold text-[var(--accent)]">
                  {current.r.toFixed(3).replace(".", ",")}
                </span>
              </div>
              <div className="rounded-md bg-[var(--surface)] p-2">
                <span className="block text-[10px] text-[var(--text-muted)]">Determinasi (R²)</span>
                <span className="font-mono text-sm font-bold text-[var(--success)]">
                  {current.r2.toFixed(1).replace(".", ",")}%
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--border)] pt-3">
            <div className="mb-1 flex justify-between">
              <span className="font-semibold text-[var(--text)]">Coba Prediksi (X)</span>
              <span className="font-mono font-bold text-[var(--accent)]">X = {xInput}</span>
            </div>
            <input
              type="range"
              min={0}
              max={12}
              step={0.5}
              value={xInput}
              onChange={(e) => setXInput(Number(e.target.value))}
              aria-label="Nilai X prediksi"
              className="h-2 w-full cursor-pointer accent-[var(--accent)]"
            />
            <p className="mt-1.5 font-mono text-xs text-[var(--text)]">
              Hasil Ŷ = <strong>{yPred.toFixed(2).replace(".", ",")}</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
