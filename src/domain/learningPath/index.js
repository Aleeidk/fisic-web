import { LearningPath, REQUIRED_LESSON_IDS } from "./LearningPath.js";

// Orden de la ruta: el mismo que muestra el menú lateral del sitio
// (Mecánica → Electromagnetismo → Termodinámica → Aplicaciones).
// La lista canónica vive en LearningPath.js (REQUIRED_LESSON_IDS); aquí
// no se duplica.
export const learningPath = new LearningPath({ lessons: REQUIRED_LESSON_IDS });
learningPath.validate();

export default learningPath;
