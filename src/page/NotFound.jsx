import { Link } from 'react-router-dom';
import eisten from '../assets/eisten.svg';

export function NotFound() {
  return (
    <div className='flex flex-col items-center justify-center w-full gap-6 px-4 py-12 text-center'>
      <img
        className='w-32 sm:w-40 md:w-56 h-auto'
        src={eisten}
        alt="Dibujo de Albert Einstein"
      />
      <h1 className='font-bold bg-slate-800 text-white inline-block rounded-3xl px-6 py-4 text-[clamp(4rem,15vw,9rem)] leading-none'>
        404
      </h1>
      <p className='max-w-full break-words font-bold text-xl sm:text-3xl animate-bounce text-gray-800 animate-pop'>
        Los errores son la prueba de que estás intentando.
      </p>
      <Link
        to="/Principal"
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300"
      >
        Volver al inicio
      </Link>
    </div>
  );
}