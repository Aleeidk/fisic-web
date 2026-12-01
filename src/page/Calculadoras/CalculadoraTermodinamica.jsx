import { useState } from "react";
import { SidebarLeft } from "../../Components/SideBarLeft";
import { SidebarRightTermo } from "../../Components/SidebarRightTermo";
import { Outlet, useNavigate } from "react-router-dom";
import { Historial } from "../../Components/HistorialElectro";
import { useHistory } from "../../presentation/hooks/useHistory.js";

export function CalculadoraTermodinamica() {
  const [sidebarLeftOpen, setSidebarLeftOpen] = useState(false);
  const [sidebarRightOpen, setSidebarRightOpen] = useState(false);
  const { history, record } = useHistory("termodinamica");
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
    record({ label: formula, result: resultado });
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
      <button
        onClick={toggleSidebarRight}
        aria-label="Abrir menú de fórmulas"
        className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out fixed right-4 top-16 z-50"
      >
        &#9776;
      </button>
      <SidebarLeft
        isOpen={sidebarLeftOpen}
        toggleSidebar={toggleSidebarLeft}
      />
      <div className="flex flex-col justify-center h-max w-full md:w-auto md:flex-1 min-w-0 ml-0 md:ml-64 transition-margin duration-300 ease-in-out">
        <div className="mx-auto max-w-screen-xl w-full min-w-0">
          <Outlet context={{ agregarAHistorial }} />
          <Historial historial={history} />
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
