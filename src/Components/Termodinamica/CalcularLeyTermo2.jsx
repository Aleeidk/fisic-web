import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const formulas = {
  leyTermo2: {
    solve: {
      S_final: (S, Q, T) => S + Q / T,
      S_inicial: (Sf, Q, T) => Sf - Q / T,
      Q: (Sf, Si, T) => (Sf - Si) * T,
      T: (Sf, Si, Q) => Q / (Sf - Si),
    },
    variables: {
      S_final: ["S_inicial", "Q", "T"],
      S_inicial: ["S_final", "Q", "T"],
      Q: ["S_final", "S_inicial", "T"],
      T: ["S_final", "S_inicial", "Q"],
    },
    formulaDisplay: {
      S_final: "S final = S inicial + Q / T",
      S_inicial: "S inicial = S final − Q / T",
      Q: "Q = (S final − S inicial) * T",
      T: "T = Q / (S final − S inicial)",
    },
    example: {
      S_final: "Si la entropía inicial de un sistema es de 20 J/K y se añade 90 J de calor a una temperatura de 300 K, ¿cuál es la entropía final?\nS final = 20 J/K + 90 J / 300 K = 20.30 J/K (el cambio de entropía es ΔS = 0.30 J/K)",
      S_inicial: "Si la entropía final es de 20.30 J/K y se añadieron 90 J a 300 K, ¿cuál era la entropía inicial?\nS inicial = 20.30 J/K − 90 J / 300 K = 20 J/K",
      Q: "Si la entropía final es de 20.30 J/K y la inicial de 20 J/K a 300 K, ¿cuánto calor se añadió?\nQ = (20.30 J/K − 20 J/K) * 300 K = 90 J",
      T: "Si la entropía final es de 20.30 J/K y la inicial de 20 J/K y se añadieron 90 J de calor, ¿cuál fue la temperatura?\nT = 90 J / (20.30 J/K − 20 J/K) = 300 K",
    },
  },
};

const unitOptions = {
  S_final: ["J/K"],
  S_inicial: ["J/K"],
  Q: ["J"],
  T: ["K", "°C"],
};

export function CalcularLeyTermo2() {
  const { agregarAHistorial } = useOutletContext();
  const [variables, setVariables] = useState({});
  const [resultado, setResultado] = useState(null);
  const [selectedVariable, setSelectedVariable] = useState("S_final");
  const [unitsState, setUnitsState] = useState({
    S_final: "J/K",
    S_inicial: "J/K",
    Q: "J",
    T: "K",
  });

  const handleChange = (e, variable) => {
    setVariables({ ...variables, [variable]: parseFloat(e.target.value) });
  };

  const handleUnitChange = (e, variable) => {
    setUnitsState({ ...unitsState, [variable]: e.target.value });
  };

  const calcular = () => {
    const { solve, variables: vars } = formulas.leyTermo2;
    const valores = vars[selectedVariable].map((varName) => {
      const value = variables[varName];
      return varName === "T" && unitsState.T === "°C" ? value + 273.15 : value;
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
    agregarAHistorial(formulas.leyTermo2.formulaDisplay[selectedVariable], formattedResult);
  };

  const { variables: vars, formulaDisplay, example } = formulas.leyTermo2;

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-100 rounded-lg shadow-lg flex min-w-0 flex-col md:flex-row">
      <div className="w-full min-w-0 md:w-1/2 p-4">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center break-words">Calculadora de la Segunda Ley de la Termodinámica</h2>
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
          className="mt-4 w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700"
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
