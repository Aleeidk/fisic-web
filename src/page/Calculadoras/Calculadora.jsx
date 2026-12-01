import React, { useState } from "react";
import { Card } from "@material-tailwind/react";
import ReactPlayer from "react-player";
import { Sidebar } from "../../sections/Sidebar"; 
import { Typography } from "@material-tailwind/react";

export function Calculadora() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const googleDriveVideoUrl = `https://www.googleapis.com/drive/v3/files/1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s?alt=media&key=${import.meta.env.VITE_GOOGLE_DRIVE_API_KEY}`;

  return (
    <div className="flex py-5 px-1">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div className="flex flex-col justify-center h-max w-full ml-0 md:ml-64 transition-margin duration-300 ease-in-out">
        <div className="mx-auto max-w-screen-xl w-full">
          <div className="flex justify-between mt-4">
            <button
              onClick={toggleSidebar}
              className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out"
            >
              &#9776;
            </button>
          </div>
          <Card className="w-full overflow-hidden shadow-none bg-black mb-6 mt-4">
            <div className="relative" style={{ paddingTop: '56.25%' /* 16:9 Aspect Ratio */ }}>
              <ReactPlayer
                className="absolute top-0 left-0"
                url={googleDriveVideoUrl}
                controls
                width="100%"
                height="100%"
              />
            </div>
          </Card>
          <div className="mt-6 bg-white p-6 rounded-lg shadow-lg">
            <Typography variant="h5" color="blue-gray" className="mb-4">
              Bienvenido a la Calculadora de Física
            </Typography>
            <Typography color="gray" className="font-normal text-justify mb-4">
              Esta calculadora ha sido diseñada para ayudarte a resolver problemas de física de manera rápida y sencilla. Esperamos que esta herramienta sea de gran utilidad para todos aquellos que buscan entender mejor los conceptos de cinemática, dinámica, termodinámica, y electromagnetismo.
            </Typography>
            <Typography color="gray" className="font-normal text-justify">
              Nuestra misión es proporcionar una plataforma fácil de usar que facilite el aprendizaje y la aplicación de fórmulas físicas. Sabemos que la física puede ser un desafío, pero con las herramientas adecuadas, cualquiera puede dominarla. ¡Buena suerte y esperamos que disfrutes utilizando nuestra calculadora!
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
}
