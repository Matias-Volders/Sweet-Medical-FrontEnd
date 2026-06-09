import { useEffect, useState } from 'react';
import apiClient from '../../api/apiClient';
import './VerServicios.css'

function VerServicios() {
    const [especialidades, setEspecialidades] = useState([]);
    const [practicas, setPracticas] = useState([]);
    const [medicoPorServicio, setMedicoPorServicio] = useState({});
    const [busqueda, setBusqueda] = useState('');
    const filtrar = (servicios) =>
        servicios.filter(s => s.nombre.toLowerCase().includes(busqueda.toLowerCase()));
    const todosServicios = [...especialidades, ...practicas].filter(s => s.activo);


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
        filtrar(todosServicios).map(servicio => (
            <div className="servicio-card" key={servicio._id}>
                <div className="servicio-header">
                    <h3>{servicio.nombre}</h3>
                    <span className={`servicio-badge ${servicio.tipo === 'ESPECIALIDAD' ? 'badge-especialidad' : 'badge-practica'}`}>
                        {servicio.tipo}
                    </span>
                </div>
                <p>⏱ {servicio.duracionMinutos} min</p>
                <p>💲 {servicio.precioBase}</p>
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
            <div className="servicio-buscador">
                <div className="servicio-buscador-wrapper">
                    <span className="servicio-buscador-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Buscar servicio..."
                        value = { busqueda }
                        onChange = { e => setBusqueda(e.target.value )}
                    />
                </div>
            </div>
            <div className="servicio-description">
                    <div className="servicio-grid">
                        {renderColumna(especialidades)}
                    </div>
            </div>
        </section>
    )
}

export default VerServicios;