import { useEffect, useState } from "react";
import { Card, Typography } from "@material-tailwind/react";
import { useQuiz } from "../../presentation/hooks/useQuiz";
import { useProgress } from "../../presentation/hooks/useProgress";

export function Quiz({ lessonId, title }) {
  const { quiz, loading, error } = useQuiz(lessonId);
  const { markComplete } = useProgress();
  const [answers, setAnswers] = useState([]);
  const [completed, setCompleted] = useState(false);

  const questions = quiz ? quiz.questions : [];
  const answeredCount = questions.filter(
    (question, index) => answers[index] !== null && answers[index] !== undefined
  ).length;
  const isQuizComplete = questions.length > 0 && answeredCount === questions.length;

  useEffect(() => {
    setAnswers([]);
    setCompleted(false);
  }, [lessonId]);

  useEffect(() => {
    if (!isQuizComplete) {
      return;
    }

    setCompleted(true);
    markComplete(lessonId);
  }, [isQuizComplete, lessonId, markComplete]);

  const handleAnswer = (questionIndex, optionIndex) => {
    setAnswers((previousAnswers) => {
      const nextAnswers = [...previousAnswers];
      while (nextAnswers.length < questions.length) {
        nextAnswers.push(null);
      }
      nextAnswers[questionIndex] = optionIndex;
      return nextAnswers;
    });
  };

  const handleMarkComplete = () => {
    setCompleted(true);
    markComplete(lessonId);
  };

  return (
    <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
      <Typography variant="h3" color="blue-gray" className="mb-10">
        {title ? `Quiz de ${title}` : "Quiz de comprensión"}
      </Typography>
      {loading ? (
        <Typography color="gray" className="font-normal text-justify">
          Cargando el quiz...
        </Typography>
      ) : null}
      {error ? (
        <Typography color="gray" className="font-normal text-justify">
          No se pudo cargar el quiz de esta lección.
        </Typography>
      ) : null}
      {!loading && !error && questions.length > 0 ? (
        <div>
          {questions.map((question, questionIndex) => {
            const selectedOption = answers[questionIndex] ?? null;
            const isAnswered = selectedOption !== null;
            const isCorrect = isAnswered && selectedOption === question.correctIndex;

            return (
              <div key={question.id || questionIndex} className="mb-8">
                <Typography variant="h5" color="blue-gray" className="mb-4">
                  {question.question}
                </Typography>
                <div className="flex flex-col gap-2">
                  {question.options.map((option, optionIndex) => {
                    let className =
                      "w-full text-left bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out";

                    if (isAnswered) {
                      if (optionIndex === question.correctIndex) {
                        className =
                          "w-full text-left bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out";
                      } else if (optionIndex === selectedOption) {
                        className =
                          "w-full text-left bg-gray-200 hover:bg-gray-300 text-slate-800 font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out";
                      } else {
                        className =
                          "w-full text-left bg-gray-100 text-gray-600 font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out";
                      }
                    } else if (optionIndex === selectedOption) {
                      className =
                        "w-full text-left bg-blue-700 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out";
                    }

                    return (
                      <button
                        key={optionIndex}
                        type="button"
                        onClick={() => handleAnswer(questionIndex, optionIndex)}
                        className={className}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {isAnswered ? (
                  <div className="mt-4 bg-gray-100 p-4 rounded-lg">
                    <Typography color="gray" className="font-normal text-justify">
                      {isCorrect ? "¡Correcto! " : "Incorrecto. "}
                      {question.explanation}
                    </Typography>
                  </div>
                ) : null}
              </div>
            );
          })}
          {completed ? (
            <Typography color="blue-gray" className="font-normal text-justify">
              ¡Lección completada!
            </Typography>
          ) : null}
          <button
            type="button"
            onClick={handleMarkComplete}
            disabled={completed}
            className="bg-green-500 hover:bg-green-700 disabled:opacity-60 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
          >
            Marcar lección como completada
          </button>
        </div>
      ) : null}
    </Card>
  );
}

export default Quiz;
