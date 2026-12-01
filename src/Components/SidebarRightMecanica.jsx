import { Typography, List, ListItem } from "@material-tailwind/react";

export function SidebarRightMecanica({ isOpen, toggleSidebar, onSelectFormula }) {
  return (
    <div className="relative md:shrink-0">
      <div
        className={`fixed top-0 right-0 h-full w-64 max-w-[85vw] p-4 overflow-y-auto shadow-xl shadow-blue-gray-900/5 transform transition-transform duration-300 ease-in-out z-50 md:relative md:translate-x-0 md:w-56 lg:w-64 ${
          isOpen ? "translate-x-0 bg-gray-200" : "translate-x-full md:bg-transparent"
        }`}
      >
        <div className="mb-2 p-4 flex justify-between items-center gap-2">
          <Typography variant="h5" color="blue-gray" className="break-words">
            Fórmulas de Mecánica
          </Typography>
          <button className="md:hidden text-black" onClick={toggleSidebar} aria-label="Cerrar menú de fórmulas">
            &times;
          </button>
        </div>
        <List>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("DistanciaMedia")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-500 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Distancia Media
            </button>
          </ListItem>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("AceleracionMedia")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-500 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Aceleración Media
            </button>
          </ListItem>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("Distancia")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-500 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Distancia
            </button>
          </ListItem>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("Tiempo")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-500 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Tiempo
            </button>
          </ListItem>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("VelocidadFinal")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-500 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Velocidad Final
            </button>
          </ListItem>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("VelocidadInicial")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-500 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Velocidad Inicial
            </button>
          </ListItem>
        </List>
      </div>
    </div>
  );
} 