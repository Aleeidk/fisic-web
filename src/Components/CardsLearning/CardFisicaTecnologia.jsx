import React from "react";
import { Typography, Card } from "@material-tailwind/react";

export function CardFisicaTecnologia() {
  return (

        <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
          <Typography variant="h3" color="blue-gray" className="mb-10">
            La Física en la Tecnología de la Información
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La física es fundamental en el desarrollo y funcionamiento de las tecnologías de la información que utilizamos diariamente. Una de las aplicaciones más notables es el uso de la fibra óptica para la transmisión de datos. Las fibras ópticas, basadas en principios de la óptica, permiten la transmisión de grandes cantidades de información a velocidades extremadamente altas mediante pulsos de luz. Esto es esencial para el funcionamiento de Internet y las telecomunicaciones modernas.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Los semiconductores son otro componente clave en la tecnología de la información, utilizados en la fabricación de transistores y circuitos integrados que forman la base de todos los dispositivos electrónicos, desde computadoras hasta teléfonos móviles. La física del estado sólido explica el comportamiento de los electrones en los semiconductores, permitiendo diseñar componentes electrónicos eficientes y miniaturizados.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La física también es crucial en el desarrollo de la memoria y el almacenamiento de datos. Los discos duros y las unidades de estado sólido (SSD) utilizan principios de magnetismo y física de materiales para almacenar información de manera fiable y accesible. La tecnología de grabación magnética permite escribir y leer datos mediante campos magnéticos, mientras que la memoria flash en las SSD se basa en el control de electrones en materiales semiconductores.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Las pantallas de dispositivos electrónicos, como las de teléfonos móviles, computadoras y televisores, también dependen de la física. Las pantallas de cristal líquido (LCD) y las pantallas de diodos emisores de luz (LED) funcionan mediante el control de la luz y los colores utilizando materiales que emiten o modulan la luz en respuesta a una corriente eléctrica.
          </Typography>
          <Typography variant="h4" color="blue-gray" className="mt-8">
            Fuentes
          </Typography>
          <a
            href="https://www.photonics.com/Articles/Fiber_Optics_The_Backbone_of_Internet/a64256"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-4 block"
          >
            Photonics.com. (2019). Fiber Optics: The Backbone of Internet.
          </a>
          <a
            href="https://www.sciencedirect.com/science/article/abs/pii/S1369702102003646"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-4 block"
          >
            ScienceDirect. (2002). Semiconductor Physics and Devices.
          </a>
        </Card>
  );
}
