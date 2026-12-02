export const primeraley = {
  lessonId: "primeraley",
  title: "Primera Ley de la Termodinámica",
  topic: "Termodinámica",
  path: "/PrimeraLeyDeLaTermodinamatica",
  duration: null,
  questionCount: 2,
  learningObjectives: [
    "Aplicar la conservación de energía: ΔU = Q - W",
    "Relacionar el cambio de energía interna con calor y trabajo",
    "Comprender que la energía no se crea ni destruye, solo se transforma",
  ],
  skillTags: ["conservación", "energía-interna", "calor", "trabajo"],
  quiz: {
    id: "quiz-primeraley",
    lessonId: "primeraley",
    questions: [
      {
        id: "primeraley-q1",
        question: "¿Qué expresa la Primera Ley de la Termodinámica?",
        options: [
          "La energía no puede crearse ni destruirse, solo transformarse",
          "La entropía tiende a disminuir con el tiempo",
          "La temperatura siempre aumenta",
          "La energía se crea en los procesos físicos",
        ],
        correctIndex: 0,
        explanation:
          "La Primera Ley es el principio de conservación de la energía: la energía no se crea ni se destruye, solo se transforma.",
      },
      {
        id: "primeraley-q2",
        question: "¿Qué representa la ecuación ΔU = Q - W?",
        options: [
          "El cambio de energía interna es el calor añadido menos el trabajo realizado",
          "El cambio de energía es el calor dividido entre el trabajo",
          "El calor es igual al trabajo",
          "El trabajo es igual al cambio de energía más el calor",
        ],
        correctIndex: 0,
        explanation:
          "La ecuación ΔU = Q - W relaciona el cambio en la energía interna del sistema con el calor añadido y el trabajo realizado.",
      },
    ],
  },
};

export default primeraley;
