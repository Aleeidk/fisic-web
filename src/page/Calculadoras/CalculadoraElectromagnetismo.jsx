import { useState } from "react";
import { SidebarLeft } from "../../Components/SideBarLeft";
import { SidebarRightElectro } from "../../Components/SidebarRightElectro";
import { Outlet, useNavigate } from "react-router-dom";
import { Historial } from "../../Components/HistorialElectro";
import { useHistory } from "../../presentation/hooks/useHistory.js";

export function CalculadoraElectromagnetismo() {
  const [sidebarLeftOpen, setSidebarLeftOpen] = useState(false);
  const [sidebarRightOpen, setSidebarRightOpen] = useState(false);
  const { history, record } = useHistory("electromagnetismo");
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
    record({ label: formula, result: resultado });
  };

  return (
    <div className="flex flex-col md:flex-row py-5 px-1">
      <button
        onClick={toggleSidebarLeft}
        aria-label="Abrir menú de calculadoras"
        className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out fixed left-4 top-20 z-50"
      >
        &#9776;
      </button>
      <SidebarLeft
        isOpen={sidebarLeftOpen}
        toggleSidebar={toggleSidebarLeft}
      />
      <div className="flex flex-col justify-center h-max w-full md:w-auto md:flex-1 min-w-0 ml-0 md:ml-64 transition-margin duration-300 ease-in-out">
        <div className="mx-auto max-w-screen-xl w-full min-w-0">
          <div className="flex justify-between mt-4">
            <button
              onClick={toggleSidebarRight}
              aria-label="Abrir menú de fórmulas"
              className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out fixed right-4 top-20 z-50"
            >
              &#9776;
            </button>
          </div>
          <Outlet context={{ agregarAHistorial }} />
          <Historial historial={history} />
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
