import { useState } from "react";
import { Typography, List, ListItem, ListItemPrefix, Accordion, AccordionHeader, AccordionBody } from "@material-tailwind/react";
import { ChevronRightIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { UserCircleIcon, InboxIcon, PowerIcon, AcademicCapIcon } from "@heroicons/react/24/solid";
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from "../Context/AuthContext.jsx";
import { useProgress } from "../presentation/hooks/useProgress";
import { useLearningPath } from "../presentation/hooks/useLearningPath";
import { lessonsById } from "../domain/quiz/lessons/index.js";

const getLessonData = (lessonId) => {
  const lesson = lessonsById[lessonId];
  if (!lesson) return { duration: "–", questionCount: "–" };
  const dur = lesson.duration ? lesson.duration.toFixed(2) + " min" : "–";
  const q = lesson.questionCount != null ? `${lesson.questionCount} q` : "–";
  return { duration: dur, questionCount: q };
};

export function Sidebar({ className, isOpen, toggleSidebar }) {
    const [open, setOpen] = useState(0);
    const navigate = useNavigate();
    const { currentUser, authService } = useAuth();
    const { completedLessonIds } = useProgress();
    const isLessonCompleted = (lessonId) => completedLessonIds.includes(lessonId);
    const { learningPath } = useLearningPath();
    const totalLessons = learningPath ? learningPath.totalLessons : 13;
    const progress = learningPath
      ? learningPath.getProgress({ completedLessonIds })
      : { completed: 0, total: totalLessons, percentage: 0 };
    const topicsLessons = [
      { topic: "Mecánica", lessonIds: ["cinematica", "dinamica", "energiaytrabajo"] },
      { topic: "Electromagnetismo", lessonIds: ["cargaelectrica", "leydecoulomb", "potencialelectrico", "leydeohm"] },
      { topic: "Termodinámica", lessonIds: ["conceptosfundamentales", "primeraley", "segundaley", "terceraley"] },
      { topic: "Aplicaciones", lessonIds: ["medicina", "tecnologia"] },
    ];
    const topicProgress = topicsLessons.map(({ topic, lessonIds }) => ({
      topic,
      total: lessonIds.length,
      completed: lessonIds.filter((lessonId) => isLessonCompleted(lessonId)).length,
    }));
    const handleOpen = (value) => {
      setOpen(open === value ? 0 : value);
    };
    const handleLogout = () => {
      authService.signOut().catch(() => {});
      navigate('/Principal');
    };
    return (
      <div
        className={`fixed top-0 left-0 h-full w-64 overflow-y-auto bg-white p-4 shadow-xl shadow-blue-gray-900/5 transform transition-transform duration-300 ease-in-out z-50 md:relative md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } ${className}`}
      >
        <div className="mb-2 p-4 flex justify-between items-center">
          <Typography variant="h5" color="blue-gray">
            <Link to="/Aprendizaje" className="line-clamp-2">
              Ruta de Física
            </Link>
          </Typography>
          <button className="md:hidden text-black" onClick={toggleSidebar} aria-label="Cerrar menú lateral">
            &times;
          </button>
        </div>
        <div className="mb-6">
          <Typography color="blue-gray" className="mb-2 font-normal">
            Progreso de lecciones
          </Typography>
          {topicProgress.map((topic) => (
            <div key={topic.topic} className="mb-4">
              <div className="flex items-center justify-between mb-1">
                <Typography color="gray" className="font-normal">
                  {topic.topic}
                </Typography>
                <Typography color="gray" className="font-normal">
                  {topic.completed}/{topic.total}
                </Typography>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-2 bg-blue-500 rounded-full"
                  style={{ width: `${topic.total ? (topic.completed / topic.total) * 100 : 0}%` }}
                />
              </div>
            </div>
          ))}
          <div className="mt-4 pt-4 border-t border-blue-gray-200 flex items-center justify-between">
            <Typography color="blue-gray" className="font-normal">
              {progress.completed}/{progress.total} lecciones
            </Typography>
            <Typography color="blue-gray" className="font-normal">
              {progress.percentage}%
            </Typography>
          </div>
        </div>
        <List>
          <Accordion
            open={open === 1}
            icon={
              <ChevronDownIcon
                strokeWidth={2.5}
                className={`mx-auto h-4 w-4 transition-transform ${
                  open === 1 ? "rotate-180" : ""
                }`}
              />
            }
          >
            <ListItem className="p-2" selected={open === 1}>
              <AccordionHeader
                onClick={() => handleOpen(1)}
                className="border-b-0 p-3"
              >
                <Typography color="blue-gray" className="mr-auto font-normal line-clamp-2">
                  Mecánica Clásica
                </Typography>
              </AccordionHeader>
            </ListItem>

            <AccordionBody className={`py-1 ${open !== 1 ? "hidden" : ""}`}>
              <List className="p-0">
                <ListItem className="min-h-[2.5rem] items-start">
                  <ListItemPrefix>
                    <ChevronRightIcon strokeWidth={2.5} className="h-4 w-4" />
                  </ListItemPrefix>
                  <div className="flex w-full items-center justify-between gap-2">
                    <Link to="/Cinematica" className="line-clamp-2">Cinemática</Link>
                    {isLessonCompleted("cinematica") ? <span className="text-green-700 font-bold">✓</span> : null}
                    <span className="text-xs text-gray-500 ml-2">{getLessonData("cinematica").duration} {getLessonData("cinematica").questionCount}</span>
                  </div>
                </ListItem>

                <ListItem className="min-h-[2.5rem] items-start">
                  <ListItemPrefix>
                    <ChevronRightIcon strokeWidth={2.5} className="h-4 w-4" />
                  </ListItemPrefix>
                  <div className="flex w-full items-center justify-between gap-2">
                    <Link to="/Dinamica" className="line-clamp-2">Dinámica</Link>
                    {isLessonCompleted("dinamica") ? <span className="text-green-700 font-bold">✓</span> : null}
                    <span className="text-xs text-gray-500 ml-2">{getLessonData("dinamica").duration} {getLessonData("dinamica").questionCount}</span>
                  </div>
                </ListItem>
                <ListItem className="min-h-[2.5rem] items-start">
                  <ListItemPrefix>
                    <ChevronRightIcon strokeWidth={2.5} className="h-4 w-4" />
                  </ListItemPrefix>
                  <div className="flex w-full items-center justify-between gap-2">
                    <Link to="/EnergiayTrabajo" className="line-clamp-2">Trabajo y Energía</Link>
                    {isLessonCompleted("energiaytrabajo") ? <span className="text-green-700 font-bold">✓</span> : null}
                    <span className="text-xs text-gray-500 ml-2">{getLessonData("energiaytrabajo").duration} {getLessonData("energiaytrabajo").questionCount}</span>
                  </div>
                </ListItem>
              </List>
            </AccordionBody>
          </Accordion>
          <Accordion
            open={open === 2}
            icon={
              <ChevronDownIcon
                strokeWidth={2.5}
                className={`mx-auto h-4 w-4 transition-transform ${
                  open === 2 ? "rotate-180" : ""
                }`}
              />
            }
          >
            <ListItem className="p-2" selected={open === 2}>
              <AccordionHeader
                onClick={() => handleOpen(2)}
                className="border-b-0 p-3"
              >
                <Typography color="blue-gray" className="mr-auto font-normal line-clamp-2">
                  Termodinámica
                </Typography>
              </AccordionHeader>
            </ListItem>

            <AccordionBody className={`py-1 ${open !== 2 ? "hidden" : ""}`}>
              <List className="p-0">
                <ListItem className="min-h-[2.5rem] items-start">
                  <ListItemPrefix>
                    <ChevronRightIcon strokeWidth={2.5} className="h-4 w-4" />
                  </ListItemPrefix>
                  <div className="flex w-full items-center justify-between gap-2">
                    <Link to="/ConceptoFundamentales" className="line-clamp-2">Conceptos Fundamentales</Link>
                    {isLessonCompleted("conceptosfundamentales") ? <span className="text-green-700 font-bold">✓</span> : null}
                    <span className="text-xs text-gray-500">{getLessonData("conceptosfundamentales").duration} {getLessonData("conceptosfundamentales").questionCount}</span>
                  </div>
                </ListItem>

                <ListItem className="min-h-[2.5rem] items-start">
                  <ListItemPrefix>
                    <ChevronRightIcon strokeWidth={2.5} className="h-4 w-4" />
                  </ListItemPrefix>
                  <div className="flex w-full items-center justify-between gap-2">
                    <Link to="/PrimeraLeyDeLaTermodinamica" className="line-clamp-2">
                      Primera Ley de la Termodinámica
                    </Link>
                    {isLessonCompleted("primeraley") ? <span className="text-green-700 font-bold">✓</span> : null}
                    <span className="text-xs text-gray-500">{getLessonData("primeraley").duration} {getLessonData("primeraley").questionCount}</span>
                  </div>
                </ListItem>
                <ListItem className="min-h-[2.5rem] items-start">
                  <ListItemPrefix>
                    <ChevronRightIcon strokeWidth={2.5} className="h-4 w-4" />
                  </ListItemPrefix>
                  <div className="flex w-full items-center justify-between gap-2">
                    <Link to="/SegundaLeyDeLaTermodinamica" className="line-clamp-2">
                      Segunda Ley de la Termodinámica
                    </Link>
                    {isLessonCompleted("segundaley") ? <span className="text-green-700 font-bold">✓</span> : null}
                    <span className="text-xs text-gray-500">{getLessonData("segundaley").duration} {getLessonData("segundaley").questionCount}</span>
                  </div>
                </ListItem>
                <ListItem className="min-h-[2.5rem] items-start">
                  <ListItemPrefix>
                    <ChevronRightIcon strokeWidth={2.5} className="h-4 w-4" />
                  </ListItemPrefix>
                  <div className="flex w-full items-center justify-between gap-2">
                    <Link to="/TerceraLeyDeLaTermodinamica" className="line-clamp-2">Tercera Ley de la Termodinámica</Link>
                    {isLessonCompleted("terceraley") ? <span className="text-green-700 font-bold">✓</span> : null}
                    <span className="text-xs text-gray-500">{getLessonData("terceraley").duration} {getLessonData("terceraley").questionCount}</span>
                  </div>
                </ListItem>
              </List>
            </AccordionBody>
          </Accordion>
          <Accordion
            open={open === 3}
            icon={
              <ChevronDownIcon
                strokeWidth={2.5}
                className={`mx-auto h-4 w-4 transition-transform ${
                  open === 3 ? "rotate-180" : ""
                }`}
              />
            }
          >
            <ListItem className="p-2" selected={open === 3}>
              <AccordionHeader
                onClick={() => handleOpen(3)}
                className="border-b-0 p-3"
              >
                <Typography color="blue-gray" className="mr-auto font-normal line-clamp-2">
                  Electromagnetismo
                </Typography>
              </AccordionHeader>
            </ListItem>

            <AccordionBody className={`py-1 ${open !== 3 ? "hidden" : ""}`}>
              <List className="p-0">
                <ListItem className="min-h-[2.5rem] items-start">
                  <ListItemPrefix>
                    <ChevronRightIcon strokeWidth={2.5} className="h-4 w-4" />
                  </ListItemPrefix>
                  <div className="flex w-full items-center justify-between gap-2">
                    <Link to="/CargaElectrica" className="line-clamp-2">Carga Eléctrica</Link>
                    {isLessonCompleted("cargaelectrica") ? <span className="text-green-700 font-bold">✓</span> : null}
                    <span className="text-xs text-gray-500">{getLessonData("cargaelectrica").duration} {getLessonData("cargaelectrica").questionCount}</span>
                  </div>
                </ListItem>

                <ListItem className="min-h-[2.5rem] items-start">
                  <ListItemPrefix>
                    <ChevronRightIcon strokeWidth={2.5} className="h-4 w-4" />
                  </ListItemPrefix>
                  <div className="flex w-full items-center justify-between gap-2">
                    <Link to="/LeydeCoulomb" className="line-clamp-2">Ley de Coulomb</Link>
                    {isLessonCompleted("leydecoulomb") ? <span className="text-green-700 font-bold">✓</span> : null}
                    <span className="text-xs text-gray-500">{getLessonData("leydecoulomb").duration} {getLessonData("leydecoulomb").questionCount}</span>
                  </div>
                </ListItem>
                <ListItem className="min-h-[2.5rem] items-start">
                  <ListItemPrefix>
                    <ChevronRightIcon strokeWidth={2.5} className="h-4 w-4" />
                  </ListItemPrefix>
                  <div className="flex w-full items-center justify-between gap-2">
                    <Link to="/PotencialElectrico" className="line-clamp-2">Potencial Eléctrico</Link>
                    {isLessonCompleted("potencialelectrico") ? <span className="text-green-700 font-bold">✓</span> : null}
                    <span className="text-xs text-gray-500">{getLessonData("potencialelectrico").duration} {getLessonData("potencialelectrico").questionCount}</span>
                  </div>
                </ListItem>
                <ListItem className="min-h-[2.5rem] items-start">
                  <ListItemPrefix>
                    <ChevronRightIcon strokeWidth={2.5} className="h-4 w-4" />
                  </ListItemPrefix>
                  <div className="flex w-full items-center justify-between gap-2">
                    <Link to="/LeyDeOhm" className="line-clamp-2">Ley de Ohm</Link>
                    {isLessonCompleted("leydeohm") ? <span className="text-green-700 font-bold">✓</span> : null}
                    <span className="text-xs text-gray-500">{getLessonData("leydeohm").duration} {getLessonData("leydeohm").questionCount}</span>
                  </div>
                </ListItem>
              </List>
            </AccordionBody>
          </Accordion>

          <Accordion
            open={open === 4}
            icon={
              <ChevronDownIcon
                strokeWidth={2.5}
                className={`mx-auto h-4 w-4 transition-transform ${
                  open === 4 ? "rotate-180" : ""
                }`}
              />
            }
          >
            <ListItem className="p-2" selected={open === 4}>
              <AccordionHeader
                onClick={() => handleOpen(4)}
                className="border-b-0 p-3"
              >
                <Typography color="blue-gray" className="mr-auto font-normal line-clamp-2">
                  Aplicaciones de la Física en la Vida Cotidiana
                </Typography>
              </AccordionHeader>
            </ListItem>
            <AccordionBody className={`py-1 ${open !== 4 ? "hidden" : ""}`}>
              <List className="p-0">
                <ListItem className="min-h-[2.5rem] items-start">
                  <ListItemPrefix>
                    <ChevronRightIcon strokeWidth={2.5} className="h-4 w-4" />
                  </ListItemPrefix>
                  <div className="flex w-full items-center justify-between gap-2">
                    <Link to="/AplicacionMed" className="line-clamp-2">Medicina</Link>
                    {isLessonCompleted("medicina") ? <span className="text-green-700 font-bold">✓</span> : null}
                    <span className="text-xs text-gray-500">{getLessonData("medicina").duration} {getLessonData("medicina").questionCount}</span>
                  </div>
                </ListItem>
                <ListItem className="min-h-[2.5rem] items-start">
                  <ListItemPrefix>
                    <ChevronRightIcon strokeWidth={2.5} className="h-4 w-4" />
                  </ListItemPrefix>
                  <div className="flex w-full items-center justify-between gap-2">
                    <Link to="/AplicacionTec" className="line-clamp-2">Tecnología</Link>
                    {isLessonCompleted("tecnologia") ? <span className="text-green-700 font-bold">✓</span> : null}
                    <span className="text-xs text-gray-500">{getLessonData("tecnologia").duration} {getLessonData("tecnologia").questionCount}</span>
                  </div>
                </ListItem>
              </List>
            </AccordionBody>
          </Accordion>
          <ListItem className="min-h-[2.5rem] items-start">
            <ListItemPrefix>
              <AcademicCapIcon className="h-5 w-5" />
            </ListItemPrefix>
            <Link to="/examen-final" className="line-clamp-2">Examen final</Link>
          </ListItem>
          <hr className="my-8 border-blue-gray-50" />
          <ListItem className="min-h-[2.5rem] items-start">
            <ListItemPrefix>
              <InboxIcon className="h-5 w-5" />
            </ListItemPrefix>
            <Link to="/Comentarios" className="line-clamp-2">Comentarios</Link>
          </ListItem>
          {currentUser ? (
            <>
              <ListItem className="min-h-[2.5rem] items-start">
                <ListItemPrefix>
                  <UserCircleIcon className="h-5 w-5" />
                </ListItemPrefix>
                <Link to="/Dashboard" className="line-clamp-2">Perfil</Link>
              </ListItem>
              <ListItem className="min-h-[2.5rem] items-start">
                <ListItemPrefix>
                  <PowerIcon className="h-5 w-5" />
                </ListItemPrefix>
                <button onClick={handleLogout}>LogOut</button>
              </ListItem>
            </>
          ) : (
            <ListItem className="min-h-[2.5rem] items-start">
              <ListItemPrefix>
                <UserCircleIcon className="h-5 w-5" />
              </ListItemPrefix>
              <Link to="/Login" className="line-clamp-2">Iniciar sesión</Link>
            </ListItem>
          )}
        </List>
      </div>
    );
  }
