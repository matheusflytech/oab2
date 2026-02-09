import { Question } from "@/data/oabData";
import { CheckCircle, XCircle } from "lucide-react";

interface QuizQuestionProps {
  question: Question;
  questionIndex: number;
  selectedAnswer: number | undefined;
  onSelectAnswer: (index: number) => void;
  total: number;
  showAnswer: boolean;
  onShowAnswer: () => void;
}

export function QuizQuestion({ question, questionIndex, selectedAnswer, onSelectAnswer, total, showAnswer, onShowAnswer }: QuizQuestionProps) {
  const letters = ["A", "B", "C", "D", "E"];
  const hasAnswered = selectedAnswer !== undefined;

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
          Questão {questionIndex + 1} de {total}
        </span>
      </div>

      <p className="text-foreground text-base leading-relaxed mb-6 font-medium">
        {question.text}
      </p>

      <div className="space-y-3">
        {question.options.map((option, i) => {
          const isSelected = selectedAnswer === i;
          const isCorrect = i === question.correctIndex;
          const showResult = showAnswer && hasAnswered;

          let borderClass = "border-border hover:border-primary/30";
          let bgClass = "bg-card";
          let letterBg = "bg-secondary text-muted-foreground";

          if (isSelected && !showResult) {
            borderClass = "border-primary/50";
            bgClass = "bg-primary/5";
            letterBg = "bg-primary text-primary-foreground";
          }

          if (showResult) {
            if (isCorrect) {
              borderClass = "border-success/50";
              bgClass = "bg-success/5";
              letterBg = "bg-success text-success-foreground";
            } else if (isSelected && !isCorrect) {
              borderClass = "border-destructive/50";
              bgClass = "bg-destructive/5";
              letterBg = "bg-destructive text-destructive-foreground";
            }
          }

          return (
            <div key={i}>
              <button
                onClick={() => !showResult && onSelectAnswer(i)}
                disabled={showResult}
                className={`w-full text-left p-4 rounded-lg border transition-all duration-200 flex items-start gap-3 ${borderClass} ${bgClass} ${showResult ? "cursor-default" : "cursor-pointer"}`}
              >
                <span className={`shrink-0 w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold transition-colors ${letterBg}`}>
                  {letters[i]}
                </span>
                <span className={`text-sm leading-relaxed flex-1 ${isSelected || (showResult && isCorrect) ? "text-foreground" : "text-muted-foreground"}`}>
                  {option.text}
                </span>
                {showResult && isCorrect && <CheckCircle className="w-5 h-5 text-success shrink-0 mt-0.5" />}
                {showResult && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />}
              </button>

              {/* Show comment when answer is revealed */}
              {showResult && (
                <div className={`ml-10 mt-1 mb-2 px-3 py-2 rounded text-xs leading-relaxed ${
                  isCorrect ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                }`}>
                  {option.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Show answer button */}
      {hasAnswered && !showAnswer && (
        <button
          onClick={onShowAnswer}
          className="mt-4 px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          Ver Gabarito
        </button>
      )}
    </div>
  );
}
