import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function ClientDetailPage() {
    const { id } = useParams();
    const [client, setClient] = useState(null);
    const [visits, setVisits] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchClientDetails = axios.get(`http://localhost:5000/api/clients/${id}`);
        const fetchClientVisits = axios.get(`http://localhost:5000/api/visits/client/${id}`);

        Promise.all([fetchClientDetails, fetchClientVisits])
            .then(([clientRes, visitsRes]) => {
                setClient(clientRes.data);
                setVisits(visitsRes.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching client details:', error);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <p>Cargando detalles del cliente...</p>;
    }

    if (!client) {
        return <p>No se pudo encontrar el cliente.</p>;
    }

    return (
        <div>
            <h2>{client.name}</h2>
            <p><strong>NIT:</strong> {client.nit}</p>
            <p><strong>Contacto:</strong> {client.contactName}</p>
            <p><strong>Teléfono:</strong> {client.phone}</p>
            <p><strong>Dirección:</strong> {client.address}</p>
            <p><strong>Tipo de Empresa:</strong> {client.companyType}</p>

            <hr />

            <h3>Visitas de Inspección</h3>
            {/* Logic to add a new visit will go here */}
            <Link to={`/client/${id}/visits/add`}>Agregar Nueva Visita</Link>

            <ul>
                {visits.length > 0 ? (
                    visits.map(visit => (
                        <li key={visit._id}>
                            <Link to={`/visits/${visit._id}`}>
                                Visita del {new Date(visit.date).toLocaleDateString()}
                            </Link>
                            <p>{visit.description}</p>
                        </li>
                    ))
                ) : (
                    <p>No hay visitas registradas para este cliente.</p>
                )}
            </ul>
        </div>
    );
}

export default ClientDetailPage;
