import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const formulas = {
  potenciaElectrica: {
    formula: {
      potencia: (V, I) => V * I,
      voltaje: (P, I) => P / I,
      corriente: (P, V) => P / V,
    },
    variables: {
      potencia: ["voltaje", "corriente"],
      voltaje: ["potencia", "corriente"],
      corriente: ["potencia", "voltaje"],
    },
    formulaDisplay: {
      potencia: "potencia = voltaje * corriente",
      voltaje: "voltaje = potencia / corriente",
      corriente: "corriente = potencia / voltaje",
    },
    example: {
      potencia: "Si tienes un voltaje de 220V y una corriente de 2A, ¿cuál es la potencia eléctrica?\npotencia = 220V * 2A = 440W",
      voltaje: "Si tienes una potencia de 440W y una corriente de 2A, ¿cuál es el voltaje?\nvoltaje = 440W / 2A = 220V",
      corriente: "Si tienes una potencia de 440W y un voltaje de 220V, ¿cuál es la corriente?\ncorriente = 440W / 220V = 2A",
    },
  },
};

const unitOptions = {
  voltaje: ["V"],
  corriente: ["A"],
  potencia: ["W"],
};

export function CalcularPotenciaElectrica() {
  const { agregarAHistorial } = useOutletContext();
  const [variables, setVariables] = useState({});
  const [resultado, setResultado] = useState(null);
  const [selectedVariable, setSelectedVariable] = useState("potencia");
  const [unitsState, setUnitsState] = useState({
    voltaje: "V",
    corriente: "A",
    potencia: "W",
  });

  const handleChange = (e, variable) => {
    setVariables({ ...variables, [variable]: parseFloat(e.target.value) });
  };

  const handleUnitChange = (e, variable) => {
    setUnitsState({ ...unitsState, [variable]: e.target.value });
  };

  const calcular = () => {
    const { formula, variables: vars } = formulas.potenciaElectrica;
    const valores = vars[selectedVariable].map((varName) => variables[varName]);
    if (valores.some(isNaN)) {
      setResultado("Por favor, ingrese todos los valores necesarios.");
      return;
    }
    const result = formula[selectedVariable](...valores);
    const resultUnit = unitsState[selectedVariable];
    const formattedResult = `${result.toFixed(2)} ${resultUnit}`;
    setResultado(formattedResult);
    agregarAHistorial(formulas.potenciaElectrica.formulaDisplay[selectedVariable], formattedResult);
  };

  const { variables: vars, formulaDisplay, example } = formulas.potenciaElectrica;

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-100 rounded-lg shadow-lg flex min-w-0 flex-col md:flex-row">
      <div className="w-full min-w-0 md:w-1/2 p-4">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center break-words">Calculadora de Potencia Eléctrica</h2>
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
                {variable === "potencia" ? "Potencia" : variable}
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
