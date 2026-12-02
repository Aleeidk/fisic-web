import { useCallback, useEffect, useRef, useState } from "react";
import { container } from "../../composition/container.js";
import { useAuth } from "../../Context/AuthContext.jsx";

export function useProfile() {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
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
    if (!currentUser) {
      if (mountedRef.current && requestId === requestRef.current) setProfile(null);
      return;
    }

    setLoading(true);
    try {
      const data = await container.getUserProfile.execute(currentUser.uid);
      if (mountedRef.current && requestId === requestRef.current) {
        setProfile(
          data || {
            uid: currentUser.uid,
            email: currentUser.email || "",
            displayName: currentUser.displayName || "",
          }
        );
        setError(null);
      }
    } catch (err) {
      if (mountedRef.current && requestId === requestRef.current) setError(err);
    } finally {
      if (mountedRef.current && requestId === requestRef.current) setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const updateDisplayName = useCallback(
    async (displayName) => {
      if (!currentUser) {
        return { ok: false, error: new Error("No hay una sesión activa.") };
      }

      setSaving(true);
      try {
        await container.authService.updateDisplayName(displayName);
        await container.updateUserProfile.execute({
          uid: currentUser.uid,
          email: currentUser.email || "",
          displayName,
        });
        await refresh();
        setError(null);
        return { ok: true };
      } catch (err) {
        setError(err);
        return { ok: false, error: err };
      } finally {
        setSaving(false);
      }
    },
    [currentUser, refresh]
  );

  return { profile, loading, saving, error, updateDisplayName, refresh };
}

export default useProfile;
