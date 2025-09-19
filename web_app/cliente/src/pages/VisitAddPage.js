import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

function VisitAddPage() {
    const { id: clientId } = useParams();
    const [visit, setVisit] = useState({
        date: new Date().toISOString().split('T')[0], // Defaults to today
        description: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setVisit(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const visitData = {
            ...visit,
            client: clientId
        };
        axios.post('http://localhost:5000/api/visits/add', visitData)
            .then(res => {
                console.log(res.data);
                navigate(`/client/${clientId}`); // Redirect back to client detail page
            })
            .catch(err => {
                console.error('Error adding visit:', err);
            });
    };

    return (
        <div>
            <h2>Agregar Nueva Visita de Inspección</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Fecha:</label>
                    <input type="date" name="date" value={visit.date} onChange={handleChange} required />
                </div>
                <div>
                    <label>Descripción:</label>
                    <textarea name="description" value={visit.description} onChange={handleChange} rows="4" />
                </div>
                <button type="submit">Guardar Visita</button>
            </form>
        </div>
    );
}

export default VisitAddPage;
