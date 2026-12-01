import type { CriticalValueItem } from "./types";

export const MUST_MEMORIZE_CRITICAL_VALUES: CriticalValueItem[] = [
  {
    name: "Z untuk α = 10% (Tingkat Kepercayaan 90%)",
    condition: "1-arah: Z₀,₁₀ | 2-arah: Z₀,₀₅",
    value: "1-arah = ±1,282  |  2-arah = ±1,645",
    note: "Sering muncul di soal Pendugaan Parameter (CI 90%) dan Uji Z 2-arah α = 10%.",
  },
  {
    name: "Z untuk α = 5% (Tingkat Kepercayaan 95%)",
    condition: "1-arah: Z₀,₀₅ | 2-arah: Z₀,₀₂₅",
    value: "1-arah = ±1,645  |  2-arah = ±1,960",
    note: "Paling sering keluar di UAS! Wajib hafal 1,645 (1-arah) dan 1,96 (2-arah).",
  },
  {
    name: "Z untuk α = 1% (Tingkat Kepercayaan 99%)",
    condition: "1-arah: Z₀,₀₁ | 2-arah: Z₀,₀₀₅",
    value: "1-arah = ±2,326  |  2-arah = ±2,576",
    note: "Digunakan jika soal meminta tingkat kesalahan 1% atau CI 99%.",
  },
  {
    name: "Aturan Derajat Kebebasan (df)",
    condition: "Uji t & Uji Chi-Square",
    value: "1-sampel t / Paired t: df = n - 1 | 2-sampel t: df = n₁ + n₂ - 2",
    note: "Chi-Square Goodness of Fit: df = k - 1 | Kontingensi r×c: df = (r - 1)(c - 1) | Uji t Korelasi: df = n - 2.",
  },
];

/** Standard normal error function approximation (max error < 1.5e-7) */
export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) *
      Math.exp(-ax * ax);
  return sign * y;
}

/** P(Z < z) cumulative area from -infinity to z */
export function normalCDF(z: number): number {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

/** P(0 < Z < |z|) area from 0 to |z| */
export function normalFromZero(z: number): number {
  return Math.abs(normalCDF(z) - 0.5);
}

export interface ZTableRow {
  zBase: string;
  zNum: number;
  cols: number[]; // 0.00 .. 0.09
}

export const Z_TABLE_ROWS: ZTableRow[] = (() => {
  const rows: ZTableRow[] = [];
  for (let i = -34; i <= 34; i++) {
    const base = i / 10;
    const label = i < 0 && i > -10 ? `-0.${Math.abs(i)}` : base.toFixed(1);
    const cols: number[] = [];
    for (let j = 0; j <= 9; j++) {
      const zVal = base < 0 || Object.is(base, -0) ? base - j * 0.01 : base + j * 0.01;
      cols.push(Number(normalCDF(zVal).toFixed(4)));
    }
    rows.push({ zBase: label, zNum: base, cols });
  }
  return rows;
})();

// Handle -0.0 row separately? Let's make sure -0.0 and 0.0 are unambiguous:
// Above loop produces -3.4 .. -0.1, 0.0, 0.1 .. 3.4. For negative z like -0.04, normalCDF(-0.04) works cleanly via calculator input!

export interface TTableRow {
  df: number | "∞";
  /** Columns correspond to 1-tail alpha: [0.10, 0.05, 0.025, 0.01, 0.005]
   *  and 2-tail alpha: [0.20, 0.10, 0.05, 0.02, 0.01] */
  values: [number, number, number, number, number];
}

export const T_ALPHA_ONE_TAIL = [0.1, 0.05, 0.025, 0.01, 0.005] as const;
export const T_ALPHA_TWO_TAIL = [0.2, 0.1, 0.05, 0.02, 0.01] as const;

export const T_TABLE_ROWS: TTableRow[] = [
  { df: 1, values: [3.078, 6.314, 12.706, 31.821, 63.657] },
  { df: 2, values: [1.886, 2.92, 4.303, 6.965, 9.925] },
  { df: 3, values: [1.638, 2.353, 3.182, 4.541, 5.841] },
  { df: 4, values: [1.533, 2.132, 2.776, 3.747, 4.604] },
  { df: 5, values: [1.476, 2.015, 2.571, 3.365, 4.032] },
  { df: 6, values: [1.44, 1.943, 2.447, 3.143, 3.707] },
  { df: 7, values: [1.415, 1.895, 2.365, 2.998, 3.499] },
  { df: 8, values: [1.397, 1.86, 2.306, 2.896, 3.355] },
  { df: 9, values: [1.383, 1.833, 2.262, 2.821, 3.25] },
  { df: 10, values: [1.372, 1.812, 2.228, 2.764, 3.169] },
  { df: 11, values: [1.363, 1.796, 2.201, 2.718, 3.106] },
  { df: 12, values: [1.356, 1.782, 2.179, 2.681, 3.055] },
  { df: 13, values: [1.35, 1.771, 2.16, 2.65, 3.012] },
  { df: 14, values: [1.345, 1.761, 2.145, 2.624, 2.977] },
  { df: 15, values: [1.341, 1.753, 2.131, 2.602, 2.947] },
  { df: 16, values: [1.337, 1.746, 2.12, 2.583, 2.921] },
  { df: 17, values: [1.333, 1.74, 2.11, 2.567, 2.898] },
  { df: 18, values: [1.33, 1.734, 2.101, 2.552, 2.878] },
  { df: 19, values: [1.328, 1.729, 2.093, 2.539, 2.861] },
  { df: 20, values: [1.325, 1.725, 2.086, 2.528, 2.845] },
  { df: 21, values: [1.323, 1.721, 2.08, 2.518, 2.831] },
  { df: 22, values: [1.321, 1.717, 2.074, 2.508, 2.819] },
  { df: 23, values: [1.319, 1.714, 2.069, 2.5, 2.807] },
  { df: 24, values: [1.318, 1.711, 2.064, 2.492, 2.797] },
  { df: 25, values: [1.316, 1.708, 2.06, 2.485, 2.787] },
  { df: 26, values: [1.315, 1.706, 2.056, 2.479, 2.779] },
  { df: 27, values: [1.314, 1.703, 2.052, 2.473, 2.771] },
  { df: 28, values: [1.313, 1.701, 2.048, 2.467, 2.763] },
  { df: 29, values: [1.311, 1.699, 2.045, 2.462, 2.756] },
  { df: 30, values: [1.31, 1.697, 2.042, 2.457, 2.75] },
  { df: 40, values: [1.303, 1.684, 2.021, 2.423, 2.704] },
  { df: 60, values: [1.296, 1.671, 2.0, 2.39, 2.66] },
  { df: "∞", values: [1.282, 1.645, 1.96, 2.326, 2.576] },
];

export interface ChiSquareTableRow {
  df: number;
  /** Columns correspond to alpha: [0.10, 0.05, 0.025, 0.01, 0.005] */
  values: [number, number, number, number, number];
}

export const CHI_ALPHAS = [0.1, 0.05, 0.025, 0.01, 0.005] as const;

export const CHI_SQUARE_TABLE_ROWS: ChiSquareTableRow[] = [
  { df: 1, values: [2.705543, 3.841459, 5.023886, 6.634897, 7.879439] },
  { df: 2, values: [4.60517, 5.991465, 7.377759, 9.21034, 10.596635] },
  { df: 3, values: [6.251389, 7.814728, 9.348404, 11.344867, 12.838156] },
  { df: 4, values: [7.77944, 9.487729, 11.143287, 13.276704, 14.860259] },
  { df: 5, values: [9.236357, 11.070498, 12.832502, 15.086272, 16.749602] },
  { df: 6, values: [10.644641, 12.591587, 14.449375, 16.811894, 18.547584] },
  { df: 7, values: [12.017037, 14.06714, 16.012764, 18.475307, 20.27774] },
  { df: 8, values: [13.361566, 15.507313, 17.534546, 20.090235, 21.954955] },
  { df: 9, values: [14.683657, 16.918978, 19.022768, 21.665994, 23.589351] },
  { df: 10, values: [15.987179, 18.307038, 20.483177, 23.209251, 25.18818] },
  { df: 11, values: [17.275009, 19.675138, 21.920049, 24.72497, 26.756849] },
  { df: 12, values: [18.549348, 21.02607, 23.336664, 26.216967, 28.299519] },
  { df: 13, values: [19.811929, 22.362032, 24.735605, 27.68825, 29.819471] },
  { df: 14, values: [21.064144, 23.684791, 26.118948, 29.141238, 31.31935] },
  { df: 15, values: [22.30713, 24.99579, 27.488393, 30.577914, 32.801321] },
  { df: 16, values: [23.541829, 26.296228, 28.845351, 31.999927, 34.267187] },
  { df: 17, values: [24.769035, 27.587112, 30.191009, 33.408664, 35.718466] },
  { df: 18, values: [25.989423, 28.869299, 31.526378, 34.805306, 37.156451] },
  { df: 19, values: [27.203571, 30.143527, 32.852327, 36.190869, 38.582257] },
  { df: 20, values: [28.411981, 31.410433, 34.169607, 37.566235, 39.996846] },
  { df: 21, values: [29.615089, 32.670573, 35.478876, 38.932173, 41.401065] },
  { df: 22, values: [30.813282, 33.924438, 36.780712, 40.28936, 42.795655] },
  { df: 23, values: [32.0069, 35.172462, 38.075627, 41.638398, 44.181275] },
  { df: 24, values: [33.196244, 36.415029, 39.364077, 42.97982, 45.558512] },
  { df: 25, values: [34.381587, 37.652484, 40.646469, 44.314105, 46.92789] },
  { df: 26, values: [35.563171, 38.885139, 41.92317, 45.641683, 48.289882] },
  { df: 27, values: [36.741217, 40.113272, 43.194511, 46.962942, 49.644915] },
  { df: 28, values: [37.915923, 41.337138, 44.460792, 48.278236, 50.993376] },
  { df: 29, values: [39.08747, 42.556968, 45.722286, 49.587884, 52.335618] },
  { df: 30, values: [40.256024, 43.772972, 46.979242, 50.892181, 53.671962] },
  { df: 40, values: [51.805057, 55.758479, 59.341707, 63.69074, 66.765962] },
  { df: 50, values: [63.167121, 67.504807, 71.420195, 76.153891, 79.489978] },
  { df: 60, values: [74.397006, 79.081944, 83.297675, 88.379419, 91.951698] },
  { df: 80, values: [96.578204, 101.879474, 106.628568, 112.328793, 116.321057] },
  { df: 100, values: [118.498004, 124.342113, 129.561197, 135.806723, 140.169489] },
];
