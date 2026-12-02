import { useEffect, useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext.jsx";
import { useProfile } from "../../presentation/hooks/useProfile.js";
import { useHistory } from "../../presentation/hooks/useHistory.js";
import "../../index.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const { currentUser, authService } = useAuth();
  const { profile, loading, saving, updateDisplayName } = useProfile();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [saveStatus, setSaveStatus] = useState("");

  const mecanica = useHistory("mecanica");
  const electromagnetismo = useHistory("electromagnetismo");
  const termodinamica = useHistory("termodinamica");

  const userEmail = currentUser?.email || profile?.email || "";

  const recentCalculations = useMemo(() => {
    const all = [
      ...mecanica.history,
      ...electromagnetismo.history,
      ...termodinamica.history,
    ];

    return all
      .slice()
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 8);
  }, [mecanica.history, electromagnetismo.history, termodinamica.history]);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || currentUser?.displayName || "");
    }
  }, [profile, currentUser]);

  const handleLogout = async () => {
    await authService.signOut();
    navigate("/Principal");
  };

  const toggleEditModal = () => {
    setSaveStatus("");
    setIsEditModalOpen(!isEditModalOpen);
  };

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    const result = await updateDisplayName(displayName.trim());

    if (result.ok) {
      setSaveStatus("Perfil actualizado.");
      setIsEditModalOpen(false);
    } else {
      setSaveStatus(
        result.error?.message || "No se pudo guardar el perfil. Intenta de nuevo."
      );
    }
  };

  return (
    <div className="p-8 w-full max-w-7xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition duration-300"
        >
          Cerrar Sesión
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="h-full">
          <div className="flex h-full flex-col bg-white p-4 rounded-lg shadow-md">
            <div className="flex flex-col items-center">
              <img
                className="w-24 h-24 rounded-full"
                src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
                  displayName || userEmail || "usuario"
                )}`}
                alt={`Avatar de ${displayName || userEmail || "usuario"}`}
              />
              <h2 className="text-xl font-bold mt-4 text-center">
                {displayName || userEmail}
              </h2>
              {userEmail && <p className="text-sm text-gray-700">{userEmail}</p>}
              <button
                onClick={toggleEditModal}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg"
              >
                Editar Perfil
              </button>
              {saveStatus && <p role="status" aria-live="polite" className="mt-2 text-sm text-gray-700">{saveStatus}</p>}
            </div>
          </div>
        </div>
        <div className="h-full">
          <div className="flex h-full flex-col bg-white p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-2">Mis cálculos recientes</h2>
            {loading ? (
              <p className="text-gray-600">Cargando historial...</p>
            ) : recentCalculations.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
                <p className="text-gray-600">Aún no hay cálculos.</p>
                <Link to="/CalculadoraMecanica" className="text-blue-600 underline">
                  Ir a las calculadoras
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {recentCalculations.map((record) => (
                  <li key={`${record.calculatorId}-${record.id}`} className="py-2">
                    <p className="font-medium text-gray-800">{record.label}</p>
                    {record.result !== undefined && record.result !== null && record.result !== "" && (
                      <p className="text-sm text-gray-600">Resultado: {record.result}</p>
                    )}
                    <p className="text-xs text-gray-400">{record.calculatorId}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative" role="dialog" aria-modal="true" aria-labelledby="edit-profile-title">
            <h2 id="edit-profile-title" className="text-xl font-bold mb-4">Editar Perfil</h2>
            <button
              className="absolute top-2 right-2 text-gray-500"
              onClick={toggleEditModal}
              aria-label="Cerrar edición de perfil"
            >
              Cerrar
            </button>
            <form onSubmit={handleSaveProfile}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                  Nombre y Apellido
                </label>
                <input
                  className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none"
                  type="text"
                  id="name"
                  value={displayName}
                  onChange={(event) => setDisplayName(event.target.value)}
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg disabled:opacity-60"
                >
                  {saving ? "Guardando..." : "Guardar Cambios"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
