import { useState, useCallback} from "react";
let nextId = 0;

export function useToast() {
    const [toasts, setToasts] = useState([]);

    const agregarToast = useCallback((mensaje, tipo = "exito") => {
        const id = nextId++;
        setToasts(prev => [...prev, { id, mensaje, tipo}]);
    }, []);

    const quitarToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    return { toasts, agregarToast, quitarToast };
}