import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const formulas = {
  charles: {
    solve: {
      V2: (V1, T1, T2) => (V1 * T2) / T1,
      V1: (V2, T2, T1) => (V2 * T1) / T2,
      T1: (V1, V2, T2) => (V1 * T2) / V2,
      T2: (V1, V2, T1) => (V2 * T1) / V1,
    },
    variables: {
      V2: ["V1", "T1", "T2"],
      V1: ["V2", "T2", "T1"],
      T1: ["V1", "V2", "T2"],
      T2: ["V1", "V2", "T1"],
    },
    formulaDisplay: {
      V2: "V2 = (V1 * T2) / T1",
      V1: "V1 = (V2 * T1) / T2",
      T1: "T1 = (V1 * T2) / V2",
      T2: "T2 = (V2 * T1) / V1",
    },
    example: {
      V2: "Si un gas tiene un volumen inicial de 2000 L y una temperatura inicial de 300 K, y luego la temperatura aumenta a 600 K, ¿cuál es el volumen final?\nV2 = (2000 L * 600 K) / 300 K = 4 m³",
      V1: "Si un gas tiene un volumen final de 4 m³ y una temperatura inicial de 300 K con una temperatura final de 600 K, ¿cuál era el volumen inicial?\nV1 = (4 m³ * 300 K) / 600 K = 2 m³",
      T1: "Si un gas tiene un volumen inicial de 2 m³ y un volumen final de 4 m³ con una temperatura final de 600 K, ¿cuál era la temperatura inicial?\nT1 = (2 m³ * 600 K) / 4 m³ = 300 K",
      T2: "Si un gas tiene un volumen inicial de 2 m³ y una temperatura inicial de 300 K, ¿cuál será la temperatura final si el volumen final es de 4 m³?\nT2 = (4 m³ * 300 K) / 2 m³ = 600 K",
    },
  },
};

// Factores de conversión a la unidad SI (m³): valor en SI = valor * factor.
const conversionFactors = {
  V1: { "m³": 1, L: 0.001 },
  V2: { "m³": 1, L: 0.001 },
};

// Unidad SI de cada variable: la fórmula se aplica siempre en SI.
const siUnit = {
  V1: "m³",
  V2: "m³",
};

// Convierte un valor entre dos unidades de la misma magnitud.
const convertirUnidades = (value, variable, fromUnit, toUnit) =>
  (value * conversionFactors[variable][fromUnit]) / conversionFactors[variable][toUnit];

const unitOptions = {
  V1: ["m³", "L"],
  T1: ["K", "°C"],
  V2: ["m³", "L"],
  T2: ["K", "°C"],
};

const convertToKelvin = (temp, unit) => {
  if (unit === "°C") {
    return temp + 273.15;
  }
  return temp;
};

export function CalcularCharles() {
  const { agregarAHistorial } = useOutletContext();
  const [variables, setVariables] = useState({});
  const [resultado, setResultado] = useState(null);
  const [selectedVariable, setSelectedVariable] = useState("V2");
  const [unitsState, setUnitsState] = useState({
    V1: "m³",
    T1: "K",
    V2: "m³",
    T2: "K",
  });

  const handleChange = (e, variable) => {
    setVariables({ ...variables, [variable]: parseFloat(e.target.value) });
  };

  const handleUnitChange = (e, variable) => {
    setUnitsState({ ...unitsState, [variable]: e.target.value });
  };

  const calcular = () => {
    const { solve, variables: vars } = formulas.charles;
    const valores = vars[selectedVariable].map((varName) => {
      const unit = unitsState[varName];
      const value = variables[varName];
      // Las temperaturas van a kelvin; los volúmenes, a m³.
      return varName.startsWith("T")
        ? convertToKelvin(value, unit)
        : convertirUnidades(value, varName, unit, siUnit[varName]);
    });
    
    if (valores.some(isNaN)) {
      setResultado("Por favor, ingrese todos los valores necesarios.");
      return;
    }
    const inputs = {};
    vars[selectedVariable].forEach((varName, i) => {
      inputs[varName] = valores[i];
    });
    if (
      (inputs.T1 !== undefined && inputs.T1 < 0) ||
      (inputs.T2 !== undefined && inputs.T2 < 0)
    ) {
      setResultado("La temperatura no puede ser menor que 0 K.");
      return;
    }
    if (
      (inputs.V1 !== undefined && inputs.V1 < 0) ||
      (inputs.V2 !== undefined && inputs.V2 < 0)
    ) {
      setResultado("El volumen no puede ser negativo.");
      return;
    }
    const denominador =
      selectedVariable === "V2" ? inputs.T1
      : selectedVariable === "V1" ? inputs.T2
      : selectedVariable === "T1" ? inputs.V2
      : inputs.V1;
    if (denominador === 0) {
      setResultado("No se puede dividir entre cero.");
      return;
    }
    
    const result = solve[selectedVariable](...valores);
    const resultUnit = unitsState[selectedVariable];
    // El resultado vuelve a la unidad elegida: m³ o L para el volumen,
    // kelvin o °C para la temperatura.
    const inSelectedUnit = selectedVariable.startsWith("V")
      ? convertirUnidades(result, selectedVariable, siUnit[selectedVariable], resultUnit)
      : result;
    const displayedValue = resultUnit === "°C" ? inSelectedUnit - 273.15 : inSelectedUnit;
    const formattedResult = `${displayedValue.toFixed(2)} ${resultUnit}`;
    setResultado(formattedResult);
    agregarAHistorial(formulas.charles.formulaDisplay[selectedVariable], formattedResult);
  };

  const { variables: vars, formulaDisplay, example } = formulas.charles;

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-100 rounded-lg shadow-lg flex min-w-0 flex-col md:flex-row">
      <div className="w-full min-w-0 md:w-1/2 p-4">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center break-words">Calculadora de la Ley de Charles</h2>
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
