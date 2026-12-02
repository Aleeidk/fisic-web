import { useEffect, useState } from "react";
import { container } from "../../composition/container.js";

export function useLearningPath() {
  const [learningPath, setLearningPath] = useState(null);

  useEffect(() => {
    setLearningPath(container.getLearningPath.execute());
  }, []);

  const reload = () => setLearningPath(container.getLearningPath.execute());

  return { learningPath, reload };
}

export default useLearningPath;