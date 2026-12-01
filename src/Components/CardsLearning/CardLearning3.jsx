import React from "react";
import { Typography, Card } from "@material-tailwind/react";

export function CardLearning3() {
  return (
        <Card className="mb-12 overflow-hidden relative bg-white shadow-lg rounded-lg p-6">
          <Typography variant="h3" color="blue-gray" className="mb-10">
            ¿Qué es la energía?
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            En física, nos referimos a la energía como la capacidad de un sistema o un fenómeno para llevar a cabo un trabajo determinado. La palabra energía proviene del griego "enérgos" que significa “fuerza de acción” o “fuerza de trabajo”. Es un concepto muy empleado en esta ciencia y en otras en general, con diversos sentidos y acepciones.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Esta capacidad de realizar trabajos es clave en el interés de la física en la energía, ya que esta disciplina estudia los sistemas de la naturaleza como acciones y reacciones en las que la materia se interrelaciona y la energía es transferida de un sistema a otro, de una forma a otra.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            De hecho, la energía se rige de acuerdo a la Segunda Ley de la Termodinámica (en la Mecánica clásica, o sea, Newtoniana), que establece que la cantidad de energía del universo es siempre estable, permanente y no puede ni ser creada ni ser destruida, únicamente ser transformada.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            En cambio, en la mecánica relativista, regida por la Teoría de la Relatividad de Albert Einstein, la energía y la masa tienen una relación más estrecha que define la célebre ecuación \( E = mc^2 \), es decir, la energía es igual a la masa por la velocidad de la luz al cuadrado. Así, todos los cuerpos, simplemente por estar compuestos de materia, poseen una cantidad de energía dada por la ecuación de Einstein.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Por otro lado, energía (E) y trabajo (W) son equivalentes, por lo que se miden en el mismo tipo de unidades: Joules o Julios (J), es decir, Newtons por metro (N/m).
          </Typography>

          <Typography variant="h4" color="blue-gray" className="mt-8">
            Energía potencial
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La energía potencial se asocia con un cuerpo o sistema físico determinado en virtud de su posición o de su altura, es decir, en base a un campo de fuerzas en el cual está inmerso. Este tipo de energía puede clasificarse en:
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            <b>Energía potencial gravitatoria:</b> Es la energía que posee un cuerpo masivo al estar inmerso en un campo gravitatorio. Los campos gravitatorios se crean alrededor de objetos con masas muy grandes (como las masas de los planetas y el sol). Por ejemplo, un vagón de una montaña rusa posee una energía potencial máxima en su posición de máxima altura por estar inmerso en el campo gravitatorio de la Tierra. Una vez que el vagón de deja caer, pierde altura y la energía potencial es transformada en energía cinética.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            <b>Energía potencial electrostática:</b> En materia de electricidad también aplica el concepto de energía potencial, que puede ser convertida en otras formas de energía, como la cinética, térmica o lumínica, dada la enorme versatilidad del electromagnetismo. En este caso la energía resulta del campo de fuerzas eléctricas que producen las partículas cargadas.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            <b>Energía potencial elástica:</b> La energía potencial elástica tiene que ver con la propiedad de la elasticidad de la materia, que es la tendencia a recuperar su forma original luego de haber sido sometida a fuerzas deformantes superiores a su resistencia. Un claro ejemplo de energía elástica es la que posee un resorte que se estira o contrae por efecto de una fuerza externa y retoma su posición original una vez que esa fuerza deja de aplicarse. Otro ejemplo es el sistema arco y flecha. En este último, la energía potencial elástica alcanza su máximo valor a medida que el arco se tensa al tirar de la fibra elástica, doblando levemente la madera, pero con velocidad cero todavía. Al instante siguiente la energía potencial deviene en cinética y la flecha es arrojada a toda velocidad hacia el frente.
          </Typography>

          <Typography variant="h4" color="blue-gray" className="mt-8">
            Energía cinética
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La energía cinética es la energía del movimiento, y se suele designar con los signos K, T o Ec, ya que es sumamente importante para los diversos campos de la física. Un cuerpo que se desplaza a una velocidad determinada poseerá una energía cinética asociada.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            La energía cinética es clave en el concepto de temperatura, de hecho la temperatura es la energía cinética de las partículas que componen una de una sustancia u objeto. La fórmula tradicional de cálculo de la energía cinética de un cuerpo que se mueve a una velocidad (v), es la siguiente: Ec = (1/2) * m * v<sup>2</sup>.
          </Typography>

          <Typography variant="h4" color="blue-gray" className="mt-8">
            Fuerza
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            En física, la fuerza es una magnitud vectorial (dotada de dirección y sentido) capaz de modificar la cantidad de movimiento o la forma de un cuerpo o material determinado. No es equivalente a esfuerzo ni a energía. La fuerza se mide en el Sistema Internacional mediante Newtons (N). Un Newton se define como la cantidad de fuerza necesaria para acelerar un objeto de 1 kg de masa en 1 m/s².
          </Typography>

          <Typography variant="h4" color="blue-gray" className="mt-8">
            Trabajo
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            El trabajo es la transferencia de energía mecánica de un objeto a otro. Dado que el trabajo es un movimiento de energía, se mide en las mismas unidades que la energía, julios (J). La definición de trabajo en un contexto de física es bastante diferente a cómo se usa en la vida cotidiana. El trabajo se realiza cuando se aplica una fuerza a un objeto a través de una distancia. Esto significa que cuando se aplica una fuerza a un objeto a lo largo de una distancia, la energía total del objeto se verá afectada. El trabajo también se extiende más allá de lo que una persona puede ver físicamente. También puede afectar a las propiedades microscópicas de un sistema, como la temperatura.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            El trabajo realizado se puede calcular directamente con la siguiente fórmula: W = F * d. Donde:
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            - W es el trabajo, o el cambio de energía mecánica, medido en julios (J).
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            - F es la fuerza medida en newtons (N).
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            - d es el desplazamiento del objeto.
          </Typography>
          <Typography color="gray" className="font-normal text-justify mb-4">
            Las flechas sobre la fuerza y el desplazamiento indican que son vectores. Esto significa que tienen una dirección asociada, lo que tiene importantes implicaciones para el trabajo realizado sobre un objeto. Si ambas direcciones son iguales, la energía del sistema aumentará, lo que significa que se ha realizado un trabajo positivo. Si las direcciones son opuestas, la energía del sistema disminuirá, dando lugar a un trabajo negativo realizado.
          </Typography>

          <Typography variant="h2" color="blue-gray" className="mt-8">
            Fuentes
          </Typography>
          <a
            href="https://energyeducation.ca/Enciclopedia_de_Energia/index.php/Trabajo"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-4 block"
          >
            Trabajo - Enciclopedia de Energia. (s. f.). https://energyeducation.ca/Enciclopedia_de_Energia/index.php/Trabajo
          </a>
          <a
            href="https://concepto.de/energia-en-fisica/"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-4 block"
          >
            Leskow, E. C. (2022, 2 febrero). Concepto de Energía – potencial, cinética, trabajo y fuerza. Concepto.
          </a>
        </Card>

  );
}