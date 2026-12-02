import { Link, useNavigate } from 'react-router-dom';
import { Card, Typography } from "@material-tailwind/react";
import { useProgress } from "../presentation/hooks/useProgress";
import { lessonsById } from "../domain/quiz/lessons/index.js";
import logo from "../assets/logo.png";

const topics = [
  { title: "Cinemática", to: "/Cinematica" },
  { title: "Dinámica", to: "/Dinamica" },
  { title: "Trabajo y Energía", to: "/EnergiayTrabajo" },
  { title: "Conceptos Fundamentales", to: "/ConceptoFundamentales" },
  { title: "Carga Eléctrica", to: "/CargaElectrica" },
  { title: "Ley de Coulomb", to: "/LeydeCoulomb" },
  { title: "Ley de Ohm", to: "/LeyDeOhm" },
  { title: "Potencial Eléctrico", to: "/PotencialElectrico" },
];

const calculators = [
  { title: "Calculadora Mecánica", to: "/CalculadoraMecanica" },
  { title: "Calculadora Electromagnetismo", to: "/CalculadoraElectromagnetismo" },
  { title: "Calculadora Termodinámica", to: "/CalculadoraTermodinamica" },
  { title: "Calculadora Principal", to: "/CalculadoraPrincipal" },
];

export function Home() {
  const navigate = useNavigate();
  const { lastVisitedLessonId } = useProgress();
  const lastLesson = lastVisitedLessonId ? lessonsById[lastVisitedLessonId] : null;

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
        <Link
          to="/Aprendizaje"
          className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded transition-colors duration-300"
        >
          Aprende Física
        </Link>
      </section>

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

      <section className="w-full max-w-6xl mx-auto px-4 pb-16">
        <h2 className="mb-6 text-center text-2xl sm:text-3xl font-bold text-slate-800">
          Educación
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => (
            <Link
              key={topic.to}
              to={topic.to}
              className="group flex min-h-[5rem] items-center justify-center rounded-xl border border-gray-200 bg-white p-5 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="font-semibold text-slate-800 transition-colors group-hover:text-blue-700">
                {topic.title}
              </span>
            </Link>
          ))}
        </div>

        <h2 className="mb-6 mt-12 text-center text-2xl sm:text-3xl font-bold text-slate-800">
          Calculadoras
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {calculators.map((calculator) => (
            <Link
              key={calculator.to}
              to={calculator.to}
              className="group flex min-h-[5rem] items-center justify-center rounded-xl border border-gray-200 bg-white p-5 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="font-semibold text-slate-800 transition-colors group-hover:text-blue-700">
                {calculator.title}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
