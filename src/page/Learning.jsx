import { useState } from "react";
import { Breadcrumb } from "../Components/Breadcrums";
import { CardLearning } from "../Components/CardsLearning/CardLearning";
import { Sidebar } from "../sections/Sidebar";

export function Learning() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex flex-col md:flex-row py-5 px-2 md:px-4">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div className={`flex flex-col justify-center h-max w-full ${sidebarOpen ? 'md:ml-64' : 'md:ml-16'} transition-[margin] duration-300 ease-in-out`}>
        <div className="flex justify-between mt-4">
          <button
            aria-label="Abrir menú"
            aria-expanded={sidebarOpen}
            onClick={toggleSidebar}
            className="md:hidden bg-blue-500 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out"
          >
            &#9776;
          </button>
        </div>
        <Breadcrumb />
        <CardLearning />
      </div>
    </div>
  );
}
