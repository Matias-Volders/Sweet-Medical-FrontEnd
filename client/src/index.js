import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { CarritoProvider } from "./context/CarritoContext";
import { NotificacionesProvider } from "./context/NotificacionesContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
    <React.StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <CarritoProvider>
                    <NotificacionesProvider>
                        <App />
                    </NotificacionesProvider>
                </CarritoProvider>
            </AuthProvider>
        </BrowserRouter>
    </React.StrictMode>
);