export const cinematica = {
  lessonId: "cinematica",
  title: "Cinemática",
  topic: "Mecánica",
  path: "/Cinematica",
  duration: 2.09,
  questionCount: 3,
  learningObjectives: [
    "Describir el movimiento de los objetos en función del tiempo sin considerar las fuerzas",
    "Distinguir entre los diferentes tipos de movimiento: uniformemente acelerado, uniforme y armónico simple",
    "Identificar los elementos básicos de la cinemática: espacio, tiempo y un móvil",
  ],
  skillTags: ["movimiento", "velocidad", "aceleración", "trayectoria"],
  quiz: {
    id: "quiz-cinematica",
    lessonId: "cinematica",
    questions: [
      {
        id: "cinematica-q1",
        question: "¿Qué estudia la cinemática en física?",
        options: [
          "La relación entre las fuerzas y el movimiento",
          "El movimiento de los objetos en función del tiempo",
          "La transferencia de energía de un cuerpo a otro",
          "El comportamiento de los fluidos",
        ],
        correctIndex: 1,
        explanation:
          "La cinemática estudia el movimiento de los objetos y su trayectoria en función del tiempo, sin considerar el origen de las fuerzas.",
      },
      {
        id: "cinematica-q2",
        question: "¿Cómo se clasifica la caída libre de un cuerpo?",
        options: [
          "Movimiento rectilíneo uniforme",
          "Movimiento rectilíneo uniformemente acelerado",
          "Movimiento circular uniforme",
          "Movimiento armónico simple",
        ],
        correctIndex: 1,
        explanation:
          "La caída libre es un movimiento uniformemente acelerado porque la gravedad ejerce una aceleración constante sobre el cuerpo.",
      },
      {
        id: "cinematica-q3",
        question: "¿Qué caracteriza al movimiento rectilíneo uniforme?",
        options: [
          "La aceleración constante",
          "La velocidad constante y la aceleración nula",
          "La aceleración nula y la velocidad variable",
          "La velocidad variable sin aceleración",
        ],
        correctIndex: 1,
        explanation:
          "En el movimiento rectilíneo uniforme la velocidad del cuerpo es constante y su aceleración es cero.",
      },
    ],
  },
};

export default cinematica;
