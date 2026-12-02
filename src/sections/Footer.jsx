import { useState } from "react";
import { Link } from "react-router-dom";
import { Typography } from "@material-tailwind/react";
import { useAuth } from "../Context/AuthContext.jsx";
import { useComments } from "../presentation/hooks/useComments.js";

export function Footer() {
  const { currentUser } = useAuth();
  const { addComment, submitting } = useComments();
  const [nombre, setNombre] = useState("");
  const [comentario, setComentario] = useState("");
  const [status, setStatus] = useState("");

  const sessionName = currentUser?.displayName || currentUser?.email || "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    const authorName = nombre.trim() || sessionName;
    const result = await addComment({
      authorName,
      avatarUrl:
        currentUser?.photoURL ||
        `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(authorName || "usuario")}`,
      text: comentario.trim(),
    });

    if (result.ok) {
      setStatus("Comentario publicado. ¡Gracias!");
      setNombre("");
      setComentario("");
    } else {
      setStatus("No se pudo publicar el comentario. Intenta de nuevo.");
    }
  };

  return (
    <>
      <footer className="mt-auto w-full bg-slate-800 text-white">
        <div className="mx-auto w-full max-w-7xl px-6 py-10">
          <section className="flex flex-col items-start justify-between gap-10 md:flex-row md:gap-16">
            <div className="flex min-w-[180px] flex-col gap-y-2">
              <strong className="text-lg">Información</strong>
              <ul className="flex flex-col gap-y-2">
                <li>
                  <Link to="/about" className="transition-colors hover:text-blue-300">
                    Acerca de nosotros
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="transition-colors hover:text-blue-300">
                    Políticas de Privacidad
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="transition-colors hover:text-blue-300">
                    Términos y condiciones
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-blue-300">
                    Contáctanos
                  </Link>
                </li>
              </ul>
              <Typography
                as="a"
                href="https://www.instagram.com/ken_lex.k/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram de Fisic Web"
                className="mt-2 inline-flex items-center gap-x-2 opacity-80 transition-opacity hover:opacity-100"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                </svg>
                <span className="text-sm">Instagram</span>
              </Typography>
            </div>
            <div className="w-full max-w-md rounded-xl bg-slate-800 p-4">
              <strong className="text-lg block">Comentarios</strong>
              {currentUser ? (
                <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-y-3">
                  <p>Déjanos un comentario para poder seguir mejorando</p>
                  <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder={sessionName || "Tu nombre"}
                    aria-label="Tu nombre"
                    className="w-full rounded-sm p-2 text-slate-800"
                  />
                  <textarea
                    value={comentario}
                    onChange={(e) => {
                      setComentario(e.target.value);
                      setStatus("");
                    }}
                    placeholder="Tu comentario"
                    aria-label="Tu comentario"
                    rows="2"
                    maxLength={500}
                    className="w-full rounded-sm p-2 text-slate-800"
                    required
                  ></textarea>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="self-start rounded bg-white px-8 py-2 font-bold text-slate-800 transition-colors hover:bg-gray-200 disabled:opacity-60"
                  >
                    {submitting ? "Enviando..." : "Enviar"}
                  </button>
                  {status && <p role="status" aria-live="polite" className="text-sm">{status}</p>}
                </form>
              ) : (
                <p className="mt-2">
                  <Link to="/Login" className="underline">
                    Inicia sesión para comentar
                  </Link>
                </p>
              )}
            </div>
          </section>
          <div className="mt-8 border-t border-slate-600 pt-6 text-center">
            <strong className="block">Desarrollado por AKMDC &copy; 2026</strong>
          </div>
        </div>
      </footer>
    </>
  );
}
