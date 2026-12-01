import React, { useState } from "react";
import { Historial } from "../Historial"; // Asegúrate de importar el componente Historial desde su ubicación correcta

const conversionFactors = {
  C: 1,
  mC: 1e-3,
  µC: 1e-6,
  nC: 1e-9,
  pC: 1e-12,
  mm: 1e-3,
  cm: 1e-2,
  m: 1,
  N: 1,
  mN: 1e-3,
  kN: 1e3,
  MN: 1e6,
  GN: 1e9,
  TN: 1e12,
  lbf: 4.44822, // Conversion factor for pound-force to Newtons
};

const unitOptions = {
  q1: ["C", "mC", "µC", "nC", "pC"],
  q2: ["C", "mC", "µC", "nC", "pC"],
  r: ["m", "cm", "mm"],
  F: ["N", "mN", "kN", "MN", "GN", "TN", "lbf"],
};

const formulas = {
  leyDeCoulomb: {
    formula: (q1, q2, r) => (8.99e9 * Math.abs(q1 * q2)) / Math.pow(r, 2),
    variables: ["q1", "q2", "r"],
    formulaDisplay: "F = k<sub>e</sub> * (|q<sub>1</sub> * q<sub>2</sub>| / r<sup>2</sup>)",
    example:
      "Si dos cargas de 2 C y 3 C están separadas por una distancia de 0.5 m, ¿cuál es la fuerza entre ellas?\nF = 8.99 * 10^9 * |2 * 3| / 0.5^2 = 2.16 * 10^11 N",
  },
};

export function CalcularLeydeCoulomb() {
  const [variables, setVariables] = useState({});
  const [resultado, setResultado] = useState(null);
  const [selectedVariable, setSelectedVariable] = useState("leyDeCoulomb");
  const [unitsState, setUnitsState] = useState({
    q1: "C",
    q2: "C",
    r: "m",
    F: "N",
  });
  const [historial, setHistorial] = useState([]);

  const handleChange = (e, variable) => {
    setVariables({ ...variables, [variable]: parseFloat(e.target.value) });
  };

  const handleUnitChange = (e, variable) => {
    setUnitsState({ ...unitsState, [variable]: e.target.value });
  };

  const agregarAHistorial = (formula, resultado) => {
    setHistorial([...historial, { formula, resultado }]);
  };

  const calcular = () => {
    const formulaData = formulas[selectedVariable];
    const { formula, variables: vars } = formulaData;

    const valores = vars.map((varName) =>
      variables[varName] * conversionFactors[unitsState[varName]]
    );

    if (valores.some(isNaN)) {
      setResultado("Por favor, ingrese todos los valores necesarios.");
      return;
    }

    const result = formula(...valores);
    const scientificNotation = result.toExponential(2);
    const formattedResult = `${scientificNotation} ${unitsState.F}`;
    setResultado(formattedResult);
    agregarAHistorial(formulaData.formulaDisplay, formattedResult);
  };

  const formulaData = formulas[selectedVariable];

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-100 rounded-lg shadow-lg flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 p-4">
        <h2 className="text-2xl font-bold mb-4 text-center">Calculadora de Ley de Coulomb</h2>
        {formulaData.variables.map((variable) => (
          <div key={variable} className="mb-4 flex items-center">
            <div className="w-2/3">
              <label htmlFor={variable} className="block mb-1">
                {variable} ({unitsState[variable]}):
              </label>
              <input
                type="number"
                id={variable}
                value={variables[variable] || ""}
                onChange={(e) => handleChange(e, variable)}
                placeholder={`Ingrese ${variable}`}
                className="w-full p-2 border rounded"
              />
            </div>
            <div className="w-1/3 pl-4">
              <select
                onChange={(e) => handleUnitChange(e, variable)}
                value={unitsState[variable]}
                className="w-full p-2 border rounded"
              >
                {unitOptions[variable].map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
        <button
          onClick={calcular}
          className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700"
        >
          Calcular
        </button>
        {resultado !== null && (
          <div className="mt-4 p-4 bg-green-200 rounded text-center">
            <h3 className="font-bold">Resultado:</h3>
            <p>{resultado}</p>
          </div>
        )}
        {historial.length > 0 && <Historial historial={historial} />}
      </div>

    </div>
  );
}