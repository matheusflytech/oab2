import { Question } from "@/data/oabData";
import { ArrowLeft, RotateCcw, Trophy, Target } from "lucide-react";

interface QuizResultsProps {
  questions: Question[];
  answers: Record<number, number>;
  subjectName: string;
  onRestart: () => void;
  onBack: () => void;
}

export function QuizResults({ questions, answers, subjectName, onRestart, onBack }: QuizResultsProps) {
  const total = questions.length;
  const answered = Object.keys(answers).length;
  let correct = 0;

  questions.forEach((q, i) => {
    if (answers[i] === q.correctIndex) correct++;
  });

  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
  const passed = percentage >= 60;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
            passed ? "bg-success/10" : "bg-destructive/10"
          }`}>
            {passed ? (
              <Trophy className="w-10 h-10 text-success" />
            ) : (
              <Target className="w-10 h-10 text-destructive" />
            )}
          </div>

          <h1 className="text-2xl font-bold text-foreground mb-1">
            {passed ? "Parabéns!" : "Continue Estudando"}
          </h1>
          <p className="text-muted-foreground text-sm">{subjectName}</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <div className="text-center mb-6">
            <span className={`text-5xl font-bold ${passed ? "text-success" : "text-destructive"}`}>
              {percentage}%
            </span>
            <p className="text-sm text-muted-foreground mt-1">de aproveitamento</p>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-lg font-bold text-success">{correct}</p>
              <p className="text-xs text-muted-foreground">Acertos</p>
            </div>
            <div>
              <p className="text-lg font-bold text-destructive">{answered - correct}</p>
              <p className="text-xs text-muted-foreground">Erros</p>
            </div>
            <div>
              <p className="text-lg font-bold text-muted-foreground">{total - answered}</p>
              <p className="text-xs text-muted-foreground">Em branco</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onBack}
            className="flex-1 px-4 py-3 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors text-sm flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Matérias
          </button>
          <button
            onClick={onRestart}
            className="flex-1 px-4 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Refazer
          </button>
        </div>
      </div>
    </div>
  );
}
