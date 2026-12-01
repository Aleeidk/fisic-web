import { useState } from "react";
import { Link } from "react-router-dom";
import { CardComent } from "../Components/CardComent";
import { useAuth } from "../Context/AuthContext.jsx";
import { useComments } from "../presentation/hooks/useComments.js";
import "../index.css";

export function Feedback() {
  const { currentUser } = useAuth();
  const { comments, loading, submitting, addComment } = useComments();
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  const authorName = currentUser?.displayName || currentUser?.email || "";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("");

    const result = await addComment({
      authorName,
      avatarUrl:
        currentUser?.photoURL ||
        `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(authorName || "usuario")}`,
      text,
    });

    if (result.ok) {
      setText("");
      setStatus("Comentario publicado. ¡Gracias!");
    } else {
      setStatus("No se pudo publicar el comentario. Intenta de nuevo.");
    }
  };

  return (
    <main className="px-2 md:px-4">
      <h1 className="text-center text-3xl font-bold mb-4 text-slate-800 animate-flash">COMENTARIOS</h1>

      <section className="max-w-3xl mx-auto mb-8 bg-white p-4 rounded-lg shadow-md">
        {currentUser ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-y-3">
            <label htmlFor="new-comment" className="text-gray-700 font-semibold">
              Escribe un comentario como {authorName}
            </label>
            <textarea
              id="new-comment"
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows="3"
              maxLength={500}
              required
              placeholder="Comparte tu opinión (máximo 500 caracteres)"
              className="w-full p-3 border border-gray-300 rounded-lg text-gray-800"
            />
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">{text.length}/500</span>
              <button
                type="submit"
                disabled={submitting}
                className="bg-blue-500 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-2 px-6 rounded-lg"
              >
                {submitting ? "Enviando..." : "Publicar"}
              </button>
            </div>
            {status && <p className="text-sm text-gray-700">{status}</p>}
          </form>
        ) : (
          <p className="text-center text-gray-700">
            <Link to="/Login" className="text-blue-600 underline">
              Inicia sesión para comentar
            </Link>
          </p>
        )}
      </section>

      {loading ? (
        <p className="text-center text-gray-600">Cargando comentarios...</p>
      ) : comments.length === 0 ? (
        <p className="text-center text-gray-600">Aún no hay comentarios.</p>
      ) : (
        <section className="grid grid-cols-3 max-2xl:grid-cols-2 justify-center items-center justify-items-center max-lg:grid-cols-1 gap-y-10">
          {comments.map((comment) => (
            <CardComent
              key={comment.id}
              nombre={comment.authorName}
              avatar={comment.avatarUrl}
              comentario={comment.text}
            />
          ))}
        </section>
      )}
    </main>
  );
}
