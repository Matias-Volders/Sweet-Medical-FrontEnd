export const ESTADOS_TURNO_FUTURO = ["RESERVADO", "CONFIRMADO"];

export const ESTADOS_TURNO_FINALIZADO = [
    "CANCELADO",
    "REALIZADO",
];

export const esTurnoFuturo = (turno) => {
    const fecha = new Date(turno.fechaHora);

    return (
        !Number.isNaN(fecha.getTime()) &&
        fecha >= new Date() &&
        ESTADOS_TURNO_FUTURO.includes(turno.estado)
    );
};

export const esTurnoHistorico = (turno) => {
    const fecha = new Date(turno.fechaHora);

    return (
        ESTADOS_TURNO_FINALIZADO.includes(turno.estado) ||
        (!Number.isNaN(fecha.getTime()) && fecha < new Date())
    );
};

/*
El backend devuelve dos formatos diferentes:

Paciente sin plan:
turno.medicoId
turno.servicioId

Paciente con plan:
turno.profesional
turno.servicio

Estas funciones permiten trabajar con ambos.
*/
export const obtenerProfesional = (turno) =>
    turno.profesional ||
    (typeof turno.medicoId === "object"
        ? turno.medicoId
        : null);

export const obtenerServicio = (turno) =>
    turno.servicio ||
    (typeof turno.servicioId === "object"
        ? turno.servicioId
        : null);

export const obtenerIdRelacionado = (relacion) => {
    if (!relacion) {
        return "";
    }

    return typeof relacion === "object"
        ? relacion._id
        : relacion;
};

export const formatearFecha = (fechaHora) => {
    const fecha = new Date(fechaHora);

    if (Number.isNaN(fecha.getTime())) {
        return "Fecha no disponible";
    }

    return fecha.toLocaleDateString("es-AR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
};

export const formatearHora = (fechaHora) => {
    const fecha = new Date(fechaHora);

    if (Number.isNaN(fecha.getTime())) {
        return "Horario no disponible";
    }

    const hora = fecha.toLocaleTimeString("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });

    return `${hora} hs`;
};

export const formatearEstado = (estado = "") => {
    const estados = {
        DISPONIBLE: "Disponible",
        RESERVADO: "Reservado",
        CONFIRMADO: "Confirmado",
        CANCELADO: "Cancelado",
        REALIZADO: "Realizado",
    };

    return estados[estado] || estado;
};

export const formatearCobertura = (cobertura = "") => {
    const coberturas = {
        CUBIERTO: "Cubierto",
        PARCIALMENTE_CUBIERTO: "Parcialmente cubierto",
        NO_CUBIERTO: "No cubierto",
    };

    return coberturas[cobertura] || cobertura;
};

export const claseEstado = (estado) => {
    if (estado === "REALIZADO") return "historial-card-realizado";
    if (estado === "CANCELADO") return "historial-card-cancelado";
    return "";
};