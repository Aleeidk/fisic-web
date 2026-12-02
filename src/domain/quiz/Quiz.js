import { QuizQuestion } from "./QuizQuestion.js";
import { DomainError } from "../errors/DomainError.js";

export const QUIZ_MIN_QUESTIONS = 2;
export const QUIZ_MAX_QUESTIONS = 4;

export class Quiz {
  constructor({ id = null, lessonId, questions }) {
    this.id = id;
    this.lessonId = lessonId || null;
    this.questions = Array.isArray(questions) ? questions : [];

    if (!this.lessonId) {
      throw new DomainError("quiz-without-lesson", "El quiz no tiene lección asociada.");
    }

    if (
      this.questions.length < QUIZ_MIN_QUESTIONS ||
      this.questions.length > QUIZ_MAX_QUESTIONS
    ) {
      throw new DomainError(
        "quiz-invalid-questions",
        `El quiz debe tener entre ${QUIZ_MIN_QUESTIONS} y ${QUIZ_MAX_QUESTIONS} preguntas.`
      );
    }

    this.questions = this.questions.map((question) => new QuizQuestion(question));
  }
}

export default Quiz;
