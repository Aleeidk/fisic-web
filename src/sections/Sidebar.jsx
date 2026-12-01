import React, { useState } from "react";
import {
  Typography,
  List,
  ListItem,
  ListItemPrefix,
  ListItemSuffix,
  Accordion,
  AccordionHeader,
  AccordionBody,
  Chip,
} from "@material-tailwind/react";
import { ChevronRightIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { UserCircleIcon, InboxIcon, PowerIcon } from "@heroicons/react/24/solid";
import { auth } from '../../firebase';
import { signOut } from 'firebase/auth';  
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";


export function Sidebar({ className, isOpen, toggleSidebar }) {
  const [open, setOpen] = React.useState(0);
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail');
  const handleOpen = (value) => {
    setOpen(open === value ? 0 : value);
  };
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
  return (
    <div
      className={`fixed top-0 left-0 h-full w-64 p-4 shadow-xl shadow-blue-gray-900/5 transform transition-transform duration-300 ease-in-out z-50 md:relative md:translate-x-0 ${
        isOpen ? "translate-x-0 bg-gray-200" : "-translate-x-full md:bg-transparent"
      } ${className}`}
    >
      <div className="mb-2 p-4 flex justify-between items-center">
        <Typography variant="h5" color="blue-gray">
          <Link to="/Aprendizaje">Fisic Web</Link>
        </Typography>
        <button className="md:hidden text-black" onClick={toggleSidebar}>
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
              <Typography color="blue-gray" className="mr-auto font-normal">
                Mecánica Clásica
              </Typography>
            </AccordionHeader>
          </ListItem>

          <AccordionBody className={`py-1 ${open !== 1 ? "hidden" : ""}`}>
            <List className="p-0">
              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/Cinematica">Cinemática</Link>
              </ListItem>

              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/Dinamica">Dinámica</Link>
              </ListItem>
              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/EnergiayTrabajo">Trabajo y Energía</Link>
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
              <Typography color="blue-gray" className="mr-auto font-normal">
                Termodinámica
              </Typography>
            </AccordionHeader>
          </ListItem>

          <AccordionBody className={`py-1 ${open !== 2 ? "hidden" : ""}`}>
            <List className="p-0">
              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/ConceptoFundamentales">Conceptos Fundamentales</Link>
              </ListItem>

              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/PrimeraLeyDeLaTermodinamica">
                  Primera Ley de la Termodinámica
                </Link>
              </ListItem>
              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/SegundaLeyDeLaTermodinamica">
                  Segunda Ley de la Termodinámica
                </Link>
              </ListItem>
              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/TerceraLeyDeLaTermodinamica">Tercera Ley de la Termodinámica</Link>
              </ListItem>
              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/LeyCeroTermodinámica">Ley Cero de la Termodinámica</Link>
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
              <Typography color="blue-gray" className="mr-auto font-normal">
                Electromagnetismo
              </Typography>
            </AccordionHeader>
          </ListItem>

          <AccordionBody className={`py-1 ${open !== 3 ? "hidden" : ""}`}>
            <List className="p-0">
              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={4} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/CargaElectrica">Carga Eléctrica</Link>
              </ListItem>

              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={4} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/LeydeCoulomb">Ley de Coulomb</Link>
              </ListItem>
              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={4} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/PotencialElectrico">Potencial Eléctrico</Link>
              </ListItem>
              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={4} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/LeyDeOhm">Ley de Ohm</Link>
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
              <Typography color="blue-gray" className="mr-auto font-normal">
                Aplicaciones de la Física en la Vida Cotidiana
              </Typography>
            </AccordionHeader>
          </ListItem>
          <AccordionBody className={`py-1 ${open !== 4 ? "hidden" : ""}`}>
            <List className="p-0">
              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={4} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/AplicacionMed">Medicina</Link>
              </ListItem>
              <ListItem>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={4} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/AplicacionTec">Tecnología</Link>
              </ListItem>
            </List>
          </AccordionBody>
        </Accordion>
        <hr className="my-8 border-blue-gray-50" />
        <ListItem>
          <ListItemPrefix>
            <InboxIcon className="h-5 w-5" />
          </ListItemPrefix>
          <Link to="/comentarios">Comentarios</Link>
          
        </ListItem>
        <ListItem>
          <ListItemPrefix>
            <UserCircleIcon className="h-5 w-5" />
          </ListItemPrefix>
          <Link to="/Dashboard">Perfil</Link>
        </ListItem>
        <ListItem>
          <ListItemPrefix>
            <PowerIcon className="h-5 w-5" />
          </ListItemPrefix>
          <button onClick={handleLogout}>LogOut</button>
        </ListItem>
      </List>
    </div>
  );
}
