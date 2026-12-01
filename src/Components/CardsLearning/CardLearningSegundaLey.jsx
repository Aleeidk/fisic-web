import React from "react";
import { Card, CardBody, Typography } from "@material-tailwind/react";

export function CardLearningSegundaLey() {
  return (
    <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
      <CardBody>
        <Typography variant="h5" color="blue-gray" className="mb-2">
          Segunda Ley de la Termodinámica
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          La Segunda Ley de la Termodinámica establece que la entropía de un sistema aislado siempre tiende a aumentar con el tiempo, alcanzando un máximo en el equilibrio. Esto significa que los procesos naturales tienden a moverse hacia un estado de mayor desorden y dispersión de energía.
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          Esta ley implica que no es posible construir una máquina térmica que opere en un ciclo y convierta todo el calor absorbido en trabajo sin ninguna otra transformación o efecto. En términos prácticos, siempre habrá pérdidas de energía en forma de calor no utilizable.
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          La Segunda Ley de la Termodinámica es crucial para entender el comportamiento de los sistemas termodinámicos, la dirección de las reacciones químicas y la eficiencia de los motores térmicos.
        </Typography>
        <Typography variant="h5" color="blue-gray" className="mb-2">
          Ejemplo de la Segunda Ley de la Termodinámica
        </Typography>
        <Typography color="gray" className="mb-4 text-justify">
          Si se coloca un bloque de hielo en una habitación caliente, el calor fluirá desde el aire caliente hacia el bloque de hielo, causando que se derrita. Este proceso aumenta la entropía del sistema (aire + hielo).
        </Typography>
        <Typography color="gray" className="text-right">
          Leskow, E. C. (2021b, julio 15). Leyes de la Termodinámica - Concepto y características. Concepto. https://concepto.de/leyes-de-la-termodinamica/
        </Typography>
      </CardBody>
    </Card>
  );
}
