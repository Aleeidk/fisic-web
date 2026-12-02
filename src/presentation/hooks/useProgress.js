import { useCallback, useEffect, useMemo, useState } from "react";
import { container } from "../../composition/container.js";
import { useAuth } from "../../Context/AuthContext.jsx";
import { GetUserProgress } from "../../application/lesson/GetUserProgress.js";
import { MarkLessonComplete } from "../../application/lesson/MarkLessonComplete.js";
import { RecordLessonVisit } from "../../application/lesson/RecordLessonVisit.js";

export function useProgress() {
  const { currentUser } = useAuth();
  const [progress, setProgress] = useState(null);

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
    try {
      const data = await getUserProgress.execute();
      setProgress(data);
    } catch (_error) {
      setProgress({ progress: [], completedLessonIds: [], lastVisitedLessonId: null });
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
    completedLessonIds: progress ? progress.completedLessonIds : [],
    lastVisitedLessonId: progress ? progress.lastVisitedLessonId : null,
    markComplete,
    recordVisit,
    refresh,
  };
}

export default useProgress;
