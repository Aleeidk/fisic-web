import React, { useState } from "react";
import { SidebarLeft } from "../../Components/SideBarLeft";
import { SidebarRightElectro } from "../../Components/SidebarRightElectro";
import { Route, Routes, useNavigate, Navigate } from "react-router-dom";
import { CalcularPotenciaElectrica } from "../../Components/Electromagnetismo/CalcularPotenciaElectrica";
import { CalcularLeydeOhm } from "../../Components/Electromagnetismo/CalcularLeydeOhm";
import { CalcularCampoElectrico } from "../../Components/Electromagnetismo/CalcularCampoElectrico";
import { CalcularPotencialElectrico } from "../../Components/Electromagnetismo/CalcularPotencialElectrico";
import { Historial} from "../../Components/HistorialElectro";

export function CalculadoraElectromagnetismo() {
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
    if (formula === "LeyDeOhm") {
      navigate("LeyDeOhm");
    } else if (formula === "PotenciaElectrica") {
      navigate("PotenciaElectrica");
    } else if (formula === "CampoElectrico") {
      navigate("CampoElectrico");
    } else if (formula === "PotencialElectrico") {
      navigate("PotencialElectrico");
    }
  };

  const agregarAHistorial = (formula, resultado) => {
    setHistorial([...historial, { formula, resultado }]);
  };

  return (
    <div className="flex flex-col md:flex-row py-5 px-1">
      <button
        onClick={toggleSidebarLeft}
        className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out fixed left-4 top-20 z-50"
      >
        &#9776;
      </button>
      <SidebarLeft
        isOpen={sidebarLeftOpen}
        toggleSidebar={toggleSidebarLeft}
      />
      <div className="flex flex-col justify-center h-max w-full ml-0 md:ml-64 transition-margin duration-300 ease-in-out">
        <div className="mx-auto max-w-screen-xl w-full">
          <div className="flex justify-between mt-4">
            <button
              onClick={toggleSidebarRight}
              className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out fixed right-4 top-20 z-50"
            >
              &#9776;
            </button>
          </div>
          <Routes>
            <Route path="LeyDeOhm" element={<CalcularLeydeOhm agregarAHistorial={agregarAHistorial} historial={historial} />} />
            <Route path="PotenciaElectrica" element={<CalcularPotenciaElectrica agregarAHistorial={agregarAHistorial} historial={historial} />} />
            <Route path="CampoElectrico" element={<CalcularCampoElectrico agregarAHistorial={agregarAHistorial} historial={historial} />} />
            <Route path="PotencialElectrico" element={<CalcularPotencialElectrico agregarAHistorial={agregarAHistorial} historial={historial} />} />
            <Route path="*" element={<Navigate to="PotenciaElectrica" replace />} />
          </Routes>
          <Historial historial={historial} />
        </div>
      </div>
      <SidebarRightElectro
        isOpen={sidebarRightOpen}
        toggleSidebar={toggleSidebarRight}
        onSelectFormula={handleSelectFormula}
      />
    </div>
  );
}
