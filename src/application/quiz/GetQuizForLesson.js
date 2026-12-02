import { DomainError } from "../../domain/errors/DomainError.js";

export class GetQuizForLesson {
  constructor({ quizRepository }) {
    this.quizRepository = quizRepository;
  }

  async execute(lessonId) {
    const quiz = await this.quizRepository.findByLessonId(lessonId);

    if (!quiz) {
      throw new DomainError("quiz-not-found", "No existe un quiz para esta lección.");
    }

    return quiz;
  }
}

export default GetQuizForLesson;
