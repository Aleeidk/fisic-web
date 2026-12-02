/**
 * Puerto de persistencia del progreso de lecciones del usuario.
 */
export class LessonProgressRepository {
  async save(_progress) {
    throw new Error("LessonProgressRepository.save() no implementado");
  }

  async findByLessonId(_lessonId) {
    throw new Error("LessonProgressRepository.findByLessonId() no implementado");
  }

  async list() {
    throw new Error("LessonProgressRepository.list() no implementado");
  }
}

export default LessonProgressRepository;
