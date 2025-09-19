import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
    return (
        <div>
            <h1>Asistente de Seguridad y Salud en el Trabajo</h1>
            <p>Bienvenido a la aplicación de gestión de bloqueo y etiquetado.</p>
            <nav>
                <Link to="/clients">Ver Clientes</Link>
            </nav>
        </div>
    );
}

export default HomePage;
