export const energiaytrabajo = {
  lessonId: "energiaytrabajo",
  title: "Trabajo y Energía",
  topic: "Mecánica",
  path: "/EnergiayTrabajo",
  duration: 2.85,
  questionCount: 3,
  learningObjectives: [
    "Diferenciar entre energía potencial y energía cinética",
    "Calcular el trabajo realizado como el producto de fuerza por distancia",
    "Aplicar la conservación de energía en transformaciones físicas",
  ],
  skillTags: ["energía", "trabajo", "potencial", "conservación"],
  quiz: {
    id: "quiz-energiaytrabajo",
    lessonId: "energiaytrabajo",
    questions: [
      {
        id: "energiaytrabajo-q1",
        question: "¿Qué es la energía en física?",
        options: [
          "La capacidad de un sistema para realizar un trabajo determinado",
          "La cantidad de materia de un objeto",
          "La distancia que recorre un objeto en un tiempo",
          "La fuerza que actúa sobre un cuerpo",
        ],
        correctIndex: 0,
        explanation:
          "En física la energía es la capacidad de un sistema o fenómeno para llevar a cabo un trabajo determinado.",
      },
      {
        id: "energiaytrabajo-q2",
        question: "¿Qué es el trabajo en física?",
        options: [
          "La transferencia de energía mecánica de un objeto a otro",
          "La medición de la masa de un cuerpo",
          "La conversión de la energía química en luz",
          "La fuerza total que actúa sobre un cuerpo",
        ],
        correctIndex: 0,
        explanation:
          "El trabajo es la transferencia de energía mecánica de un objeto a otro, y se calcula como la fuerza aplicada por la distancia.",
      },
      {
        id: "energiaytrabajo-q3",
        question: "¿Qué diferencia a la energía potencial de la energía cinética?",
        options: [
          "La potencial está asociada a la posición y la cinética al movimiento",
          "La potencial es solo energía química",
          "La cinética es solo energía térmica",
          "No existe diferencia, son la misma energía",
        ],
        correctIndex: 0,
        explanation:
          "La energía potencial está asociada a la posición o altura de un cuerpo, mientras que la energía cinética es la energía del movimiento.",
      },
    ],
  },
};

export default energiaytrabajo;
