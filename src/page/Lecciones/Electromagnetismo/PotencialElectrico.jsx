import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LessonVideo } from "../../../Components/LessonVideo.jsx";
import { CardLearningPotencialElectrico } from "../../../Components/CardsLearning/CardLearningPotencialElectrico";
import { Sidebar } from "../../../sections/Sidebar";
import { Quiz } from "../../../Components/Quiz/Quiz.jsx";
import { PreTest } from "../../../Components/PreTest/PreTest.jsx";
import { NextLessonButton } from "../../../Components/NextLessonButton/NextLessonButton.jsx";

export function PotencialElectrico() {
  const [showText, setShowText] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLearnMoreClick = () => {
    setShowText(!showText); // Toggle the state
  };

  const handleCalculatorClick = () => {
    navigate("/CalculadoraElectromagnetismo"); 
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex flex-col md:flex-row py-5 px-2 md:px-4">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div className={`flex flex-col justify-center h-max w-full ${sidebarOpen ? 'md:ml-64' : 'md:ml-16'} transition-[margin] duration-300 ease-in-out`}>
        <div className="mx-auto max-w-screen-xl w-full px-2 md:px-4">
          <div className="flex justify-between mt-4">
            <button
              aria-label="Abrir menú"
              aria-expanded={sidebarOpen}
              onClick={toggleSidebar}
              className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out"
            >
              &#9776;
            </button>
          </div>
          <h1 className="mb-4 text-2xl sm:text-3xl font-bold text-slate-800">Potencial Eléctrico</h1>
          <LessonVideo fileId="1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s" lessonId="potencialelectrico" />
          <PreTest />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              onClick={handleLearnMoreClick}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
            >
              {showText ? "Ocultar" : "Conocer más"} {/* Change button text based on state */}
            </button>
            <button
              onClick={handleCalculatorClick}
              className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:scale-105"
            >
              Calculadora
            </button>
          </div>
          {showText && (
            <div className="mt-4 bg-white p-6 rounded-lg shadow-lg">
              <CardLearningPotencialElectrico />
            </div>
          )}
          <Quiz lessonId="potencialelectrico" title="Potencial Eléctrico" />
          <NextLessonButton lessonId="potencialelectrico" />
        </div>
      </div>
    </div>
  );
}
