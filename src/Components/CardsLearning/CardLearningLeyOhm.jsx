import React from "react";
import { Typography, Card } from "@material-tailwind/react";

export function CardLearningLeyOhm() {
  return (

        <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
          <Typography variant="h3" color="blue-gray" className="mb-10">
            Ley de Ohm
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La Ley de Ohm establece una relación directa entre la diferencia de potencial (voltaje), la corriente eléctrica y la resistencia en un circuito eléctrico. Esta relación se expresa como:
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            V = I * R
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Donde:
          </Typography>
          <ul className="list-disc list-inside mb-4">
            <li>V es el voltaje (diferencia de potencial).</li>
            <li>I es la corriente eléctrica.</li>
            <li>R es la resistencia.</li>
          </ul>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La unidad de medida de la resistencia en el Sistema Internacional es el ohmio (Ω), donde 1 Ω = 1 V / 1 A.
          </Typography>
          <Typography variant="h4" color="blue-gray" className="mt-8">
            Ejemplo de la Ley de Ohm
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Si en un circuito eléctrico la corriente es de 2 amperios y la resistencia es de 5 ohmios, el voltaje es:
          </Typography>
          <Typography color="gray" className="font-normal text-center mb-4">
            V = 2 A * 5 Ω = 10 V
          </Typography>
          <Typography color="gray" className="text-right">
            Fuente: HyperPhysics. (n.d.). Ohm's Law. Retrieved from http://hyperphysics.phy-astr.gsu.edu/hbase/electric/ohmlaw.html
          </Typography>
        </Card>
  );
}