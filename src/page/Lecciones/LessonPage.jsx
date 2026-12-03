import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LessonVideo } from "../../Components/LessonVideo.jsx";
import { CardLearning1 } from "../../Components/CardsLearning/CardLearning1";
import { CardLearning2 } from "../../Components/CardsLearning/CardLearning2";
import { CardLearning3 } from "../../Components/CardsLearning/CardLearning3";
import { CardLearning4 } from "../../Components/CardsLearning/CardLearning4";
import { CardLearning8 } from "../../Components/CardsLearning/CardLearning8";
import { CardLearningLeyCoulomb } from "../../Components/CardsLearning/CardLearningLeyCoulomb";
import { CardLearningLeyOhm } from "../../Components/CardsLearning/CardLearningLeyOhm";
import { CardLearningPotencialElectrico } from "../../Components/CardsLearning/CardLearningPotencialElectrico";
import { CardLearningPrimeraLey } from "../../Components/CardsLearning/CardLearningPrimeraLey";
import { CardLearningSegundaLey } from "../../Components/CardsLearning/CardLearningSegundaLey";
import { CardLearningTerceraLey } from "../../Components/CardsLearning/CardLearningTerceraLey";
import { CardFisicaMedicina } from "../../Components/CardsLearning/CardFisicaMedicina";
import { CardFisicaTecnologia } from "../../Components/CardsLearning/CardFisicaTecnologia";
import { Sidebar } from "../../sections/Sidebar";
import { Quiz } from "../../Components/Quiz/Quiz.jsx";
import { PreTest } from "../../Components/PreTest/PreTest.jsx";
import { NextLessonButton } from "../../Components/NextLessonButton/NextLessonButton.jsx";
import { lessonsById } from "../../domain/quiz/lessons/index.js";

// Configuración por lección: lo único que cambiaba entre las 13 páginas
// (antes, 13 archivos de 70 líneas casi idénticos). El título viene de
// lessonsById, única fuente de datos de las lecciones; aquí solo viven el
// fileId del vídeo de Drive, la tarjeta de "Conocer más" y la ruta de la
// calculadora de su tema.
const LESSON_CONFIG = {
  cinematica: {
    fileId: "1b15cqwQ9uLnXEvHPaNhzDeH4ny2ew-6c",
    Card: CardLearning1,
    calculatorRoute: "/CalculadoraMecanica",
  },
  dinamica: {
    fileId: "17ugS3H7jHc6QNomQQbIuM54aSJIEFo9y",
    Card: CardLearning2,
    calculatorRoute: "/CalculadoraMecanica",
  },
  energiaytrabajo: {
    fileId: "1qgot6KSOqjt4NEmXSnm1dL_QyOZjzau1",
    Card: CardLearning3,
    calculatorRoute: "/CalculadoraMecanica",
  },
  cargaelectrica: {
    fileId: "1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s",
    Card: CardLearning8,
    calculatorRoute: "/CalculadoraElectromagnetismo",
  },
  leydecoulomb: {
    fileId: "1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s",
    Card: CardLearningLeyCoulomb,
    calculatorRoute: "/CalculadoraElectromagnetismo",
  },
  potencialelectrico: {
    fileId: "1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s",
    Card: CardLearningPotencialElectrico,
    calculatorRoute: "/CalculadoraElectromagnetismo",
  },
  leydeohm: {
    fileId: "1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s",
    Card: CardLearningLeyOhm,
    calculatorRoute: "/CalculadoraElectromagnetismo",
  },
  conceptosfundamentales: {
    fileId: "1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s",
    Card: CardLearning4,
    calculatorRoute: "/CalculadoraTermodinamica",
  },
  primeraley: {
    fileId: "1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s",
    Card: CardLearningPrimeraLey,
    calculatorRoute: "/CalculadoraTermodinamica",
  },
  segundaley: {
    fileId: "1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s",
    Card: CardLearningSegundaLey,
    calculatorRoute: "/CalculadoraTermodinamica",
  },
  terceraley: {
    fileId: "1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s",
    Card: CardLearningTerceraLey,
    calculatorRoute: "/CalculadoraTermodinamica",
  },
  medicina: {
    fileId: "1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s",
    Card: CardFisicaMedicina,
    calculatorRoute: "/",
  },
  tecnologia: {
    fileId: "1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s",
    Card: CardFisicaTecnologia,
    calculatorRoute: "/",
  },
};

export function LessonPage({ lessonId }) {
  const [showText, setShowText] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const config = LESSON_CONFIG[lessonId];
  const lesson = lessonsById[lessonId];
  const title = lesson?.title ?? "";

  const handleLearnMoreClick = () => {
    setShowText(!showText); // Toggle the state
  };

  const handleCalculatorClick = () => {
    navigate(config?.calculatorRoute ?? "/"); // Redirige a la página de la calculadora
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (!config || !lesson) {
    return null;
  }

  const { Card } = config;

  return (
    <div className="flex flex-col md:flex-row py-5 px-2 md:px-4">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div className={`flex flex-col justify-center h-max w-full transition-[margin] duration-300 ease-in-out`}>
        <div className="mx-auto max-w-screen-xl w-full px-2 md:px-4">
          <div className="flex justify-between mt-4">
            <button
              aria-label="Abrir menú"
              aria-expanded={sidebarOpen}
              onClick={toggleSidebar}
              className="md:hidden bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out"
            >
              &#9776;
            </button>
          </div>
          <h1 className="mb-4 text-2xl sm:text-3xl font-bold text-slate-800">{title}</h1>
          <LessonVideo fileId={config.fileId} lessonId={lessonId} />
          <PreTest />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              onClick={handleLearnMoreClick}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
            >
              {showText ? "Ocultar" : "Conocer más"} {/* Change button text based on state */}
            </button>
            <button
              onClick={handleCalculatorClick}
              className="bg-green-700 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
            >
              Calculadora
            </button>
          </div>
          {showText && (
            <div className="mt-4 bg-white p-6 rounded-lg shadow-lg">
              <Card />
            </div>
          )}
          <Quiz lessonId={lessonId} title={title} />
          <NextLessonButton lessonId={lessonId} />
        </div>
      </div>
    </div>
  );
}

export default LessonPage;
