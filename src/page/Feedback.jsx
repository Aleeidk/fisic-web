import React, { useContext } from "react";
import { CardComent } from "../Components/CardComent";
import { CommentsContext } from "../Context/CommentsContext";
import "../index.css";

export function Feedback() {
  const { comments } = useContext(CommentsContext);

  return (
    <>
      <main>
        <h2 className="text-center text-3xl font-bold mb-4 text-slate-800 animate-flash">COMENTARIOS</h2>
        <section className="grid grid-cols-3 max-2xl:grid-cols-2 justify-center items-center justify-items-center max-lg:grid-cols-1 gap-y-10">
          {comments.map((usuario, index) => (
            <CardComent
              key={index}
              nombre={usuario.nombre_usuario}
              avatar={usuario.foto_url}
              comentario={usuario.comentario}
            />
          ))}
        </section>
      </main>
    </>
  );
}
