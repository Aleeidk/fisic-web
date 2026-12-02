import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { container } from "../../composition/container.js";
import { useAuth } from "../../Context/AuthContext.jsx";
import { GetUserProgress } from "../../application/lesson/GetUserProgress.js";
import { MarkLessonComplete } from "../../application/lesson/MarkLessonComplete.js";
import { RecordLessonVisit } from "../../application/lesson/RecordLessonVisit.js";

// Listas vacías estables: si cada render devolviera un [] nuevo, los
// efectos que dependen de completedLessonIds se re-dispararían sin fin
// ("Maximum update depth exceeded").
const EMPTY_COMPLETED_IDS = [];
const EMPTY_PROGRESS_DATA = {
  progress: [],
  completedLessonIds: EMPTY_COMPLETED_IDS,
  lastVisitedLessonId: null,
};

export function useProgress() {
  const { currentUser } = useAuth();
  const [progress, setProgress] = useState(null);
  const requestRef = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const lessonProgressRepository = currentUser
    ? container.firestoreLessonProgressRepository
    : container.localStorageLessonProgressRepository;

  const getUserProgress = useMemo(
    () => new GetUserProgress({ lessonProgressRepository }),
    [lessonProgressRepository]
  );
  const markLessonComplete = useMemo(
    () => new MarkLessonComplete({ lessonProgressRepository }),
    [lessonProgressRepository]
  );
  const recordLessonVisit = useMemo(
    () => new RecordLessonVisit({ lessonProgressRepository }),
    [lessonProgressRepository]
  );

  const refresh = useCallback(async () => {
    const requestId = ++requestRef.current;
    try {
      const data = await getUserProgress.execute();
      if (mountedRef.current && requestId === requestRef.current) setProgress(data);
    } catch (_error) {
      if (mountedRef.current && requestId === requestRef.current) setProgress(EMPTY_PROGRESS_DATA);
    }
  }, [getUserProgress]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const markComplete = useCallback(
    async (lessonId) => {
      await markLessonComplete.execute({ lessonId });
      await refresh();
    },
    [markLessonComplete, refresh]
  );

  const recordVisit = useCallback(
    async (lessonId) => {
      await recordLessonVisit.execute({ lessonId });
      await refresh();
    },
    [recordLessonVisit, refresh]
  );

  return {
    progress,
    completedLessonIds: progress ? progress.completedLessonIds : EMPTY_COMPLETED_IDS,
    lastVisitedLessonId: progress ? progress.lastVisitedLessonId : null,
    markComplete,
    recordVisit,
    refresh,
  };
}

export default useProgress;
