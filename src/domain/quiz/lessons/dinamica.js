export const dinamica = {
  lessonId: "dinamica",
  title: "Dinámica",
  topic: "Mecánica",
  path: "/Dinamica",
  quiz: {
    id: "quiz-dinamica",
    lessonId: "dinamica",
    questions: [
      {
        id: "dinamica-q1",
        question: "¿Qué estudia la dinámica?",
        options: [
          "La relación entre las fuerzas y los efectos sobre el movimiento",
          "El movimiento de los objetos sin considerar las causas",
          "La transferencia de calor entre los sistemas",
          "La medición del volumen de los objetos",
        ],
        correctIndex: 0,
        explanation:
          "La dinámica estudia la relación entre las fuerzas que actúan sobre un cuerpo y los efectos que se producen sobre su movimiento.",
      },
      {
        id: "dinamica-q2",
        question: "¿Qué plantea la Segunda Ley de la Dinámica?",
        options: [
          "La fuerza es igual a la masa por la aceleración (F = m·a)",
          "La fuerza es igual a la velocidad por el tiempo",
          "La masa es igual a la fuerza por la aceleración",
          "La aceleración es igual a la fuerza dividida por la energía",
        ],
        correctIndex: 0,
        explanation:
          "La Segunda Ley de la Dinámica establece que la fuerza es igual a la masa por la aceleración.",
      },
      {
        id: "dinamica-q3",
        question: "¿Qué principio explica que un cuerpo en reposo siga en reposo?",
        options: [
          "El primer principio de la inercia",
          "La tercera ley de la acción y reacción",
          "La ley del calor",
          "El principio de la energía",
        ],
        correctIndex: 0,
        explanation:
          "El primer principio de Newton (inercia) indica que un cuerpo en reposo o en movimiento uniforme tiende a mantenerse así si no actúan fuerzas sobre él.",
      },
    ],
  },
};

export default dinamica;
