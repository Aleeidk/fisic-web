/**
 * Puerto de consulta del quiz de una lección.
 */
export class QuizRepository {
  async findByLessonId(_lessonId) {
    throw new Error("QuizRepository.findByLessonId() no implementado");
  }
}

export default QuizRepository;
