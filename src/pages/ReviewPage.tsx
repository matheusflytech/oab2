import { useMemo, useState } from "react";
import { subjects } from "@/data/oabData";
import { generateQuestions } from "@/data/questionGenerator";
import { listAttempts, type AttemptRecord } from "@/lib/attemptStore";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AnnotatableText } from "@/components/AnnotatableText";
import { CheckCircle, XCircle } from "lucide-react";

type ReviewItem = {
  attempt: AttemptRecord;
  subjectName: string;
  questionText: string;
  options: { text: string; explanation: string }[];
};

function buildIndexBySubject(): Record<string, ReturnType<typeof generateQuestions>> {
  const out: Record<string, ReturnType<typeof generateQuestions>> = {};
  for (const s of subjects) {
    out[s.id] = generateQuestions(s.id);
  }
  return out;
}

export default function ReviewPage() {
  const [filter, setFilter] = useState<"all" | "wrong" | "right">("all");
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const attempts = useMemo(() => listAttempts(), []);
  const questionsBySubject = useMemo(() => buildIndexBySubject(), []);

  const items = useMemo<ReviewItem[]>(() => {
    const out: ReviewItem[] = [];
    for (const a of attempts) {
      const subj = subjects.find((s) => s.id === a.subjectId);
      const q = questionsBySubject[a.subjectId]?.find((qq) => qq.id === a.questionId);
      if (!subj || !q) continue;
      out.push({
        attempt: a,
        subjectName: subj.name,
        questionText: q.text,
        options: q.options.map((o) => ({ text: o.text, explanation: o.explanation })),
      });
    }
    return out;
  }, [attempts, questionsBySubject]);

  const filtered = useMemo(() => {
    if (filter === "wrong") return items.filter((i) => !i.attempt.isCorrect);
    if (filter === "right") return items.filter((i) => i.attempt.isCorrect);
    return items;
  }, [items, filter]);

  const active = useMemo(() => {
    if (!activeKey) return null;
    return filtered.find((i) => `${i.attempt.subjectId}:${i.attempt.questionId}` === activeKey) || null;
  }, [activeKey, filtered]);

  const total = items.length;
  const right = items.filter((i) => i.attempt.isCorrect).length;
  const wrong = total - right;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Revisão</h1>
            <p className="text-sm text-muted-foreground">Revise questões já respondidas (certas e erradas).</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-sm text-muted-foreground">Total: <span className="text-foreground font-medium">{total}</span></div>
            <div className="text-sm text-muted-foreground flex items-center gap-1"><CheckCircle className="h-4 w-4 text-success" /> <span className="text-foreground font-medium">{right}</span></div>
            <div className="text-sm text-muted-foreground flex items-center gap-1"><XCircle className="h-4 w-4 text-destructive" /> <span className="text-foreground font-medium">{wrong}</span></div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-5 gap-4">
          <Card className="lg:col-span-2">
            <CardHeader className="pb-2">
              <Tabs value={filter} onValueChange={(v) => setFilter(v as any)}>
                <TabsList className="w-full">
                  <TabsTrigger value="all" className="flex-1">Todas</TabsTrigger>
                  <TabsTrigger value="wrong" className="flex-1">Erradas</TabsTrigger>
                  <TabsTrigger value="right" className="flex-1">Certas</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent className="pt-2">
              {filtered.length === 0 ? (
                <div className="text-sm text-muted-foreground py-10 text-center">Nenhuma questão para revisar.</div>
              ) : (
                <div className="space-y-2 max-h-[70vh] overflow-auto pr-1">
                  {filtered.map((i) => {
                    const k = `${i.attempt.subjectId}:${i.attempt.questionId}`;
                    const isActive = k === activeKey;
                    return (
                      <button
                        key={k}
                        onClick={() => setActiveKey(k)}
                        className={`w-full text-left p-3 rounded-lg border transition-colors ${isActive ? "border-primary/50 bg-primary/5" : "border-border hover:bg-muted/40"}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-xs text-muted-foreground">{i.subjectName}</div>
                            <div className="text-sm text-foreground font-medium mt-1 truncate">{i.questionText}</div>
                          </div>
                          {i.attempt.isCorrect ? (
                            <CheckCircle className="h-5 w-5 text-success shrink-0" />
                          ) : (
                            <XCircle className="h-5 w-5 text-destructive shrink-0" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="lg:col-span-3">
            <CardContent className="pt-6">
              {!active ? (
                <div className="text-sm text-muted-foreground py-10 text-center">Selecione uma questão para revisar.</div>
              ) : (
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div>
                      <div className="text-xs text-muted-foreground">{active.subjectName}</div>
                      <div className="text-base font-semibold text-foreground">Questão {active.attempt.questionId}</div>
                    </div>
                    {active.attempt.isCorrect ? (
                      <div className="text-xs px-2 py-1 rounded bg-success/10 text-success font-medium flex items-center gap-1">
                        <CheckCircle className="h-4 w-4" /> Certa
                      </div>
                    ) : (
                      <div className="text-xs px-2 py-1 rounded bg-destructive/10 text-destructive font-medium flex items-center gap-1">
                        <XCircle className="h-4 w-4" /> Errada
                      </div>
                    )}
                  </div>

                  <AnnotatableText
                    storageKey={`${active.attempt.subjectId}:${active.attempt.questionId}:q`}
                    text={active.questionText}
                    className="text-foreground text-base leading-relaxed font-medium"
                  />

                  <div className="mt-6 space-y-3">
                    {active.options.map((o, idx) => {
                      const isSelected = active.attempt.selectedIndex === idx;
                      const isCorrect = active.attempt.correctIndex === idx;
                      const border = isCorrect
                        ? "border-success/50"
                        : isSelected
                          ? "border-destructive/50"
                          : "border-border";
                      const bg = isCorrect
                        ? "bg-success/5"
                        : isSelected
                          ? "bg-destructive/5"
                          : "bg-card";
                      return (
                        <div key={idx} className={`p-4 rounded-lg border ${border} ${bg}`}>
                          <div className="flex items-start gap-3">
                            <div className={`shrink-0 w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold ${isCorrect ? "bg-success text-success-foreground" : isSelected ? "bg-destructive text-destructive-foreground" : "bg-secondary text-muted-foreground"}`}>
                              {String.fromCharCode(65 + idx)}
                            </div>
                            <div className="flex-1">
                              <AnnotatableText
                                storageKey={`${active.attempt.subjectId}:${active.attempt.questionId}:o${idx}`}
                                text={o.text}
                                className="text-sm leading-relaxed text-foreground"
                              />
                              <div className="mt-2 text-xs text-muted-foreground">{o.explanation}</div>
                            </div>
                            {isCorrect && <CheckCircle className="h-5 w-5 text-success shrink-0 mt-0.5" />}
                            {!isCorrect && isSelected && <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 text-xs text-muted-foreground">
                    Dica: selecione um trecho do enunciado ou das alternativas para usar marca-texto, sublinhar ou adicionar nota (estilo Kindle).
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
