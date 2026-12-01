import { useCallback, useEffect, useState } from "react";
import { container } from "../../composition/container.js";

export function useHistory(calculatorId) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await container.getCalculationHistory.execute(calculatorId);
      setHistory(data);
    } finally {
      setLoading(false);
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
