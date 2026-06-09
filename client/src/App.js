import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";

import Header from "./components/headers/Header";

import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import Perfil from "./pages/perfil/Perfil";

import PacienteHome from "./pages/paciente/home/PacienteHome";
import PacienteBuscar from "./pages/paciente/buscar/PacienteBuscar";
import PacienteTurnos from "./pages/paciente/turno/PacienteTurnos";
import PacienteHistorial from "./pages/paciente/historial/PacienteHistorial";

import MedicoHome from "./pages/medico/home/MedicoHome";
import MedicoTurnos from "./pages/medico/turno/MedicoTurnos";
import MedicoDisponibilidad from "./pages/medico/disponibilidad/MedicoDisponibilidad";
import MedicoHistorial from "./pages/medico/historial/MedicoHistorial";

import Carrito from "./pages/carrito/Carrito";

import Notificaciones from "./pages/notificaciones/Notificaciones";

import VerServicios from "./pages/servicios/VerServicios";

function App() {
    return (
        <div className="App">
            <Header />

            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />

                    <Route path="/paciente" element={<PacienteHome />} />
                    <Route path="/buscar-turnos" element={<PacienteBuscar />} />
                    <Route path="/paciente/turnos" element={<PacienteTurnos />} />
                    <Route path="/paciente/historial" element={<PacienteHistorial />} />

                    <Route path="/medico" element={<MedicoHome />} />
                    <Route path="/medico/turnos" element={<MedicoTurnos />} />
                    <Route path="/medico/disponibilidad" element={<MedicoDisponibilidad />} />
                    <Route path="/medico/historial" element={<MedicoHistorial />} />

                    <Route path="/carrito" element={<Carrito />} />
                    <Route path="/perfil" element={<Perfil />} />
                    <Route path="/buscar" element={<Navigate to="/buscar-turnos" replace />} />
                    <Route path="/medicos" element={<Navigate to="/medico" replace />} />
                    <Route path= "/notificaciones" element={<Notificaciones />} />
                    <Route path="*" element={<Navigate to="/" replace />} />

                    <Route path="/servicios" element={<VerServicios to="/" replace />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
