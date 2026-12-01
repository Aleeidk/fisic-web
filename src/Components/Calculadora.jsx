import React, { useState } from "react";
import { SidebarV } from "../page/SidebardV";

export function Calculadora1() {
  const [modal, setModal] = useState(false);
  const [resultado, setResultado] = useState(0);
  const [vInicial, setVInicial] = useState("");
  const [vFinal, setVFinal] = useState("");
  const [aceleracion, setAceleracion] = useState("");
  const [tiempo, setTiempo] = useState("");
  const [distancia, setDistancia] = useState("");
  const [calculo, setCalculo] = useState("");

  const closeModal = () => {
    setModal(false);  
  };

  const switchCalculo = (tipoCalculo) => {
    setCalculo(tipoCalculo);
  };

  const calculate = () => {
    let result;
    const viValue = parseFloat(vInicial || 0);
    const vfValue = parseFloat(vFinal || 0);
    const aValor = parseFloat(aceleracion || 0);
    const tValor = parseFloat(tiempo || 0);
    const dValor = parseFloat(distancia || 0);

    switch (calculo) {
      case "aceleracion":
        result = (vfValue - viValue) / tValor;
        break;
      case "velocidadFinal":
        result = viValue + aValor * tValor;
        break;
      case "distancia":
        result = ((viValue + vfValue) / 2) * tValor;
        break;
      case "velocidadInicial":
        result = (2 * dValor) / tValor - vfValue;
        break;
      default:
        result = 0;
        break;
    }

    setResultado(result);
    setModal(true);
  };

  return (
    <div className="flex">
      <SidebarV />
    <div className="w-full h-full flex flex-col items-center justify-center">
      <h3 className="text-3xl font-bold mb-4">Calculadoras Web </h3>
      <div className="w-full max-w-md">
        
        {calculo !== "aceleracion" && calculo !== "distancia" && calculo !== "velocidadFinal" || (
          <div className="mb-4">
          <label htmlFor="vInicial" className="block mb-1">
            Velocidad inicial (m/s):
          </label>
          <input
            type="number"
            id="vInicial"
            value={vInicial}
            onChange={(e) => setVInicial(e.target.value)}
            placeholder="Ingrese la Velocidad inicial (m/s)"
            className={`w-full p-2 border rounded ${calculo !== "velocidadInicial" ? '' : 'hidden'}`}
          />
        </div>
        )}
        

        {calculo !== "aceleracion" && calculo !== "distancia" && calculo !== "velocidadInicial" || (
          <div className="mb-4">
            <label htmlFor="vFinal" className="block mb-1">
              Velocidad Final (m/s):
            </label>
            <input
              type="number"
              id="vFinal"
              value={vFinal}
              onChange={(e) => setVFinal(e.target.value)}
              placeholder="Velocidad final (m/s)"
              className="w-full p-2 border rounded"
            />
          </div>
        )}

        {calculo !== "aceleracion" && calculo !== "distancia" && calculo !== "velocidadInicial" && calculo !== "velocidadFinal" || (
          <div className="mb-4">
            <label htmlFor="tiempo" className="block mb-1">
              Tiempo (s):
            </label>
            <input
              type="number"
              id="tiempo"
              value={tiempo}
              onChange={(e) => setTiempo(e.target.value)}
              placeholder="Tiempo (s)"
              className="w-full p-2 border rounded"
            />
          </div>
        )}

        {calculo !== "velocidadInicial" || (
          <div className="mb-4">
            <label htmlFor="distancia" className="block mb-1">
              Distancia (m):
            </label>
            <input
              type="number"
              id="distancia"
              value={distancia}
              onChange={(e) => setDistancia(e.target.value)}
              placeholder="Distancia (m)"
              className="w-full p-2 border rounded"
            />
          </div>
        )}

        {calculo !== "velocidadFinal" || (
          <div className="mb-4">
            <label htmlFor="aceleracion" className="block mb-1">
              Aceleración (m/s^2):
            </label>
            <input
              type="number"
              id="aceleracion"
              value={aceleracion}
              onChange={(e) => setAceleracion(e.target.value)}
              placeholder="Aceleración (m/s2)"
              className="w-full p-2 border rounded"
            />
          </div>
        )}

        <button
          onClick={() => switchCalculo("aceleracion")}
          className="mb-2 w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700"
          type="button"
        >
          Calcular Aceleración
        </button>

        <button
          onClick={() => switchCalculo("velocidadFinal")}
          className="mb-2 w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700"
          type="button"
        >
          Calcular Velocidad Final
        </button>

        <button
          onClick={() => switchCalculo("distancia")}
          className="mb-2 w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700"
          type="button"
        >
          Calcular Distancia
        </button>

        <button
          onClick={() => switchCalculo("velocidadInicial")}
          className="mb-2 w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700"
          type="button"
        >
          Calcular Velocidad Inicial
        </button>

        <button
          onClick={calculate}
          className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700"
          type="button"
        >
          Calcular
        </button>
      </div>
      </div>

      {modal && (
        <div className="w-full h-full fixed bg-slate-800/50 z-50 top-0 flex ">
          <div className="w-3/5 h-1/3 bg-white flex m-auto rounded-xl shadow-xl relative animate-bounce-fade-in" id="modal">
            <div className="flex flex-row aling-center justify-items-center bg-slate-800 absolute right-0 text-white rounded-b-xl px-7 py-5 top-0 pointer hover:animate-scale text-xl" >
              <button onClick={closeModal} data-close-button className="hover:animate-scale text-xl">
                &times;
              </button>
            </div>
            <div className=" flex w-full h-full text-center justify-items-center items-center ">
              <p className="w-full font-bold">Resultado</p>
              <p className="w-full" id="resultado">
                {resultado } 
              </p>
              
              <p>
                
              </p>
              
            </div>
          </div>
        </div>
      )}

      
    </div>
  );
}
