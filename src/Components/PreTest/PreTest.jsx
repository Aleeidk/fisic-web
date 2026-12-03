import { useState } from "react";
import { Card, Typography, Button } from "@material-tailwind/react";
import { usePreTest } from "../../application/preTest/usePreTest.js";

const topicNames = {
  mecanica: "Mecánica",
  electromagnetismo: "Electromagnetismo",
  termodinamica: "Termodinámica",
  aplicaciones: "Aplicaciones",
};

export function PreTest() {
  const { topic, hasTopic, preTestCompleted, preTestResult, questions, handleSubmit, handleSkip } =
    usePreTest();
  const [selected, setSelected] = useState({});
  const [done, setDone] = useState(false);
  const [resultDismissed, setResultDismissed] = useState(false);

  if (!hasTopic) {
    return null;
  }

  if (done && preTestResult && !resultDismissed) {
    return (
      <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-8">
        <Typography variant="h3" color="blue-gray" className="mb-6">
          Pre-test: {topicNames[topic] || topic}
        </Typography>
        <Typography color="gray" className="text-base mb-4">
          Obtuviste {preTestResult.score} de {preTestResult.total} correctas.
        </Typography>
        <Button
          onClick={() => setResultDismissed(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out w-full mt-4"
        >
          Continuar con la lección
        </Button>
      </Card>
    );
  }

  if (preTestCompleted || done) {
    return null;
  }

  const handleAnswer = (questionId, optionIndex) => {
    setSelected((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const allAnswered = questions.length > 0 && questions.every((q) => selected[q.id] !== undefined);

  const onSubmit = () => {
    const score = questions.reduce(
      (count, question) => count + (selected[question.id] === question.correctIndex ? 1 : 0),
      0
    );
    handleSubmit({ answers: selected, score, total: questions.length });
    setDone(true);
  };

  const onSkip = () => {
    handleSkip();
    setDone(true);
  };

  return (
    <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-8">
      <Typography variant="h3" color="blue-gray" className="mb-6">
        Pre-test: {topicNames[topic] || topic}
      </Typography>
      <Typography color="gray" className="text-base mb-4">
        Responde {questions.length} preguntas sobre lo que vas a aprender en este tema. Puedes
        saltar.
      </Typography>
      {questions.map((question) => {
        const selectedOption = selected[question.id];
        const isAnswered = selectedOption !== undefined;
        const isCorrect = isAnswered && selectedOption === question.correctIndex;
        return (
          <div key={question.id} className="mb-8">
            <Typography variant="h5" color="blue-gray" className="mb-4">
              {question.question}
            </Typography>
            <div className="flex flex-col gap-2">
              {question.options.map((option, optionIndex) => {
                let className =
                  "w-full text-left bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105";
                if (isAnswered) {
                  if (optionIndex === question.correctIndex) {
                    className =
                      "w-full text-left bg-green-700 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out";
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
                    onClick={() => handleAnswer(question.id, optionIndex)}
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
                  {isCorrect ? "¡Correcto! " : "Incorrecto. "}{question.explanation}
                </Typography>
              </div>
            ) : null}
          </div>
        );
      })}
      <Button
        onClick={onSubmit}
        disabled={!allAnswered}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out w-full mt-4"
      >
        Terminar pre-test
      </Button>
      <Button
        onClick={onSkip}
        className="bg-gray-200 hover:bg-gray-300 text-slate-800 font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out w-full mt-4"
      >
        Saltar pre-test
      </Button>
    </Card>
  );
}

export default PreTest;
