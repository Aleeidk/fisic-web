export const terceraley = {
  lessonId: "terceraley",
  title: "Tercera Ley de la Termodinámica",
  topic: "Termodinámica",
  path: "/TerceraLeyDeLaTermodinamatica",
  duration: null,
  questionCount: 2,
  learningObjectives: [
    "Explicar que la entropía tiende a un valor mínimo constante a cero absoluto",
    "Comprender que es imposible alcanzar el cero absoluto en un número finito de procesos",
    "Aplicar la Tercera Ley en física de bajas temperaturas y criogenia",
  ],
  skillTags: ["cero-absoluto", "entropía-mínima", "criogenia", "imposibilidad"],
  quiz: {
    id: "quiz-terceraley",
    lessonId: "terceraley",
    questions: [
      {
        id: "terceraley-q1",
        question: "¿Hacia qué valor tiende la entropía al acercarse el sistema al cero absoluto?",
        options: [
          "A un valor mínimo constante (cero en un cristal perfecto)",
          "A un valor infinito",
          "A un valor aleatorio",
          "A cero solo en los gases",
        ],
        correctIndex: 0,
        explanation:
          "La Tercera Ley establece que la entropía tiende a un valor mínimo constante a medida que la temperatura se acerca al cero absoluto.",
      },
      {
        id: "terceraley-q2",
        question: "¿Qué plantea la Tercera Ley de la Termodinámica?",
        options: [
          "Es imposible alcanzar el cero absoluto en un número finito de procesos",
          "La entropía siempre disminuye",
          "La energía se destruye al enfriar",
          "Los cristales no tienen entropía",
        ],
        correctIndex: 0,
        explanation:
          "La Tercera Ley implica que es imposible alcanzar el cero absoluto en un número finito de procesos.",
      },
    ],
  },
};

export default terceraley;
