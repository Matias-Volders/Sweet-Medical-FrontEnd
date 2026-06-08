import { useEffect, useState } from 'react';
import apiClient from '../../utils/apiClient';
import './VerServicios.css'

function VerServicios() {
    const [especialidades, setEspecialidades] = useState([]);
    const [practicas, setPracticas] = useState([]);
    const [medicoPorServicio, setMedicoPorServicio] = useState({});

    useEffect(() => {
        apiClient.get('/servicios?tipo=ESPECIALIDAD').then(r => setEspecialidades(r.data));
        apiClient.get('/servicios?tipo=PRACTICA').then(r => setPracticas(r.data));
    }, []);

    useEffect(() => {
        const servicios = [...especialidades, ...practicas];
        servicios.forEach(servicio => {
            apiClient.get(`/medicos?servicioId=${servicio._id}`).then(r => {
                setMedicoPorServicio(prev => ({ ...prev, [servicio._id]: r.data }));
            });
        });
    }, [especialidades, practicas]);

    const renderColumna = (servicios) => (
        servicios.map(servicio => (
            <div className="servicio-card" key={servicio._id}>
                <h3>{servicio.nombre}</h3>
                <p>{servicio.duracionMinutos} min - ${servicio.precioBase}</p>
                <ul>
                    {(medicoPorServicio[servicio._id] || []).map(medico => (
                        <li key={medico._id}>{medico.nombre}</li>
                    ))}
                </ul>
            </div>
        ))
    );

    return (
        <section className="servicio-page">
            <h1>Servicios Disponibles</h1>
            <div className="servicio-description">
                <div>
                    <h2>Especialidades</h2>
                    <div className="servicio-grid">
                        {renderColumna(especialidades)}
                    </div>
                </div>
                <div>
                    <h2>Prácticas</h2>
                    <div className="servicio-grid">
                        {renderColumna(practicas)}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default VerServicios;