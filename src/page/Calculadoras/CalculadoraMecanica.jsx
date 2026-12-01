// src/page/page/Calculadoras/CalculadoraMecanica.jsx
import React, { useState, useEffect } from "react";
import { SidebarLeft } from "../../Components/SideBarLeft";
import { SidebarRightMecanica } from "../../Components/SidebarRightMecanica";
import { Route, Routes, useNavigate, Navigate } from "react-router-dom";
import { CalcularDistanciaMedia } from "../../Components/MecanicaClasica/CalcularDistanciaMedia";
import { CalcularAceleracionMedia } from "../../Components/MecanicaClasica/CalcularAceleracionMedia";
import { CalcularDistancia } from "../../Components/MecanicaClasica/CalcularDistancia";
import { CalcularTiempo } from "../../Components/MecanicaClasica/CalcularTiempo";
import { CalcularVelocidadFinal } from "../../Components/MecanicaClasica/CalcularVelocidadFinal";
import { CalcularVelocidadInicial } from "../../Components/MecanicaClasica/CalcularVelocidadInicial";
import { Historial } from "../../Components/Historial";

export function CalculadoraMecanica() {
  const [sidebarLeftOpen, setSidebarLeftOpen] = useState(false);
  const [sidebarRightOpen, setSidebarRightOpen] = useState(false);
  const [historial, setHistorial] = useState([]);
  const navigate = useNavigate();

  const toggleSidebarLeft = () => {
    setSidebarLeftOpen(!sidebarLeftOpen);
  };

  const toggleSidebarRight = () => {
    setSidebarRightOpen(!sidebarRightOpen);
  };

  const handleSelectFormula = (formula) => {
    if (formula === "DistanciaMedia") {
      navigate("DistanciaMedia");
    } else if (formula === "AceleracionMedia") {
      navigate("AceleracionMedia");
    } else if (formula === "Distancia") {
      navigate("Distancia");
    } else if (formula === "Tiempo") {
      navigate("Tiempo");
    } else if (formula === "VelocidadFinal") {
      navigate("VelocidadFinal");
    } else if (formula === "VelocidadInicial") {
      navigate("VelocidadInicial");
    }
  };

  const agregarHistorial = (registro) => {
    setHistorial([...historial, registro]);
  };

  return (
    <div className="flex flex-col md:flex-row py-5 px-1">
      <button
        onClick={toggleSidebarLeft}
        className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out fixed left-4 top-16 z-50"
      >
        &#9776;
      </button>
      <SidebarLeft isOpen={sidebarLeftOpen} toggleSidebar={toggleSidebarLeft} />
      <div className="flex flex-col justify-center h-max w-full ml-0 md:ml-64 transition-margin duration-300 ease-in-out">
        <div className="mx-auto max-w-screen-xl w-full">
          <div className="flex justify-between mt-4">
            <button
              onClick={toggleSidebarRight}
              className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out fixed right-4 top-16 z-50"
            >
              &#9776;
            </button>
          </div>
          <Routes>
            <Route path="DistanciaMedia" element={<CalcularDistanciaMedia agregarHistorial={agregarHistorial} />} />
            <Route path="AceleracionMedia" element={<CalcularAceleracionMedia agregarHistorial={agregarHistorial} />} />
            <Route path="Distancia" element={<CalcularDistancia agregarHistorial={agregarHistorial} />} />
            <Route path="Tiempo" element={<CalcularTiempo agregarHistorial={agregarHistorial} />} />
            <Route path="VelocidadFinal" element={<CalcularVelocidadFinal agregarHistorial={agregarHistorial} />} />
            <Route path="VelocidadInicial" element={<CalcularVelocidadInicial agregarHistorial={agregarHistorial} />} />
            <Route path="*" element={<Navigate to="DistanciaMedia" replace />} />
          </Routes>
          <Historial historial={historial} />
        </div>
      </div>
      <SidebarRightMecanica
        isOpen={sidebarRightOpen}
        toggleSidebar={toggleSidebarRight}
        onSelectFormula={handleSelectFormula}
      />
    </div>
  );
}
