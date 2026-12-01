import React from "react";
import { Typography, Card } from "@material-tailwind/react";

export function CardLearning8() {
  return (

        <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
          <Typography variant="h3" color="blue-gray" className="mb-10">
            ¿Qué es una carga eléctrica?
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            En física, se llama carga eléctrica a una propiedad de la materia que está presente en las partículas subatómicas y se evidencia por fuerzas de atracción o de repulsión entre ellas, a través de campos electromagnéticos.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La materia compuesta por átomos es eléctricamente neutra, es decir, no está cargada a menos que algún factor externo la cargue. Los átomos poseen la misma cantidad de partículas con carga eléctrica negativa (electrones) que de partículas con carga eléctrica positiva (protones).
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Sin embargo, la materia puede cargarse eléctricamente, es decir, puede ganar o perder carga, y así quedar cargada en forma negativa o positiva. La materia cargada genera un campo eléctrico, un campo de fuerzas eléctricas. La fuerza electromagnética es una de las cuatro interacciones fundamentales de la naturaleza.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Las cargas eléctricas no pueden crearse ni destruirse. La cantidad de carga eléctrica en el universo es constante, no cambia con el tiempo.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Los materiales responden de distinto modo a la inducción electromagnética. Algunos son conductores de la electricidad y otros son aislantes, es decir, no la conducen.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Conforme al Sistema Internacional de Medidas (SI), las cargas eléctricas se miden en una unidad llamada Coulombios o Coulombs (C). Su nombre se estableció en honor al físico francés Charles-Augustin de Coulomb (1736-1806), uno de los mayores estudiosos de este tipo de fenómenos físicos.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Una unidad de Coulomb se define como la cantidad de carga que transporta una corriente eléctrica de un amperio por un conductor eléctrico en un segundo. Un amperio corresponde a 6,242 x 10^18 electrones libres.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Las cargas eléctricas interactúan entre sí de acuerdo a su tipo: pueden ser positivas o negativas, como las llamó Benjamín Franklin. Estas denominaciones son arbitrarias, es decir, no hay nada que distinga a la positiva de la negativa, pero se las piensa igual que a un dipolo magnético, como una batería, que posee un polo positivo (o norte) y un polo negativo (o sur).
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La positiva se denota con el signo + y la negativa con el signo -, convencionalmente. Las cargas eléctricas de signos iguales se repelen. Las cargas eléctricas de signos opuestos se atraen.
          </Typography>
          <Typography variant="h4" color="blue-gray" className="mt-8">
            Propiedades de la carga eléctrica
          </Typography>
          <Typography color="gray" className="font-normal text-justify mt-4 mb-4">
            La carga eléctrica es una propiedad intrínseca de la materia, y reside en las partículas subatómicas: los electrones tienen carga negativa y los protones carga positiva (los neutrones carga neutra, como su nombre sugiere).
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Cuando un objeto se carga eléctricamente, se debe a un desplazamiento en sus electrones, ya sea de pérdida (ganando carga positiva) o incorporación (ganando carga negativa). Por ende, un material con exceso de electrones en sus átomos exteriores presentará carga negativa, mientras que uno con déficit de ellos presentará carga positiva.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            En un sistema cerrado, la carga eléctrica se mantiene constante, así como ocurre en cualquier reacción química.
          </Typography>
          <Typography variant="h4" color="blue-gray" className="mt-8">
            Ley de Coulomb
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La Ley de Coulomb o Principio Fundamental de la Electrostática rige la magnitud de las fuerzas de atracción o de repulsión entre dos cargas eléctricas determinadas, sin importar el signo de su carga (obviamente, si son del mismo signo será una fuerza de repulsión, y si son de signo opuesto será una fuerza de atracción).
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Según esta ley, dicha fuerza es proporcional al producto del valor de las cargas, e inversamente proporcional al cuadrado de la distancia que las separa. Esto se expresa matemáticamente de la siguiente forma:
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            F = K . [ (Q1 x Q2) / r^2 ]
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Donde:
          </Typography>
          <ul className="list-disc list-inside mb-4">
            <li>F es la fuerza eléctrica.</li>
            <li>Q son las cargas.</li>
            <li>r es la distancia que las separa.</li>
            <li>K es una constante de proporcionalidad definida como 9.109 N.m²/C².</li>
          </ul>
          <Typography variant="h4" color="blue-gray" className="mt-8">
            Fuentes
          </Typography>
          <a
            href="https://concepto.de/carga-electrica/#ixzz8gMD6GKr9"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-4 block"
          >
            Leskow, E. C. (2021, 15 julio). Carga Eléctrica - Concepto, tipos, propiedades y Ley de Coulomb. Concepto.
          </a>
        </Card>
  );
}