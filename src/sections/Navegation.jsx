import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { useEffect, useState } from "react";
import { UserCircleIcon, PowerIcon } from "@heroicons/react/24/solid";
import { useAuth } from "../Context/AuthContext.jsx";
import { useSearch } from "../presentation/hooks/useSearch.js";
import "../index.css";

export function Navegation() {
  const { currentUser, loading: authLoading, authService } = useAuth();
  const navigate = useNavigate();
  const { query, results, search, clear } = useSearch();
  const [isResultsOpen, setIsResultsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const nameUser = currentUser?.displayName || currentUser?.email || null;

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsResultsOpen(false);
        setIsMenuOpen(false);
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleSearchChange = (event) => {
    search(event.target.value);
    setIsResultsOpen(true);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setIsResultsOpen(true);
  };

  const handleSelectResult = (route) => {
    navigate(route);
    clear();
    setIsResultsOpen(false);
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
  };

  const handleLogout = () => {
    authService.signOut().catch(() => {});
    setIsUserMenuOpen(false);
    setIsMenuOpen(false);
    navigate("/Principal");
  };

  return (
    <nav className="nav-content w-full bg-slate-800 flex flex-wrap items-center p-3 animate-fade-in relative z-50">
      <div className="flex min-w-0 flex-row w-full items-center justify-between gap-x-2 sm:gap-x-4 lg:w-1/2 lg:gap-x-10">
        <Link to="/Principal" className="shrink-0">
          <img className="w-10 h-10" src={logo} alt="Logotipo de Fisic Web" />
        </Link>

        <form
          className="relative flex min-w-0 flex-1 items-center lg:w-auto lg:flex-none"
          onSubmit={handleSearchSubmit}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setIsResultsOpen(false);
          }}
          role="search"
        >
          <label htmlFor="simple-search" className="sr-only">
            Buscar contenido
          </label>
          <div className="relative min-w-0 flex-1">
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
              value={query}
              onChange={handleSearchChange}
              onFocus={() => setIsResultsOpen(true)}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-xl focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Buscar..."
              autoComplete="off"
            />
          </div>
          <button
            type="submit"
            aria-label="Buscar"
            className="shrink-0 p-2.5 ml-2 text-sm font-medium text-white bg-blue-600 rounded-xl border border-blue-600 hover:bg-blue-700 transition-colors duration-300"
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

          {isResultsOpen && query.trim() !== "" && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg z-50 overflow-hidden">
              {results.length > 0 ? (
                <ul>
                  {results.map((result) => (
                    <li key={result.route}>
                      <button
                        type="button"
                        onClick={() => handleSelectResult(result.route)}
                        className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100"
                      >
                        {result.title}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-4 py-3 text-sm text-gray-600">
                  Sin resultados para “{query}”.
                </p>
              )}
            </div>
          )}
        </form>

        <button
          className="shrink-0 text-white lg:hidden menu-toggle"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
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
      <div className="hidden lg:flex lg:flex-row lg:items-center lg:gap-x-10 lg:w-auto">
        <ul className="flex flex-col lg:flex-row gap-x-6 gap-y-4 items-center text-white w-full lg:w-auto p-4 menu-content">
          <li>
            <Link
              className="flex items-center text-center text-sm lg:text-base"
              to="/Aprendizaje"
            >
              Educación
            </Link>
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
              to="/contact"
            >
              Contacto
            </Link>
          </li>
        </ul>
        {authLoading ? (
          <div
            className="h-10 w-32 animate-pulse rounded-full bg-slate-600"
            aria-hidden="true"
          />
        ) : currentUser ? (
          <div
            className="relative"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setIsUserMenuOpen(false);
            }}
          >
            <button
              type="button"
              className="flex items-center w-full lg:w-auto mt-4 lg:mt-0 cursor-pointer"
              onClick={toggleUserMenu}
              aria-expanded={isUserMenuOpen}
              aria-haspopup="menu"
            >
              <p className="text-white truncate max-w-[10rem] lg:max-w-none">{nameUser}</p>
              <img
                className="w-10 h-10 rounded-full ml-4"
                src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(nameUser || "usuario")}`}
                alt={`Avatar de ${nameUser}`}
              />
            </button>
            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50">
                <Link
                  to="/Dashboard"
                  className="justify-center block px-4 py-2 text-gray-800 hover:bg-gray-200"
                >
                  <UserCircleIcon className="h-5 w-5" />
                  Perfil
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-200"
                >
                  <PowerIcon className="h-5 w-5" />
                  Salir
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/Login" className="text-white">Iniciar sesión</Link>
        )}
      </div>
      <div
        id="mobile-menu"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen ? "" : undefined}
        className={`lg:hidden fixed inset-y-0 left-0 bg-white shadow-lg transform ${isMenuOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 ease-in-out w-2/3 max-w-xs overflow-y-auto z-50`}
      >
        <div className="menu-content h-full flex flex-col p-4 space-y-4">
          <div className="flex items-center justify-between">
            {authLoading ? (
              <div className="h-10 w-32 animate-pulse rounded bg-gray-200" aria-hidden="true" />
            ) : currentUser ? (
              <div className="flex items-center space-x-4">
                <img
                  className="w-10 h-10 rounded-full"
                  src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(nameUser || "usuario")}`}
                  alt={`Avatar de ${nameUser}`}
                />
                <p className="text-gray-900 font-medium truncate">{nameUser}</p>
              </div>
            ) : (
              <p className="text-gray-900 font-medium">Fisic Web</p>
            )}
            <button className="text-gray-600" onClick={toggleMenu} aria-label="Cerrar menú">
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col space-y-2">
            <Link to="/Principal" className="text-gray-700 hover:bg-gray-200 p-2 rounded">Home</Link>
            <Link to="/Aprendizaje" className="text-gray-700 hover:bg-gray-200 p-2 rounded">Educación</Link>
            <Link to="/CalculadoraPrincipal" className="text-gray-700 hover:bg-gray-200 p-2 rounded">Calculadora</Link>
            <Link to="/Comentarios" className="text-gray-700 hover:bg-gray-200 p-2 rounded">Comunidad</Link>
            <Link to="/contact" className="text-gray-700 hover:bg-gray-200 p-2 rounded">Contacto</Link>
            {authLoading ? (
              <div className="h-9 w-full animate-pulse rounded bg-gray-200" aria-hidden="true" />
            ) : currentUser ? (
              <>
                <Link to="/Dashboard" className="text-gray-700 hover:bg-gray-200 p-2 rounded">Perfil</Link>
                <button className="flex items-center gap-2 py-2 px-2" onClick={handleLogout}>
                  LogOut <PowerIcon className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            ) : (
              <Link to="/Login" className="text-gray-700 hover:bg-gray-200 p-2 rounded">
                Iniciar sesión
              </Link>
            )}
          </nav>
        </div>
      </div>
    </nav>
  );
}
