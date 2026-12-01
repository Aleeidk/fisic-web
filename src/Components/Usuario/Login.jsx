import { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { getAuth, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import firebaseApp, { isFirebaseConfigured } from '../../../firebase';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const navigate = useNavigate();
  const auth = isFirebaseConfigured ? getAuth(firebaseApp) : null;

  const handleSignin = async (e) => {
    e.preventDefault();
    setError(null);  // Limpiar errores previos

    if (!isFirebaseConfigured) {
      setError('Autenticación no configurada. Define las variables de entorno de Firebase.');
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log("Usuario logueado:", user);

      localStorage.setItem("userEmail", email);

      setLoginSuccess(true);
      setTimeout(() => {
        setLoginSuccess(false);
        navigate('/Dashboard');
      }, 2000);

    } catch (error) {
      handleAuthError(error);
    }
  };

  const handleAuthError = (error) => {
    if (error.code === "auth/user-not-found") {
      setError("Usuario no encontrado. Intenta registrarte.");
    } else if (error.code === "auth/wrong-password") {
      setError("Contraseña incorrecta. Intenta de nuevo.");
    } else if (error.code === "auth/invalid-email") {
      setError("Correo electrónico inválido. Intenta de nuevo.");
    } else {
      setError("Error al iniciar sesión. Intenta de nuevo.");
    }
  };

  const handleGoogleLogin = async () => {
    if (!isFirebaseConfigured) {
      setError('Autenticación no configurada. Define las variables de entorno de Firebase.');
      return;
    }

    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      console.log("Usuario logueado con Google:", user);
      localStorage.setItem("userEmail", user.email);
      setLoginSuccess(true);
      setTimeout(() => {
        setLoginSuccess(false);
        navigate('/Dashboard');
      }, 2000);
    } catch (error) {
      setError("Error al autenticar con Google: " + error.message);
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
          {loginSuccess && (
            <div className="text-green-500 text-center">¡Inicio de sesión exitoso!</div>
          )}
          {error && (
            <div className="text-red-500 text-center">{error}</div>
          )}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Correo</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" required />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Contraseña</label>
            <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500" required />
          </div>
          <button type="submit" className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700">Iniciar sesión</button>
          <div className="text-center mt-4">
            <h2 className="text-sm">¿No tienes cuenta?</h2>
            <Link to="/register" className="text-blue-500 hover:underline">Regístrate</Link>
          </div>
        </form>
        <div className="mt-6 flex justify-center space-x-4">
          <button onClick={handleGoogleLogin} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-700">Iniciar con Google</button>
        </div>
      </div>
    </div>
  );
}

export default Login;
