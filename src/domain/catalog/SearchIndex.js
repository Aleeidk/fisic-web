/**
 * Índice estático de contenido buscable de la aplicación.
 * Cada entrada: { title, route, keywords[] }.
 */
export const SearchIndex = [
  // Páginas principales
  { title: "Inicio", route: "/Principal", keywords: ["home", "principal", "fisic web", "inicio"] },
  { title: "Aprendizaje", route: "/Aprendizaje", keywords: ["aprender", "educacion", "lecciones", "fisica"] },
  { title: "Comentarios de la comunidad", route: "/Comentarios", keywords: ["comunidad", "comentarios", "opiniones"] },
  { title: "Contacto", route: "/contact", keywords: ["contacto", "correo", "mensaje", "ayuda"] },
  { title: "Acerca de nosotros", route: "/about", keywords: ["about", "nosotros", "informacion"] },
  { title: "Política de privacidad", route: "/privacy", keywords: ["privacidad", "politica", "datos"] },
  { title: "Términos y condiciones", route: "/terms", keywords: ["terminos", "condiciones", "legal"] },
  { title: "Iniciar sesión", route: "/Login", keywords: ["login", "sesion", "entrar", "cuenta"] },
  { title: "Registro", route: "/register", keywords: ["registro", "crear cuenta", "registrarse"] },
  { title: "Panel de usuario", route: "/Dashboard", keywords: ["dashboard", "perfil", "usuario", "cuenta"] },

  // Examen, certificado, quiz e insignias
  { title: "Examen final", route: "/examen-final", keywords: ["examen", "final", "evaluacion", "prueba", "aprobar"] },
  { title: "Certificado", route: "/examen-final", keywords: ["certificado", "diploma", "aprobar"] },
  { title: "Quiz", route: "/Aprendizaje", keywords: ["quiz", "preguntas", "lecciones", "evaluacion"] },
  { title: "Insignias", route: "/Principal", keywords: ["insignias", "logros", "medallas", "progreso"] },

  // Calculadoras
  { title: "Calculadora principal", route: "/CalculadoraPrincipal", keywords: ["calculadora", "herramientas", "fisica"] },
  { title: "Calculadora de mecánica", route: "/CalculadoraMecanica", keywords: ["mecanica", "clasica", "cinematica", "dinamica"] },
  { title: "Calculadora de electromagnetismo", route: "/CalculadoraElectromagnetismo", keywords: ["electromagnetismo", "electricidad", "campo", "ohm"] },
  { title: "Calculadora de termodinámica", route: "/CalculadoraTermodinamica", keywords: ["termodinamica", "calor", "entropia", "gases"] },
  { title: "Distancia media", route: "/CalculadoraMecanica/DistanciaMedia", keywords: ["distancia", "media", "velocidad", "tiempo"] },
  { title: "Aceleración media", route: "/CalculadoraMecanica/AceleracionMedia", keywords: ["aceleracion", "media", "velocidad", "tiempo"] },
  { title: "Distancia", route: "/CalculadoraMecanica/Distancia", keywords: ["distancia", "velocidad", "tiempo"] },
  { title: "Tiempo", route: "/CalculadoraMecanica/Tiempo", keywords: ["tiempo", "distancia", "velocidad", "aceleracion"] },
  { title: "Velocidad final", route: "/CalculadoraMecanica/VelocidadFinal", keywords: ["velocidad", "final", "aceleracion", "tiempo"] },
  { title: "Velocidad inicial", route: "/CalculadoraMecanica/VelocidadInicial", keywords: ["velocidad", "inicial", "aceleracion", "tiempo"] },
  { title: "Primera Ley de la Termodinámica", route: "/CalculadoraTermodinamica/LeyTermo1", keywords: ["primera ley", "energia interna", "calor", "trabajo"] },
  { title: "Ley de Boyle", route: "/CalculadoraTermodinamica/Boyle", keywords: ["boyle", "presion", "volumen", "gas"] },
  { title: "Ley de Charles", route: "/CalculadoraTermodinamica/Charles", keywords: ["charles", "volumen", "temperatura", "gas"] },
  { title: "Ley de Gay-Lussac", route: "/CalculadoraTermodinamica/GayLussac", keywords: ["gay lussac", "presion", "temperatura", "gas"] },
  { title: "Segunda Ley de la Termodinámica", route: "/CalculadoraTermodinamica/LeyTermo2", keywords: ["segunda ley", "entropia", "calor", "temperatura"] },
  { title: "Entropía", route: "/CalculadoraTermodinamica/Entropia", keywords: ["entropia", "calor", "temperatura"] },
  { title: "Ley de Ohm", route: "/CalculadoraElectromagnetismo/LeyDeOhm", keywords: ["ohm", "voltaje", "corriente", "resistencia"] },
  { title: "Potencia eléctrica", route: "/CalculadoraElectromagnetismo/PotenciaElectrica", keywords: ["potencia", "voltaje", "corriente", "electricidad"] },
  { title: "Campo eléctrico", route: "/CalculadoraElectromagnetismo/CampoElectrico", keywords: ["campo", "electrico", "fuerza", "carga"] },
  { title: "Potencial eléctrico", route: "/CalculadoraElectromagnetismo/PotencialElectrico", keywords: ["potencial", "electrico", "carga", "distancia"] },

  // Lecciones
  { title: "Cinemática", route: "/Cinematica", keywords: ["cinematica", "movimiento", "velocidad", "aceleracion", "mecanica"] },
  { title: "Dinámica", route: "/Dinamica", keywords: ["dinamica", "fuerza", "newton", "movimiento", "mecanica"] },
  { title: "Energía y Trabajo", route: "/EnergiayTrabajo", keywords: ["energia", "trabajo", "potencia", "mecanica"] },
  { title: "Conceptos fundamentales de la termodinámica", route: "/ConceptoFundamentales", keywords: ["termodinamica", "conceptos", "temperatura", "calor"] },
  { title: "Primera Ley de la Termodinámica", route: "/PrimeraLeyDeLaTermodinamica", keywords: ["primera ley", "termodinamica", "energia", "calor"] },
  { title: "Segunda Ley de la Termodinámica", route: "/SegundaLeyDeLaTermodinamica", keywords: ["segunda ley", "termodinamica", "entropia"] },
  { title: "Tercera Ley de la Termodinámica", route: "/TerceraLeyDeLaTermodinamica", keywords: ["tercera ley", "termodinamica", "entropia", "cero absoluto"] },
  { title: "Aplicaciones de la física en la medicina", route: "/AplicacionMed", keywords: ["medicina", "aplicaciones", "salud", "radiografia"] },
  { title: "Aplicaciones de la física en la tecnología", route: "/AplicacionTec", keywords: ["tecnologia", "aplicaciones", "innovacion"] },
  { title: "Carga eléctrica", route: "/CargaElectrica", keywords: ["carga", "electrica", "electromagnetismo", "coulomb"] },
  { title: "Ley de Coulomb", route: "/LeydeCoulomb", keywords: ["coulomb", "carga", "fuerza", "electromagnetismo"] },
  { title: "Ley de Ohm", route: "/LeyDeOhm", keywords: ["ohm", "corriente", "voltaje", "resistencia", "electromagnetismo"] },
  { title: "Potencial eléctrico", route: "/PotencialElectrico", keywords: ["potencial", "electrico", "voltaje", "electromagnetismo"] },
];

export default SearchIndex;
