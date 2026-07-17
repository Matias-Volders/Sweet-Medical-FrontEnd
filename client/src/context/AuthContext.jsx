import { createContext, useContext, useEffect, useState } from "react";
import apiClient from "../api/apiClient";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(null);
    const [token, setToken] = useState(null);
    const [cargandoSesion, setCargandoSesion] = useState(true);

    useEffect(() => {
        const usuarioGuardado = localStorage.getItem("usuario");
        const tokenGuardado = localStorage.getItem("token");

        if (usuarioGuardado && tokenGuardado) {
            setUsuario(JSON.parse(usuarioGuardado));
            setToken(tokenGuardado);
        }

        setCargandoSesion(false);
    }, []);

    const login = async (email, password) => {
        const response = await apiClient.post("/usuarios/login", {
            email,
            password,
        });

        const { token, usuario } = response.data;
        if (usuario.rol === "PACIENTE") {
            const pacientesRes = await apiClient.get("/pacientes", {
                headers: { Authorization: `Bearer ${token}` }
            });
            const paciente = pacientesRes.data.find(
                p => p.usuarioId?._id === usuario.id || p.usuarioId === usuario.id
            );
            if (paciente) {
                usuario.pacienteId = paciente._id;
                usuario.perfilId = paciente._id;
            }
        }

        if (usuario.rol === "MEDICO") {
            const medicosRes = await apiClient.get("/medicos", {
                headers: { Authorization: `Bearer ${token}` }
            });

            const medico = medicosRes.data.find(
                m => m.usuarioId?._id === usuario.id || m.usuarioId === usuario.id
            );

            if (medico) {
                usuario.medicoId = medico._id;
                usuario.perfilId = medico._id;
            }
        }

        localStorage.setItem("token", token);
        localStorage.setItem("usuario", JSON.stringify(usuario));

        setToken(token);
        setUsuario(usuario);

        return usuario;
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        sessionStorage.removeItem("recordatorio-cerrado");

        setToken(null);
        setUsuario(null);
    };

    return (
        <AuthContext.Provider
            value={{
                usuario,
                token,
                login,
                logout,
                cargandoSesion,
                setUsuario,
                estaLogueado: !!usuario,
                esPaciente: usuario?.rol === "PACIENTE",
                esMedico: usuario?.rol === "MEDICO",
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);