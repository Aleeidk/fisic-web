import { ExamAttempt } from "../../domain/finalExam/index.js";
import { DomainError } from "../../domain/errors/DomainError.js";

export class GetExamAttempt {
  constructor({ examRepository }) {
    this.examRepository = examRepository;
  }

  async execute({ attemptId }) {
    const attempt = await this.examRepository.findAttempt(attemptId);

    if (!attempt) {
      throw new DomainError("exam-attempt-not-found", "No se encontró este intento de examen.");
    }

    return new ExamAttempt(attempt);
  }
}

export default GetExamAttempt;