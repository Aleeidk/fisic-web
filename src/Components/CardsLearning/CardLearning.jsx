import { Typography, Card } from "@material-tailwind/react";

export function CardLearning() {
  return (
    <div className="flex flex-col items-center py-5 px-2 md:px-4 lg:px-6">
      <div className="mx-auto max-w-screen-md py-12">
        <Card className="mb-12 overflow-hidden relative">
          <img
            alt="Animación de la dispersión de la luz"
            className="h-[32rem] w-full object-cover object-center"
            src="https://upload.wikimedia.org/wikipedia/commons/f/f5/Light_dispersion_conceptual_waves.gif"
          />
        </Card>
        <Typography variant="h3" color="blue-gray" className="mb-10">
          ¿Qué es la física?
        </Typography>
        <Typography color="gray" className="font-normal text-justify mb-4">
          La física es una ciencia que estudia la materia física, el movimiento, la energía y el comportamiento e interacción de estos elementos, analizando los fenómenos naturales y las leyes fundamentales que rigen el universo.
          <br />
          <br />
          La física, como disciplina académica, ha desempeñado un papel crucial en el desarrollo del conocimiento humano desde tiempos antiguos hasta la actualidad. Su evolución desde la filosofía natural hasta una ciencia independiente con métodos rigurosos de investigación y aplicación tecnológica ha sido fundamental para comprender el mundo que nos rodea y desarrollar tecnologías innovadoras.
          <br />
          <br />
          La física se distingue por ser tanto teórica como experimental. En su vertiente teórica, busca describir las leyes fundamentales que gobiernan el universo, utilizando el lenguaje formal de las matemáticas para expresarlas de manera precisa. Por otro lado, en su vertiente experimental, pone a prueba hipótesis derivadas de esas leyes mediante observaciones y experimentos controlados.
          <br />
          <br />
          Es importante destacar que la física no opera en un vacío, sino que interactúa con otras disciplinas científicas como la química, la biología y la electrónica, entre otras. Esta interconexión permite abordar problemas complejos desde diferentes perspectivas y facilita el avance del conocimiento en múltiples áreas.
          <br />
          <br />
          La Revolución Científica del siglo XVII marcó un punto de inflexión en la historia de la física, ya que fue en este período cuando se consolidaron los fundamentos de la disciplina como un campo independiente de estudio. Desde entonces, la física ha sido un motor clave en el cambio de paradigmas científicos, industriales y tecnológicos, impulsando innovaciones que han transformado radicalmente nuestra sociedad.
        </Typography>

        <Typography variant="h3" color="blue-gray" className="mb-10 py-8">
          ¿Qué estudia la física?
        </Typography>
        <Typography color="gray" className="font-normal text-justify mb-4">
          La física estudia los fenómenos y las leyes fundamentales de la naturaleza, con el objetivo de comprender cómo funciona el mundo físico y todo lo que lo compone. Esta ciencia se enfoca en investigar el movimiento de los objetos, su interacción y respuesta a las fuerzas que actúan sobre ellos, así como en el estudio de fenómenos como el calor, la electricidad, el magnetismo y la luz, entre otros.
          <br />
          <br />
          Es una disciplina tanto teórica como experimental. Por un lado, se basa en la formulación y comprensión de leyes universales, y por otro, realiza experimentos y pruebas de laboratorio para validar teorías y hipótesis.
          <br />
          <br />
          La física también se integra y interactúa con otras áreas del conocimiento. Por ejemplo, en arquitectura e ingeniería, se utilizan los principios físicos para diseñar estructuras eficientes y comprender su resistencia estructural. En medicina, contribuye al desarrollo de tecnologías como las radiografías y las resonancias magnéticas. Además, la física tiene aplicaciones en diversos campos, como la óptica para entender la percepción de los colores, el sonido y la transmisión por láser, así como en tecnologías como las fibras ópticas.
          <br />
          <br />
        </Typography>

        <Typography variant="h4" color="blue-gray" className="mb-10 py-8">
          Principales ramas de la Física
        </Typography>
        <Typography color="gray" className="font-normal text-justify mb-4">
          A continuación, detallamos algunas de las ramas más importantes de la física:
          <br />
          <br />
        </Typography>
        <Typography variant="h6" color="blue-gray" className="mb-4">
          Mecánica clásica:
        </Typography>
        <Typography color="gray" className="font-normal text-justify mb-4">
          Esta rama de la física investiga la acción de las fuerzas sobre un cuerpo y su movimiento en el espacio. Incluye conceptos como la cinemática (estudio del movimiento sin considerar sus causas), la dinámica (estudio de las causas del movimiento) y la estática (estudio de los cuerpos en equilibrio).
          <br />
          <br />
        </Typography>
        <Typography variant="h6" color="blue-gray" className="mb-4">
          Mecánica cuántica:
        </Typography>
        <Typography color="gray" className="font-normal text-justify mb-4">
          La mecánica cuántica se encarga del estudio de partículas, tanto atómicas como subatómicas, y de la interacción entre ellas. A diferencia de la mecánica clásica, la mecánica cuántica se ocupa de sistemas en escalas muy pequeñas, donde los efectos cuánticos son significativos.
          <br />
          <br />
        </Typography>
        <Typography variant="h6" color="blue-gray" className="mb-4">
          Óptica:
        </Typography>
        <Typography color="gray" className="font-normal text-justify mb-4">
          Esta rama de la física se enfoca en el estudio de los fenómenos relacionados con la visión y la luz. Incluye el estudio de la reflexión, refracción, difracción y dispersión de la luz, así como la formación de imágenes por medio de lentes y espejos.
          <br />
          <br />
        </Typography>
        <Typography variant="h6" color="blue-gray" className="mb-4">
          Acústica:
        </Typography>
        <Typography color="gray" className="font-normal text-justify mb-4">
          La acústica es la parte de la física que estudia el sonido y sus efectos sobre los cuerpos. Investigar la producción, transmisión y recepción del sonido, así como sus propiedades físicas y perceptuales, es el objetivo de esta rama.
          <br />
          <br />
        </Typography>
        <Typography variant="h6" color="blue-gray" className="mb-4">
          Electromagnetismo:
        </Typography>
        <Typography color="gray" className="font-normal text-justify mb-4">
          El electromagnetismo es la rama que investiga las interrelaciones entre el magnetismo y la electricidad. Incluye fenómenos como la generación de campos magnéticos por corrientes eléctricas, la inducción electromagnética y las leyes de la electrodinámica.
          <br />
          <br />
        </Typography>
        <Typography variant="h6" color="blue-gray" className="mb-4">
          Termodinámica:
        </Typography>
        <Typography color="gray" className="font-normal text-justify mb-4">
          La termodinámica es el estudio del calor, la temperatura, la energía y la interacción entre estos fenómenos. Se ocupa de entender los procesos de transferencia de energía en forma de calor y trabajo, así como los principios que rigen el comportamiento de sistemas termodinámicos en equilibrio y no equilibrio.
        </Typography>
      </div>
    </div>
  );
}