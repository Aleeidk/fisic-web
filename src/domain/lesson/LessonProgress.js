import { DomainError } from "../errors/DomainError.js";

export class LessonProgress {
  constructor({ lessonId, completed = false, lastVisitedAt = null }) {
    this.lessonId = lessonId || null;
    this.completed = completed === true;
    this.lastVisitedAt = lastVisitedAt || null;

    if (!this.lessonId) {
      throw new DomainError("lesson-progress-without-lesson", "El progreso de la lección no tiene identificador.");
    }
  }
}

export default LessonProgress;
