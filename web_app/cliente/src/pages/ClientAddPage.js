import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ClientAddPage() {
    const [client, setClient] = useState({
        nit: '',
        name: '',
        contactName: '',
        phone: '',
        address: '',
        companyType: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setClient(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:5000/api/clients/add', client)
            .then(res => {
                console.log(res.data);
                navigate('/clients'); // Redirect to client list after successful creation
            })
            .catch(err => {
                console.error('Error adding client:', err);
            });
    };

    return (
        <div>
            <h2>Agregar Nuevo Cliente</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>NIT:</label>
                    <input type="text" name="nit" value={client.nit} onChange={handleChange} required />
                </div>
                <div>
                    <label>Nombre:</label>
                    <input type="text" name="name" value={client.name} onChange={handleChange} required />
                </div>
                <div>
                    <label>Nombre Contacto:</label>
                    <input type="text" name="contactName" value={client.contactName} onChange={handleChange} />
                </div>
                <div>
                    <label>Teléfono:</label>
                    <input type="text" name="phone" value={client.phone} onChange={handleChange} />
                </div>
                <div>
                    <label>Dirección:</label>
                    <input type="text" name="address" value={client.address} onChange={handleChange} />
                </div>
                <div>
                    <label>Tipo de Empresa:</label>
                    <input type="text" name="companyType" value={client.companyType} onChange={handleChange} />
                </div>
                <button type="submit">Guardar Cliente</button>
            </form>
        </div>
    );
}

export default ClientAddPage;
