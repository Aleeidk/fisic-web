import React, { useState } from "react";
import { Card } from "@material-tailwind/react";
import ReactPlayer from "react-player";
import { CardLearningPotencialElectrico } from "../../../Components/CardsLearning/CardLearningPotencialElectrico";
import { Sidebar } from "../../../sections/Sidebar";

export function PotencialElectrico() {
  const [showText, setShowText] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLearnMoreClick = () => {
    setShowText(!showText); // Toggle the state
  };

  const handleCalculatorClick = () => {
    window.location.href = "/CalculadoraElectromagnetismo"; 
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const googleDriveVideoUrl =
    `https://www.googleapis.com/drive/v3/files/1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s?alt=media&key=${import.meta.env.VITE_GOOGLE_DRIVE_API_KEY}`;

  return (
    <div className="flex flex-col md:flex-row py-5 px-2 md:px-4">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div className={`flex flex-col justify-center h-max w-full ${sidebarOpen ? 'md:ml-64' : 'md:ml-16'} transition-margin duration-300 ease-in-out`}>
        <div className="mx-auto max-w-screen-xl w-full px-2 md:px-4">
          <div className="flex justify-between mt-4">
            <button
              onClick={toggleSidebar}
              className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out"
            >
              &#9776;
            </button>
          </div>
          <Card className="w-full overflow-hidden shadow-none bg-black mb-4 mt-2">
            <div className="relative" style={{ paddingTop: "56.25%" /* 16:9 Aspect Ratio */ }}>
              <ReactPlayer
                className="absolute top-0 left-0"
                url={googleDriveVideoUrl}
                controls
                width="100%"
                height="100%"
              />
            </div>
          </Card>
          <div className="flex justify-end mt-2 space-x-4">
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
        </div>
      </div>
    </div>
  );
}
