import { useCallback, useEffect, useRef, useState } from "react";
import { container } from "../../composition/container.js";

export function useQuiz(lessonId) {
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestRef = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const loadQuiz = useCallback(async () => {
    const requestId = ++requestRef.current;
    if (!lessonId) {
      if (mountedRef.current && requestId === requestRef.current) {
        setQuiz(null);
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    try {
      const data = await container.getQuizForLesson.execute(lessonId);
      if (mountedRef.current && requestId === requestRef.current) {
        setQuiz(data);
        setError(null);
      }
    } catch (err) {
      if (mountedRef.current && requestId === requestRef.current) setError(err);
    } finally {
      if (mountedRef.current && requestId === requestRef.current) setLoading(false);
    }
  }, [lessonId]);

  useEffect(() => {
    loadQuiz();
  }, [loadQuiz]);

  return { quiz, loading, error, reload: loadQuiz };
}

export default useQuiz;
