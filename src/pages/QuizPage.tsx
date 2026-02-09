import { useParams, useNavigate } from "react-router-dom";
import { useMemo } from "react";
import { subjects } from "@/data/oabData";
import { generateQuestions } from "@/data/questionGenerator";
import { useQuiz } from "@/hooks/useQuiz";
import { QuizQuestion } from "@/components/QuizQuestion";
import { QuizNavigation } from "@/components/QuizNavigation";
import { QuizResults } from "@/components/QuizResults";
import { ArrowLeft, CheckCircle, RotateCcw } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { recordAttempt } from "@/lib/attemptStore";

const QuizPage = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const navigate = useNavigate();

  const subject = subjects.find(s => s.id === subjectId);
  const questions = useMemo(() => generateQuestions(subjectId || "etica"), [subjectId]);

  const {
    state,
    selectAnswer,
    showAnswer,
    goToQuestion,
    nextQuestion,
    prevQuestion,
    finishQuiz,
    resetQuiz,
    answeredCount,
    progress,
  } = useQuiz(questions.length);

  if (!subject) {
    navigate("/");
    return null;
  }

  if (state.finished) {
    return (
      <QuizResults
        questions={questions}
        answers={state.answers}
        subjectName={subject.name}
        onRestart={resetQuiz}
        onBack={() => navigate("/materias")}
      />
    );
  }

  const currentQ = questions[state.currentQuestion];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => navigate("/materias")}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={resetQuiz}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                Resetar
              </button>
              <span className="text-xs text-muted-foreground">
                {answeredCount}/{questions.length} respondidas
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-sm font-semibold text-foreground truncate">{subject.name}</h1>
            <div className="flex-1">
              <Progress value={progress} className="h-1.5" />
            </div>
            <span className="text-xs text-primary font-medium">{Math.round(progress)}%</span>
          </div>
        </div>
      </header>

      {/* Question */}
      <main className="flex-1 container mx-auto px-4 py-6 max-w-3xl">
        <QuizQuestion
          question={currentQ}
          questionIndex={state.currentQuestion}
          selectedAnswer={state.answers[state.currentQuestion]}
          onSelectAnswer={(optionIndex) => {
            selectAnswer(state.currentQuestion, optionIndex);
            const q = currentQ;
            recordAttempt({
              subjectId: subjectId || "etica",
              questionId: q.id,
              selectedIndex: optionIndex,
              correctIndex: q.correctIndex,
              isCorrect: optionIndex === q.correctIndex,
            });
          }}
          total={questions.length}
          showAnswer={!!state.showingAnswer[state.currentQuestion]}
          onShowAnswer={() => showAnswer(state.currentQuestion)}
        />

        {/* Nav buttons */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={prevQuestion}
            disabled={state.currentQuestion === 0}
            className="px-4 py-2 text-sm rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Anterior
          </button>

          <div className="flex gap-2">
            {state.currentQuestion < questions.length - 1 ? (
              <button
                onClick={nextQuestion}
                className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
              >
                Próxima
              </button>
            ) : (
              <button
                onClick={finishQuiz}
                className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Finalizar
              </button>
            )}
          </div>
        </div>
      </main>

      {/* Bottom nav */}
      <QuizNavigation
        total={questions.length}
        current={state.currentQuestion}
        answers={state.answers}
        onGoTo={goToQuestion}
      />
    </div>
  );
};

export default QuizPage;
