import { useCallback, useEffect, useRef, useState } from "react";
import { container } from "../../composition/container.js";

export function useHistory(calculatorId) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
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
      const data = await container.getCalculationHistory.execute(calculatorId);
      if (mountedRef.current && requestId === requestRef.current) setHistory(data);
    } finally {
      if (mountedRef.current && requestId === requestRef.current) setLoading(false);
    }
  }, [calculatorId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const record = useCallback(
    async ({ label, result }) => {
      await container.recordCalculation.execute({ calculatorId, label, result });
      await refresh();
    },
    [calculatorId, refresh]
  );

  const clear = useCallback(async () => {
    await container.clearCalculationHistory.execute(calculatorId);
    await refresh();
  }, [calculatorId, refresh]);

  return { history, loading, record, clear, refresh };
}

export default useHistory;
