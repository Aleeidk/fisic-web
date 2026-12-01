import React from "react";
import { Typography, Card } from "@material-tailwind/react";

export function CardLearningLeyCoulomb() {
  return (
        <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
          <Typography variant="h3" color="blue-gray" className="mb-10">
            Ley de Coulomb
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La Ley de Coulomb describe la fuerza de atracción o repulsión entre dos cargas eléctricas puntuales. Esta fuerza es proporcional al producto de las magnitudes de las cargas e inversamente proporcional al cuadrado de la distancia que las separa.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Matemáticamente, la ley se expresa como:
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            F = K * (Q1 * Q2) / r²
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Donde:
          </Typography>
          <ul className="list-disc list-inside mb-4">
            <li>F es la fuerza eléctrica.</li>
            <li>Q1 y Q2 son las magnitudes de las cargas.</li>
            <li>r es la distancia que las separa.</li>
            <li>K es una constante de proporcionalidad de valor aproximadamente igual a 8.99 x 10⁹ N·m²/C².</li>
          </ul>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Esta ley es fundamental para entender cómo interactúan las cargas eléctricas y es la base de muchos conceptos en electrostática.
          </Typography>
          <Typography variant="h4" color="blue-gray" className="mt-8">
            Ejemplo de la Ley de Coulomb
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Si dos cargas de 1 Coulomb cada una se encuentran a 1 metro de distancia, la fuerza entre ellas será:
          </Typography>
          <Typography color="gray" className="font-normal text-center mb-4">
            F = (8.99 x 10⁹ N·m²/C²) * (1 C * 1 C) / (1 m)² = 8.99 x 10⁹ N
          </Typography>
          <Typography color="gray" className="text-right">
            Leskow, E. C. (2021, 15 julio). Carga Eléctrica - Concepto, tipos, propiedades y Ley de Coulomb. Concepto. https://concepto.de/carga-electrica/#ixzz8gMD6GKr9
          </Typography>
        </Card>

  );
}
