import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { subjects } from "@/data/oabData";

const SimuladoPage = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [questionCount, setQuestionCount] = useState(20);

  const toggleSubject = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAll = () => setSelected(new Set(subjects.map(s => s.id)));
  const clearAll = () => setSelected(new Set());

  const startSimulado = () => {
    if (selected.size === 0) return;
    const ids = Array.from(selected).join(",");
    navigate(`/simulado/quiz?materias=${ids}&qtd=${questionCount}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <h1 className="text-2xl font-bold text-foreground mb-2">Simulado</h1>
        <p className="text-muted-foreground mb-8">
          Selecione as matérias e a quantidade de questões para montar seu simulado personalizado.
        </p>

        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <h2 className="font-semibold text-foreground mb-4">Matérias</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {subjects.map((subject) => (
              <button
                key={subject.id}
                onClick={() => toggleSubject(subject.id)}
                className={`px-3 py-2 rounded-lg border text-sm transition-colors ${
                  selected.has(subject.id)
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border text-foreground hover:border-primary/50"
                }`}
              >
                {subject.name}
              </button>
            ))}
          </div>
          <div className="flex gap-4 text-sm">
            <button onClick={selectAll} className="text-primary hover:underline">Selecionar todas</button>
            <button onClick={clearAll} className="text-muted-foreground hover:underline">Limpar</button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <h2 className="font-semibold text-foreground mb-4">Quantidade de Questões</h2>
          <div className="flex gap-2">
            {[10, 20, 40, 60, 80].map((n) => (
              <button
                key={n}
                onClick={() => setQuestionCount(n)}
                className={`px-4 py-2 rounded-lg border text-sm transition-colors ${
                  questionCount === n
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border text-foreground hover:border-primary/50"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={startSimulado}
          disabled={selected.size === 0}
          className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Iniciar Simulado ({selected.size} {selected.size === 1 ? "matéria" : "matérias"}, {questionCount} questões)
        </button>
      </div>
    </div>
  );
};

export default SimuladoPage;
