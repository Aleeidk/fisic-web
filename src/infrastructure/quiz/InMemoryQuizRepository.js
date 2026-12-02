import { Quiz } from "../../domain/quiz/Quiz.js";
import { lessonsById } from "../../domain/quiz/lessons/index.js";
import { QuizRepository } from "../../domain/quiz/QuizRepository.js";

export class InMemoryQuizRepository extends QuizRepository {
  async findByLessonId(lessonId) {
    const lesson = lessonsById[lessonId];

    if (!lesson) {
      return null;
    }

    return new Quiz(lesson.quiz);
  }
}

export default InMemoryQuizRepository;
