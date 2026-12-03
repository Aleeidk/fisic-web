export const ExamRepository = {
  findAttempt(_attemptId) {
    throw new Error("ExamRepository.findAttempt() no implementado");
  },
  saveAttempt(_attempt) {
    throw new Error("ExamRepository.saveAttempt() no implementado");
  },
  getExamQuestions(_lessonId) {
    throw new Error("ExamRepository.getExamQuestions() no implementado");
  },
  // Último intento del usuario (el más reciente por fecha de inicio),
  // o null si no hay ninguno. El usuario se resuelve en cada
  // implementación: sesión autenticada (Firestore) o navegador (local).
  getLastAttempt(_userId) {
    throw new Error("ExamRepository.getLastAttempt() no implementado");
  },
};