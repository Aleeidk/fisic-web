// src/Components/SidebarLeft.jsx

import { Typography } from "@material-tailwind/react";
import { Link } from "react-router-dom";

export function SidebarLeft({ isOpen, toggleSidebar }) {
  return (
    
    <div
      className={`fixed top-0 left-0 h-full w-64 p-4 shadow-xl shadow-blue-gray-900/5 transform transition-transform duration-300 ease-in-out z-50 md:relative md:translate-x-0 ${
        isOpen ? "translate-x-0 bg-gray-200" : "-translate-x-full md:bg-transparent"
      }`}
    >
      <div className="mb-2 p-4 flex justify-between items-center">
        <Typography variant="h5" color="blue-gray">
          Fisic Web
        </Typography>
        <button className="md:hidden text-black" onClick={toggleSidebar} aria-label="Cerrar menú">
          &times;
        </button>
      </div>
      <div className="flex flex-col space-y-4">
        <Link to="/CalculadoraMecanica">
            <button className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md hover:bg-blue-700">
              Calculadora Mecánica
            </button>
        </Link>
        <Link to="/CalculadoraElectromagnetismo">
            <button className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md hover:bg-blue-700">
              Calculadora Electromagnetismo
            </button>
        </Link>
        <Link to="/CalculadoraTermodinamica">
            <button className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md hover:bg-blue-700">
              Calculadora Termodinámica
            </button>
        </Link>
      </div>
    </div>
  );
} 