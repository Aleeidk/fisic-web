import { useCallback, useEffect, useRef, useState } from "react";
import { container } from "../../composition/container.js";

export function useComments() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const requestRef = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const refresh = useCallback(async () => {
    const requestId = ++requestRef.current;
    setLoading(true);
    try {
      const data = await container.getComments.execute();
      if (mountedRef.current && requestId === requestRef.current) {
        setComments(data);
        setError(null);
      }
    } catch (err) {
      if (mountedRef.current && requestId === requestRef.current) setError(err);
    } finally {
      if (mountedRef.current && requestId === requestRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addComment = useCallback(
    async ({ authorName, avatarUrl, text }) => {
      setSubmitting(true);
      try {
        await container.submitComment.execute({ authorName, avatarUrl, text });
        await refresh();
        setError(null);
        return { ok: true };
      } catch (err) {
        setError(err);
        return { ok: false, error: err };
      } finally {
        setSubmitting(false);
      }
    },
    [refresh]
  );

  return { comments, loading, error, submitting, addComment, refresh };
}

export default useComments;
