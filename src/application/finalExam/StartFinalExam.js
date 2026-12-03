import { FinalExam, ExamAttempt } from "../../domain/finalExam/index.js";
import { learningPath } from "../../domain/learningPath/index.js";
import { DomainError } from "../../domain/errors/DomainError.js";

const COOLDOWN_MINUTES = 30;

export class StartFinalExam {
  constructor({ examRepository, quizRepository }) {
    this.examRepository = examRepository;
    this.quizRepository = quizRepository;
  }

  async execute({ lessonId, userId, _isAnonymous }) {
    const lastAttempt = await this.examRepository.getLastAttempt(userId);

    if (lastAttempt && lastAttempt.status === "in-progress") {
      // Reutilizar el intento en curso: crear uno nuevo dejaría un
      // intento huérfano en el repositorio.
      const exam = await this.buildExam(lastAttempt.id);
      return { exam, attempt: lastAttempt };
    }

    if (lastAttempt && (lastAttempt.status === "completed" || lastAttempt.status === "failed")) {
      if (!this.isCooldownExpired(lastAttempt)) {
        throw new DomainError(
          "exam-cooldown-active",
          `Debes esperar ${lastAttempt.getCooldownRemaining()} para reintentar el examen (30 minutos entre intentos).`
        );
      }
    }

    const exam = await this.buildExam(`exam-${userId || "anon"}-${Date.now()}`);
    const attempt = new ExamAttempt({ id: exam.id, lessonId, status: "in-progress" });

    await this.examRepository.saveAttempt(attempt);

    return { exam, attempt };
  }

  isCooldownExpired(attempt) {
    if (!attempt.completedAt) return true;
    const elapsedMinutes =
      (Date.now() - new Date(attempt.completedAt).getTime()) / (1000 * 60);
    return elapsedMinutes >= COOLDOWN_MINUTES;
  }

  async buildExam(examId) {
    // Una pregunta por lección: la primera del quiz de cada lección,
    // en el orden de la ruta de aprendizaje.
    const lessonIds = learningPath.orderedLessons;
    const questions = [];

    for (const id of lessonIds) {
      const quiz = await this.quizRepository.findByLessonId(id);
      const first = quiz && quiz.questions && quiz.questions[0];
      if (first) {
        questions.push({ ...first });
      }
    }

    return new FinalExam({
      id: examId,
      lessonIds,
      questions,
    });
  }
}

export default StartFinalExam;
