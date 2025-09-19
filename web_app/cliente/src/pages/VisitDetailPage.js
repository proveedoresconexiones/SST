import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function VisitDetailPage() {
    const { id } = useParams();
    const [visit, setVisit] = useState(null);
    const [newAreaName, setNewAreaName] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchVisitDetails = () => {
        axios.get(`http://localhost:5000/api/visits/${id}`)
            .then(res => {
                setVisit(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching visit details:', err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchVisitDetails();
    }, [id]);

    const handleAddArea = (e) => {
        e.preventDefault();
        axios.post('http://localhost:5000/api/areas/add', { visit: id, name: newAreaName })
            .then(res => {
                setNewAreaName('');
                fetchVisitDetails(); // Refresh visit details to show the new area
            })
            .catch(err => {
                console.error('Error adding area:', err);
            });
    };

    if (loading) {
        return <p>Cargando detalles de la visita...</p>;
    }

    if (!visit) {
        return <p>No se pudo encontrar la visita.</p>;
    }

    return (
        <div>
            <h3>Visita del {new Date(visit.date).toLocaleDateString()}</h3>
            <p><strong>Descripción:</strong> {visit.description}</p>
            <p><strong>Cliente:</strong> {visit.client ? visit.client.name : 'Cargando...'}</p>

            <a href={`http://localhost:5000/api/quotations/visit/${id}`} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', marginTop: '10px' }}>
                <button>Descargar Cotización en PDF</button>
            </a>

            <hr />

            <h4>Áreas de Inspección</h4>
            <form onSubmit={handleAddArea}>
                <input
                    type="text"
                    value={newAreaName}
                    onChange={(e) => setNewAreaName(e.target.value)}
                    placeholder="Nombre de la nueva área"
                    required
                />
                <button type="submit">Agregar Área</button>
            </form>

            <ul>
                {visit.areas && visit.areas.length > 0 ? (
                    visit.areas.map(area => (
                        <li key={area._id}>
                            <Link to={`/areas/${area._id}`}>{area.name}</Link>
                        </li>
                    ))
                ) : (
                    <p>No hay áreas registradas para esta visita.</p>
                )}
            </ul>
        </div>
    );
}

export default VisitDetailPage;
