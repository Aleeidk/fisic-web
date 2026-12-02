import { useEffect, useState } from "react";
import { useProgress } from "./useProgress";

const topicLessons = {
  mecanica: ["cinematica", "dinamica", "energiaytrabajo"],
  electromagnetismo: ["cargaelectrica", "leydecoulomb", "potencialelectrico", "leydeohm"],
  termodinamica: ["conceptosfundamentales", "primeraley", "segundaley", "terceraley"],
  aplicaciones: ["medicina", "tecnologia"],
};

const topicNames = {
  mecanica: "Mecánica",
  electromagnetismo: "Electromagnetismo",
  termodinamica: "Termodinámica",
  aplicaciones: "Aplicaciones",
};

export function useBadges() {
  const { completedLessonIds } = useProgress();
  const [badges, setBadges] = useState({});

  useEffect(() => {
    const earned = {};

    for (const [topic, lessonIds] of Object.entries(topicLessons)) {
      const allCompleted = lessonIds.every((lessonId) => completedLessonIds.includes(lessonId));
      if (!allCompleted) continue;

      const badgeKey = `badge-${topic}`;
      let badgeDate;
      try {
        badgeDate = localStorage.getItem(badgeKey);
        if (!badgeDate) {
          badgeDate = new Date().toISOString();
          localStorage.setItem(badgeKey, badgeDate);
        }
      } catch (_error) {
        badgeDate = new Date().toISOString();
      }
      earned[topic] = {
        name: topicNames[topic],
        date: badgeDate,
      };
    }

    // Solo actualizar el estado si las insignias realmente cambiaron:
    // sin esta guarda, el efecto se re-dispara en cada render y React
    // llega a "Maximum update depth exceeded".
    setBadges((prev) => {
      const prevKeys = Object.keys(prev);
      const nextKeys = Object.keys(earned);
      const same =
        prevKeys.length === nextKeys.length &&
        nextKeys.every((key) => prev[key] && prev[key].date === earned[key].date);
      return same ? prev : earned;
    });
  }, [completedLessonIds]);

  return { badges };
}
