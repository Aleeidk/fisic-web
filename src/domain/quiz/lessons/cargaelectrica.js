export const cargaelectrica = {
  lessonId: "cargaelectrica",
  title: "Carga Eléctrica",
  topic: "Electromagnetismo",
  path: "/CargaElectrica",
  duration: null,
  questionCount: 3,
  learningObjectives: [
    "Describir la naturaleza de la carga eléctrica y sus propiedades",
    "Explicar el comportamiento de cargas de mismo y signo opuesto",
    "Aplicar la Ley de Coulomb para calcular fuerzas entre cargas",
  ],
  skillTags: ["carga", "electrostática", "ley-de-coulomb", "fuerza-eléctrica"],
  quiz: {
    id: "quiz-cargaelectrica",
    lessonId: "cargaelectrica",
    questions: [
      {
        id: "cargaelectrica-q1",
        question: "¿Qué es la carga eléctrica?",
        options: [
          "Una propiedad de la materia que se evidencia por fuerzas de atracción o repulsión",
          "La cantidad de átomos de un elemento",
          "La resistencia de un material",
          "La temperatura de un cuerpo",
        ],
        correctIndex: 0,
        explanation:
          "La carga eléctrica es una propiedad de la materia que se evidencia por las fuerzas de atracción o repulsión entre las partículas.",
      },
      {
        id: "cargaelectrica-q2",
        question: "¿Cómo se comportan dos cargas eléctricas del mismo signo?",
        options: [
          "Se repelen",
          "Se atraen",
          "Se neutralizan",
          "No interactúan",
        ],
        correctIndex: 0,
        explanation:
          "Las cargas eléctricas con signos iguales se repelen entre sí.",
      },
      {
        id: "cargaelectrica-q3",
        question: "¿Qué establece la Ley de Coulomb?",
        options: [
          "La fuerza es proporcional al producto de las cargas e inversamente proporcional al cuadrado de la distancia",
          "La fuerza depende solo de la distancia",
          "La fuerza es proporcional al calor",
          "La fuerza es inversamente proporcional al producto de las cargas",
        ],
        correctIndex: 0,
        explanation:
          "La Ley de Coulomb establece que la fuerza es proporcional al producto de las cargas e inversamente proporcional al cuadrado de la distancia.",
      },
    ],
  },
};

export default cargaelectrica;
