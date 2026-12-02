import { DomainError } from "../errors/DomainError.js";

export const QUIZ_QUESTION_MIN_OPTIONS = 2;

export class QuizQuestion {
  constructor({ id = null, question, options, correctIndex, explanation }) {
    this.id = id;
    this.question = typeof question === "string" ? question.trim() : "";
    this.options = Array.isArray(options)
      ? options.map((option) => (typeof option === "string" ? option.trim() : ""))
      : [];
    this.correctIndex = Number.isInteger(correctIndex) ? correctIndex : -1;
    this.explanation = typeof explanation === "string" ? explanation.trim() : "";

    if (!this.question) {
      throw new DomainError("quiz-question-empty", "La pregunta no puede estar vacía.");
    }

    if (this.options.length < QUIZ_QUESTION_MIN_OPTIONS) {
      throw new DomainError(
        "quiz-question-without-options",
        "La pregunta requiere al menos dos opciones."
      );
    }

    if (this.options.some((option) => !option)) {
      throw new DomainError(
        "quiz-question-invalid-option",
        "Las opciones de la pregunta no pueden estar vacías."
      );
    }

    if (this.correctIndex < 0 || this.correctIndex >= this.options.length) {
      throw new DomainError(
        "quiz-question-without-correct",
        "La pregunta debe tener una única respuesta correcta."
      );
    }

    if (!this.explanation) {
      throw new DomainError(
        "quiz-question-without-explanation",
        "La pregunta requiere una explicación."
      );
    }
  }
}

export default QuizQuestion;
