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

import PrivateRoute from "./components/layout/PrivateRoute";
import NoAutorizado from "./components/layout/NoAutorizado";

function App() {
    return (
        <div className="App">
            <Header />

            <main className="main-content">
                <Routes>
                    {}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/no-autorizado" element={<NoAutorizado />} />

                    {}
                    <Route path="/paciente" element={
                        <PrivateRoute rolRequerido="PACIENTE"><PacienteHome /></PrivateRoute>
                    } />
                    <Route path="/buscar-turnos" element={
                        <PrivateRoute rolRequerido="PACIENTE"><PacienteBuscar /></PrivateRoute>
                    } />
                    <Route path="/paciente/turnos" element={
                        <PrivateRoute rolRequerido="PACIENTE"><PacienteTurnos /></PrivateRoute>
                    } />
                    <Route path="/paciente/historial" element={
                        <PrivateRoute rolRequerido="PACIENTE"><PacienteHistorial /></PrivateRoute>
                    } />
                    <Route path="/carrito" element={
                        <PrivateRoute rolRequerido="PACIENTE"><Carrito /></PrivateRoute>
                    } />

                    {}
                    <Route path="/medico" element={
                        <PrivateRoute rolRequerido="MEDICO"><MedicoHome /></PrivateRoute>
                    } />
                    <Route path="/medico/turnos" element={
                        <PrivateRoute rolRequerido="MEDICO"><MedicoTurnos /></PrivateRoute>
                    } />
                    <Route path="/medico/disponibilidad" element={
                        <PrivateRoute rolRequerido="MEDICO"><MedicoDisponibilidad /></PrivateRoute>
                    } />
                    <Route path="/medico/historial" element={
                        <PrivateRoute rolRequerido="MEDICO"><MedicoHistorial /></PrivateRoute>
                    } />

                    {}
                    <Route path="/perfil" element={
                        <PrivateRoute><Perfil /></PrivateRoute>
                    } />
                    <Route path="/notificaciones" element={
                        <PrivateRoute><Notificaciones /></PrivateRoute>
                    } />
                    <Route path="/servicios" element={
                        <PrivateRoute><VerServicios /></PrivateRoute>
                    } />

                    {}
                    <Route path="/buscar" element={<Navigate to="/buscar-turnos" replace />} />
                    <Route path="/medicos" element={<Navigate to="/medico" replace />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
