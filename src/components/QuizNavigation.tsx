interface QuizNavigationProps {
  total: number;
  current: number;
  answers: Record<number, number>;
  onGoTo: (index: number) => void;
}

export function QuizNavigation({ total, current, answers, onGoTo }: QuizNavigationProps) {
  return (
    <div className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-3 max-w-3xl">
        <p className="text-xs text-muted-foreground mb-2">Navegação rápida</p>
        <div className="flex flex-wrap gap-1.5">
          {Array.from({ length: total }, (_, i) => {
            const isAnswered = i in answers;
            const isCurrent = i === current;
            return (
              <button
                key={i}
                onClick={() => onGoTo(i)}
                className={`w-8 h-8 text-xs rounded-md font-medium transition-all duration-150 ${
                  isCurrent
                    ? "bg-primary text-primary-foreground ring-2 ring-primary/30"
                    : isAnswered
                    ? "bg-success/20 text-success border border-success/30"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
