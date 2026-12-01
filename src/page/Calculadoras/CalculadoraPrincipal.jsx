import React, { useState } from "react";
import { SidebarLeft } from "../../Components/SideBarLeft";
import { useNavigate } from "react-router-dom";
import { Typography } from "@material-tailwind/react";

export function CalculadoraPrincipal() {
  const [sidebarLeftOpen, setSidebarLeftOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebarLeft = () => {
    setSidebarLeftOpen(!sidebarLeftOpen);
  };

  const handleSelectTopic = (topic) => {
    if (topic === "mecanicaClasica") {
      navigate("/CalculadoraMecanica");
    } else if (topic === "termodinamica") {
      navigate("/CalculadoraTermodinamica");
    } else if (topic === "electromagnetismo") {
      navigate("/CalculadoraElectromagnetismo");
    }
  };

  return (
    <div className="flex flex-col md:flex-row py-5 px-1">
      <button
        onClick={toggleSidebarLeft}
        className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out fixed left-4 top-16 z-50"
      >
        &#9776;
      </button>
      <SidebarLeft
        isOpen={sidebarLeftOpen}
        toggleSidebar={toggleSidebarLeft}
      />
      <div className="flex flex-col justify-center h-max w-full ml-2 md:ml-56 lg:ml-64 transition-margin duration-300 ease-in-out pr-4 md:pr-12 lg:pr-20">
        <div className="mx-auto max-w-screen-xl w-full">
          <div className="flex justify-between mt-4">
          </div>
          <div className="mt-6 bg-white p-4 md:p-6 rounded-lg shadow-lg">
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
