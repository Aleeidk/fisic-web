import React from "react";
import { Typography, Card } from "@material-tailwind/react";

export function CardLearning1() {
  return (

        <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
          <Typography variant="h3" color="blue-gray" className="mb-10">
            Cinemática
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La cinemática es una rama de la física que estudia el movimiento de los objetos sólidos y su trayectoria en función del tiempo, sin tomar en cuenta el origen de las fuerzas que lo motivan. Para eso, se toma en consideración la velocidad (el cambio en el desplazamiento por unidad de tiempo) y la aceleración (cambio de velocidad) del objeto que se mueve.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Los orígenes de la cinemática se remontan a la astronomía antigua, cuando astrónomos y filósofos como Galileo Galilei observaban el movimiento de esferas en planos inclinados y en caída libre para entender el movimiento de los astros celestes. Estos estudios, junto a los de Nicolás Copérnico, Tycho Brahe y Johannes Kepler, sirvieron de referencia a Isaac Newton para formular sus tres Leyes del movimiento, y todo ello conjuntamente fundó a principios del siglo XVIII la cinemática moderna.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Las contribuciones de los franceses Jean Le Rond d’Alembert, Leonhard Euler y André-Marie Ampère fueron clave en el establecimiento de esta disciplina, bautizada por Ampère mismo como cinemática (del griego kinéin, desplazar, mover).
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La muy posterior postulación de la relatividad por Albert Einstein le daría un vuelco a esta disciplina y fundaría la cinemática relativista, en la que el tiempo y el espacio no son dimensiones absolutas, como sí lo es la velocidad de la luz.
          </Typography>
          <Typography variant="h4" color="blue-gray" className="mt-8">
            Algunos elementos de la cinemática
          </Typography>
          <Typography color="gray" className="font-normal text-justify mt-4 mb-4">
            Los elementos básicos de la cinemática son tres: espacio, tiempo y un móvil. Debemos tener en consideración que en la mecánica clásica los primeros dos (tiempo y espacio) son dimensiones absolutas, independientes del móvil y previos a su existencia.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            El espacio se describe mediante la geometría euclideana, el tiempo se considera único en cualquier región del universo, y un móvil puede ser un cuerpo cualquiera en movimiento. Los móviles más simples son las partículas (y su estudio abre el campo de la cinemática de partículas), pero más frecuentemente se considera a los sólidos rígidos (análogos a un sistema de partículas y que corresponden a lo que conocemos como cuerpos u objetos).
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            En ese sentido, la cinemática clásica contempla los siguientes tipos de movimiento:
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Movimiento rectilíneo uniforme. Un cuerpo se desplaza a una velocidad constante v, con aceleración nula en línea recta.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Movimiento rectilíneo uniformemente acelerado. Un cuerpo se desplaza a una velocidad que varía linealmente (dado que su aceleración es constante) conforme avanza el tiempo.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Movimiento armónico simple. Es un movimiento periódico de vaivén en el cual un cuerpo oscila alrededor de un punto de equilibrio en una dirección determinada y en unidades regulares de tiempo.
          </Typography>
          <Typography variant="h4" color="blue-gray" className="mt-8">
            Ejemplos de cinemática
          </Typography>
          <Typography color="gray" className="font-normal text-justify mt-4 mb-4">
            Las manecillas de un reloj ilustran el movimiento circular uniforme.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La mayoría de los movimientos conocidos sobre la faz de la tierra son buenos ejemplos de los estudios de la cinemática. La caída de un cuerpo, por ejemplo, es un movimiento uniformemente acelerado por la fuerza de gravedad que la Tierra ejerce sobre todos los objetos. Esta fuerza es la que llamamos peso y apunta hacia el centro del planeta.
          </Typography>
          <Typography variant="h2" color="blue-gray" className="mt-8">
            Fuentes
          </Typography>
          <a
            href="https://concepto.de/cinematica/"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-4 block"
          >
            Leskow, E. C. (2021, 15 julio). Cinemática - Concepto, elementos y ejemplos. Concepto.
          </a>
        </Card>

  );
}
