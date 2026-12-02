import { Breadcrumbs } from "@material-tailwind/react";
import { Link, useLocation } from "react-router-dom";

const LABELS = {
  "/Principal": "Inicio",
  "/Aprendizaje": "Educación",
  "/CalculadoraPrincipal": "Calculadoras",
  "/CalculadoraMecanica": "Mecánica",
  "/CalculadoraElectromagnetismo": "Electromagnetismo",
  "/CalculadoraTermodinamica": "Termodinámica",
  "/CalculadoraMecanica/DistanciaMedia": "Distancia Media",
  "/CalculadoraMecanica/AceleracionMedia": "Aceleración Media",
  "/CalculadoraMecanica/Distancia": "Distancia",
  "/CalculadoraMecanica/Tiempo": "Tiempo",
  "/CalculadoraMecanica/VelocidadFinal": "Velocidad Final",
  "/CalculadoraMecanica/VelocidadInicial": "Velocidad Inicial",
  "/CalculadoraElectromagnetismo/LeyDeOhm": "Ley de Ohm",
  "/CalculadoraElectromagnetismo/PotenciaElectrica": "Potencia Eléctrica",
  "/CalculadoraElectromagnetismo/CampoElectrico": "Campo Eléctrico",
  "/CalculadoraElectromagnetismo/PotencialElectrico": "Potencial Eléctrico",
  "/CalculadoraTermodinamica/LeyTermo1": "Primera Ley de la Termodinámica",
  "/CalculadoraTermodinamica/Boyle": "Ley de Boyle",
  "/CalculadoraTermodinamica/Charles": "Ley de Charles",
  "/CalculadoraTermodinamica/GayLussac": "Ley de Gay-Lussac",
  "/CalculadoraTermodinamica/LeyTermo2": "Segunda Ley de la Termodinámica",
  "/CalculadoraTermodinamica/Entropia": "Entropía",
  "/examen-final": "Examen final",
  "/Dinamica": "Dinámica",
  "/Cinematica": "Cinemática",
  "/EnergiayTrabajo": "Energía y Trabajo",
  "/ConceptoFundamentales": "Conceptos Fundamentales",
  "/PrimeraLeyDeLaTermodinamica": "Primera Ley de la Termodinámica",
  "/SegundaLeyDeLaTermodinamica": "Segunda Ley de la Termodinámica",
  "/TerceraLeyDeLaTermodinamica": "Tercera Ley de la Termodinámica",
  "/AplicacionMed": "Aplicación en Medicina",
  "/AplicacionTec": "Aplicación en Tecnología",
  "/CargaElectrica": "Carga Eléctrica",
  "/LeydeCoulomb": "Ley de Coulomb",
  "/LeyDeOhm": "Ley de Ohm",
  "/PotencialElectrico": "Potencial Eléctrico",
  "/Comentarios": "Comentarios",
  "/contact": "Contacto",
  "/about": "Acerca de nosotros",
  "/privacy": "Política de Privacidad",
  "/terms": "Términos y Condiciones",
  "/Login": "Iniciar sesión",
  "/register": "Registro",
  "/Dashboard": "Panel",
};

export function Breadcrumb() {
  const { pathname } = useLocation();
  const isHome = pathname === "/Principal";
  const currentLabel =
    LABELS[pathname] ||
    decodeURIComponent(pathname.split("/").filter(Boolean).pop() || "Fisic Web");

  return (
    <Breadcrumbs>
      <Link to="/Principal" className="opacity-60" aria-label="Ir al inicio">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
        </svg>
      </Link>
      <Link to="/Principal" className="opacity-60">
        <span>Fisic Web</span>
      </Link>
      {!isHome && <span>{currentLabel}</span>}
    </Breadcrumbs>
  );
}
