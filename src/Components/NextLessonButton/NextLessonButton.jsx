import { useLearningPath } from "../../presentation/hooks/useLearningPath.js";
import { lessonsById } from "../../domain/quiz/lessons/index.js";
import { useNavigate } from "react-router-dom";

export function NextLessonButton({ lessonId }) {
  const { learningPath } = useLearningPath();
  const navigate = useNavigate();

  if (!learningPath) {
    return null;
  }

  const nextLessonId = learningPath.getNextLessonId(lessonId);

  if (!nextLessonId) {
    return (
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => navigate("/examen-final")}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
        >
          Ir al examen final
        </button>
      </div>
    );
  }

  const nextLesson = lessonsById[nextLessonId];

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => navigate(nextLesson.path)}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
      >
        Siguiente lección: {nextLesson.title}
      </button>
    </div>
  );
}

export default NextLessonButton;
