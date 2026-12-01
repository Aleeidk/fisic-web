import { useState } from "react";
import { getAuth, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import firebaseApp, { isFirebaseConfigured } from '../../../firebase';

const auth = isFirebaseConfigured ? getAuth(firebaseApp) : null;
const db = isFirebaseConfigured ? getFirestore(firebaseApp) : null;

export default function Register() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    let currentErrors = {};

    if (!isFirebaseConfigured) {
      setErrors({ general: 'Autenticación no configurada. Define las variables de entorno de Firebase.' });
      setLoading(false);
      return;
    }

    for (let field in formData) {
      if (!formData[field]) {
        currentErrors[field] = 'Este campo es obligatorio';
      }
    }

    if (!validateEmail(formData.email)) {
      currentErrors.email = 'Correo electrónico no válido';
    }

    if (formData.password !== formData.confirmPassword) {
      currentErrors.password = 'Las contraseñas no coinciden';
      currentErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    setErrors(currentErrors);

    if (Object.keys(currentErrors).length > 0) {
      setLoading(false);
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;
      await setDoc(doc(db, "users", user.uid), {
        email: formData.email,
      });

      localStorage.setItem("userEmail", formData.email);
      navigate('/Dashboard');
    } catch (error) {
      setErrors({ general: 'Error al registrar usuario: ' + error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    if (!isFirebaseConfigured) {
      setErrors({ general: 'Autenticación no configurada. Define las variables de entorno de Firebase.' });
      return;
    }

    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
      });

      localStorage.setItem("userEmail", user.email);
      navigate('/Dashboard');
    } catch (error) {
      setErrors({ general: 'Error al registrarse con Google: ' + error.message });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Registrarse</h2>
        {!isFirebaseConfigured && (
          <div className="mb-4 bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-3 rounded-lg text-center text-sm">
            Autenticación no configurada. Define las variables de entorno de Firebase para
            habilitar el registro.
          </div>
        )}
        <form className="space-y-6" onSubmit={handleSignup}>
          {errors.general && <p className="text-red-500 text-center">{errors.general}</p>}
          {['email', 'password', 'confirmPassword'].map((field) => (
            <div key={field} className="mb-4">
              <label htmlFor={field} className="block text-gray-700 text-sm font-bold mb-2 capitalize">
                {field === 'confirmPassword' ? 'Confirmar Contraseña' : field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input
                type={field.includes('password') ? 'password' : 'text'}
                name={field}
                id={field}
                value={formData[field]}
                onChange={handleChange}
                className={`shadow appearance-none border ${errors[field] ? 'border-red-500' : 'border-gray-300'} rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
                placeholder={`Ingrese su ${field === 'confirmPassword' ? 'Confirmar Contraseña' : field}`}
              />
              {errors[field] && <p className="text-red-500 text-sm mt-1">{errors[field]}</p>}
            </div>
          ))}
          <div className="flex items-center justify-center">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Registrando...' : 'Registrarse'}
            </button>
          </div>
        </form>
        <div className="mt-6 flex justify-center space-x-4">
          <button onClick={handleGoogleSignup} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-700">Registrarse con Google</button>
        </div>
        <div className="text-center mt-4">
          <Link to="/login" className="text-blue-500 hover:underline">¿Ya tienes una cuenta? Inicia sesión</Link>
        </div>
      </div>
    </div>
  );
}
