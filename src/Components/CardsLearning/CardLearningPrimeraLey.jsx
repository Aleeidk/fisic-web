import React from "react";
import { Card, CardBody, Typography } from "@material-tailwind/react";

export function CardLearningPrimeraLey() {
  return (
    <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
      <CardBody>
        <Typography variant="h5" color="blue-gray" className="mb-2">
          Primera Ley de la Termodinámica
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          La Primera Ley de la Termodinámica, también conocida como el principio de conservación de la energía, establece que la energía no puede ser creada ni destruida, solo puede ser transformada de una forma a otra. En términos de un sistema cerrado, la cantidad total de energía permanece constante.
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          Matemáticamente, esta ley se expresa como: ΔU = Q - W, donde ΔU es el cambio en la energía interna del sistema, Q es el calor añadido al sistema, y W es el trabajo realizado por el sistema. Esta ecuación implica que cualquier cambio en la energía interna de un sistema es igual a la suma del calor añadido menos el trabajo realizado.
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          Esta ley es fundamental para comprender cómo la energía se transfiere y transforma en procesos físicos y químicos. Tiene aplicaciones cruciales en diversas áreas, como la ingeniería, la química y la física, ayudando a diseñar motores térmicos, refrigeradores y entender reacciones químicas.
        </Typography>
        <Typography variant="h5" color="blue-gray" className="mb-2">
          Ejemplo de la Primera Ley de la Termodinámica
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          Si un sistema recibe 500 J de calor y realiza 300 J de trabajo, el cambio en la energía interna del sistema será:
        </Typography>
        <Typography color="gray" className="mb-4 text-center font-bold">
          ΔU = 500 J - 300 J = 200 J
        </Typography>
        <Typography color="gray" className="text-right">
          Leskow, E. C. (2021b, julio 15). Leyes de la Termodinámica - Concepto y características. Concepto. https://concepto.de/leyes-de-la-termodinamica/
        </Typography>
      </CardBody>
    </Card>
  );
}
