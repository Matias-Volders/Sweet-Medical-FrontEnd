import { useState, useEffect } from "react";

export function useAutoClose(duracion, onClose) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            onClose?.();
        }, duracion);
        return () => clearTimeout(timer);
    }, [duracion, onClose]);

    const cerrar = () => {
        setVisible(false);
        onClose?.();
    };

    return { visible, cerrar };
}