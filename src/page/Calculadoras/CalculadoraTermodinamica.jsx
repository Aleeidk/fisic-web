import React, { useState } from "react";
import { SidebarLeft } from "../../Components/SideBarLeft";
import { SidebarRightTermo } from "../../Components/SidebarRightTermo";
import { Route, Routes, useNavigate, Navigate } from "react-router-dom";
import { CalcularLeyTermo1 } from "../../Components/Termodinamica/CalcularLeyTermo1";
import { CalcularBoyle } from "../../Components/Termodinamica/CalcularBoyle";
import { CalcularCharles } from "../../Components/Termodinamica/CalcularCharles";
import { CalcularGayLussac } from "../../Components/Termodinamica/CalcularGayLussac";
import { CalcularLeyTermo2 } from "../../Components/Termodinamica/CalcularLeyTermo2";
import { CalcularEntropia } from "../../Components/Termodinamica/CalcularEntropia";
import { Historial} from "../../Components/HistorialElectro";


export function CalculadoraTermodinamica() {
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
    if (formula === "LeyTermo1") {
      navigate("LeyTermo1");
    } else if (formula === "Boyle") {
      navigate("Boyle");
    } else if (formula === "Charles") {
      navigate("Charles");
    } else if (formula === "GayLussac") {
      navigate("GayLussac");
    } else if (formula === "LeyTermo2") {
      navigate("LeyTermo2");
    } else if (formula === "Entropia") {
      navigate("Entropia");
    }
  };

  const agregarAHistorial = (formula, resultado) => {
    setHistorial([...historial, { formula, resultado }]);
  };

  return (
    <div className="flex flex-col md:flex-row py-5 px-1">
      <button
        onClick={toggleSidebarLeft}
        className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out fixed left-4 top-16 z-50"
      >
        &#9776;
      </button>
      <button
        onClick={toggleSidebarRight}
        className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out fixed right-4 top-16 z-50"
      >
        &#9776;
      </button>
      <SidebarLeft
        isOpen={sidebarLeftOpen}
        toggleSidebar={toggleSidebarLeft}
      />
      <div className="flex flex-col justify-center h-max w-full ml-0 md:ml-64 transition-margin duration-300 ease-in-out">
        <div className="mx-auto max-w-screen-xl w-full">
          <Routes>
            <Route path="LeyTermo1" element={<CalcularLeyTermo1 agregarAHistorial={agregarAHistorial} historial={historial} />} />
            <Route path="Boyle" element={<CalcularBoyle agregarAHistorial={agregarAHistorial} historial={historial} />} />
            <Route path="Charles" element={<CalcularCharles agregarAHistorial={agregarAHistorial} historial={historial} />} />
            <Route path="GayLussac" element={<CalcularGayLussac agregarAHistorial={agregarAHistorial} historial={historial} />} />
            <Route path="LeyTermo2" element={<CalcularLeyTermo2 agregarAHistorial={agregarAHistorial} historial={historial} />} />
            <Route path="Entropia" element={<CalcularEntropia agregarAHistorial={agregarAHistorial} historial={historial} />} />
            <Route path="*" element={<Navigate to="LeyTermo1" replace />} />
          </Routes>
          <Historial historial={historial} />
        </div>
      </div>
      <SidebarRightTermo
        isOpen={sidebarRightOpen}
        toggleSidebar={toggleSidebarRight}
        onSelectFormula={handleSelectFormula}
      />
    </div>
  );
}
