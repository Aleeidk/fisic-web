import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const formulas = {
  entropia: {
    formula: {
      S: (Q, T) => Q / T,
      Q: (S, T) => S * T,
      T: (S, Q) => Q / S,
    },
    variables: {
      S: ["Q", "T"],
      Q: ["S", "T"],
      T: ["S", "Q"],
    },
    formulaDisplay: {
      S: "S = Q / T",
      Q: "Q = S * T",
      T: "T = Q / S",
    },
    example: {
      S: "Si se añade 100 J de calor a un sistema a una temperatura de 300 K, ¿cuál es el cambio de entropía?\nS = 100 J / 300 K = 0.33 J/K",
      Q: "Si el cambio de entropía de un sistema es de 0.33 J/K a una temperatura de 300 K, ¿cuánto calor se añadió?\nQ = 0.33 J/K * 300 K = 100 J",
      T: "Si el cambio de entropía de un sistema es de 0.33 J/K y se añadió 100 J de calor, ¿cuál fue la temperatura?\nT = 100 J / 0.33 J/K = 300 K",
    },
  },
};

const unitOptions = {
  Q: ["J"],
  T: ["K", "°C"],
  S: ["J/K"],
};

const convertToKelvin = (temp, unit) => {
  if (unit === "°C") {
    return temp + 273.15;
  }
  return temp;
};

export function CalcularEntropia() {
  const { agregarAHistorial } = useOutletContext();
  const [variables, setVariables] = useState({});
  const [resultado, setResultado] = useState(null);
  const [selectedVariable, setSelectedVariable] = useState("S");
  const [unitsState, setUnitsState] = useState({
    Q: "J",
    T: "K",
    S: "J/K",
  });

  const handleChange = (e, variable) => {
    setVariables({ ...variables, [variable]: parseFloat(e.target.value) });
  };

  const handleUnitChange = (e, variable) => {
    setUnitsState({ ...unitsState, [variable]: e.target.value });
  };

  const calcular = () => {
    const { formula, variables: vars } = formulas.entropia;
    const valores = vars[selectedVariable].map((varName) => {
      const unit = unitsState[varName];
      const value = variables[varName];
      return varName === "T" ? convertToKelvin(value, unit) : value;
    });

    if (valores.some(isNaN)) {
      setResultado("Por favor, ingrese todos los valores necesarios.");
      return;
    }

    const result = formula[selectedVariable](...valores);
    const resultUnit = unitsState[selectedVariable];
    const displayedValue = resultUnit === "°C" ? result - 273.15 : result;
    const formattedResult = `${displayedValue.toFixed(2)} ${resultUnit}`;
    setResultado(formattedResult);
    agregarAHistorial(formulas.entropia.formulaDisplay[selectedVariable], formattedResult);
  };

  const { variables: vars, formulaDisplay, example } = formulas.entropia;

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-100 rounded-lg shadow-lg flex min-w-0 flex-col md:flex-row">
      <div className="w-full min-w-0 md:w-1/2 p-4">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center break-words">Calculadora de Entropía</h2>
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
