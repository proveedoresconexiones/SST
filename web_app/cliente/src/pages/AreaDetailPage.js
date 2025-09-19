import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function AreaDetailPage() {
    const { id } = useParams();
    const [area, setArea] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [analyzing, setAnalyzing] = useState({});

    const fetchAreaDetails = () => {
        // We need to populate the photos with their recommendations, which in turn are populated with product details
        axios.get(`http://localhost:5000/api/areas/${id}`)
            .then(res => {
                setArea(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching area details:', err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchAreaDetails();
    }, [id]);

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    const handleUpload = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('photo', selectedFile);
        formData.append('area', id); // Pass areaId to the backend

        axios.post('http://localhost:5000/api/photos/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })
        .then(res => {
            console.log('Upload successful', res.data);
            setSelectedFile(null); // Clear file input
            document.getElementById('fileInput').value = null;
            fetchAreaDetails(); // Refresh to show new photo
        })
        .catch(err => {
            console.error('Error uploading photo:', err);
        });
    };

    const handleAnalyze = (photoId) => {
        setAnalyzing(prev => ({ ...prev, [photoId]: true }));
        axios.post(`http://localhost:5000/api/analysis/photo/${photoId}`)
            .then(res => {
                console.log('Analysis successful', res.data);
                fetchAreaDetails(); // Refresh to show analysis results
            })
            .catch(err => {
                console.error('Error analyzing photo:', err);
            })
            .finally(() => {
                setAnalyzing(prev => ({ ...prev, [photoId]: false }));
            });
    };

    if (loading) {
        return <p>Cargando detalles del área...</p>;
    }

    if (!area) {
        return <p>No se pudo encontrar el área.</p>;
    }

    return (
        <div>
            <h3>Área: {area.name}</h3>

            <h4>Subir Nueva Foto de Riesgo</h4>
            <form onSubmit={handleUpload}>
                <input type="file" id="fileInput" onChange={handleFileChange} required />
                <button type="submit" disabled={!selectedFile}>Subir Foto</button>
            </form>

            <hr />

            <h4>Fotos de Riesgos</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {area.photos && area.photos.length > 0 ? (
                    area.photos.map(photo => (
                        <div key={photo._id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', maxWidth: '320px' }}>
                            <img src={`http://localhost:5000/${photo.imageUrl.replace(/\\/g, '/')}`} alt="Riesgo" style={{ width: '100%' }} />
                            <div>
                                <button onClick={() => handleAnalyze(photo._id)} disabled={analyzing[photo._id] || photo.risks}>
                                    {analyzing[photo._id] ? 'Analizando...' : (photo.risks ? 'Analizado' : 'Analizar con Gemini')}
                                </button>
                            </div>
                            {photo.risks && (
                                <div>
                                    <h5>Riesgos Identificados:</h5>
                                    <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>{photo.risks}</pre>
                                    <h5>Productos Recomendados:</h5>
                                    {photo.recommendations && photo.recommendations.length > 0 ? (
                                        <ul>
                                            {photo.recommendations.map(prod => (
                                                <li key={prod._id}>{prod.name} - ${prod.price}</li>
                                            ))}
                                        </ul>
                                    ) : <p>No se encontraron productos recomendados.</p>}
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <p>No hay fotos para esta área.</p>
                )}
            </div>
        </div>
    );
}

export default AreaDetailPage;
