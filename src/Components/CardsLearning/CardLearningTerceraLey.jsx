import React from "react";
import { Card, CardBody, Typography } from "@material-tailwind/react";

export function CardLearningTerceraLey() {
  return (
    <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
      <CardBody>
        <Typography variant="h5" color="blue-gray" className="mb-2">
          Tercera Ley de la Termodinámica
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          La Tercera Ley de la Termodinámica establece que, a medida que la temperatura de un sistema se aproxima al cero absoluto (0 K), la entropía de un sistema en equilibrio tiende a un valor mínimo constante. Para un cristal perfecto, este valor mínimo es cero.
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          Esta ley implica que es imposible alcanzar el cero absoluto en un número finito de procesos, ya que a medida que nos acercamos a esta temperatura, la extracción de energía térmica se hace progresivamente más difícil.
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          La Tercera Ley de la Termodinámica es fundamental en la física de bajas temperaturas y tiene aplicaciones importantes en la criogenia y la termodinámica química.
        </Typography>
        <Typography variant="h5" color="blue-gray" className="mb-2">
          Ejemplo de la Tercera Ley de la Termodinámica
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          Al enfriar un sistema a temperaturas cercanas al cero absoluto, las partículas del sistema pierden casi toda su energía térmica y la entropía del sistema se reduce a un mínimo constante.
        </Typography>
        <Typography color="gray" className="text-right">
          Leskow, E. C. (2021b, julio 15). Leyes de la Termodinámica - Concepto y características. Concepto. https://concepto.de/leyes-de-la-termodinamica/
        </Typography>
      </CardBody>
    </Card>
  );
}
