import { useEffect, useMemo, useState } from "react";
import { Card, Typography, Button } from "@material-tailwind/react";
import { Link } from "react-router-dom";
import { useLearningPath } from "../../presentation/hooks/useLearningPath.js";
import { useAuth } from "../../Context/AuthContext.jsx";
import { container } from "../../composition/container.js";
import { StartFinalExam } from "../../application/finalExam/StartFinalExam.js";
import { SubmitFinalExam } from "../../application/finalExam/SubmitFinalExam.js";

export function FinalExam() {
  const { learningPath } = useLearningPath();
  const { currentUser } = useAuth();
  const [exam, setExam] = useState(null);
  const [attempt, setAttempt] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState([]);
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const examRepository = currentUser
    ? container.firestoreExamRepository
    : container.localStorageExamRepository;

  const startFinalExam = useMemo(
    () => new StartFinalExam({ examRepository, quizRepository: container.quizRepository }),
    [examRepository],
  );
  const submitFinalExam = useMemo(() => new SubmitFinalExam(), []);

  const startAttempt = async () => {
    setLoading(true);
    setError(null);
    try {
      const { exam: startedExam, attempt: startedAttempt } = await startFinalExam.execute({
        lessonId: null,
        userId: currentUser ? currentUser.uid : null,
        isAnonymous: !currentUser,
      });
      setExam(startedExam);
      setAttempt(startedAttempt);
    } catch (err) {
      setError(err.message || "No se pudo iniciar el examen.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      setLoading(true);
      setError(null);
      try {
        const { exam: startedExam, attempt: startedAttempt } = await startFinalExam.execute({
          lessonId: null,
          userId: currentUser ? currentUser.uid : null,
          isAnonymous: !currentUser,
        });
        if (cancelled) return;
        setExam(startedExam);
        setAttempt(startedAttempt);
      } catch (err) {
        if (cancelled) return;
        setError(err.message || "No se pudo iniciar el examen.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startFinalExam]);

  const handleAnswer = (questionId, optionIndex) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const allAnswered =
    exam && exam.questions.length > 0 && exam.questions.every((q) => userAnswers[q.id] !== undefined);

  const handleSubmit = async () => {
    if (!attempt || !exam) return;
    try {
      const {
        attempt: gradedAttempt,
        results: gradedResults,
        grade,
      } = submitFinalExam.execute({
        attempt: { ...attempt, exam },
        userAnswers,
      });

      try {
        await examRepository.saveAttempt(gradedAttempt);
      } catch (_saveError) {
        // El resultado se muestra aunque no se haya podido guardar
      }

      setAttempt(gradedAttempt);
      setResults(gradedResults);
      setShowResults(true);

      if (grade.passed) {
        const cert = container.generateCertificate.execute({
          attempt: gradedAttempt,
          userName: currentUser ? currentUser.displayName || currentUser.email : "Usuario",
          uid: currentUser ? currentUser.uid : null,
        });
        try {
          await container.certificateRepository.save(cert);
        } catch (_certError) {
          // El certificado se muestra aunque no se haya podido guardar
        }
        setCertificate(cert);
      }
    } catch (err) {
      setError(err.message || "No se pudo enviar el examen.");
    }
  };

  const handleRetry = async () => {
    setShowResults(false);
    setResults([]);
    setCertificate(null);
    setUserAnswers({});
    await startAttempt();
  };

  if (loading || !learningPath || !exam || !attempt) {
    return (
      <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-8">
        <Typography variant="h3" color="blue-gray" className="mb-6">
          Examen final
        </Typography>
        <Typography color="gray" className="text-base mb-4">
          Cargando examen final...
        </Typography>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-8">
        <Typography variant="h3" color="blue-gray" className="mb-6">
          Examen final
        </Typography>
        <Typography color="gray" className="text-base mb-4">
          {error}
        </Typography>
        <Button
          onClick={handleRetry}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out w-full"
        >
          Intentar de nuevo
        </Button>
      </Card>
    );
  }

  if (showResults) {
    const { score, passed, required } = attempt.grade;
    return (
      <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-8">
        <Typography variant="h3" color="blue-gray" className="mb-6">
          Resultado del examen final
        </Typography>
        <div className="mb-6">
          <Typography color="blue-gray" className="text-3xl font-bold">
            {passed ? "¡Felicidades!" : "Sigue intentando"}
          </Typography>
          <Typography color="gray" className="text-lg mb-2">
            {exam.numQuestions} preguntas - {score} correctas
          </Typography>
          <Typography color="gray" className="text-lg mb-2">
            Necesitabas {required} para aprobar (70%)
          </Typography>
        </div>
        {results.map((result) => (
          <div key={result.questionId} className="mb-6 bg-gray-100 p-4 rounded-lg">
            <Typography color="blue-gray" className="font-normal mb-2">
              {result.question}
            </Typography>
            <Typography color="gray" className="font-normal text-justify">
              {result.isCorrect ? "¡Correcto! " : "Incorrecto. "}
              {result.explanation}
            </Typography>
          </div>
        ))}
        {passed ? (
          <div>
            <Typography color="green-500" className="text-2xl font-bold mb-4">
              ¡Aprobaste el examen final!
            </Typography>
            {certificate ? (
              <div className="mb-6">
                <Typography color="gray" className="text-base mb-2">
                  Código de tu certificado: {certificate.code}
                </Typography>
                <Link
                  to={`/certificado/${certificate.code}`}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out inline-block"
                >
                  Ver certificado
                </Link>
              </div>
            ) : null}
          </div>
        ) : (
          <div>
            <Typography color="red-500" className="text-2xl font-bold mb-4">
              No lograste el puntaje necesario
            </Typography>
            {attempt.canRetry ? (
              <Button
                onClick={handleRetry}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out w-full"
              >
                Reintentar examen
              </Button>
            ) : (
              <Typography color="gray" className="text-base mb-4">
                Espera {attempt.getCooldownRemaining()} para reintentar (30 minutos entre intentos)
              </Typography>
            )}
          </div>
        )}
      </Card>
    );
  }

  return (
    <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-8">
      <Typography variant="h3" color="blue-gray" className="mb-6">
        Examen final
      </Typography>
      <Typography color="gray" className="text-base mb-4">
        Responde las {exam.numQuestions} preguntas basadas en el contenido de cada lección.
      </Typography>
      <Typography color="gray" className="text-base mb-4">
        Necesitas 70% ({exam.numRequiredToPass} de {exam.numQuestions}) para aprobar. Después de
        reprobar, podrás reintentar después de 30 minutos.
      </Typography>
      {exam.questions.map((question) => {
        const selectedOption = userAnswers[question.id];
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
                  "w-full text-left bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105";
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
        onClick={handleSubmit}
        disabled={!allAnswered}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105 w-full"
      >
        Enviar examen
      </Button>
      {!allAnswered ? (
        <Typography color="gray" className="text-sm mt-4 text-center">
          Responde todas las preguntas para enviar el examen.
        </Typography>
      ) : null}
    </Card>
  );
}

export default FinalExam;
