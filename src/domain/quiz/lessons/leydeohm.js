export const leydeohm = {
  lessonId: "leydeohm",
  title: "Ley de Ohm",
  topic: "Electromagnetismo",
  path: "/LeyDeOhm",
  duration: null,
  questionCount: 2,
  learningObjectives: [
    "Aplicar la Ley de Ohm (V = I × R) para calcular voltaje, corriente o resistencia",
    "Resolver problemas eléctricos utilizando la relación entre voltaje, corriente y resistencia",
    "Identificar las unidades adecuadas: voltios, amperios y ohmios",
  ],
  skillTags: ["corriente", "resistencia", "voltaje", "circuito-eléctrico"],
  quiz: {
    id: "quiz-leydeohm",
    lessonId: "leydeohm",
    questions: [
      {
        id: "leydeohm-q1",
        question: "¿Qué relación define la Ley de Ohm?",
        options: [
          "V = I × R",
          "F = m × a",
          "E = mc²",
          "P = F × d",
        ],
        correctIndex: 0,
        explanation:
          "La Ley de Ohm establece que la diferencia de potencial (V) es igual a la corriente eléctrica (I) por la resistencia (R).",
      },
      {
        id: "leydeohm-q2",
        question: "Si una corriente de 2 amperios pasa por una resistencia de 5 ohmios, ¿cuál es el voltaje?",
        options: ["10 V", "7 V", "2 V", "0.4 V"],
        correctIndex: 0,
        explanation: "V = I × R = 2 A × 5 Ω = 10 V.",
      },
    ],
  },
};

export default leydeohm;
