import { useCallback, useEffect, useState } from "react";
import { container } from "../../composition/container.js";

export function useComments() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await container.getComments.execute();
      setComments(data);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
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
