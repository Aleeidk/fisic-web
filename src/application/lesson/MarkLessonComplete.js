import { LessonProgress } from "../../domain/lesson/LessonProgress.js";

export class MarkLessonComplete {
  constructor({ lessonProgressRepository }) {
    this.lessonProgressRepository = lessonProgressRepository;
  }

  async execute({ lessonId }) {
    const existingProgress = await this.lessonProgressRepository.findByLessonId(lessonId);
    const progress = new LessonProgress({
      lessonId,
      completed: true,
      lastVisitedAt: existingProgress ? existingProgress.lastVisitedAt : new Date().toISOString(),
    });

    return this.lessonProgressRepository.save(progress);
  }
}

export default MarkLessonComplete;
