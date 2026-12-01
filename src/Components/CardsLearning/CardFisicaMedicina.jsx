import React from "react";
import { Typography, Card } from "@material-tailwind/react";

export function CardFisicaMedicina() {
  return (

        <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
          <Typography variant="h3" color="blue-gray" className="mb-10">
            La Física en la Medicina
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La física juega un papel crucial en la medicina moderna. Muchas de las tecnologías que se utilizan en el diagnóstico y tratamiento de enfermedades están basadas en principios físicos. Una de las aplicaciones más conocidas es la imagen por resonancia magnética (IRM). Este procedimiento utiliza campos magnéticos y ondas de radio para crear imágenes detalladas del interior del cuerpo, permitiendo a los médicos diagnosticar y tratar una variedad de condiciones sin necesidad de procedimientos invasivos.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Otra aplicación importante es la radioterapia, utilizada en el tratamiento del cáncer. Los aceleradores lineales de partículas generan rayos X de alta energía que se dirigen con precisión hacia los tumores, destruyendo las células cancerosas mientras se minimiza el daño a los tejidos sanos circundantes. Este proceso se basa en la física de partículas y la interacción de la radiación con la materia.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La ecografía es otra tecnología médica basada en principios físicos, específicamente en las ondas sonoras. Los ultrasonidos se utilizan para crear imágenes del interior del cuerpo, como en los exámenes prenatales para monitorear el desarrollo del feto. La física acústica permite a los médicos obtener imágenes en tiempo real y sin exposición a radiación ionizante.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Además, la física contribuye a la medicina mediante el desarrollo de dispositivos como los marcapasos, que utilizan principios de electricidad y magnetismo para regular los latidos del corazón. La comprensión de los campos eléctricos y magnéticos también es fundamental en la electrocardiografía (ECG), que mide la actividad eléctrica del corazón para detectar problemas cardíacos.
          </Typography>
          <Typography variant="h4" color="blue-gray" className="mt-8">
            Fuentes
          </Typography>
          <a
            href="https://www.cancer.org/cancer/cervical-cancer/treating/radiation.html"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-4 block"
          >
            American Cancer Society. (2021). Radiation Therapy for Cervical Cancer.
          </a>
          <a
            href="https://www.radiologyinfo.org/en/info.cfm?pg=bhct"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-4 block"
          >
            RadiologyInfo.org. (2021). MRI of the Body.
          </a>
        </Card>
  
  );
}
