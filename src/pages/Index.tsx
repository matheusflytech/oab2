import { useNavigate } from "react-router-dom";
import { subjects } from "@/data/oabData";
import { BookOpen, Target, Wrench } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="text-center py-20 px-4">
        <h1 className="text-4xl font-bold text-foreground mb-2">
          Banco de Questões <span className="text-primary">OAB</span>
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto mb-8">
          Estude com questões organizadas por matéria, faça simulados personalizados e utilize ferramentas de marcação para otimizar seus estudos.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => navigate("/materias")}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Estudar por Matéria
          </button>
          <button
            onClick={() => navigate("/simulado")}
            className="px-6 py-3 border border-border rounded-lg font-medium text-foreground hover:bg-secondary transition-colors"
          >
            Iniciar Simulado
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-card border border-border rounded-xl p-6">
            <BookOpen className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-semibold text-foreground mb-1">20 Matérias</h3>
            <p className="text-sm text-muted-foreground">Questões abrangendo todas as disciplinas do Exame de Ordem.</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <Target className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-semibold text-foreground mb-1">Simulado Personalizado</h3>
            <p className="text-sm text-muted-foreground">Monte simulados com múltiplas matérias e quantidade de questões.</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <Wrench className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-semibold text-foreground mb-1">Comentários Detalhados</h3>
            <p className="text-sm text-muted-foreground">Cada questão possui comentários explicativos para todas as alternativas.</p>
          </div>
        </div>

        {/* Subject grid */}
        <h2 className="text-2xl font-bold text-foreground mb-6">Matérias Disponíveis</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {subjects.map((subject) => (
            <button
              key={subject.id}
              onClick={() => navigate(`/quiz/${subject.id}`)}
              className="bg-card border border-border rounded-xl p-5 text-left hover:border-primary/50 hover:shadow-md transition-all"
            >
              <h3 className="font-semibold text-foreground text-sm">{subject.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{subject.questionsCount} questões</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
