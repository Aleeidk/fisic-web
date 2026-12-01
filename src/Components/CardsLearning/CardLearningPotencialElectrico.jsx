import React from "react";
import { Typography, Card } from "@material-tailwind/react";

export function CardLearningPotencialElectrico() {
  return (

        <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
          <Typography variant="h3" color="blue-gray" className="mb-10">
            Potencial Eléctrico
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            El potencial eléctrico es la cantidad de trabajo necesario para mover una carga unitaria desde un punto de referencia hasta un punto específico dentro del campo eléctrico, sin producir aceleración.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Matemáticamente, se define como:
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            V = W / Q
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Donde:
          </Typography>
          <ul className="list-disc list-inside mb-4">
            <li>V es el potencial eléctrico.</li>
            <li>W es el trabajo realizado para mover la carga.</li>
            <li>Q es la carga.</li>
          </ul>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La unidad de medida del potencial eléctrico en el Sistema Internacional es el voltio (V), donde 1 V = 1 J/C.
          </Typography>
          <Typography variant="h4" color="blue-gray" className="mt-8">
            Ejemplo de Potencial Eléctrico
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Si se necesita 10 joules de trabajo para mover 2 coulombs de carga desde el punto A al punto B, el potencial eléctrico entre estos puntos es:
          </Typography>
          <Typography color="gray" className="font-normal text-center mb-4">
            V = 10 J / 2 C = 5 V
          </Typography>
          <Typography color="gray" className="text-right">
            Fuente: HyperPhysics. (n.d.). Electric Potential. Retrieved from http://hyperphysics.phy-astr.gsu.edu/hbase/electric/elevol.html
          </Typography>
        </Card>

  );
}
