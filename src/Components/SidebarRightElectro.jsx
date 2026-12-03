import { Typography, List, ListItem } from "@material-tailwind/react";

export function SidebarRightElectro({ onSelectFormula, isOpen, toggleSidebar }) {
  return (
    <div className="relative">
      
      <div
        className={`fixed top-0 right-0 h-full w-64 p-4 shadow-xl shadow-blue-gray-900/5 transform transition-transform duration-300 ease-in-out z-50 md:relative md:translate-x-0 ${
          isOpen ? "translate-x-0 bg-gray-200" : "translate-x-full md:bg-transparent"
        }`}
      >
        <div className="mb-2 p-4 flex justify-between items-center">
          <Typography variant="h5" color="blue-gray" className="break-words">
            Fórmulas de Electromagnetismo
          </Typography>
          <button className="md:hidden text-black" onClick={toggleSidebar} aria-label="Cerrar menú">
            &times;
          </button>
        </div>
        <List>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("LeyDeOhm")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-600 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Ley de Ohm
            </button>
          </ListItem>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("PotenciaElectrica")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-600 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Potencia Eléctrica
            </button>
          </ListItem>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("CampoElectrico")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-600 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Campo Eléctrico
            </button>
          </ListItem>
          <ListItem className="p-2">
            <button
              onClick={() => onSelectFormula("PotencialElectrico")}
              className="w-full min-h-[3rem] flex items-center justify-center text-center leading-tight bg-blue-600 text-white font-bold py-2 px-4 rounded mb-2 hover:bg-blue-700"
            >
              Potencial Eléctrico
            </button>
          </ListItem>
        </List>
      </div>
    </div>
  );
}