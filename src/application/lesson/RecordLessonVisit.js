import { LessonProgress } from "../../domain/lesson/LessonProgress.js";

export class RecordLessonVisit {
  constructor({ lessonProgressRepository }) {
    this.lessonProgressRepository = lessonProgressRepository;
  }

  async execute({ lessonId }) {
    const existingProgress = await this.lessonProgressRepository.findByLessonId(lessonId);
    const progress = new LessonProgress({
      lessonId,
      completed: existingProgress ? existingProgress.completed : false,
      lastVisitedAt: new Date().toISOString(),
    });

    return this.lessonProgressRepository.save(progress);
  }
}

export default RecordLessonVisit;
