export function CardComent({ nombre, avatar, comentario }) {
  const seed = nombre || "usuario";
  return (
    <article className="flex h-auto w-full flex-col gap-4 rounded-xl bg-white p-6 shadow-lg">
      <div className="flex flex-row items-center gap-4">
        <img
          className="h-14 w-14 rounded-full bg-cover bg-center"
          src={avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(seed)}`}
          alt={`Avatar de ${seed}`}
        />
        <p className="text-lg font-semibold text-slate-800">{nombre}</p>
      </div>
      <p className="text-gray-700">{comentario}</p>
    </article>
  );
}