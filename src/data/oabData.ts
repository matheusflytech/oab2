export interface Subject {
  id: string;
  name: string;
  questionsCount: number;
}

export interface OptionComment {
  text: string;
  explanation: string;
  isCorrect: boolean;
}

export interface Question {
  id: number;
  subject: string;
  text: string;
  options: OptionComment[];
  correctIndex: number;
}

export interface QuizState {
  currentQuestion: number;
  answers: Record<number, number>;
  finished: boolean;
  showingAnswer: Record<number, boolean>;
}

export const subjects: Subject[] = [
  { id: "etica", name: "Ética Profissional", questionsCount: 60 },
  { id: "constitucional", name: "Direito Constitucional", questionsCount: 60 },
  { id: "civil", name: "Direito Civil", questionsCount: 60 },
  { id: "processo-civil", name: "Processo Civil", questionsCount: 60 },
  { id: "penal", name: "Direito Penal", questionsCount: 60 },
  { id: "processo-penal", name: "Processo Penal", questionsCount: 60 },
  { id: "trabalho", name: "Direito do Trabalho", questionsCount: 60 },
  { id: "processo-trabalho", name: "Processo do Trabalho", questionsCount: 60 },
  { id: "administrativo", name: "Direito Administrativo", questionsCount: 60 },
  { id: "tributario", name: "Direito Tributário", questionsCount: 60 },
  { id: "empresarial", name: "Direito Empresarial", questionsCount: 60 },
  { id: "ambiental", name: "Direito Ambiental", questionsCount: 60 },
  { id: "consumidor", name: "Direito do Consumidor", questionsCount: 60 },
  { id: "internacional", name: "Direito Internacional", questionsCount: 60 },
  { id: "humanos", name: "Direitos Humanos", questionsCount: 60 },
  { id: "eca", name: "ECA", questionsCount: 60 },
  { id: "filosofia", name: "Filosofia do Direito", questionsCount: 60 },
  { id: "eleitoral", name: "Direito Eleitoral", questionsCount: 60 },
  { id: "previdenciario", name: "Direito Previdenciário", questionsCount: 60 },
  { id: "digital", name: "Direito Digital e LGPD", questionsCount: 60 },
];
