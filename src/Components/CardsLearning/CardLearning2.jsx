import React from "react";
import { Typography, Card } from "@material-tailwind/react";

export function CardLearning2() {
  return (

        <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
          <Typography variant="h3" color="blue-gray" className="mb-10">
            Dinámica
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La dinámica es la parte de la física que estudia la relación existente entre las fuerzas que actúan sobre un cuerpo y los efectos que se producirán sobre el movimiento de ese cuerpo.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Los antiguos pensadores griegos creían que la velocidad y la constancia del movimiento en la línea recta de un cuerpo (fenómeno descripto años más tarde como movimiento rectilíneo uniforme o MRU) estaban proporcionalmente relacionadas con una fuerza constante. Por extensión, se creía que la caída de un cuerpo pertenecía a esa categoría, por lo que se suponía que caería más rápido el cuerpo que más pesara.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Luego, Galileo Galilei entendió que la caída de los cuerpos no podía ser un movimiento uniforme, y que desde una misma altura, dos cuerpos de distinto peso tardan lo mismo en caer. Este contexto fue lo que posibilitó que algunos años después, Isaac Newton estableciera las tres leyes fundamentales de la dinámica, que explicaban las pautas fundamentales del comportamiento de los cuerpos.
          </Typography>
          <Typography variant="h1" color="blue-gray" className="mt-8">
            Las leyes de Newton
          </Typography>
          <Typography variant="h2" color="blue-gray" className="mt-8">
            Primera ley de Newton
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Cuando un cuerpo está en reposo las fuerzas que se aplican sobre él tienen una resultante nula. El principio de inercia indica que cuando un cuerpo está en reposo, o describe un movimiento de las características de MRU, las fuerzas que se aplican sobre él tienen una resultante nula. Hay que tener mucho cuidado en este caso, ya que influyen, por ejemplo, la fuerza de rozamiento. Cuando las fuerzas se equilibren realmente podrá darse el MRU.
          </Typography>
          <Typography variant="h2" color="blue-gray" className="mt-8">
            Segunda ley de Newton
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La fuerza es igual a la masa por la aceleración. Esta es la fórmula fundamental de la dinámica, y llega a partir de suponer un cuerpo en reposo sobre una superficie horizontal, que es sujeto a una fuerza paralela a esa superficie, pudiéndose prescindir del rozamiento: veremos que el cuerpo se pone en movimiento a una aceleración constante. Si se le aplica otra fuerza de mayor intensidad, la aceleración variará proporcionalmente.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            De este modo se llega a esa fórmula, y se puede establecer la unidad internacional de fuerza, el Newton (N), definida como la fuerza que impulsa a una masa de un kilogramo con una aceleración de un metro por segundo al cuadrado.
          </Typography>
          <Typography variant="h2" color="blue-gray" className="mt-8">
            Tercera ley de Newton
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Ley de acción y reacción. Siempre que un cuerpo ejerza una fuerza sobre otro, este segundo ejerce una contraria de igual intensidad y dirección pero sentido contrario sobre el primero. El primer ejemplo es el de un cuerpo que pese sobre una superficie, que recibirá de esa la acción de una fuerza que opone a la de atracción que la tierra ejerce sobre él.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Estas leyes son las leyes fundamentales de la dinámica, que aplican fundamentalmente sobre el movimiento rectilíneo uniforme. Sin embargo, también existe una dinámica del movimiento circular, que sucede cuando se puede mantener la fuerza que se aplica sobre un cuerpo constantemente en módulo, perpendicular a la dirección del movimiento. Esto se produce, por ejemplo, en el caso de la fuerza de atracción constante del Sol sobre un planeta, lo que evita que este ejerza un movimiento rectilíneo en vez de la órbita.
          </Typography>
          <Typography variant="h2" color="blue-gray" className="mt-8">
            Fuentes
          </Typography>
          <a
            href="https://concepto.de/dinamica/"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-4 block"
          >
            Leskow, E. C. (2021, 15 julio). Dinámica - Concepto, elementos y ejemplos. Concepto.
          </a>
        </Card>

  );
}
