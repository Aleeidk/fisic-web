
import React from "react";

export function AboutUs() {
    return (
        <>
        <section className='w-full min-h-screen flex flex-col justify-center items-center gap-y-10 px-4'>
          <h1 className="text-center text-4xl sm:text-6xl font-bold mb-4 text-slate-800">
            Acerca de Nosotros
          </h1>
          <p className='text-center text-lg sm:text-2xl text-gray-800'>
            Bienvenido a Fisic Web. Somos un equipo de estudiantes de Ingeniería en Software
            dedicados a simplificar el aprendizaje de la física. Nuestro objetivo es proporcionar
            herramientas interactivas que ayuden a comprender conceptos complejos de manera sencilla
            y efectiva.
          </p>
        </section>
        </>
      );
}
