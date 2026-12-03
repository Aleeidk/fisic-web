import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext.jsx";
import { container } from "../../composition/container.js";

export default function Register() {
  const fieldLabels = {
    email: 'Correo',
    password: 'Contraseña',
    confirmPassword: 'Confirmar Contraseña',
  };
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { authService } = useAuth();
  const isFirebaseConfigured = authService.isConfigured;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  };

  const translateRegisterError = (error) => {
    switch (error?.code) {
      case 'auth/email-already-in-use':
        return 'Ese correo ya tiene una cuenta. Inicia sesión.';
      case 'auth/weak-password':
        return 'La contraseña debe tener al menos 6 caracteres.';
      case 'auth/invalid-email':
        return 'El correo no es válido.';
      case 'auth/operation-not-allowed':
        return 'El registro con correo no está habilitado.';
      default:
        return 'No se pudo crear la cuenta. Inténtalo de nuevo.';
    }
  };

  const saveProfile = async (user, email) => {
    await container.updateUserProfile.execute({
      uid: user.uid,
      email,
      displayName: user.displayName || "",
    });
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

    if (formData.email && !validateEmail(formData.email)) {
      currentErrors.email = 'Correo electrónico no válido';
    }

    if (formData.password && formData.password.length < 6) {
      currentErrors.password = 'La contraseña debe tener al menos 6 caracteres';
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
      const user = await authService.register(formData.email, formData.password);
      await saveProfile(user, formData.email);
      navigate('/Dashboard');
    } catch (error) {
      setErrors({ general: translateRegisterError(error) });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    if (!isFirebaseConfigured) {
      setErrors({ general: 'Autenticación no configurada. Define las variables de entorno de Firebase.' });
      return;
    }

    try {
      const user = await authService.signInWithGoogle();
      await saveProfile(user, user.email);
      navigate('/Dashboard');
    } catch (error) {
      setErrors({ general: translateRegisterError(error) });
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
                {fieldLabels[field]}
              </label>
              <input
                type={field === 'email' ? 'email' : 'password'}
                name={field}
                id={field}
                value={formData[field]}
                onChange={handleChange}
                className={`shadow appearance-none border ${errors[field] ? 'border-red-500' : 'border-gray-300'} rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500`}
                placeholder={`Ingrese su ${field === 'confirmPassword' ? 'contraseña' : fieldLabels[field].toLowerCase()}`}
              />
              {errors[field] && <p className="text-red-500 text-sm mt-1">{errors[field]}</p>}
            </div>
          ))}
          <div className="flex items-center justify-center">
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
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
          <Link to="/Login" className="text-blue-500 hover:underline">¿Ya tienes una cuenta? Inicia sesión</Link>
        </div>
      </div>
    </div>
  );
}
