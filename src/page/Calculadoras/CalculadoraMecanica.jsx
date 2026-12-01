// src/page/page/Calculadoras/CalculadoraMecanica.jsx
import { useState } from "react";
import { SidebarLeft } from "../../Components/SideBarLeft";
import { SidebarRightMecanica } from "../../Components/SidebarRightMecanica";
import { Outlet, useNavigate } from "react-router-dom";
import { Historial } from "../../Components/Historial";
import { useHistory } from "../../presentation/hooks/useHistory.js";

export function CalculadoraMecanica() {
  const [sidebarLeftOpen, setSidebarLeftOpen] = useState(false);
  const [sidebarRightOpen, setSidebarRightOpen] = useState(false);
  const { history, record } = useHistory("mecanica");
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

  const agregarHistorial = (entry) => {
    if (entry && typeof entry === "object") {
      record({ label: entry.label, result: entry.result });
    } else {
      record({ label: String(entry), result: "" });
    }
  };

  return (
    <div className="flex flex-col md:flex-row py-5 px-1">
      <button
        onClick={toggleSidebarLeft}
        aria-label="Abrir menú de calculadoras"
        className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out fixed left-4 top-16 z-50"
      >
        &#9776;
      </button>
      <SidebarLeft isOpen={sidebarLeftOpen} toggleSidebar={toggleSidebarLeft} />
      <div className="flex flex-col justify-center h-max w-full md:w-auto md:flex-1 min-w-0 ml-0 md:ml-64 transition-margin duration-300 ease-in-out">
        <div className="mx-auto max-w-screen-xl w-full min-w-0">
          <div className="flex justify-between mt-4">
            <button
              onClick={toggleSidebarRight}
              aria-label="Abrir menú de fórmulas"
              className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out fixed right-4 top-16 z-50"
            >
              &#9776;
            </button>
          </div>
          <Outlet context={{ agregarHistorial }} />
          <Historial historial={history} />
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
