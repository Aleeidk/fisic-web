// src/Components/Historial.jsx
import React from "react";

export function Historial({ historial }) {
  return (
    <div className="mt-4 p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4">Historial de Cálculos</h3>
      <ul>
        {historial.map((item, index) => (
          <li key={index} className="mb-2 p-2 border-b last:border-b-0">
            <p><strong>Fórmula: </strong> {item.formula}</p>
            <p><strong>Resultado: </strong> {item.resultado}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}