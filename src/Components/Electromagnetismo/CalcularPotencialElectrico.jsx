import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const formulas = {
  potencialElectrico: {
    formula: {
      potencial: (q, r) => (8.99e9 * q) / r,
      carga: (V, r) => (V * r) / 8.99e9,
      distancia: (V, q) => (8.99e9 * q) / V,
    },
    variables: {
      potencial: ["carga", "distancia"],
      carga: ["potencial", "distancia"],
      distancia: ["potencial", "carga"],
    },
    formulaDisplay: {
      potencial: "potencial = (k * carga) / distancia",
      carga: "carga = (potencial * distancia) / k",
      distancia: "distancia = (k * carga) / potencial",
    },
    example: {
      potencial: "Si tienes una carga de 2C a una distancia de 0.5m, ¿cuál es el potencial eléctrico?\npotencial = (8.99e9 * 2C) / 0.5m = 3.6e10 V",
      carga: "Si tienes un potencial eléctrico de 3.6e10V a una distancia de 0.5m, ¿cuál es la carga?\ncarga = (3.6e10V * 0.5m) / 8.99e9 = 2C",
      distancia: "Si tienes un potencial eléctrico de 3.6e10V y una carga de 2C, ¿cuál es la distancia?\ndistancia = (8.99e9 * 2C) / 3.6e10V = 0.5m",
    },
  },
};

// Factores de conversión a la unidad SI (C, m, V): valor en SI = valor * factor.
const conversionFactors = {
  carga: { C: 1, mC: 1e-3, "µC": 1e-6, nC: 1e-9, pC: 1e-12 },
  distancia: { m: 1, cm: 0.01, mm: 0.001 },
  potencial: { V: 1 },
};

// Unidad SI de cada variable: la fórmula se aplica siempre en SI.
const siUnit = {
  carga: "C",
  distancia: "m",
  potencial: "V",
};

// Convierte un valor entre dos unidades de la misma magnitud.
const convertirUnidades = (value, variable, fromUnit, toUnit) =>
  (value * conversionFactors[variable][fromUnit]) / conversionFactors[variable][toUnit];

const unitOptions = {
  carga: ["C", "mC", "µC", "nC", "pC"],
  distancia: ["m", "cm", "mm"],
  potencial: ["V"],
};

export function CalcularPotencialElectrico() {
  const { agregarAHistorial } = useOutletContext();
  const [variables, setVariables] = useState({});
  const [resultado, setResultado] = useState(null);
  const [selectedVariable, setSelectedVariable] = useState("potencial");
  const [unitsState, setUnitsState] = useState({
    carga: "C",
    distancia: "m",
    potencial: "V",
  });

  const handleChange = (e, variable) => {
    setVariables({ ...variables, [variable]: parseFloat(e.target.value) });
  };

  const handleUnitChange = (e, variable) => {
    setUnitsState({ ...unitsState, [variable]: e.target.value });
  };

  const calcular = () => {
    const { formula, variables: vars } = formulas.potencialElectrico;
    // Cada entrada se convierte a su unidad SI antes de aplicar la fórmula.
    const valores = vars[selectedVariable].map((varName) =>
      convertirUnidades(variables[varName], varName, unitsState[varName], siUnit[varName]),
    );
    if (valores.some(isNaN)) {
      setResultado("Por favor, ingrese todos los valores necesarios.");
      return;
    }
    const inputs = {};
    vars[selectedVariable].forEach((varName, i) => {
      inputs[varName] = valores[i];
    });
    if (selectedVariable === "potencial" && inputs.distancia === 0) {
      setResultado("No se puede dividir entre cero.");
      return;
    }
    if (selectedVariable === "distancia" && inputs.potencial === 0) {
      setResultado("No se puede dividir entre cero.");
      return;
    }
    if (inputs.carga !== undefined && inputs.carga < 0) {
      setResultado("La carga no puede ser negativa.");
      return;
    }
    if (inputs.distancia !== undefined && inputs.distancia < 0) {
      setResultado("La distancia no puede ser negativa.");
      return;
    }
    if (
      (selectedVariable === "carga" || selectedVariable === "distancia") &&
      inputs.potencial !== undefined &&
      inputs.potencial < 0
    ) {
      setResultado("El potencial no puede ser negativo.");
      return;
    }
    const result = formula[selectedVariable](...valores);
    const resultUnit = unitsState[selectedVariable];
    const formattedResult = `${convertirUnidades(result, selectedVariable, siUnit[selectedVariable], resultUnit).toFixed(2)} ${resultUnit}`;
    setResultado(formattedResult);
    agregarAHistorial(formulas.potencialElectrico.formulaDisplay[selectedVariable], formattedResult);
  };

  const { variables: vars, formulaDisplay, example } = formulas.potencialElectrico;

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-100 rounded-lg shadow-lg flex min-w-0 flex-col md:flex-row">
      <div className="w-full min-w-0 md:w-1/2 p-4">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center break-words">Calculadora de Potencial Eléctrico</h2>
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
