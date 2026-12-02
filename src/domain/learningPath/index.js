import { LearningPath } from "./LearningPath.js";

// Orden de la ruta: el mismo que muestra el menú lateral del sitio
// (Mecánica → Electromagnetismo → Termodinámica → Aplicaciones).
const lessonOrder = [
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

export const learningPath = new LearningPath({ lessons: lessonOrder });
learningPath.validate();

export default learningPath;
