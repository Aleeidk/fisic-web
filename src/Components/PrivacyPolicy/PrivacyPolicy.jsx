
export function PrivacyPolicy () {
    return (
        <>
          <section className='w-full min-h-screen flex flex-col justify-center items-center gap-y-10 px-4'>
            <h1 className="text-center text-4xl sm:text-6xl font-bold mb-4 text-slate-800">
              Políticas de Privacidad
            </h1>
            <div className='max-w-3xl text-justify text-base sm:text-lg text-gray-800'>
              <h2 className='text-xl sm:text-2xl font-bold mt-4 mb-2'>1. Información que Recopilamos</h2>
              <p>
                Recopilamos varios tipos de información en relación con los servicios que proporcionamos, incluyendo:
              </p>
              <ul className='list-disc list-inside'>
                <li>Información que usted nos proporciona directamente, como su nombre, correo electrónico y otros datos de contacto.</li>
                <li>Información sobre su uso de nuestros servicios, como su historial de navegación y actividades en el sitio.</li>
                <li>Información técnica, como su dirección IP, tipo de navegador y configuración de idioma.</li>
              </ul>

              <h2 className='text-xl sm:text-2xl font-bold mt-4 mb-2'>2. Uso de la Información</h2>
              <p>
                Utilizamos la información recopilada para:
              </p>
              <ul className='list-disc list-inside'>
                <li>Proporcionar y mejorar nuestros servicios.</li>
                <li>Personalizar su experiencia en el sitio.</li>
                <li>Comunicar actualizaciones, promociones y noticias relacionadas con Fisic Web.</li>
                <li>Responder a sus consultas y proporcionar soporte técnico.</li>
              </ul>

              <h2 className='text-xl sm:text-2xl font-bold mt-4 mb-2'>3. Compartir Información</h2>
              <p>
                No compartimos su información personal con terceros, excepto en los siguientes casos:
              </p>
              <ul className='list-disc list-inside'>
                <li>Con su consentimiento explícito.</li>
                <li>Para cumplir con leyes o procesos legales aplicables.</li>
                <li>Para proteger la seguridad, los derechos y la propiedad de Fisic Web y sus usuarios.</li>
                <li>Con los proveedores de servicios descritos en la sección 4, que nos ayudan a prestar el servicio.</li>
              </ul>

              <h2 className='text-xl sm:text-2xl font-bold mt-4 mb-2'>4. Servicios de terceros</h2>
              <p>
                Para prestar el servicio utilizamos los siguientes servicios de terceros, que reciben únicamente los datos necesarios para su función:
              </p>
              <ul className='list-disc list-inside'>
                <li>Firebase (Google): gestiona la autenticación y guarda su progreso, sus intentos de examen y sus certificados.</li>
                <li>Google Drive: reproduce los videos de las lecciones.</li>
                <li>DiceBear: genera el avatar con sus iniciales a partir de su nombre.</li>
                <li>Formspree: envía el mensaje que usted escribe en el formulario de contacto.</li>
              </ul>

              <h2 className='text-xl sm:text-2xl font-bold mt-4 mb-2'>5. Seguridad de la Información</h2>
              <p>
                Implementamos medidas de seguridad adecuadas para proteger su información personal contra el acceso, la alteración, la divulgación o la destrucción no autorizados.
              </p>

              <h2 className='text-xl sm:text-2xl font-bold mt-4 mb-2'>6. Derechos del Usuario</h2>
              <p>
                Usted tiene derecho a acceder, corregir o eliminar su información personal en cualquier momento. Puede ejercer estos derechos contactándonos directamente.
              </p>

              <h2 className='text-xl sm:text-2xl font-bold mt-4 mb-2'>7. Cambios en la Política de Privacidad</h2>
              <p>
                Podemos actualizar nuestra política de privacidad de vez en cuando. Notificaremos cualquier cambio publicando la nueva política de privacidad en esta página.
              </p>

              <h2 className='text-xl sm:text-2xl font-bold mt-4 mb-2'>8. Contacto</h2>
              <p>
                Si tiene alguna pregunta sobre nuestra política de privacidad, no dude en contactarnos a través de nuestro sitio web.
              </p>
            </div>
          </section>
        </>
    );
}

