export function CardComent({ nombre, avatar, comentario }) {
  return (
    <article className="bg-white w-[500px] p-10 flex flex-col gap-y-10 rounded-xl shadow-lg max-xl:w-[400px] max-sm:w-[300px]">
      <div className="flex flex-row gap-5 items-center">
        <img
          className="w-14 h-14 bg-cover bg-center rounded-full"
          src={avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(nombre || "usuario")}`}
          alt={`Avatar de ${nombre || "usuario"}`}
        />
        <p className="text-slate-800 text-lg font-semibold">{nombre}</p>
      </div>
      <p>{comentario}</p>
    </article>
  );
}
