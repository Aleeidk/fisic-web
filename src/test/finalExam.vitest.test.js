import { describe, it, expect, vi } from "vitest";
import { LearningPath } from "../domain/learningPath/LearningPath.js";
import { learningPath } from "../domain/learningPath/index.js";
import { FinalExam, ExamAttempt } from "../domain/finalExam/index.js";
import { Quiz } from "../domain/quiz/Quiz.js";
import { StartFinalExam } from "../application/finalExam/StartFinalExam.js";
import { SubmitFinalExam } from "../application/finalExam/SubmitFinalExam.js";

// Orden de la ruta: el mismo que muestra el menú lateral del sitio.
const SIDEBAR_ORDER = [
  "cinematica",
  "dinamica",
  "energiaytrabajo",
  "cargaelectrica",
  "leydecoulomb",
  "potencialelectrico",
  "leydeohm",
  "conceptosfundamentales",
  "primeraley",
  "segundaley",
  "terceraley",
  "medicina",
  "tecnologia",
];

function makeQuestion(id) {
  return {
    id: `${id}-q1`,
    question: `Pregunta de ${id}`,
    options: ["a", "b", "c", "d"],
    correctIndex: 0,
    explanation: "Explicación.",
  };
}

// Un Quiz real de dominio (el constructor exige 2-4 preguntas y las
// convierte en QuizQuestion): el mock del repositorio debe devolver
// lo mismo que el InMemoryQuizRepository real, no un objeto plano.
function makeQuiz(lessonId) {
  return new Quiz({
    lessonId,
    questions: [makeQuestion(lessonId), makeQuestion(`${lessonId}-segunda`)],
  });
}

describe("LearningPath", () => {
  it("sigue el orden del menú lateral", () => {
    expect(learningPath.orderedLessons).toEqual(SIDEBAR_ORDER);
    expect(learningPath.totalLessons).toBe(13);
  });

  it("getNextLessonId avanza por la ruta y termina en null", () => {
    expect(learningPath.getNextLessonId("cinematica")).toBe("dinamica");
    expect(learningPath.getNextLessonId("leydeohm")).toBe("conceptosfundamentales");
    expect(learningPath.getNextLessonId("tecnologia")).toBe(null);
    expect(learningPath.getNextLessonId("no-existe")).toBe(null);
  });

  it("getProgress calcula completadas y porcentaje", () => {
    const progress = learningPath.getProgress({
      completedLessonIds: ["cinematica", "dinamica", "energiaytrabajo"],
    });
    expect(progress).toEqual({ completed: 3, total: 13, percentage: 23 });
  });

  it("validate rechaza una ruta incompleta o con IDs desconocidos", () => {
    expect(() => new LearningPath({ lessons: ["cinematica"] }).validate()).toThrow();
    expect(() =>
      new LearningPath({ lessons: [...SIDEBAR_ORDER.slice(0, 12), "inventada"] }).validate(),
    ).toThrow();
  });
});

describe("FinalExam", () => {
  it("70% de 13 preguntas son 10 correctas", () => {
    const exam = new FinalExam({
      id: "exam-test",
      lessonIds: SIDEBAR_ORDER,
      questions: SIDEBAR_ORDER.map((id) => makeQuestion(id)),
    });
    expect(exam.numQuestions).toBe(13);
    expect(exam.numRequiredToPass).toBe(10);
    expect(exam.getPassingScore(10)).toEqual({ passed: true, score: 10, required: 10 });
    expect(exam.getPassingScore(9)).toEqual({ passed: false, score: 9, required: 10 });
  });

  it("rechaza un examen sin preguntas", () => {
    expect(
      () => new FinalExam({ id: "exam-test", lessonIds: SIDEBAR_ORDER, questions: [] }),
    ).toThrow();
  });
});

describe("ExamAttempt", () => {
  it("canRetry solo tras 30 minutos de un intento reprobado", () => {
    const failedLongAgo = new ExamAttempt({
      id: "a1",
      status: "failed",
      completedAt: new Date(Date.now() - 31 * 60 * 1000).toISOString(),
    });
    expect(failedLongAgo.canRetry).toBe(true);

    const failedRecently = new ExamAttempt({
      id: "a2",
      status: "failed",
      completedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    });
    expect(failedRecently.canRetry).toBe(false);
    expect(failedRecently.getCooldownRemaining()).toBe("0:25");

    const completed = new ExamAttempt({ id: "a3", status: "completed" });
    expect(completed.canRetry).toBe(false);
  });
});

describe("StartFinalExam", () => {
  it("arma un examen con una pregunta por lección, en orden", async () => {
    const quizRepository = {
      findByLessonId: vi.fn(async (lessonId) => makeQuiz(lessonId)),
    };
    const examRepository = {
      saveAttempt: vi.fn(async (attempt) => attempt),
      getLastAttempt: vi.fn(async () => null),
    };
    const start = new StartFinalExam({ examRepository, quizRepository });

    const { exam, attempt } = await start.execute({ lessonId: null, userId: null });

    expect(exam.questions).toHaveLength(13);
    // StartFinalExam copia la pregunta con spread ({ ...first }), así que el
    // examen lleva objetos planos, no instancias de QuizQuestion: se afirma la
    // forma (campos y correctIndex en rango), no la clase.
    expect(exam.questions[0].id).toBe("cinematica-q1");
    expect(exam.questions[0].options).toHaveLength(4);
    expect(exam.questions[0].correctIndex).toBeGreaterThanOrEqual(0);
    expect(exam.questions[0].correctIndex).toBeLessThan(4);
    expect(exam.questions[0].explanation).toBeTruthy();
    expect(exam.questions.map((q) => q.id)).toEqual(SIDEBAR_ORDER.map((id) => `${id}-q1`));
    expect(exam.lessonIds).toEqual(SIDEBAR_ORDER);
    expect(attempt.status).toBe("in-progress");
    expect(examRepository.saveAttempt).toHaveBeenCalledOnce();
  });

  it("reutiliza un intento en curso sin crear otro", async () => {
    const quizRepository = {
      findByLessonId: vi.fn(async (lessonId) => makeQuiz(lessonId)),
    };
    const inProgress = new ExamAttempt({ id: "exam-viejo", status: "in-progress" });
    const examRepository = {
      saveAttempt: vi.fn(async (attempt) => attempt),
      getLastAttempt: vi.fn(async () => inProgress),
    };
    const start = new StartFinalExam({ examRepository, quizRepository });

    const { exam, attempt } = await start.execute({ lessonId: null, userId: null });

    expect(attempt).toBe(inProgress);
    expect(exam.id).toBe("exam-viejo");
    expect(exam.questions).toHaveLength(13);
    expect(examRepository.saveAttempt).not.toHaveBeenCalled();
  });

  it("rechaza con cooldown si el último intento reprobado es reciente", async () => {
    const quizRepository = {
      findByLessonId: vi.fn(async (lessonId) => makeQuiz(lessonId)),
    };
    const failedRecently = new ExamAttempt({
      id: "exam-reprobado",
      status: "failed",
      completedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    });
    const examRepository = {
      saveAttempt: vi.fn(async (attempt) => attempt),
      getLastAttempt: vi.fn(async () => failedRecently),
    };
    const start = new StartFinalExam({ examRepository, quizRepository });

    await expect(start.execute({ lessonId: null, userId: null })).rejects.toThrow(
      /Debes esperar 0:25/
    );
    expect(examRepository.saveAttempt).not.toHaveBeenCalled();
  });

  it("rechaza con cooldown si el último intento aprobado es reciente", async () => {
    const quizRepository = {
      findByLessonId: vi.fn(async (lessonId) => makeQuiz(lessonId)),
    };
    const completedRecently = new ExamAttempt({
      id: "exam-aprobado",
      status: "completed",
      completedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    });
    const examRepository = {
      saveAttempt: vi.fn(async (attempt) => attempt),
      getLastAttempt: vi.fn(async () => completedRecently),
    };
    const start = new StartFinalExam({ examRepository, quizRepository });

    await expect(start.execute({ lessonId: null, userId: null })).rejects.toThrow(
      /Debes esperar 0:20/
    );
    expect(examRepository.saveAttempt).not.toHaveBeenCalled();
  });

  it("crea un intento nuevo si el cooldown ya expiró", async () => {
    const quizRepository = {
      findByLessonId: vi.fn(async (lessonId) => makeQuiz(lessonId)),
    };
    const failedLongAgo = new ExamAttempt({
      id: "exam-viejo",
      status: "failed",
      completedAt: new Date(Date.now() - 31 * 60 * 1000).toISOString(),
    });
    const examRepository = {
      saveAttempt: vi.fn(async (attempt) => attempt),
      getLastAttempt: vi.fn(async () => failedLongAgo),
    };
    const start = new StartFinalExam({ examRepository, quizRepository });

    const { exam, attempt } = await start.execute({ lessonId: null, userId: null });

    expect(attempt.status).toBe("in-progress");
    expect(attempt.id).not.toBe("exam-viejo");
    expect(exam.questions).toHaveLength(13);
    expect(examRepository.saveAttempt).toHaveBeenCalledOnce();
  });
});

describe("SubmitFinalExam", () => {
  it("califica y aprueba con todas correctas, reprueba con una mal", () => {
    const exam = new FinalExam({
      id: "exam-test",
      lessonIds: ["cinematica", "dinamica"],
      questions: [makeQuestion("cinematica"), makeQuestion("dinamica")],
    });
    const submit = new SubmitFinalExam();
    const base = { id: exam.id, lessonId: null, startedAt: new Date().toISOString(), exam };

    const allCorrect = submit.execute({
      attempt: base,
      userAnswers: { "cinematica-q1": 0, "dinamica-q1": 0 },
    });
    expect(allCorrect.grade).toEqual({ passed: true, score: 2, required: 2 });
    expect(allCorrect.attempt.status).toBe("completed");

    const oneWrong = submit.execute({
      attempt: base,
      userAnswers: { "cinematica-q1": 0, "dinamica-q1": 1 },
    });
    expect(oneWrong.grade).toEqual({ passed: false, score: 1, required: 2 });
    expect(oneWrong.attempt.status).toBe("failed");
  });
});
