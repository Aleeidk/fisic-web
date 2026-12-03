import { QuizQuestion } from "../domain/quiz/QuizQuestion.js";
import { Quiz } from "../domain/quiz/Quiz.js";
import { GetQuizForLesson } from "../application/quiz/GetQuizForLesson.js";
import { InMemoryQuizRepository } from "../infrastructure/quiz/InMemoryQuizRepository.js";
import { lessonsById } from "../domain/quiz/lessons/index.js";

// Cada pregunta con su propio id: reutilizar "q1" enmascaraba que Quiz
// no valida ids duplicados.
const buildQuestion = (id = "q1") => ({
  id,
  question: "  ¿Qué es la cinemática?  ",
  options: ["La que estudia el movimiento", "La que estudia las fuerzas"],
  correctIndex: 0,
  explanation: "La cinemática estudia el movimiento.",
});

test("QuizQuestion rechaza preguntas inválidas", () => {
  expect(() => new QuizQuestion({ question: "   ", options: ["a", "b"], correctIndex: 0, explanation: "x" })).toThrow(
    "La pregunta no puede estar vacía."
  );
  expect(() => new QuizQuestion({ question: "q", options: ["a"], correctIndex: 0, explanation: "x" })).toThrow(
    "La pregunta requiere al menos dos opciones."
  );
  expect(() => new QuizQuestion({ question: "q", options: ["a", ""], correctIndex: 0, explanation: "x" })).toThrow(
    "Las opciones de la pregunta no pueden estar vacías."
  );
  expect(() => new QuizQuestion({ question: "q", options: ["a", "b"], correctIndex: 2, explanation: "x" })).toThrow(
    "La pregunta debe tener una única respuesta correcta."
  );
  expect(() => new QuizQuestion({ question: "q", options: ["a", "b"], correctIndex: 0, explanation: "  " })).toThrow(
    "La pregunta requiere una explicación."
  );
});

test("Quiz exige lección y un número válido de preguntas", () => {
  expect(() => new Quiz({ lessonId: null, questions: [buildQuestion()] })).toThrow("El quiz no tiene lección asociada.");
  expect(() => new Quiz({ lessonId: "cinematica", questions: [buildQuestion()] })).toThrow(
    "El quiz debe tener entre 2 y 4 preguntas."
  );

  const quiz = new Quiz({ lessonId: "cinematica", questions: [buildQuestion("q1"), buildQuestion("q2"), buildQuestion("q3")] });
  expect(quiz.questions).toHaveLength(3);
});

test("GetQuizForLesson devuelve el quiz de una lección existente", async () => {
  const useCase = new GetQuizForLesson({ quizRepository: new InMemoryQuizRepository() });

  const quiz = await useCase.execute("cinematica");

  expect(quiz.lessonId).toBe("cinematica");
  expect(quiz.questions).toHaveLength(3);
});

test("GetQuizForLesson falla cuando la lección no tiene quiz", async () => {
  const useCase = new GetQuizForLesson({ quizRepository: new InMemoryQuizRepository() });

  await expect(useCase.execute("inexistente")).rejects.toMatchObject({ code: "quiz-not-found" });
});

test("los 13 quizzes reales pasan la validación del constructor Quiz", () => {
  const lessonIds = Object.keys(lessonsById);
  expect(lessonIds).toHaveLength(13);

  for (const lessonId of lessonIds) {
    const quiz = new Quiz(lessonsById[lessonId].quiz);
    expect(quiz.lessonId).toBe(lessonId);
    expect(quiz.questions.length).toBeGreaterThanOrEqual(2);
    expect(quiz.questions.length).toBeLessThanOrEqual(4);
    const ids = quiz.questions.map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const question of quiz.questions) {
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(question.options.length);
      expect(question.explanation.trim().length).toBeGreaterThan(0);
    }
  }
});
