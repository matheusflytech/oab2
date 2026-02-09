import { useNavigate } from "react-router-dom";
import { subjects } from "@/data/oabData";

const MateriasPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-foreground mb-6">Matérias</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject) => (
            <button
              key={subject.id}
              onClick={() => navigate(`/quiz/${subject.id}`)}
              className="bg-card border border-border rounded-xl p-5 text-left hover:border-primary/50 hover:shadow-md transition-all"
            >
              <h3 className="font-semibold text-foreground">{subject.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{subject.questionsCount} questões</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MateriasPage;
