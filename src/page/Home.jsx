import { Link } from 'react-router-dom';
import logo from "../assets/logo.png";

export function Home() {
  return (
    <>
      <section className='w-full min-h-screen flex flex-col justify-center items-center gap-y-10 px-4'>
        <img
          className='w-48 h-auto animate-pop'
          src={logo}
          alt="Logotipo de Fisic Web"
        />
        <h1 className="text-center text-4xl sm:text-6xl font-bold mb-4 text-slate-800 animate-pop">
          Fisic Web
        </h1>
        <p className='text-center font-bold text-lg sm:text-2xl text-gray-800 animate-flash'>
          Descubre la física de manera accesible y efectiva: tu viaje simplificado comienza aquí.
        </p>
        <Link
          to="/Aprendizaje"
          className="bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded transition-colors duration-300"
        >
          Aprende Física
        </Link>
      </section>
    </>
  );
}
