// src/Components/MecanicaClasica/CalcularVelocidadInicial.jsx
import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const formulas = {
  velocidadInicial: {
    formula: (vf, a, t) => vf - a * t,
    variables: ["velocidadFinal", "aceleracion", "tiempo"],
    formulaDisplay: "velocidadInicial = velocidadFinal - aceleracion * tiempo",
    example: "Si alcanzas una velocidad final de 15 m/s después de acelerar a 2 m/s^2 durante 5 segundos, ¿cuál era tu velocidad inicial?\nvelocidadInicial = 15 m/s - 2 m/s^2 * 5 s = 5 m/s",
  },
};

// Factores de conversión a la unidad SI (m/s, m/s^2, s): valor en SI = valor * factor.
const conversionFactors = {
  velocidadInicial: { "m/s": 1, "km/h": 1 / 3.6, "ft/s": 0.3048, "mi/h": 0.44704 },
  velocidadFinal: { "m/s": 1, "km/h": 1 / 3.6, "ft/s": 0.3048, "mi/h": 0.44704 },
  aceleracion: { "m/s^2": 1, "ft/s^2": 0.3048 },
  tiempo: { s: 1, h: 3600 },
};

// Unidad SI de cada variable: la fórmula se aplica siempre en SI.
const siUnit = {
  velocidadInicial: "m/s",
  velocidadFinal: "m/s",
  aceleracion: "m/s^2",
  tiempo: "s",
};

// Convierte un valor entre dos unidades de la misma magnitud.
const convertirUnidades = (value, variable, fromUnit, toUnit) =>
  (value * conversionFactors[variable][fromUnit]) / conversionFactors[variable][toUnit];

const unitOptions = {
  velocidadFinal: ["m/s", "km/h", "ft/s", "mi/h"],
  aceleracion: ["m/s^2", "ft/s^2"],
  tiempo: ["s", "h"],
};

export function CalcularVelocidadInicial() {
  const { agregarHistorial } = useOutletContext();
  const [variables, setVariables] = useState({});
  const [resultado, setResultado] = useState(null);
  const [selectedVariable, setSelectedVariable] = useState("velocidadInicial");
  const [unitsState, setUnitsState] = useState({
    velocidadFinal: "m/s",
    velocidadInicial: "m/s",
    aceleracion: "m/s^2",
    tiempo: "s",
  });


  const handleChange = (e, variable) => {
    setVariables({ ...variables, [variable]: parseFloat(e.target.value) });
  };

  const handleUnitChange = (e, variable) => {
    setUnitsState({ ...unitsState, [variable]: e.target.value });
  };

  const calcular = () => {
    const formulaData = formulas[selectedVariable];
    if (!formulaData) {
      setResultado("Error: Fórmula no encontrada");
      return;
    }

    const { formula, variables: vars } = formulaData;
    if (!Array.isArray(vars)) {
      setResultado("Error: Configuración de variables incorrecta");
      return;
    }

    // Cada entrada se convierte a su unidad SI antes de aplicar la fórmula.
    const valores = vars.map((varName) =>
      convertirUnidades(variables[varName], varName, unitsState[varName], siUnit[varName]),
    );
    if (valores.some(isNaN)) {
      setResultado("Por favor, ingrese todos los valores necesarios.");
      return;
    }
    const inputs = {};
    vars.forEach((varName, i) => {
      inputs[varName] = valores[i];
    });
    if (inputs.tiempo < 0) {
      setResultado("El tiempo no puede ser negativo.");
      return;
    }

    const result = formula(...valores);
    const resultUnit = unitsState[selectedVariable];
    const resultadoFinal = `${convertirUnidades(result, selectedVariable, siUnit[selectedVariable], resultUnit).toFixed(2)} ${resultUnit}`;
    setResultado(resultadoFinal);
    agregarHistorial(`Cálculo de ${selectedVariable}: ${resultadoFinal}`);
  };

  const formulaData = formulas[selectedVariable] || {};
  const vars = Array.isArray(formulaData.variables) ? formulaData.variables : [];

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-100 rounded-lg shadow-lg flex min-w-0 flex-col md:flex-row">
      <div className="w-full min-w-0 md:w-1/2 p-4">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center break-words">Calculadora de Velocidad Inicial</h2>
        <div className="mb-4">
          <label htmlFor="variableCalculada" className="block mb-2">Seleccione la variable a calcular:</label>
          <select
            id="variableCalculada"
            onChange={(e) => setSelectedVariable(e.target.value)}
            value={selectedVariable}
            className="w-full mb-4 p-2 border rounded"
          >
            {Object.keys(formulas).map((variable) => (
              <option key={variable} value={variable}>
                {variable}
              </option>
            ))}
          </select>
        </div>

        {vars.map((variable) => (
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
          <p className="text-center">{formulaData.formulaDisplay}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-bold text-center">Ejemplo:</h3>
          <pre className="whitespace-pre-wrap break-words max-w-full text-left font-sans">{formulaData.example}</pre>
        </div>
      </div>
    </div>
  );
}
