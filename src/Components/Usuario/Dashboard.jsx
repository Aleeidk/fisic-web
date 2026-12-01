  import React, { useState } from 'react';
  import { auth } from '../../../firebase';
  import { signOut } from 'firebase/auth';  
  import { useNavigate } from 'react-router-dom';
  import '../../index.css';

  const Dashboard = () => {
    const navigate = useNavigate();
    const userEmail = localStorage.getItem('userEmail');
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const handleLogout = async () => {
      try {
        localStorage.removeItem("userEmail");
        await signOut(auth);
        navigate('/Principal');
        window.location.href = "/Principal";
      } catch (error) {
        console.error('Error al cerrar sesión:', error);
      }
    };

    const toggleEditModal = () => {
      setIsEditModalOpen(!isEditModalOpen);
    };

    return (
      
        <div className="p-8  w-full max-w-8xl">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition duration-300"
            >
              Cerrar Sesión
            </button>
          </div>

          <div className="flex flex-col md:flex-row md:gap-x-10">
            <div className="md:w-1/3">
              <div className="bg-white p-4 rounded-lg shadow-md">
                <div className="flex flex-col items-center">
                  <img className="w-24 h-24 rounded-full" src={`https://api.dicebear.com/7.x/initials/svg?seed=${userEmail}`} alt="User Avatar" />
                  <h2 className="text-xl font-bold mt-4">{userEmail}</h2>
                  <button onClick={toggleEditModal} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg">Editar Perfil</button>
                </div>
              </div>
            </div>
            <div className="md:w-2/3 mt-6 md:mt-0">
              <div className="bg-white p-4 rounded-lg shadow-md mb-4">
                <h2 className="text-xl font-bold mb-2">Cursos en Proceso</h2>
                {/* Aquí puedes mapear una lista de cursos en proceso */}
                <p>No hay cursos en proceso actualmente.</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-2">Cursos Finalizados</h2>
                {/* Aquí puedes mapear una lista de cursos finalizados */}
                <p>No hay cursos finalizados actualmente.</p>
              </div>
            </div>
          </div>

          {isEditModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
              <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
                <h2 className="text-xl font-bold mb-4">Editar Perfil</h2>
                <button className="absolute top-2 right-2 text-gray-500" onClick={toggleEditModal}>Cerrar</button>
                <form>
                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                      Nombre y Apellido
                    </label>
                    <input
                      className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none"
                      type="text"
                      id="name"
                      value=""
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="photo">
                      Foto de Perfil
                    </label>
                    <input className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none" type="file" id="photo" />
                  </div>
                  <div className="flex justify-end">
                    <button type="button" className="px-4 py-2 bg-blue-500 text-white rounded-lg">Guardar Cambios</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>

    );
  };

  export default Dashboard;
