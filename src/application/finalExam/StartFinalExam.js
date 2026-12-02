import { FinalExam, ExamAttempt } from "../../domain/finalExam/index.js";
import { learningPath } from "../../domain/learningPath/index.js";

export class StartFinalExam {
  constructor({ examRepository, quizRepository }) {
    this.examRepository = examRepository;
    this.quizRepository = quizRepository;
  }

  async execute({ lessonId, userId, _isAnonymous }) {
    // Una pregunta por lección: la primera del quiz de cada lección,
    // en el orden de la ruta de aprendizaje.
    const lessonIds = learningPath.orderedLessons;
    const questions = [];

    for (const id of lessonIds) {
      const quiz = await this.quizRepository.findByLessonId(id);
      const first = quiz && quiz.questions && quiz.questions[0];
      if (first) {
        questions.push({ ...first });
      }
    }

    const exam = new FinalExam({
      id: `exam-${userId || "anon"}-${Date.now()}`,
      lessonIds,
      questions,
    });

    const attempt = new ExamAttempt({ id: exam.id, lessonId, status: "in-progress" });

    await this.examRepository.saveAttempt(attempt);

    return { exam, attempt };
  }
}

export default StartFinalExam;
