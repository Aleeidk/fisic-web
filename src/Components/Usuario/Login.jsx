import { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext.jsx";

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [resetMessage, setResetMessage] = useState(null);
  const [resetLoading, setResetLoading] = useState(false);
  const navigate = useNavigate();
  const { authService, resetPassword } = useAuth();
  const isFirebaseConfigured = authService.isConfigured;

  const handleSignin = async (e) => {
    e.preventDefault();
    setError(null);

    if (!isFirebaseConfigured) {
      setError('Autenticación no configurada. Define las variables de entorno de Firebase.');
      return;
    }

    setLoading(true);
    try {
      await authService.signIn(email, password);
      navigate('/Dashboard');
    } catch (authError) {
      handleAuthError(authError);
      setLoading(false);
    }
  };

  const handleAuthError = (authError) => {
    if (
      authError.code === "auth/invalid-credential" ||
      authError.code === "auth/wrong-password" ||
      authError.code === "auth/user-not-found"
    ) {
      setError("Correo o contraseña incorrectos");
    } else if (authError.code === "auth/invalid-email") {
      setError("Correo electrónico inválido. Intenta de nuevo.");
    } else if (authError.code === "auth/too-many-requests") {
      setError("Demasiados intentos. Espera un momento e inténtalo de nuevo.");
    } else {
      setError(authError.message || "Error al iniciar sesión. Intenta de nuevo.");
    }
  };

  const handleResetPassword = async () => {
    setResetMessage(null);

    if (!isFirebaseConfigured) {
      setResetMessage({ type: 'error', text: 'Autenticación no configurada. Define las variables de entorno de Firebase.' });
      return;
    }

    if (!email) {
      setResetMessage({ type: 'error', text: 'Escribe tu correo para enviarte el enlace.' });
      return;
    }

    setResetLoading(true);
    try {
      await resetPassword(email);
      setResetMessage({ type: 'success', text: 'Revisa tu correo: te enviamos un enlace para restablecer tu contraseña.' });
    } catch (resetError) {
      if (resetError.code === 'auth/user-not-found') {
        setResetMessage({ type: 'error', text: 'No hay una cuenta con ese correo.' });
      } else if (resetError.code === 'auth/invalid-email') {
        setResetMessage({ type: 'error', text: 'El correo no es válido.' });
      } else if (resetError.code === 'auth/too-many-requests') {
        setResetMessage({ type: 'error', text: 'Demasiados intentos. Espera un momento e inténtalo de nuevo.' });
      } else {
        setResetMessage({ type: 'error', text: 'No se pudo enviar el enlace. Inténtalo de nuevo.' });
      }
    } finally {
      setResetLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!isFirebaseConfigured) {
      setError('Autenticación no configurada. Define las variables de entorno de Firebase.');
      return;
    }

    try {
      await authService.signInWithGoogle();
      navigate('/Dashboard');
    } catch (authError) {
      setError("Error al autenticar con Google: " + authError.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Iniciar sesión</h2>
        {!isFirebaseConfigured && (
          <div className="mb-4 bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-3 rounded-lg text-center text-sm">
            Autenticación no configurada. Define las variables de entorno de Firebase para
            habilitar el inicio de sesión.
          </div>
        )}
        <form className="space-y-6" onSubmit={handleSignin}>
          {error && (
            <div className="text-red-500 text-center">{error}</div>
          )}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Correo</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500" required />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Contraseña</label>
            <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500" required />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 disabled:opacity-60">{loading ? 'Iniciando sesión…' : 'Iniciar sesión'}</button>
          <div className="text-center mt-4">
            <p className="text-sm">¿No tienes cuenta?</p>
            <Link to="/register" className="text-blue-500 hover:underline">Regístrate</Link>
          </div>
        </form>
        <div className="text-center mt-4">
            <button
              type="button"
              onClick={() => { setShowReset(!showReset); setResetMessage(null); }}
              className="text-blue-500 hover:underline text-sm"
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>
          {showReset && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <label htmlFor="reset-email" className="block text-sm font-medium text-gray-700">Correo para recuperar la contraseña</label>
              <input type="email" id="reset-email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500" required />
              {resetMessage && (
                <p className={resetMessage.type === 'success' ? 'text-green-700 text-center text-sm mt-2' : 'text-red-500 text-center text-sm mt-2'}>{resetMessage.text}</p>
              )}
              <button type="button" onClick={handleResetPassword} disabled={resetLoading || !email} className="mt-3 w-full bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 disabled:opacity-60">
                {resetLoading ? 'Enviando…' : 'Enviar enlace de recuperación'}
              </button>
            </div>
          )}
        <div className="mt-6 flex justify-center space-x-4">
          <button onClick={handleGoogleLogin} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-700">Iniciar con Google</button>
        </div>
      </div>
    </div>
  );
}

export default Login;
