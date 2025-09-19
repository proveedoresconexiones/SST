import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function ClientListPage() {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('http://localhost:5000/api/clients')
            .then(response => {
                setClients(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('There was an error fetching the clients!', error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <p>Cargando clientes...</p>;
    }

    return (
        <div>
            <h2>Lista de Clientes</h2>
            <Link to="/clients/add">Agregar Nuevo Cliente</Link>
            <ul>
                {clients.map(client => (
                    <li key={client._id}>
                        <Link to={`/client/${client._id}`}>{client.name}</Link> ({client.nit})
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ClientListPage;
