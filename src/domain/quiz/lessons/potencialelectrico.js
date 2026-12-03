export const potencialelectrico = {
  lessonId: "potencialelectrico",
  title: "Potencial Eléctrico",
  topic: "Electromagnetismo",
  path: "/PotencialElectrico",
  duration: null,
  questionCount: 2,
  learningObjectives: [
    "Definir el potencial eléctrico como el trabajo por carga",
    "Calcular el potencial eléctrico usando la fórmula V = W / Q",
    "Relacionar el potencial eléctrico con la diferencia de voltaje",
  ],
  skillTags: ["potencial-eléctrico", "voltaje", "trabajo", "carga"],
  quiz: {
    id: "quiz-potencialelectrico",
    lessonId: "potencialelectrico",
    questions: [
      {
        id: "potencialelectrico-q1",
        question: "¿Qué es el potencial eléctrico?",
        options: [
          "El trabajo necesario para mover una carga unitaria en un campo eléctrico",
          "La fuerza de una carga en un campo",
          "La resistencia de un conductor",
          "La energía cinética de una carga",
        ],
        correctIndex: 0,
        explanation:
          "El potencial eléctrico es el trabajo necesario para mover una carga unitaria dentro del campo eléctrico sin producir aceleración.",
      },
      {
        id: "potencialelectrico-q2",
        question: "Si se necesitan 10 julios de trabajo para mover 2 culombios de carga, ¿cuál es el potencial?",
        options: ["5 V", "20 V", "0.2 V", "10 J/C"],
        correctIndex: 0,
        explanation: "V = W / Q = 10 J / 2 C = 5 V.",
      },
    ],
  },
};

export default potencialelectrico;
