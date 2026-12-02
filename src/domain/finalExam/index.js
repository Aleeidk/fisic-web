import { DomainError } from "../errors/DomainError.js";

export class FinalExam {
  constructor({ id, lessonIds, questions }) {
    this.id = id || null;
    this.lessonIds = lessonIds || [];
    this.questions = questions || [];

    if (!this.id) {
      throw new DomainError("final-exam-id-missing", "El examen final requiere un identificador.");
    }

    if (this.lessonIds.length === 0) {
      throw new DomainError("final-exam-lesson-ids-empty", "El examen final requiere IDs de lecciones.");
    }

    if (this.questions.length === 0) {
      throw new DomainError("final-exam-questions-empty", "El examen final requiere preguntas.");
    }
  }

  get numQuestions() {
    return this.questions.length;
  }

  get numRequiredToPass() {
    // 70%: redondear hacia arriba
    const required = Math.ceil((this.questions.length * 70) / 100);
    return required;
  }

  getPassingScore(userScore) {
    const required = this.numRequiredToPass;
    return { passed: userScore >= required, score: userScore, required };
  }
}

export class ExamAttempt {
  constructor({ id, lessonId, startedAt, completedAt, score, answers, grade, status }) {
    this.id = id || null;
    this.lessonId = lessonId || null;
    this.startedAt = startedAt || new Date().toISOString();
    this.completedAt = completedAt || null;
    this.score = score || 0;
    this.answers = answers || {};
    this.grade = grade || null;
    this.status = status || "in-progress"; // "in-progress", "completed", "failed"
  }

  get isCompleted() {
    return this.status === "completed";
  }

  get isFailed() {
    return this.status === "failed";
  }

  get canRetry() {
    if (this.status !== "failed") return false;
    // Reintentos después de 30 minutos (cooldown)
    if (!this.completedAt) return false;
    const completed = new Date(this.completedAt);
    const now = new Date();
    const diffMinutes = (now.getTime() - completed.getTime()) / (1000 * 60);
    return diffMinutes >= 30;
  }

  getCooldownRemaining() {
    if (!this.completedAt) return "0:00";
    const completed = new Date(this.completedAt);
    const now = new Date();
    const diffMinutes = Math.max(0, 30 - Math.floor((now.getTime() - completed.getTime()) / (1000 * 60)));
    const mins = diffMinutes % 60;
    const hours = Math.floor(diffMinutes / 60);
    return `${hours}:${mins < 10 ? "0" : ""}${mins}`;
  }
}

export default { FinalExam, ExamAttempt };