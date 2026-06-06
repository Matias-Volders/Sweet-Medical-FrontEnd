import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Header from "./components/headers/Header";
import { CarritoProvider } from "./context/CarritoContext";

import Home from "./pages/home/Home";

import Medico from "./pages/medico/Medico";
import MedicoTurnos from "./pages/medico/turno/MedicoTurnos";
import MedicoDisponibilidad from "./pages/medico/disponibilidad/MedicoDisponibilidad";
import MedicoHistorial from "./pages/medico/historial/MedicoHistorial";

import Paciente from "./pages/paciente/Paciente";
import PacienteBuscar from "./pages/paciente/buscar/PacienteBuscar";
import PacienteTurnos from "./pages/paciente/turno/PacienteTurnos";
import PacienteHistorial from "./pages/paciente/historial/PacienteHistorial";

import Carrito from "./pages/carrito/Carrito";
import Login from "./pages/login/Login";

function App() {
    return (
        <BrowserRouter>
            <CarritoProvider>
                <div className="App">
                    <Header />

                    <main className="main-content">
                        <Routes>
                            <Route path="/" element={<Home />} />

                            <Route path="/medico" element={<Medico />} />
                            <Route path="/medico/turnos" element={<MedicoTurnos />} />
                            <Route path="/medico/disponibilidad" element={<MedicoDisponibilidad />} />
                            <Route path="/medico/historial" element={<MedicoHistorial />} />

                            <Route path="/paciente" element={<Paciente />} />
                            <Route path="/buscar-turnos" element={<PacienteBuscar />} />
                            <Route path="/paciente/turnos" element={<PacienteTurnos />} />
                            <Route path="/paciente/historial" element={<PacienteHistorial />} />

                            <Route path="/carrito" element={<Carrito />} />
                            <Route path="/login" element={<Login />} />
                        </Routes>
                    </main>
                </div>
            </CarritoProvider>
        </BrowserRouter>
    );
}

export default App;