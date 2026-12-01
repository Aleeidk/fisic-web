import React from "react";

export function SidebarV() {
  return (
    <div className="h-full w-64 bg-gray-200 p-4">
      <h2 className="text-xl font-bold mb-4">Fórmulas</h2>
      <div className="mb-4">
        <h3 className="text-lg font-bold mb-2">Calcular Aceleración:</h3>
        <p className="text-sm">
          <span className="italic">a = (v<sub>f</sub> - v<sub>i</sub>) / t</span>
        </p>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-bold mb-2">Calcular Velocidad Final:</h3>
        <p className="text-sm">
          <span className="italic">v<sub>f</sub> = v<sub>i</sub> + a * t</span>
        </p>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-bold mb-2">Calcular Distancia:</h3>
        <p className="text-sm">
          <span className="italic">d = ((v<sub>i</sub> + v<sub>f</sub>) / 2) * t</span>
        </p>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-bold mb-2">Calcular Velocidad Inicial:</h3>
        <p className="text-sm">
          <span className="italic">v<sub>i</sub> = (2 * d) / t - v<sub>f</sub></span>
        </p>
      </div>
    </div>
  );
}
