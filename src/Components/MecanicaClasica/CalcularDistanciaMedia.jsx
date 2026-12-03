import { useState } from "react";
import { useOutletContext } from "react-router-dom";

const formulas = {
  velocidadMedia: {
    formula: {
      velocidad: (d, t) => d / t,
      distancia: (v, t) => v * t,
      tiempo: (d, v) => d / v,
    },
    variables: {
      velocidad: ["distancia", "tiempo"],
      distancia: ["velocidad", "tiempo"],
      tiempo: ["distancia", "velocidad"],
    },
    formulaDisplay: {
      velocidad: "velocidad = distancia / tiempo",
      distancia: "distancia = velocidad * tiempo",
      tiempo: "tiempo = distancia / velocidad",
    },
    example: {
      velocidad: "Si recorres 100 metros en 10 segundos, ¿cuál es la velocidad media?\nvelocidad = 100 m / 10 s = 10 m/s",
      distancia: "Si viajas a una velocidad de 10 m/s durante 5 segundos, ¿qué distancia recorrerás?\ndistancia = 10 m/s * 5 s = 50 m",
      tiempo: "Si recorres 50 metros a una velocidad de 5 m/s, ¿cuánto tiempo tardarás?\ntiempo = 50 m / 5 m/s = 10 s",
    },
  },
};

// Factores de conversión a la unidad SI (m, s, m/s): valor en SI = valor * factor.
const conversionFactors = {
  distancia: { m: 1, km: 1000, cm: 0.01, ft: 0.3048, mi: 1609.344, yd: 0.9144 },
  tiempo: { s: 1, h: 3600 },
  velocidad: { "m/s": 1, "km/h": 1 / 3.6, "ft/s": 0.3048, "mi/h": 0.44704 },
};

// Unidad SI de cada variable: la fórmula se aplica siempre en SI.
const siUnit = {
  distancia: "m",
  tiempo: "s",
  velocidad: "m/s",
};

// Convierte un valor entre dos unidades de la misma magnitud.
const convertirUnidades = (value, variable, fromUnit, toUnit) =>
  (value * conversionFactors[variable][fromUnit]) / conversionFactors[variable][toUnit];

const unitOptions = {
  distancia: ["m", "km", "cm", "ft", "mi", "yd"],
  tiempo: ["s", "h"],
  velocidad: ["m/s", "km/h", "ft/s", "mi/h"],
};

export function CalcularDistanciaMedia() {
  const { agregarHistorial } = useOutletContext();
  const [variables, setVariables] = useState({});
  const [resultado, setResultado] = useState(null);
  const [selectedVariable, setSelectedVariable] = useState("velocidad");
  const [unitsState, setUnitsState] = useState({
    distancia: "m",
    tiempo: "s",
    velocidad: "m/s",
  });

  const handleChange = (e, variable) => {
    setVariables({ ...variables, [variable]: parseFloat(e.target.value) });
  };

  const handleUnitChange = (e, variable) => {
    setUnitsState({ ...unitsState, [variable]: e.target.value });
  };

  const calcular = () => {
    const { formula, variables: vars } = formulas.velocidadMedia;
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
    if (selectedVariable === "velocidad" && inputs.tiempo === 0) {
      setResultado("No se puede dividir entre cero.");
      return;
    }
    if (selectedVariable === "tiempo" && inputs.velocidad === 0) {
      setResultado("No se puede dividir entre cero.");
      return;
    }
    if (inputs.distancia !== undefined && inputs.distancia < 0) {
      setResultado("La distancia no puede ser negativa.");
      return;
    }
    if (inputs.tiempo !== undefined && inputs.tiempo < 0) {
      setResultado("El tiempo no puede ser negativo.");
      return;
    }
    const result = formula[selectedVariable](...valores);
    const resultUnit = selectedVariable === "velocidad"
      ? `${unitsState["distancia"]}/${unitsState["tiempo"]}`
      : unitsState[selectedVariable];
    // La velocidad se muestra en distancia/tiempo: m/s * (s por unidad de tiempo) / (m por unidad de distancia).
    const displayed =
      selectedVariable === "velocidad"
        ? result * (conversionFactors.tiempo[unitsState.tiempo] / conversionFactors.distancia[unitsState.distancia])
        : convertirUnidades(result, selectedVariable, siUnit[selectedVariable], resultUnit);
    const resultadoFinal = `${displayed.toFixed(2)} ${resultUnit}`;
    setResultado(resultadoFinal);
    agregarHistorial(`Cálculo de ${selectedVariable}: ${resultadoFinal}`);
  };

  const { variables: vars, formulaDisplay, example } = formulas.velocidadMedia;

  return (
    <div className="max-w-7xl mx-auto p-8 bg-gray-100 rounded-lg shadow-lg flex min-w-0 flex-col md:flex-row">
      <div className="w-full min-w-0 md:w-1/2 p-4">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center break-words">Calculadora de Distancia Media</h2>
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
                {variable === "velocidad" ? "Velocidad" : variable}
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
