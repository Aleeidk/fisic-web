export const leydeohm = {
  lessonId: "leydeohm",
  title: "Ley de Ohm",
  topic: "Electromagnetismo",
  path: "/LeyDeOhm",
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
