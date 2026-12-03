import { Quiz } from "../../domain/quiz/Quiz.js";
import { lessonsById } from "../../domain/quiz/lessons/index.js";
import { QuizRepository } from "../../domain/quiz/QuizRepository.js";

// Baraja las opciones de una pregunta (Fisher-Yates) y recalcula
// correctIndex para que apunte a la opción correcta en su nueva posición.
// Se barajan índices, no textos, para que funcione aunque dos opciones
// tuvieran el mismo texto. No muta la pregunta original.
function shuffleQuestionOptions(question) {
  const indices = question.options.map((_, index) => index);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return {
    ...question,
    options: indices.map((index) => question.options[index]),
    correctIndex: indices.indexOf(question.correctIndex),
  };
}

export class InMemoryQuizRepository extends QuizRepository {
  async findByLessonId(lessonId) {
    const lesson = lessonsById[lessonId];

    if (!lesson) {
      return null;
    }

    // Cada llamada baraja de nuevo: el quiz y el examen final ven las
    // opciones en un orden distinto cada vez.
    const questions = lesson.quiz.questions.map((question) => shuffleQuestionOptions(question));

    return new Quiz({ ...lesson.quiz, questions });
  }
}

export default InMemoryQuizRepository;
