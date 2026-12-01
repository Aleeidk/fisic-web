import eisten from '../assets/eisten.svg';
import '.././index.css';

export function NotFound() {
  return (
    <div className='flex flex-col justify-center items-center w-full h-screen relative text-center z-40'>
      <img className='image_eisten h-1/4 absolute rotate-0 left-[40%] top-20 animate-hang hover:animate-hang cursor-pointer' src={eisten} alt="eisten dibujo" />
      <div className='w-full m-auto items-center flex flex-col gap-y-10'>
        <h1 className='text-[150px] font-bold text-white inline-block bg-slate-800 p-10 w-1/2 h-full rounded-3xl'>404</h1>
        <p className='font-bold text-3xl animate-bounce text-gray-800 animate-pop'>Los errores son la prueba de que estás intentando.</p>
      </div>
    </div>
  );
}
