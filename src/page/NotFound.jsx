import { Link } from 'react-router-dom';
import eisten from '../assets/eisten.svg';
import '.././index.css';

export function NotFound() {
  return (
    <div className='flex flex-col justify-center items-center w-full min-h-screen relative text-center z-40 px-4 py-10'>
      <img
        className='image_eisten w-32 sm:w-40 md:w-56 h-auto absolute right-4 sm:right-[18%] md:left-[40%] top-10 md:top-20 rotate-0 animate-hang hover:animate-hang cursor-pointer'
        src={eisten}
        alt="Dibujo de Albert Einstein"
      />
      <div className='w-full m-auto items-center flex flex-col gap-y-10'>
        <h1 className='text-6xl sm:text-8xl md:text-[150px] font-bold text-white inline-block bg-slate-800 p-6 sm:p-10 w-full max-w-xs sm:max-w-lg md:w-1/2 h-full rounded-3xl'>
          404
        </h1>
        <p className='font-bold text-xl sm:text-3xl animate-bounce text-gray-800 animate-pop'>
          Los errores son la prueba de que estás intentando.
        </p>
        <Link
          to="/Principal"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
