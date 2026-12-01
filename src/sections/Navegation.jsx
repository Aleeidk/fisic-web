import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { useState, useEffect } from "react";
import { getAuth } from "firebase/auth";
import { UserCircleIcon, PowerIcon } from "@heroicons/react/24/solid";
import "../index.css";

export function Navegation() {
  const auth = getAuth();
  const [nameUser, setNameUser] = useState(localStorage.getItem("userEmail"));
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  useEffect(() => {
    const storedName = localStorage.getItem("userEmail");
    if (storedName) {
      setNameUser(storedName);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
      if (user) {
        setNameUser(user.email);
      } else {
        setNameUser(null);
      }
    });

    return () => unsubscribe();
  }, [auth]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleLogout = () => {
    auth.signOut();
    localStorage.removeItem("userEmail");
    window.location.href = "/Principal";
  };

  return (
    <nav className="nav-content w-full bg-slate-800 flex flex-wrap items-center p-3 animate-fade-in relative z-50">
      <div className="flex flex-row w-full lg:w-1/2 items-center gap-x-10 justify-between">
        <Link to="/Principal">
          <img className="w-10 h-10" src={logo} alt="logotipo de Fisic Web" />
        </Link>

        <form className="flex items-center w-full lg:w-auto lg:flex">
          <label htmlFor="simple-search" className="sr-only">
            Search
          </label>
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg
                className="w-4 h-4 text-gray-500 dark:text-gray-400"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 18 20"
              >
                <path
                  stroke="currentColor"
                  d="M3 5v10M3 5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm0 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm0 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm12 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm0 0V6a3 3 0 0 0-3-3H9m1.5-2-2 2 2 2"
                />
              </svg>
            </div>
            <input
              type="text"
              id="simple-search"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-xl focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Buscar..."
              required
            />
          </div>
          <button
            type="submit"
            className="p-2.5 ml-2 text-sm font-medium text-white bg-blue-600 rounded-xl border border-blue-600 hover:bg-blue-700 transition-colors duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              viewBox="0 0 24 24"
              stroke="currentColor"
              fill="none"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
              <path d="M21 21l-6 -6" />
            </svg>
          </button>
        </form>

        <button
          className="text-white lg:hidden menu-toggle"
          onClick={toggleMenu}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleMenu}
        ></div>
      )}
      <div
        className={`fixed transform ${isMenuOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:flex lg:flex-row lg:gap-x-10 items-center w-full lg:w-auto`}
      >
        <ul className="flex flex-col lg:flex-row gap-x-6 gap-y-4 items-center text-white w-full lg:w-auto p-4 menu-content">
          <li className="relative group">
            <Link
              className="flex items-center text-center text-sm lg:text-base"
              to="/Aprendizaje"
            >
              Educación
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 ml-1"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
              >
                <path stroke="none" d="M0 0h24h24" fill="none" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </Link>
            <ul className="absolute hidden group-hover:block bg-slate-800 text-white mt-2 py-2 w-48 rounded-md shadow-lg">
              <li>
                <Link
                  className="block px-4 py-2 hover:bg-slate-700"
                  to="/Aprendizaje/Cursos"
                >
                  Cursos
                </Link>
              </li>
              <li>
                <Link
                  className="block px-4 py-2 hover:bg-slate-700"
                  to="/Aprendizaje/Tutoriales"
                >
                  Tutoriales
                </Link>
              </li>
              <li>
                <Link
                  className="block px-4 py-2 hover:bg-slate-700"
                  to="/Aprendizaje/Recursos"
                >
                  Recursos
                </Link>
              </li>
            </ul>
          </li>
          <li>
            <Link
              className="flex items-center text-center text-sm lg:text-base"
              to="/CalculadoraPrincipal"
            >
              Calculadora
            </Link>
          </li>
          <li>
            <Link
              className="flex items-center text-center text-sm lg:text-base"
              to="/Comentarios"
            >
              Comunidad
            </Link>
          </li>
          <li>
            <Link
              className="flex items-center text-center text-sm lg:text-base"
              to="/Contact"
            >
              Contacto
            </Link>
          </li>
        </ul>
        {nameUser ? (
          <div className="relative">
            <div className="flex items-center w-full lg:w-auto mt-4 lg:mt-0 cursor-pointer" onClick={toggleUserMenu}>
              <p className="text-white">{nameUser}</p>
              <img className="w-10 h-10 rounded-full ml-4" src={`https://api.dicebear.com/7.x/initials/svg?seed=${nameUser}`} alt="User Avatar" />
            </div>
            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50">
                <Link to="/Dashboard" className=" justify-center block px-4 py-2 text-gray-800 hover:bg-gray-200 "><UserCircleIcon className="h-5 w-5" />Perfil</Link>
                <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-200"> <PowerIcon className="h-5 w-5" />Salir</button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/Login">
            <button className="text-white">Iniciar sesión</button>
          </Link>
        )}
      </div>
      <div className={`fixed inset-y-0 left-0 bg-white shadow-lg transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out w-2/3 max-w-xs z-40`}>
        <div className="menu-content h-full flex flex-col p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img className="w-10 h-10 rounded-full" src={`https://api.dicebear.com/7.x/initials/svg?seed=${nameUser}`} alt="User Avatar" />
              <p className="text-gray-900 font-medium">{nameUser}</p>
            </div>
            <button className="text-gray-600" onClick={toggleMenu}>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col space-y-2">
            <Link to="/Principal" className="text-gray-700 hover:bg-gray-200 p-2 rounded">Home</Link>
            <Link to="/Aprendizaje" className="text-gray-700 hover:bg-gray-200 p-2 rounded">Educación</Link>
            <Link to="/CalculadoraPrincipal" className="text-gray-700 hover:bg-gray-200 p-2 rounded">Calculadora</Link>
            <Link to="/Comentarios" className="text-gray-700 hover:bg-gray-200 p-2 rounded">Comunidad</Link>
            <Link to="/Contact" className="text-gray-700 hover:bg-gray-200 p-2 rounded">Contacto</Link>
            <Link to="/Dashboard" className="text-gray-700 hover:bg-gray-200 p-2 rounded">Perfil</Link>
            <button className="flex py-2 px-2" onClick={handleLogout}>LogOut  <PowerIcon className="h-5 w-5" /></button>
          </nav>
        </div>
      </div>
    </nav>
  );
}
