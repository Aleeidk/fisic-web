import { useState } from "react";
import { container } from "../../composition/container.js";

const Contact = () => {
  const isConfigured = container.isContactConfigured;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isConfigured) {
      setStatus({
        type: "error",
        message: "Formulario no disponible por el momento.",
      });
      return;
    }

    setSending(true);
    setStatus({ type: "", message: "" });

    try {
      await container.submitContactMessage.execute({ name, email, message });
      setStatus({ type: "success", message: "Correo enviado con éxito." });
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error?.message || "No se pudo enviar el mensaje. Intenta de nuevo.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="w-full flex flex-col items-center gap-y-6 px-4 py-12">
      <h1 className="text-center text-3xl sm:text-4xl font-bold text-slate-800">
        Contáctanos
      </h1>
      <div className="w-full max-w-2xl bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4 text-slate-800">Información de Contacto</h2>
        {!isConfigured && (
          <p className="mb-4 bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-3 rounded-lg text-sm">
            Formulario no disponible por el momento.
          </p>
        )}
        <p className="text-lg text-gray-700 mb-2">
          <strong>Correo Electrónico:</strong> fisicweb01@gmail.com
        </p>
        <p className="text-lg text-gray-700 mb-8">
          <strong>Número de Teléfono:</strong> +52 (962) 248-4154
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-lg font-bold mb-2" htmlFor="name">
              Nombre
            </label>
            <input
              className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-lg font-bold mb-2" htmlFor="email">
              Correo Electrónico
            </label>
            <input
              className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 text-lg font-bold mb-2" htmlFor="message">
              Mensaje
            </label>
            <textarea
              className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              id="message"
              rows="5"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Escribe tu mensaje"
              required
            />
          </div>
          <div className="flex justify-center">
            <button
              className="bg-blue-500 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition duration-300"
              type="submit"
              disabled={!isConfigured || sending}
            >
              {sending ? "Enviando..." : "Enviar"}
            </button>
          </div>
        </form>
        {status.message && (
          <p
            role="status"
            aria-live="polite"
            className={`mt-4 text-center text-lg ${
              status.type === "error" ? "text-red-600" : "text-green-600"
            }`}
          >
            {status.message}
          </p>
        )}
      </div>
    </section>
  );
};

export { Contact };
