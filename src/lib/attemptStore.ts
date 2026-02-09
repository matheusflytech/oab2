export type AttemptRecord = {
  subjectId: string;
  questionId: number;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  answeredAt: number;
};

type AttemptStore = {
  // key = `${subjectId}:${questionId}`
  byKey: Record<string, AttemptRecord>;
};

const STORAGE_KEY = "oab_attempts_v1";

export function loadAttemptStore(): AttemptStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { byKey: {} };
    const parsed = JSON.parse(raw) as AttemptStore;
    if (!parsed || typeof parsed !== "object" || !parsed.byKey) return { byKey: {} };
    return { byKey: parsed.byKey };
  } catch {
    return { byKey: {} };
  }
}

export function saveAttemptStore(store: AttemptStore) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function recordAttempt(input: Omit<AttemptRecord, "answeredAt">) {
  const store = loadAttemptStore();
  const key = `${input.subjectId}:${input.questionId}`;
  store.byKey[key] = {
    ...input,
    answeredAt: Date.now(),
  };
  saveAttemptStore(store);
}

export function listAttempts(): AttemptRecord[] {
  const store = loadAttemptStore();
  return Object.values(store.byKey).sort((a, b) => b.answeredAt - a.answeredAt);
}
