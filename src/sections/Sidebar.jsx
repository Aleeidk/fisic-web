import { useState } from "react";
import {
  Typography,
  List,
  ListItem,
  ListItemPrefix,
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "@material-tailwind/react";
import { ChevronRightIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { UserCircleIcon, InboxIcon, PowerIcon } from "@heroicons/react/24/solid";
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from "../Context/AuthContext.jsx";


export function Sidebar({ className, isOpen, toggleSidebar }) {
  const [open, setOpen] = useState(0);
  const navigate = useNavigate();
  const { currentUser, authService } = useAuth();
  const handleOpen = (value) => {
    setOpen(open === value ? 0 : value);
  };
  const handleLogout = async () => {
    await authService.signOut();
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
          <Link to="/Aprendizaje" className="line-clamp-2">Fisic Web</Link>
        </Typography>
        <button className="md:hidden text-black" onClick={toggleSidebar} aria-label="Cerrar menú lateral">
          &times;
        </button>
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
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/Cinematica" className="line-clamp-2">Cinemática</Link>
              </ListItem>

              <ListItem className="min-h-[2.5rem] items-start">
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/Dinamica" className="line-clamp-2">Dinámica</Link>
              </ListItem>
              <ListItem className="min-h-[2.5rem] items-start">
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/EnergiayTrabajo" className="line-clamp-2">Trabajo y Energía</Link>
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
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/ConceptoFundamentales" className="line-clamp-2">Conceptos Fundamentales</Link>
              </ListItem>

              <ListItem className="min-h-[2.5rem] items-start">
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/PrimeraLeyDeLaTermodinamica" className="line-clamp-2">
                  Primera Ley de la Termodinámica
                </Link>
              </ListItem>
              <ListItem className="min-h-[2.5rem] items-start">
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/SegundaLeyDeLaTermodinamica" className="line-clamp-2">
                  Segunda Ley de la Termodinámica
                </Link>
              </ListItem>
              <ListItem className="min-h-[2.5rem] items-start">
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/TerceraLeyDeLaTermodinamica" className="line-clamp-2">Tercera Ley de la Termodinámica</Link>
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
                  <ChevronRightIcon strokeWidth={4} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/CargaElectrica" className="line-clamp-2">Carga Eléctrica</Link>
              </ListItem>

              <ListItem className="min-h-[2.5rem] items-start">
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={4} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/LeydeCoulomb" className="line-clamp-2">Ley de Coulomb</Link>
              </ListItem>
              <ListItem className="min-h-[2.5rem] items-start">
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={4} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/PotencialElectrico" className="line-clamp-2">Potencial Eléctrico</Link>
              </ListItem>
              <ListItem className="min-h-[2.5rem] items-start">
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={4} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/LeyDeOhm" className="line-clamp-2">Ley de Ohm</Link>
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
                  <ChevronRightIcon strokeWidth={4} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/AplicacionMed" className="line-clamp-2">Medicina</Link>
              </ListItem>
              <ListItem className="min-h-[2.5rem] items-start">
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={4} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/AplicacionTec" className="line-clamp-2">Tecnología</Link>
              </ListItem>
            </List>
          </AccordionBody>
        </Accordion>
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
