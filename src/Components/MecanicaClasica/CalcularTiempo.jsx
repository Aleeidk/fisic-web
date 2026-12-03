// src/Components/MecanicaClasica/CalcularTiempo.jsx
import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const formulas = {
  tiempo: {
    formula: (vf, vi, a) => (vf - vi) / a,
    variables: ["velocidadFinal", "velocidadInicial", "aceleracion"],
    formulaDisplay: "tiempo = (velocidadFinal - velocidadInicial) / aceleracion",
    example: "Si alcanzas una velocidad final de 20 m/s desde una velocidad inicial de 5 m/s con una aceleración de 3 m/s², ¿cuánto tiempo tomaría?\ntiempo = (20 m/s - 5 m/s) / 3 m/s² = 5 s",
  },
  velocidadFinal: {
    formula: (vi, a, t) => vi + a * t,
    variables: ["velocidadInicial", "aceleracion", "tiempo"],
    formulaDisplay: "velocidadFinal = velocidadInicial + aceleracion * tiempo",
    example: "Si partes de una velocidad inicial de 5 m/s y aceleras a 3 m/s² durante 5 segundos, ¿cuál será tu velocidad final?\nvelocidadFinal = 5 m/s + 3 m/s² * 5 s = 20 m/s",
  },
  velocidadInicial: {
    formula: (vf, a, t) => vf - a * t,
    variables: ["velocidadFinal", "aceleracion", "tiempo"],
    formulaDisplay: "velocidadInicial = velocidadFinal - aceleracion * tiempo",
    example: "Si alcanzas una velocidad final de 20 m/s con una aceleración de 3 m/s² durante 5 segundos, ¿cuál era tu velocidad inicial?\nvelocidadInicial = 20 m/s - 3 m/s² * 5 s = 5 m/s",
  },
  aceleracion: {
    formula: (vf, vi, t) => (vf - vi) / t,
    variables: ["velocidadFinal", "velocidadInicial", "tiempo"],
    formulaDisplay: "aceleracion = (velocidadFinal - velocidadInicial) / tiempo",
    example: "Si partes de una velocidad inicial de 5 m/s y alcanzas una velocidad final de 20 m/s en 5 segundos, ¿cuál es la aceleración?\naceleracion = (20 m/s - 5 m/s) / 5 s = 3 m/s²",
  },
};

// Factores de conversión a la unidad SI (m/s, m/s², s): valor en SI = valor * factor.
const conversionFactors = {
  velocidadFinal: { "m/s": 1, "km/h": 1 / 3.6, "ft/s": 0.3048, "mi/h": 0.44704 },
  velocidadInicial: { "m/s": 1, "km/h": 1 / 3.6, "ft/s": 0.3048, "mi/h": 0.44704 },
  aceleracion: { "m/s²": 1, "ft/s²": 0.3048 },
  tiempo: { s: 1, h: 3600 },
};

// Unidad SI de cada variable: la fórmula se aplica siempre en SI.
const siUnit = {
  velocidadFinal: "m/s",
  velocidadInicial: "m/s",
  aceleracion: "m/s²",
  tiempo: "s",
};

// Convierte un valor entre dos unidades de la misma magnitud.
const convertirUnidades = (value, variable, fromUnit, toUnit) =>
  (value * conversionFactors[variable][fromUnit]) / conversionFactors[variable][toUnit];

const unitOptions = {
  velocidadFinal: ["m/s", "km/h", "ft/s", "mi/h"],
  velocidadInicial: ["m/s", "km/h", "ft/s", "mi/h"],
  aceleracion: ["m/s²", "ft/s²"],
  tiempo: ["s", "h"],
};

export function CalcularTiempo() {
  const { agregarHistorial } = useOutletContext();
  const [variables, setVariables] = useState({});
  const [resultado, setResultado] = useState(null);
  const [selectedVariable, setSelectedVariable] = useState("tiempo");
  const [unitsState, setUnitsState] = useState({
    velocidadFinal: "m/s",
    velocidadInicial: "m/s",
    aceleracion: "m/s²",
    tiempo: "s",
  });

  const handleChange = (e, variable) => {
    setVariables({ ...variables, [variable]: parseFloat(e.target.value) });
  };

  const handleUnitChange = (e, variable) => {
    setUnitsState({ ...unitsState, [variable]: e.target.value });
  };

  const calcular = () => {
    const { formula, variables: vars } = formulas[selectedVariable];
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
    if (selectedVariable === "tiempo" && inputs.aceleracion === 0) {
      setResultado("No se puede dividir entre cero.");
      return;
    }
    if (selectedVariable === "aceleracion" && inputs.tiempo === 0) {
      setResultado("No se puede dividir entre cero.");
      return;
    }
    if (inputs.tiempo !== undefined && inputs.tiempo < 0) {
      setResultado("El tiempo no puede ser negativo.");
      return;
    }
    const result = formula(...valores);
    const resultUnit = unitsState[selectedVariable];
    const resultadoFinal = `${convertirUnidades(result, selectedVariable, siUnit[selectedVariable], resultUnit).toFixed(2)} ${resultUnit}`;
    setResultado(resultadoFinal);
    agregarHistorial(`Cálculo de ${selectedVariable}: ${resultadoFinal}`);
  };

  const { variables: vars, formulaDisplay, example } = formulas[selectedVariable];

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-100 rounded-lg shadow-lg flex min-w-0 flex-col md:flex-row">
      <div className="w-full min-w-0 md:w-1/2 p-4">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center break-words">Calculadora de Tiempo</h2>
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
          <p className="text-center break-words">{formulaDisplay}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-bold text-center">Ejemplo:</h3>
          <pre className="whitespace-pre-wrap break-words max-w-full text-left font-sans">{example}</pre>
        </div>
      </div>
    </div>
  );
}
