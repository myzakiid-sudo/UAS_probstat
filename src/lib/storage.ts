export interface QuizSavedState {
  mode: "belajar" | "simulasi";
  answers: Record<number, number>;
  flaggedIds: number[];
  currentIndex: number;
  submitted: boolean;
  remainingSeconds: number;
  shuffledOrder: number[] | null;
}

const COMPLETED_MODULES_KEY = "probstat-completed-modules";
const QUIZ_STATE_KEY = "probstat-quiz-state";
const THEME_KEY = "probstat-theme";
const STORAGE_EVENT = "probstat-storage-sync";

export const DEFAULT_QUIZ_STATE: QuizSavedState = {
  mode: "belajar",
  answers: {},
  flaggedIds: [],
  currentIndex: 0,
  submitted: false,
  remainingSeconds: 90 * 60,
  shuffledOrder: null,
};

const EMPTY_MODULES: string[] = [];
let cachedModulesRaw: string | null = null;
let cachedModulesVal: string[] = EMPTY_MODULES;

let cachedQuizRaw: string | null = null;
let cachedQuizVal: QuizSavedState = DEFAULT_QUIZ_STATE;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function subscribeStorage(callback: () => void): () => void {
  if (!isBrowser()) return () => {};
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(STORAGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(STORAGE_EVENT, onChange);
  };
}

function notifyStorage(): void {
  if (!isBrowser()) return;
  window.dispatchEvent(new Event(STORAGE_EVENT));
}

export function getCompletedModulesSnapshot(): string[] {
  if (!isBrowser()) return EMPTY_MODULES;
  try {
    const raw = window.localStorage.getItem(COMPLETED_MODULES_KEY);
    if (raw === cachedModulesRaw) return cachedModulesVal;
    cachedModulesRaw = raw;
    if (!raw) {
      cachedModulesVal = EMPTY_MODULES;
      return cachedModulesVal;
    }
    const parsed = JSON.parse(raw);
    cachedModulesVal = Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : EMPTY_MODULES;
    return cachedModulesVal;
  } catch {
    return EMPTY_MODULES;
  }
}

export function getCompletedModulesServerSnapshot(): string[] {
  return EMPTY_MODULES;
}

export function setCompletedModules(slugs: string[]): void {
  if (!isBrowser()) return;
  try {
    const next = Array.from(new Set(slugs));
    const raw = JSON.stringify(next);
    cachedModulesRaw = raw;
    cachedModulesVal = next;
    window.localStorage.setItem(COMPLETED_MODULES_KEY, raw);
    notifyStorage();
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function toggleModuleCompleted(slug: string): string[] {
  const current = getCompletedModulesSnapshot();
  const next = current.includes(slug)
    ? current.filter((item) => item !== slug)
    : [...current, slug];
  setCompletedModules(next);
  return next;
}

export function getSavedQuizSnapshot(): QuizSavedState {
  if (!isBrowser()) return DEFAULT_QUIZ_STATE;
  try {
    const raw = window.localStorage.getItem(QUIZ_STATE_KEY);
    if (raw === cachedQuizRaw) return cachedQuizVal;
    cachedQuizRaw = raw;
    if (!raw) {
      cachedQuizVal = DEFAULT_QUIZ_STATE;
      return cachedQuizVal;
    }
    const parsed = JSON.parse(raw) as Partial<QuizSavedState>;
    cachedQuizVal = {
      mode: parsed.mode === "simulasi" ? "simulasi" : "belajar",
      answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
      flaggedIds: Array.isArray(parsed.flaggedIds)
        ? parsed.flaggedIds.filter((id): id is number => typeof id === "number")
        : [],
      currentIndex: typeof parsed.currentIndex === "number" && parsed.currentIndex >= 0 ? parsed.currentIndex : 0,
      submitted: Boolean(parsed.submitted),
      remainingSeconds:
        typeof parsed.remainingSeconds === "number" && parsed.remainingSeconds >= 0
          ? parsed.remainingSeconds
          : 90 * 60,
      shuffledOrder: Array.isArray(parsed.shuffledOrder)
        ? parsed.shuffledOrder.filter((id): id is number => typeof id === "number")
        : null,
    };
    return cachedQuizVal;
  } catch {
    return DEFAULT_QUIZ_STATE;
  }
}

export function getSavedQuizServerSnapshot(): QuizSavedState {
  return DEFAULT_QUIZ_STATE;
}

export function saveQuizState(state: QuizSavedState): void {
  if (!isBrowser()) return;
  try {
    const raw = JSON.stringify(state);
    cachedQuizRaw = raw;
    cachedQuizVal = state;
    window.localStorage.setItem(QUIZ_STATE_KEY, raw);
    notifyStorage();
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function clearQuizState(): void {
  if (!isBrowser()) return;
  try {
    cachedQuizRaw = null;
    cachedQuizVal = DEFAULT_QUIZ_STATE;
    window.localStorage.removeItem(QUIZ_STATE_KEY);
    notifyStorage();
  } catch {
    // Ignore errors
  }
}

export function getThemeSnapshot(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

export function getThemeServerSnapshot(): boolean {
  return false;
}

export function saveTheme(theme: "light" | "dark"): void {
  if (!isBrowser()) return;
  try {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    window.localStorage.setItem(THEME_KEY, theme);
    notifyStorage();
  } catch {
    // Ignore errors
  }
}
