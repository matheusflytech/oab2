export type AnnotationType = "highlight" | "underline";

export type Annotation = {
  id: string;
  type: AnnotationType;
  color: string; // css color string
  start: number;
  end: number;
  note?: string;
  createdAt: number;
};

type AnnotationStore = {
  // key = `${subjectId}:${questionId}:${fieldKey}`
  byKey: Record<string, Annotation[]>;
};

const STORAGE_KEY = "oab_annotations_v1";

function safeParse(raw: string | null): AnnotationStore {
  try {
    if (!raw) return { byKey: {} };
    const parsed = JSON.parse(raw) as AnnotationStore;
    if (!parsed || typeof parsed !== "object" || !parsed.byKey) return { byKey: {} };
    return { byKey: parsed.byKey };
  } catch {
    return { byKey: {} };
  }
}

export function loadAnnotationStore(): AnnotationStore {
  return safeParse(localStorage.getItem(STORAGE_KEY));
}

export function saveAnnotationStore(store: AnnotationStore) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function listAnnotations(key: string): Annotation[] {
  const store = loadAnnotationStore();
  return (store.byKey[key] || []).slice().sort((a, b) => a.start - b.start);
}

export function addAnnotation(key: string, input: Omit<Annotation, "id" | "createdAt">): Annotation {
  const store = loadAnnotationStore();
  const ann: Annotation = {
    ...input,
    id: `${Date.now()}_${Math.random().toString(16).slice(2)}`,
    createdAt: Date.now(),
  };
  const list = store.byKey[key] || [];
  // remove overlaps of same type to keep rendering predictable
  const filtered = list.filter((a) => a.end <= ann.start || a.start >= ann.end);
  store.byKey[key] = [...filtered, ann].sort((a, b) => a.start - b.start);
  saveAnnotationStore(store);
  return ann;
}

export function updateAnnotationNote(key: string, annId: string, note: string) {
  const store = loadAnnotationStore();
  const list = store.byKey[key] || [];
  store.byKey[key] = list.map((a) => (a.id === annId ? { ...a, note } : a));
  saveAnnotationStore(store);
}

export function removeAnnotation(key: string, annId: string) {
  const store = loadAnnotationStore();
  const list = store.byKey[key] || [];
  store.byKey[key] = list.filter((a) => a.id !== annId);
  saveAnnotationStore(store);
}