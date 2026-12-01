import React from "react";
import { Card, CardBody, Typography } from "@material-tailwind/react";

export function CardLearning4() {
  return (
    <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
      <CardBody>
        <Typography variant="h5" color="blue-gray" className="mb-2">
          ¿Qué son las leyes de la termodinámica?
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          Las leyes de la termodinámica (o los principios de la termodinámica) describen el comportamiento de tres cantidades físicas fundamentales, la temperatura, la energía y la entropía, que caracterizan a los sistemas termodinámicos. El término «termodinámica» proviene del griego thermos, que significa “calor”, y dynamos, que significa “fuerza”.
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          Matemáticamente, estos principios se describen mediante un conjunto de ecuaciones que explican el comportamiento de los sistemas termodinámicos, definidos como cualquier objeto de estudio (desde una molécula o un ser humano, hasta la atmósfera o el agua hirviendo en una cacerola).
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          Existen cuatro leyes de la termodinámica y son cruciales para comprender las leyes físicas del universo y la imposibilidad de ciertos fenómenos como el del movimiento perpetuo.
        </Typography>
        <Typography variant="h5" color="blue-gray" className="mb-2">
          Origen de las leyes de la termodinámica
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          Los cuatro principios de la termodinámica poseen orígenes distintos, y algunos fueron formulados a partir de los anteriores. El primero en establecerse, de hecho, fue el segundo, obra del físico e ingeniero francés Nicolás Léonard Sadi Carnot en 1824.
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          Sin embargo, en 1860 este principio volvió a formularse por Rudolf Clausius y William Thompson, añadiendo entonces la que hoy llamamos la Primera Ley de la Termodinámica. Más adelante apareció la tercera, también conocida como «postulado de Nerst» porque surgió gracias a los estudios de Walther Nernst entre 1906 y 1912.
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          Finalmente, la llamada “ley cero” apareció en 1930, propuesta por Guggenheim y Fowler. Cabe decir que no en todos los ámbitos es reconocida como una verdadera ley.
        </Typography>
        <Typography color="gray" className="text-right">
          Leskow, E. C. (2021b, julio 15). Leyes de la Termodinámica - Concepto y características. Concepto. https://concepto.de/leyes-de-la-termodinamica/
        </Typography>
      </CardBody>
    </Card>
  );
}