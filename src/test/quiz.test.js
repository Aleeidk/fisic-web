import { QuizQuestion } from "../domain/quiz/QuizQuestion.js";
import { Quiz } from "../domain/quiz/Quiz.js";
import { GetQuizForLesson } from "../application/quiz/GetQuizForLesson.js";
import { InMemoryQuizRepository } from "../infrastructure/quiz/InMemoryQuizRepository.js";

const buildQuestion = () => ({
  id: "q1",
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

  const quiz = new Quiz({ lessonId: "cinematica", questions: [buildQuestion(), buildQuestion(), buildQuestion()] });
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
