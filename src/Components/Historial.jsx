// src/Components/Historial.jsx

export function Historial({ historial = [] }) {
  return (
    <div className="mx-auto mt-6 max-w-3xl p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4">Historial de Cálculos</h3>
      {historial.length === 0 ? (
        <p className="text-gray-600">Aún no hay cálculos.</p>
      ) : (
        <ul>
          {historial.map((item) => (
            <li key={item.id} className="mb-2 p-2 border-b last:border-b-0">
              {item.label}
              {item.result !== undefined && item.result !== null && item.result !== "" && <span> — {item.result}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
