import {useState, useCallback, useEffect} from "react";

export function useAutoClose(duracion, onClose) {
    const [visible, setVisible] = useState(true);

    useEffect (() => {
        const timer = setTimeout(() => {
            setVisible(false);
            onClose?.();
        }, duracion);
        return () => clearTimeout(timer);
    }, []);

    const cerrar =() =>  {
        setVisible(false);
        onClose?.();
    };

    return { visible, cerrar };
}