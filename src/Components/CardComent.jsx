import PropTypes from "prop-types";

export function CardComent({ nombre, avatar, comentario }) {
  return (
    <article className="bg-whites w-[500px] p-10 p-30 flex flex-col gap-y-10 rounded-xl shadow-lg max-xl:w-[400px] bg-white max-sm:w-[300px]  ">
      <div className="flex flex-row gap-5 items-center ">
        <a href="#">
            <img  className="w-14 h-14 bg-cover bg-center rounded-full" src={avatar} alt={nombre} />
        </a>
      
        <p className="text-salate-800 text-lg font-semibold">{nombre}</p>
      </div>
      <p>{comentario}</p>
    </article>
  );
}

CardComent.propTypes = {
  nombre: PropTypes.string,
  avatar: PropTypes.string,
  comentario: PropTypes.string,
};
