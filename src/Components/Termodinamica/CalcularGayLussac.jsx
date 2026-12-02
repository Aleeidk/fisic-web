import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const formulas = {
  gayLussac: {
    solve: {
      P2: (P1, T1, T2) => (P1 * T2) / T1,
      P1: (P2, T2, T1) => (P2 * T1) / T2,
      T1: (P1, P2, T2) => (P1 * T2) / P2,
      T2: (P1, P2, T1) => (P2 * T1) / P1,
    },
    variables: {
      P2: ["P1", "T1", "T2"],
      P1: ["P2", "T2", "T1"],
      T1: ["P1", "P2", "T2"],
      T2: ["P1", "P2", "T1"],
    },
    formulaDisplay: {
      P2: "P2 = (P1 * T2) / T1",
      P1: "P1 = (P2 * T1) / T2",
      T1: "T1 = (P1 * T2) / P2",
      T2: "T2 = (P2 * T1) / P1",
    },
    example: {
      P2: "Si un gas tiene una presión inicial de 2 atm y una temperatura inicial de 300 K, y luego la temperatura aumenta a 600 K, ¿cuál es la presión final?\nP2 = (2 atm * 600 K) / 300 K = 4 atm",
      P1: "Si un gas tiene una presión final de 4 atm y una temperatura inicial de 300 K con una temperatura final de 600 K, ¿cuál era la presión inicial?\nP1 = (4 atm * 300 K) / 600 K = 2 atm",
      T1: "Si un gas tiene una presión inicial de 2 atm y una presión final de 4 atm con una temperatura final de 600 K, ¿cuál era la temperatura inicial?\nT1 = (2 atm * 600 K) / 4 atm = 300 K",
      T2: "Si un gas tiene una presión inicial de 2 atm y una temperatura inicial de 300 K, ¿cuál será la temperatura final si la presión final es de 4 atm?\nT2 = (4 atm * 300 K) / 2 atm = 600 K",
    },
  },
};

const unitOptions = {
  P1: ["atm", "Pa", "bar"],
  T1: ["K", "°C"],
  P2: ["atm", "Pa", "bar"],
  T2: ["K", "°C"],
};

const convertToKelvin = (temp, unit) => {
  if (unit === "°C") {
    return temp + 273.15;
  }
  return temp;
};

export function CalcularGayLussac() {
  const { agregarAHistorial } = useOutletContext();
  const [variables, setVariables] = useState({});
  const [resultado, setResultado] = useState(null);
  const [selectedVariable, setSelectedVariable] = useState("P2");
  const [unitsState, setUnitsState] = useState({
    P1: "atm",
    T1: "K",
    P2: "atm",
    T2: "K",
  });

  const handleChange = (e, variable) => {
    setVariables({ ...variables, [variable]: parseFloat(e.target.value) });
  };

  const handleUnitChange = (e, variable) => {
    setUnitsState({ ...unitsState, [variable]: e.target.value });
  };

  const calcular = () => {
    const { solve, variables: vars } = formulas.gayLussac;
    const valores = vars[selectedVariable].map((varName) => {
      const unit = unitsState[varName];
      const value = variables[varName];
      return varName.startsWith("T") ? convertToKelvin(value, unit) : value;
    });

    if (valores.some(isNaN)) {
      setResultado("Por favor, ingrese todos los valores necesarios.");
      return;
    }

    const result = solve[selectedVariable](...valores);
    const resultUnit = unitsState[selectedVariable];
    const displayedValue = resultUnit === "°C" ? result - 273.15 : result;
    const formattedResult = `${displayedValue.toFixed(2)} ${resultUnit}`;
    setResultado(formattedResult);
    agregarAHistorial(formulas.gayLussac.formulaDisplay[selectedVariable], formattedResult);
  };

  const { variables: vars, formulaDisplay, example } = formulas.gayLussac;

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-100 rounded-lg shadow-lg flex min-w-0 flex-col md:flex-row">
      <div className="w-full min-w-0 md:w-1/2 p-4">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center break-words">Calculadora de la Ley de Gay-Lussac</h2>
        <div className="mb-4">
          <label htmlFor="variableCalculada" className="block mb-2">Seleccione la variable a calcular:</label>
          <select
            id="variableCalculada"
            onChange={(e) => setSelectedVariable(e.target.value)}
            value={selectedVariable}
            className="w-full mb-4 p-2 border rounded"
          >
            {Object.keys(vars).map((variable) => (
              <option key={variable} value={variable}>
                {variable}
              </option>
            ))}
          </select>
        </div>

        {vars[selectedVariable] &&
          vars[selectedVariable].map((variable) => (
            <div key={variable} className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end">
              <div className="w-full min-w-0 sm:flex-1">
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
              <div className="w-full sm:w-24">
                <select
                  aria-label={`Unidad de ${variable}`}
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
          className="mt-4 w-full bg-blue-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700"
        >
          Calcular
        </button>
        {resultado !== null && (
          <div className="mt-4 p-4 bg-green-200 rounded text-center" role="status" aria-live="polite">
            <h3 className="font-bold">Resultado:</h3>
            <p>{resultado}</p>
          </div>
        )}
        
      </div>

      <div className="w-full min-w-0 md:w-1/2 p-4">
        <div className="p-4 bg-gray-200 rounded mb-4">
          <h3 className="font-bold text-center">Fórmula:</h3>
          <p className="text-center break-words">{formulaDisplay[selectedVariable]}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-bold text-center">Ejemplo:</h3>
          <pre className="whitespace-pre-wrap break-words max-w-full text-left font-sans">{example[selectedVariable]}</pre>
        </div>
      </div>
    </div>
  );
}
