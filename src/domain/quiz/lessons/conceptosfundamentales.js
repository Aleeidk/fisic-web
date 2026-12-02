export const conceptosfundamentales = {
  lessonId: "conceptosfundamentales",
  title: "Conceptos Fundamentales",
  topic: "Termodinámica",
  path: "/ConceptoFundamentales",
  duration: null,
  questionCount: 2,
  learningObjectives: [
    "Identificar las tres cantidades fundamentales de la termodinámica: temperatura, energía y entropía",
    "Explicar el principio de conservación de energía",
    "Diferenciar entre los diferentes procesos termodinámicos",
  ],
  skillTags: ["termodinámica", "temperatura", "energía", "entropía"],
  quiz: {
    id: "quiz-conceptosfundamentales",
    lessonId: "conceptosfundamentales",
    questions: [
      {
        id: "conceptosfundamentales-q1",
        question: "¿Qué cantidades estudian las leyes de la termodinámica?",
        options: [
          "Temperatura, energía y entropía",
          "Solo la velocidad y la aceleración",
          "Solo la electricidad y el magnetismo",
          "Solo la luz y el sonido",
        ],
        correctIndex: 0,
        explanation:
          "Las leyes de la termodinámica describen el comportamiento de la temperatura, la energía y la entropía de los sistemas.",
      },
      {
        id: "conceptosfundamentales-q2",
        question: "¿Cuál es el principio de la Primera Ley de la Termodinámica?",
        options: [
          "La energía no se crea ni se destruye, solo se transforma",
          "La entropía siempre aumenta",
          "La temperatura siempre baja",
          "La energía se conserva solo en el calor",
        ],
        correctIndex: 0,
        explanation:
          "La Primera Ley de la Termodinámica establece que la energía no puede crearse ni destruirse, solo transformarse.",
      },
    ],
  },
};

export default conceptosfundamentales;
