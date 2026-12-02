import { useCallback, useEffect, useState } from "react";
import { container } from "../../composition/container.js";

export function useQuiz(lessonId) {
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadQuiz = useCallback(async () => {
    if (!lessonId) {
      setQuiz(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const data = await container.getQuizForLesson.execute(lessonId);
      setQuiz(data);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [lessonId]);

  useEffect(() => {
    loadQuiz();
  }, [loadQuiz]);

  return { quiz, loading, error, reload: loadQuiz };
}

export default useQuiz;
