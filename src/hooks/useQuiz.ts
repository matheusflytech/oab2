import { useState, useCallback } from "react";
import { QuizState } from "@/data/oabData";

export function useQuiz(totalQuestions: number) {
  const [state, setState] = useState<QuizState>({
    currentQuestion: 0,
    answers: {},
    finished: false,
    showingAnswer: {},
  });

  const selectAnswer = useCallback((questionIndex: number, optionIndex: number) => {
    setState(prev => ({
      ...prev,
      answers: { ...prev.answers, [questionIndex]: optionIndex },
    }));
  }, []);

  const showAnswer = useCallback((questionIndex: number) => {
    setState(prev => ({
      ...prev,
      showingAnswer: { ...prev.showingAnswer, [questionIndex]: true },
    }));
  }, []);

  const goToQuestion = useCallback((index: number) => {
    setState(prev => ({ ...prev, currentQuestion: Math.max(0, Math.min(index, totalQuestions - 1)) }));
  }, [totalQuestions]);

  const nextQuestion = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentQuestion: Math.min(prev.currentQuestion + 1, totalQuestions - 1),
    }));
  }, [totalQuestions]);

  const prevQuestion = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentQuestion: Math.max(prev.currentQuestion - 1, 0),
    }));
  }, []);

  const finishQuiz = useCallback(() => {
    setState(prev => ({ ...prev, finished: true }));
  }, []);

  const resetQuiz = useCallback(() => {
    setState({ currentQuestion: 0, answers: {}, finished: false, showingAnswer: {} });
  }, []);

  const answeredCount = Object.keys(state.answers).length;
  const progress = (answeredCount / totalQuestions) * 100;

  return {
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
  };
}
