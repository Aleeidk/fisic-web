import { DomainError } from "../errors/DomainError.js";

// Orden de la ruta: el mismo que muestra el menú lateral del sitio
// (Mecánica → Electromagnetismo → Termodinámica → Aplicaciones).
export const REQUIRED_LESSON_IDS = [
  "cinematica",
  "dinamica",
  "energiaytrabajo",
  "cargaelectrica",
  "leydecoulomb",
  "potencialelectrico",
  "leydeohm",
  "conceptosfundamentales",
  "primeraley",
  "segundaley",
  "terceraley",
  "medicina",
  "tecnologia",
];

export class LearningPath {
  constructor({ lessons }) {
    this.lessons = lessons;
    this.validated = false;
  }

  validate() {
    if (!Array.isArray(this.lessons)) {
      throw new DomainError(
        "learning-path-invalid",
        "Orden de lecciones inválido: se esperaba una lista de IDs.",
      );
    }

    const duplicates = this.lessons.filter(
      (id, index) => this.lessons.indexOf(id) !== index,
    );
    if (duplicates.length > 0) {
      throw new DomainError(
        "learning-path-invalid",
        `Orden de lecciones con IDs duplicados: ${[...new Set(duplicates)].join(", ")}.`, 
      );
    }

    const missing = REQUIRED_LESSON_IDS.filter((id) => !this.lessons.includes(id));

    if (missing.length > 0) {
      throw new DomainError(
        "learning-path-invalid",
        `Orden de lecciones incompleto: faltan ${missing.join(", ")}.`,
      );
    }

    const unknown = this.lessons.filter((id) => !REQUIRED_LESSON_IDS.includes(id));

    if (unknown.length > 0) {
      throw new DomainError(
        "learning-path-invalid",
        `Orden de lecciones con IDs desconocidos: ${unknown.join(", ")}.`,
      );
    }

    this.validated = true;
    return true;
  }

  get orderedLessons() {
    if (!this.validated) this.validate();
    return [...this.lessons];
  }

  get totalLessons() {
    return this.lessons.length;
  }

  getNextLessonId(lessonId) {
    const ordered = this.orderedLessons;
    const index = ordered.indexOf(lessonId);
    if (index === -1 || index === ordered.length - 1) return null;
    return ordered[index + 1];
  }

  completedCount(progress) {
    if (!progress || !progress.completedLessonIds) return 0;
    return progress.completedLessonIds.filter((id) => this.lessons.includes(id)).length;
  }

  getProgress(progress) {
    const completed = this.completedCount(progress);
    return { completed, total: this.totalLessons, percentage: Math.round((completed / this.totalLessons) * 100) };
  }
}

export default LearningPath;
