import { Typography, List, ListItem } from "@material-tailwind/react";

export function SidebarRightTermo({ onSelectFormula, isOpen, toggleSidebar }) {
  return (
    <div className="relative">
     
      <div
        className={`fixed top-0 right-0 h-full w-64 p-4 shadow-xl shadow-blue-gray-900/5 transform transition-transform duration-300 ease-in-out z-50 md:relative md:translate-x-0 ${
          isOpen ? "translate-x-0 bg-gray-200" : "translate-x-full md:bg-transparent"
        }`}
      >
        <div className="mb-2 p-4 flex justify-between items-center">
          <Typography variant="h5" color="blue-gray" className="break-words">
            Fórmulas de Termodinámica
          </Typography>
          <button className="md:hidden text-black" onClick={toggleSidebar} aria-label="Cerrar menú">
            &times;
          </button>
        </div>
        <List>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("LeyTermo1")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-600 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Primera Ley de la Termodinámica
            </button>
          </ListItem>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("Boyle")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-600 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Ley de Boyle
            </button>
          </ListItem>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("Charles")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-600 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Ley de Charles
            </button>
          </ListItem>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("GayLussac")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-600 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Ley de Gay-Lussac
            </button>
          </ListItem>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("LeyTermo2")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-600 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Segunda Ley de la Termodinámica
            </button>
          </ListItem>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("Entropia")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-600 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Entropía
            </button>
          </ListItem>
        </List>
      </div>
    </div>
  );
}