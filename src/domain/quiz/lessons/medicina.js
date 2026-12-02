export const medicina = {
  lessonId: "medicina",
  title: "Medicina",
  topic: "Aplicaciones",
  path: "/AplicacionMed",
  duration: null,
  questionCount: 2,
  learningObjectives: [
    "Comprender cómo la resonancia magnética (IRM) usa campos magnéticos para imagen médica",
    "Explicar la aplicación de la radioterapia en tratamiento de cáncer",
    "Identificar usos de la ecografía en diagnóstico médico con ultrasonidos",
  ],
  skillTags: ["resonancia-magnética", "radioterapia", "ecografía", "imagen-medica"],
  quiz: {
    id: "quiz-medicina",
    lessonId: "medicina",
    questions: [
      {
        id: "medicina-q1",
        question: "¿Qué tecnología usa campos magnéticos y ondas de radio para ver el interior del cuerpo?",
        options: [
          "Resonancia magnética (IRM)",
          "Ecografía con ultrasonidos",
          "Radiografía de rayos gamma",
          "Tomografía computarizada",
        ],
        correctIndex: 0,
        explanation:
          "La resonancia magnética (IRM) utiliza campos magnéticos y ondas de radio para crear imágenes detalladas del interior del cuerpo.",
      },
      {
        id: "medicina-q2",
        question: "¿Cómo aplica la radioterapia la física para tratar el cáncer?",
        options: [
          "Con rayos X de alta energía dirigidos a los tumores",
          "Con calor extremo controlado",
          "Con campos magnéticos para enfriar",
          "Con ultrasonidos para destruir células",
        ],
        correctIndex: 0,
        explanation:
          "La radioterapia usa aceleradores lineales que generan rayos X de alta energía dirigidos con precisión a los tumores.",
      },
    ],
  },
};

export default medicina;
