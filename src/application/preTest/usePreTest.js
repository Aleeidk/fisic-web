import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { useProgress } from "../../presentation/hooks/useProgress.js";
import { lessonsById } from "../../domain/quiz/lessons/index.js";
import { useLearningPath } from "../../presentation/hooks/useLearningPath.js";

const topicsQuestions = {
  mecanica: ["cinematica", "dinamica", "energiaytrabajo"],
  electromagnetismo: ["cargaelectrica", "leydecoulomb", "potencialelectrico", "leydeohm"],
  termodinamica: ["conceptosfundamentales", "primeraley", "segundaley", "terceraley"],
  aplicaciones: ["medicina", "tecnologia"],
};

// Baraja las opciones de una pregunta (Fisher-Yates) y recalcula
// correctIndex para que apunte a la opción correcta en su nueva posición.
// Mismo criterio que InMemoryQuizRepository: la correcta no debe estar
// siempre en la primera posición. No muta las opciones originales.
function shuffleOptions(options, correctIndex) {
  const indices = options.map((_, index) => index);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return {
    options: indices.map((index) => options[index]),
    correctIndex: indices.indexOf(correctIndex),
  };
}

function getQuestionsForTopic(topic) {
  const lessonIds = topicsQuestions[topic] || [];
  // Una pregunta por lección, recorriendo las lecciones del tema en
  // orden y repitiendo el ciclo hasta juntar 3 preguntas reales.
  const byLesson = lessonIds.map((lessonId) => {
    const lesson = lessonsById[lessonId];
    return lesson && lesson.quiz && lesson.quiz.questions ? lesson.quiz.questions : [];
  });
  const questions = [];
  let index = 0;
  while (questions.length < 3) {
    let added = false;
    for (const list of byLesson) {
      if (questions.length >= 3) break;
      const q = list[index];
      if (q) {
        const shuffled = shuffleOptions(q.options, q.correctIndex);
        questions.push({
          id: q.id,
          question: q.question,
          options: shuffled.options,
          correctIndex: shuffled.correctIndex,
          explanation: q.explanation,
          topic,
        });
        added = true;
      }
    }
    if (!added) break;
    index += 1;
  }
  return questions;
}

export function usePreTest() {
  const { learningPath } = useLearningPath();
  const { completedLessonIds } = useProgress();
  const location = useLocation();

  const topicFromPath = () => {
    const path = location.pathname;
    if (path.includes("/Cinematica")) return "mecanica";
    if (path.includes("/Dinamica")) return "mecanica";
    if (path.includes("/EnergiayTrabajo")) return "mecanica";
    if (path.includes("/CargaElectrica")) return "electromagnetismo";
    if (path.includes("/LeydeCoulomb")) return "electromagnetismo";
    if (path.includes("/LeyDeOhm")) return "electromagnetismo";
    if (path.includes("/PotencialElectrico")) return "electromagnetismo";
    if (path.includes("/ConceptoFundamentales")) return "termodinamica";
    if (path.includes("/PrimeraLeyDeLaTermodinamica")) return "termodinamica";
    if (path.includes("/SegundaLeyDeLaTermodinamica")) return "termodinamica";
    if (path.includes("/TerceraLeyDeLaTermodinamica")) return "termodinamica";
    if (path.includes("/AplicacionMed")) return "aplicaciones";
    if (path.includes("/AplicacionTec")) return "aplicaciones";
    return null;
  };

  const hasCompletedPreTest = (topic) => {
    const key = `fisic-web:pretest-${topic}`;
    try {
      return JSON.parse(localStorage.getItem(key) || "false") === true;
    } catch (_error) {
      return false;
    }
  };

  const markPreTestCompleted = (topic) => {
    const key = `fisic-web:pretest-${topic}`;
    try {
      localStorage.setItem(key, JSON.stringify(true));
    } catch (_error) {
      return;
    }
  };

  const topic = topicFromPath();
  const hasTopic = topic !== null;
  const preTestCompleted = hasTopic ? hasCompletedPreTest(topic) : false;

  // Memoizado por tema: sin esto, las opciones se re-barajarían en cada
  // render y la opción elegida por el usuario apuntaría a otra respuesta.
  const questions = useMemo(
    () => (hasTopic ? getQuestionsForTopic(topic) : []),
    [hasTopic, topic],
  );

  const handleSubmit = () => {
    if (topic) markPreTestCompleted(topic);
  };

  const handleSkip = () => {
    if (topic) markPreTestCompleted(topic);
  };

  return {
    topic,
    hasTopic,
    preTestCompleted,
    questions,
    handleSubmit,
    handleSkip,
    progress: learningPath ? learningPath.getProgress({ completedLessonIds }) : null,
  };
}

export default usePreTest;
