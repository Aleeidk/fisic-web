import { Link, useNavigate } from 'react-router-dom';
import { Card, Typography } from "@material-tailwind/react";
import { useProgress } from "../presentation/hooks/useProgress";
import { useLearningPath } from "../presentation/hooks/useLearningPath";
import { useBadges } from "../presentation/hooks/useBadges.js";
import { lessonsById } from "../domain/quiz/lessons/index.js";
import logo from "../assets/logo.png";

const _topics = [
  { title: "Cinemática", to: "/Cinematica" },
  { title: "Dinámica", to: "/Dinamica" },
  { title: "Trabajo y Energía", to: "/EnergiayTrabajo" },
  { title: "Conceptos Fundamentales", to: "/ConceptoFundamentales" },
  { title: "Carga Eléctrica", to: "/CargaElectrica" },
  { title: "Ley de Coulomb", to: "/LeydeCoulomb" },
  { title: "Ley de Ohm", to: "/LeyDeOhm" },
  { title: "Potencial Eléctrico", to: "/PotencialElectrico" },
];

const _calculators = [
  { title: "Calculadora Mecánica", to: "/CalculadoraMecanica" },
  { title: "Calculadora Electromagnetismo", to: "/CalculadoraElectromagnetismo" },
  { title: "Calculadora Termodinámica", to: "/CalculadoraTermodinamica" },
  { title: "Calculadora Principal", to: "/CalculadoraPrincipal" },
];

export function Home() {
  const navigate = useNavigate();
  const { lastVisitedLessonId, completedLessonIds } = useProgress();
  const { badges } = useBadges();
  const { learningPath } = useLearningPath();
  const progress = learningPath
    ? learningPath.getProgress({ completedLessonIds })
    : { completed: 0, total: 13, percentage: 0 };
  const lastLesson = lastVisitedLessonId ? lessonsById[lastVisitedLessonId] : null;

const badgesSections = Object.entries(badges).map(([topic, badge]) => (
    <div key={topic} className="mb-6 p-4 rounded-lg bg-green-100 border border-green-400">
      <h3 className="font-semibold text-green-800 mb-2">
        ¡Insignia desbloqueada! {badge.name}
      </h3>
      <p className="text-sm text-green-700">
        Fecha: {new Date(badge.date).toLocaleDateString()}
      </p>
    </div>
  ));

  return (
    <>
      <section className="w-full min-h-[calc(100vh-4.5rem)] flex flex-col justify-center items-center gap-y-10 px-4 py-16">
        <img
          className='w-48 h-auto animate-pop'
          src={logo}
          alt="Logotipo de Fisic Web"
        />
        <h1 className="text-center text-4xl sm:text-6xl font-bold mb-4 text-slate-800 animate-pop">
          Fisic Web
        </h1>
        <p className='max-w-full break-words text-center font-bold text-lg sm:text-2xl text-gray-800 animate-flash'>
          Descubre la física de manera accesible y efectiva: tu viaje simplificado comienza aquí.
        </p>
        <div className="mb-4 text-center">
          <Typography color="blue-gray" className="text-sm mb-1">
            Ruta de Física
          </Typography>
          <Typography color="gray" className="text-lg font-medium">
            {progress.completed}/{progress.total} lecciones
          </Typography>
        </div>
        <Link
          to="/Aprendizaje"
          className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded transition-colors duration-300 ease-in-out"
        >
          Aprende Física
        </Link>
      </section>

      {Object.keys(badges).length > 0 && (
        <section className="w-full max-w-3xl mx-auto px-4 pb-12">
          <h2 className="mb-6 text-center text-2xl sm:text-3xl font-bold text-slate-800">
            Insignias desbloqueadas
          </h2>
          {badgesSections}
        </section>
      )}

      {lastLesson ? (
        <section className="w-full max-w-6xl mx-auto px-4 pb-16">
          <h2 className="mb-6 text-center text-2xl sm:text-3xl font-bold text-slate-800">
            Continúa donde ibas
          </h2>
          <Card className="mx-auto max-w-2xl overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
            <Typography variant="h5" color="blue-gray" className="mb-2">
              {lastLesson.title}
            </Typography>
            <Typography color="gray" className="font-normal text-justify mb-6">
              Tema: {lastLesson.topic}
            </Typography>
            <button
              onClick={() => navigate(lastLesson.path)}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
            >
              Retomar lección
            </button>
          </Card>
        </section>
      ) : null}
    </>
  );
}