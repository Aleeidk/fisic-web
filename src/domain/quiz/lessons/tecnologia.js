export const tecnologia = {
  lessonId: "tecnologia",
  title: "Tecnología",
  topic: "Aplicaciones",
  path: "/AplicacionTec",
  duration: null,
  questionCount: 2,
  learningObjectives: [
    "Explicar cómo la fibra óptica usa principios de óptica para transmisión de datos",
    "Describir el papel de los semiconductores en la electrónica moderna",
    "Aplicar principios de física de materiales en dispositivos de almacenamiento",
  ],
  skillTags: ["fibra-optica", "semiconductores", "almacenamiento-datos", "tecnología-información"],
  quiz: {
    id: "quiz-tecnologia",
    lessonId: "tecnologia",
    questions: [
      {
        id: "tecnologia-q1",
        question: "¿Qué tecnología usa principios de óptica para transmitir datos a alta velocidad?",
        options: [
          "Fibra óptica",
          "Placas de circuito impreso",
          "Baterías de plomo",
          "Mecanismos de poleas",
        ],
        correctIndex: 0,
        explanation:
          "La fibra óptica usa principios de la óptica para la transmisión de datos mediante pulsos de luz a altas velocidades.",
      },
      {
        id: "tecnologia-q2",
        question: "¿En qué se basa la memoria flash de los discos de estado (SSD)?",
        options: [
          "En el control de electrones en semiconductores",
          "En discos magnéticos",
          "En gases comprimidos",
          "En imanes de neodimio",
        ],
        correctIndex: 0,
        explanation:
          "La memoria flash de los SSD se basa en el control de electrones en materiales semiconductores.",
      },
    ],
  },
};

export default tecnologia;
