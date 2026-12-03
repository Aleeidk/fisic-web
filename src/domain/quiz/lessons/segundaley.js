export const segundaley = {
  lessonId: "segundaley",
  title: "Segunda Ley de la Termodinámica",
  topic: "Termodinámica",
  path: "/SegundaLeyDeLaTermodinamica",
  duration: null,
  questionCount: 2,
  learningObjectives: [
    "Explicar que la entropía de un sistema aislado tiende a aumentar con el tiempo",
    "Comprender por qué no es posible convertir todo el calor en trabajo útil",
    "Aplicar la Segunda Ley para determinar la eficiencia de motores térmicos",
  ],
  skillTags: ["entropía", "dirección-proceso", "eficiencia", "motor-térmico"],
  quiz: {
    id: "quiz-segundaley",
    lessonId: "segundaley",
    questions: [
      {
        id: "segundaley-q1",
        question: "¿Qué dice la Segunda Ley de la Termodinámica?",
        options: [
          "La entropía de un sistema aislado tiende a aumentar con el tiempo",
          "La entropía siempre disminuye",
          "La energía siempre se destruye",
          "La temperatura nunca cambia",
        ],
        correctIndex: 0,
        explanation:
          "La Segunda Ley establece que la entropía de un sistema aislado tiende a aumentar hasta alcanzar el equilibrio.",
      },
      {
        id: "segundaley-q2",
        question: "¿Qué implica la Segunda Ley para las máquinas térmicas?",
        options: [
          "No pueden convertir todo el calor en trabajo sin pérdidas",
          "Pueden convertir el 100% del calor en trabajo",
          "No pueden operar en ciclo",
          "Solo funcionan con focos de luz",
        ],
        correctIndex: 0,
        explanation:
          "La Segunda Ley implica que siempre habrá pérdidas de energía en forma de calor no utilizable.",
      },
    ],
  },
};

export default segundaley;
