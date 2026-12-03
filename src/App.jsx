import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Footer } from "./sections/Footer.jsx";
import { Navegation } from "./sections/Navegation.jsx";
import { PageSkeleton } from "./Components/PageSkeleton.jsx";
import { AuthProvider } from "./Context/AuthContext.jsx";

import PrivateRoute from './Components/PrivateRoute.jsx';
import PublicRoute from './Components/PublicRoute.jsx';
import CertificateDisplay from './Components/Certificate/CertificateDisplay.jsx';

const lazyNamed = (loader, name) =>
  lazy(() => loader().then((module) => ({ default: module[name] })));

const Home = lazyNamed(() => import("./page/Home.jsx"), "Home");
const Feedback = lazyNamed(() => import("./page/Feedback.jsx"), "Feedback");
const NotFound = lazyNamed(() => import("./page/NotFound.jsx"), "NotFound");
const Learning = lazyNamed(() => import("./page/Learning.jsx"), "Learning");

const CalculadoraPrincipal = lazyNamed(() => import("./page/Calculadoras/CalculadoraPrincipal.jsx"), "CalculadoraPrincipal");
const CalculadoraMecanica = lazyNamed(() => import("./page/Calculadoras/CalculadoraMecanica.jsx"), "CalculadoraMecanica");
const CalculadoraElectromagnetismo = lazyNamed(() => import("./page/Calculadoras/CalculadoraElectromagnetismo.jsx"), "CalculadoraElectromagnetismo");
const CalculadoraTermodinamica = lazyNamed(() => import("./page/Calculadoras/CalculadoraTermodinamica.jsx"), "CalculadoraTermodinamica");

const Cinematica = lazyNamed(() => import("./page/Lecciones/Mecanica/Cinematica.jsx"), "Cinematica");
const Dinamica = lazyNamed(() => import("./page/Lecciones/Mecanica/Dinamica.jsx"), "Dinamica");
const EnergiayTrabajo = lazyNamed(() => import("./page/Lecciones/Mecanica/EnergiayTrabajo.jsx"), "EnergiayTrabajo");

const ConceptosFundamentales = lazyNamed(() => import("./page/Lecciones/Termodinamica/ConceptosFundamentales.jsx"), "ConceptosFundamentales");
const PrimeraLeyDeLaTermodinamica = lazyNamed(() => import("./page/Lecciones/Termodinamica/PrimeraLeyDeLaTermodinamica.jsx"), "PrimeraLeyDeLaTermodinamica");
const SegundaLeyDeLaTermodinamica = lazyNamed(() => import("./page/Lecciones/Termodinamica/SegundaLeyDeLaTermodinamica.jsx"), "SegundaLeyDeLaTermodinamica");
const TerceraLeyDeLaTermodinamica = lazyNamed(() => import("./page/Lecciones/Termodinamica/TerceraLeyDeLaTermodinamica.jsx"), "TerceraLeyDeLaTermodinamica");

const Medicina = lazyNamed(() => import("./page/Lecciones/Aplicaciones/Medicina.jsx"), "Medicina");
const Tecnologia = lazyNamed(() => import("./page/Lecciones/Aplicaciones/Tecnologia.jsx"), "Tecnologia");

const CargaElectrica = lazyNamed(() => import("./page/Lecciones/Electromagnetismo/CargaElectrica.jsx"), "CargaElectrica");
const LeydeCoulomb = lazyNamed(() => import("./page/Lecciones/Electromagnetismo/LeydeCoulomb.jsx"), "LeydeCoulomb");
const LeyDeOhm = lazyNamed(() => import("./page/Lecciones/Electromagnetismo/LeyDeOhm.jsx"), "LeyDeOhm");
const PotencialElectrico = lazyNamed(() => import("./page/Lecciones/Electromagnetismo/PotencialElectrico.jsx"), "PotencialElectrico");

const ExamenFinal = lazy(() => import("./Components/FinalExam/FinalExam.jsx").then((module) => ({ default: module.default })));

const Login = lazy(() => import("./Components/Usuario/Login.jsx"));
const Register = lazy(() => import("./Components/Usuario/Register.jsx"));
const Dashboard = lazy(() => import('./Components/Usuario/Dashboard.jsx'));

const AboutUs = lazyNamed(() => import("./Components/AboutUs/AboutUs.jsx"), "AboutUs");
const PrivacyPolicy = lazyNamed(() => import("./Components/PrivacyPolicy/PrivacyPolicy.jsx"), "PrivacyPolicy");
const TermsAndConditions = lazyNamed(() => import("./Components/TermsAndConditions/TermsAndConditions.jsx"), "TermsAndConditions");
const Contact = lazyNamed(() => import("./Components/Contact/Contact.jsx"), "Contact");

const CalcularAceleracionMedia = lazyNamed(() => import("./Components/MecanicaClasica/CalcularAceleracionMedia.jsx"), "CalcularAceleracionMedia");
const CalcularDistancia = lazyNamed(() => import("./Components/MecanicaClasica/CalcularDistancia.jsx"), "CalcularDistancia");
const CalcularDistanciaMedia = lazyNamed(() => import("./Components/MecanicaClasica/CalcularDistanciaMedia.jsx"), "CalcularDistanciaMedia");
const CalcularTiempo = lazyNamed(() => import("./Components/MecanicaClasica/CalcularTiempo.jsx"), "CalcularTiempo");
const CalcularVelocidadFinal = lazyNamed(() => import("./Components/MecanicaClasica/CalcularVelocidadFinal.jsx"), "CalcularVelocidadFinal");
const CalcularVelocidadInicial = lazyNamed(() => import("./Components/MecanicaClasica/CalcularVelocidadInicial.jsx"), "CalcularVelocidadInicial");

const CalcularLeyTermo1 = lazyNamed(() => import("./Components/Termodinamica/CalcularLeyTermo1.jsx"), "CalcularLeyTermo1");
const CalcularBoyle = lazyNamed(() => import("./Components/Termodinamica/CalcularBoyle.jsx"), "CalcularBoyle");
const CalcularCharles = lazyNamed(() => import("./Components/Termodinamica/CalcularCharles.jsx"), "CalcularCharles");
const CalcularGayLussac = lazyNamed(() => import("./Components/Termodinamica/CalcularGayLussac.jsx"), "CalcularGayLussac");
const CalcularLeyTermo2 = lazyNamed(() => import("./Components/Termodinamica/CalcularLeyTermo2.jsx"), "CalcularLeyTermo2");
const CalcularEntropia = lazyNamed(() => import("./Components/Termodinamica/CalcularEntropia.jsx"), "CalcularEntropia");

const CalcularLeydeOhm = lazyNamed(() => import("./Components/Electromagnetismo/CalcularLeydeOhm.jsx"), "CalcularLeydeOhm");
const CalcularPotenciaElectrica = lazyNamed(() => import("./Components/Electromagnetismo/CalcularPotenciaElectrica.jsx"), "CalcularPotenciaElectrica");
const CalcularCampoElectrico = lazyNamed(() => import("./Components/Electromagnetismo/CalcularCampoElectrico.jsx"), "CalcularCampoElectrico");
const CalcularPotencialElectrico = lazyNamed(() => import("./Components/Electromagnetismo/CalcularPotencialElectrico.jsx"), "CalcularPotencialElectrico");

const PAGE_TITLES = {
  "/Cinematica": "Cinemática · Fisic Web",
  "/Dinamica": "Dinámica · Fisic Web",
  "/EnergiayTrabajo": "Energía y Trabajo · Fisic Web",
  "/CargaElectrica": "Carga Eléctrica · Fisic Web",
  "/LeydeCoulomb": "Ley de Coulomb · Fisic Web",
  "/PotencialElectrico": "Potencial Eléctrico · Fisic Web",
  "/LeyDeOhm": "Ley de Ohm · Fisic Web",
  "/ConceptoFundamentales": "Conceptos Fundamentales · Fisic Web",
  "/PrimeraLeyDeLaTermodinamica": "Primera Ley de la Termodinámica · Fisic Web",
  "/SegundaLeyDeLaTermodinamica": "Segunda Ley de la Termodinámica · Fisic Web",
  "/TerceraLeyDeLaTermodinamica": "Tercera Ley de la Termodinámica · Fisic Web",
  "/AplicacionMed": "Aplicación en Medicina · Fisic Web",
  "/AplicacionTec": "Aplicación en Tecnología · Fisic Web",
  "/examen-final": "Examen final · Fisic Web",
  "/Aprendizaje": "Aprendizaje · Fisic Web",
  "/Dashboard": "Dashboard · Fisic Web",
  "/Login": "Iniciar sesión · Fisic Web",
  "/register": "Registrarse · Fisic Web",
  "/Comentarios": "Comentarios · Fisic Web",
  "/contact": "Contacto · Fisic Web",
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (pathname.startsWith("/Calculadora")) {
      document.title = "Calculadoras · Fisic Web";
    } else {
      document.title = PAGE_TITLES[pathname] || "Fisic Web";
    }
  }, [pathname]);
  return null;
}

function App() {
  return (
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col">
            <Navegation />
            <div className="flex flex-1 flex-col">
          <Suspense fallback={<PageSkeleton full />}>
            <Routes>
              <Route path="/" element={<Navigate to="/Principal" replace />} />
              <Route path="/Principal" element={<Home />} />
              <Route path="/Aprendizaje" element={<Learning />} />
              <Route path="/Login" element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              } />
              <Route path="/register" element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              } />
              <Route path="/*" element={<NotFound />} />
              <Route path="/CalculadoraPrincipal" element={<CalculadoraPrincipal />} />
              <Route path="/CalculadoraElectromagnetismo" element={<CalculadoraElectromagnetismo />}>
                <Route index element={<Navigate to="PotenciaElectrica" replace />} />
                <Route path="LeyDeOhm" element={<CalcularLeydeOhm />} />
                <Route path="PotenciaElectrica" element={<CalcularPotenciaElectrica />} />
                <Route path="CampoElectrico" element={<CalcularCampoElectrico />} />
                <Route path="PotencialElectrico" element={<CalcularPotencialElectrico />} />
              </Route>
              <Route path="/CalculadoraMecanica" element={<CalculadoraMecanica />}>
                <Route index element={<Navigate to="DistanciaMedia" replace />} />
                <Route path="DistanciaMedia" element={<CalcularDistanciaMedia />} />
                <Route path="AceleracionMedia" element={<CalcularAceleracionMedia />} />
                <Route path="Distancia" element={<CalcularDistancia />} />
                <Route path="Tiempo" element={<CalcularTiempo />} />
                <Route path="VelocidadFinal" element={<CalcularVelocidadFinal />} />
                <Route path="VelocidadInicial" element={<CalcularVelocidadInicial />} />
              </Route>
              <Route path="/CalculadoraTermodinamica" element={<CalculadoraTermodinamica />}>
                <Route index element={<Navigate to="LeyTermo1" replace />} />
                <Route path="LeyTermo1" element={<CalcularLeyTermo1 />} />
                <Route path="Boyle" element={<CalcularBoyle />} />
                <Route path="Charles" element={<CalcularCharles />} />
                <Route path="GayLussac" element={<CalcularGayLussac />} />
                <Route path="LeyTermo2" element={<CalcularLeyTermo2 />} />
                <Route path="Entropia" element={<CalcularEntropia />} />
              </Route>
              <Route path="/about" element={<AboutUs />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsAndConditions />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/Dashboard" element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              } />
              <Route path="/Dinamica" element={<Dinamica />} />
              <Route path="/Cinematica" element={<Cinematica />} />
              <Route path="/EnergiayTrabajo" element={<EnergiayTrabajo />} />
              <Route path="/ConceptoFundamentales" element={<ConceptosFundamentales />} />
              <Route path="/PrimeraLeyDeLaTermodinamica" element={<PrimeraLeyDeLaTermodinamica />} />
              <Route path="/SegundaLeyDeLaTermodinamica" element={<SegundaLeyDeLaTermodinamica />} />
              <Route path="/TerceraLeyDeLaTermodinamica" element={<TerceraLeyDeLaTermodinamica />} />
              <Route path="/AplicacionMed" element={<Medicina />} />
              <Route path="/AplicacionTec" element={<Tecnologia />} />
              <Route path="/examen-final" element={<ExamenFinal />} />
              <Route path="/CargaElectrica" element={<CargaElectrica />} />
              <Route path="/LeydeCoulomb" element={<LeydeCoulomb />} />
              <Route path="/LeyDeOhm" element={<LeyDeOhm />} />
              <Route path="/PotencialElectrico" element={<PotencialElectrico />} />
              <Route path="/Comentarios" element={<Feedback />} />
              <Route path="/certificado/:code" element={<CertificateDisplay />} />
            </Routes>
          </Suspense>
            </div>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
  );
}

export default App;
