export const leydecoulomb = {
  lessonId: "leydecoulomb",
  title: "Ley de Coulomb",
  topic: "Electromagnetismo",
  path: "/LeydeCoulomb",
  duration: null,
  questionCount: 2,
  learningObjectives: [
    "Calcular la fuerza eléctrica entre dos cargas utilizando la Ley de Coulomb",
    "Comprender la relación inversa cuadrada entre fuerza y distancia",
    "Aplicar el concepto de carga puntual en distribuciones de carga",
  ],
  skillTags: ["carga", "coulomb", "fuerza-eléctrica", "distancia-cuadrada"],
  quiz: {
    id: "quiz-leydecoulomb",
    lessonId: "leydecoulomb",
    questions: [
      {
        id: "leydecoulomb-q1",
        question: "¿Cómo varía la fuerza eléctrica con la distancia?",
        options: [
          "Inversamente proporcional al cuadrado de la distancia",
          "Proporcional al cuadrado de la distancia",
          "Inversamente proporcional a la distancia",
          "Independiente de la distancia",
        ],
        correctIndex: 0,
        explanation:
          "La fuerza eléctrica es inversamente proporcional al cuadrado de la distancia que separa las cargas.",
      },
      {
        id: "leydecoulomb-q2",
        question: "¿Cuánta fuerza ejerce una carga de 1 Coulomb sobre otra carga de 1 Coulomb a una distancia de 1 metro?",
        options: [
          "Aproximadamente 8.99 x 10⁹ N",
          "1 N",
          "0 N",
          "9.99 N",
        ],
        correctIndex: 0,
        explanation:
          "Con dos cargas de 1 Coulomb separadas por 1 metro, la fuerza resultante es de aproximadamente 8.99 x 10⁹ N.",
      },
    ],
  },
};

export default leydecoulomb;
