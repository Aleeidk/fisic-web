import { ExamAttempt } from "../../domain/finalExam/index.js";
import { DomainError } from "../../domain/errors/DomainError.js";

export class SubmitFinalExam {
  execute({ attempt, userAnswers }) {
    const { exam } = attempt;

    if (!exam) {
      throw new DomainError("exam-not-found", "No existe un examen en este intento.");
    }

    let correctAnswers = 0;
    const results = [];

    exam.questions.forEach((question) => {
      const userAnswer = userAnswers[question.id];
      const isCorrect = userAnswer !== undefined && userAnswer === question.correctIndex;
      if (isCorrect) correctAnswers++;

      results.push({
        questionId: question.id,
        question: question.question,
        userAnswer: userAnswer !== undefined ? userAnswer : null,
        correctIndex: question.correctIndex,
        isCorrect,
        explanation: question.explanation,
      });
    });

    const grade = exam.getPassingScore(correctAnswers);
    const newAttempt = new ExamAttempt({
      id: attempt.id,
      lessonId: attempt.lessonId,
      startedAt: attempt.startedAt,
      completedAt: new Date().toISOString(),
      score: correctAnswers,
      answers: userAnswers,
      grade,
      status: grade.passed ? "completed" : "failed",
    });

    return { attempt: newAttempt, results, grade };
  }
}

export default SubmitFinalExam;
