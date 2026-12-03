import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const conversionFactors = {
  atm: 101325, // 1 atm = 101325 Pa
  bar: 100000, // 1 bar = 100000 Pa
  Pa: 1,
  "m³": 1,
  L: 0.001, // 1 L = 0.001 m³
};

const formulas = {
  boyle: {
    // Una fórmula por variable: la fórmula única (P1 * V1) / P2 era
    // correcta para V2, P1 y P2 según el orden de sus argumentos, pero
    // invertía V1 (P1·V1 = P2·V2 → V1 = P2·V2/P1). Cada solve recibe los
    // argumentos en el orden de `variables` de su modo.
    solve: {
      V2: (P1, V1, P2) => (P1 * V1) / P2,
      P1: (V2, P2, V1) => (V2 * P2) / V1,
      V1: (P1, V2, P2) => (P2 * V2) / P1,
      P2: (P1, V1, V2) => (P1 * V1) / V2,
    },
    variables: {
      V2: ["P1", "V1", "P2"],
      P1: ["V2", "P2", "V1"],
      V1: ["P1", "V2", "P2"],
      P2: ["P1", "V1", "V2"],
    },
    formulaDisplay: {
      V2: "V2 = (P1 * V1) / P2",
      P1: "P1 = (P2 * V2) / V1",
      V1: "V1 = (P2 * V2) / P1",
      P2: "P2 = (P1 * V1) / V2",
    },
    example: {
      V2: "Si un gas tiene un volumen inicial de 2 m³ y una presión inicial de 1 atm, y luego la presión aumenta a 2 atm, ¿cuál es el volumen final?\nV2 = (1 atm * 2 m³) / 2 atm = 1 m³",
      P1: "Si un gas tiene un volumen inicial de 2 m³ y una presión final de 2 atm con un volumen final de 1 m³, ¿cuál era la presión inicial?\nP1 = (2 atm * 1 m³) / 2 m³ = 1 atm",
      V1: "Si un gas tiene una presión inicial de 1 atm y un volumen final de 1 m³ con una presión final de 2 atm, ¿cuál era el volumen inicial?\nV1 = (2 atm * 1 m³) / 1 atm = 2 m³",
      P2: "Si un gas tiene una presión inicial de 1 atm y un volumen inicial de 2 m³, ¿cuál será la presión final si el volumen final es de 1 m³?\nP2 = (1 atm * 2 m³) / 1 m³ = 2 atm",
    },
  },
};

const unitOptions = {
  P1: ["atm", "Pa", "bar"],
  V1: ["m³", "L"],
  P2: ["atm", "Pa", "bar"],
  V2: ["m³", "L"],
};

export function CalcularBoyle() {
  const { agregarAHistorial } = useOutletContext();
  const [variables, setVariables] = useState({});
  const [resultado, setResultado] = useState(null);
  const [selectedVariable, setSelectedVariable] = useState("V2");
  const [unitsState, setUnitsState] = useState({
    P1: "atm",
    V1: "m³",
    P2: "atm",
    V2: "m³",
  });

  const handleChange = (e, variable) => {
    setVariables({ ...variables, [variable]: parseFloat(e.target.value) });
  };

  const handleUnitChange = (e, variable) => {
    setUnitsState({ ...unitsState, [variable]: e.target.value });
  };

  const convertirUnidades = (value, fromUnit, toUnit) => {
    return (value * conversionFactors[fromUnit]) / conversionFactors[toUnit];
  };

  const calcular = () => {
    const { solve, variables: vars } = formulas.boyle;
    const valores = vars[selectedVariable].map((varName) => {
      const value = variables[varName];
      const fromUnit = unitsState[varName];
      const toUnit = varName === selectedVariable
        ? unitsState[selectedVariable]
        : varName.startsWith("P") ? "Pa" : "m³";
      return convertirUnidades(value, fromUnit, toUnit);
    });


    if (valores.some((value) => isNaN(value) || value === undefined)) {
      setResultado("Por favor, ingrese todos los valores necesarios.");
      return;
    }

    const result = solve[selectedVariable](...valores);
    const resultUnit = unitsState[selectedVariable];
    const finalResult = convertirUnidades(result, "Pa", resultUnit);
    const formattedResult = `${finalResult.toFixed(2)} ${resultUnit}`;
    setResultado(formattedResult);
    agregarAHistorial(formulas.boyle.formulaDisplay[selectedVariable], formattedResult);
  };

  const { variables: vars, formulaDisplay, example } = formulas.boyle;

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-100 rounded-lg shadow-lg flex min-w-0 flex-col md:flex-row">
      <div className="w-full min-w-0 md:w-1/2 p-4">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center break-words">Calculadora de la Ley de Boyle</h2>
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
