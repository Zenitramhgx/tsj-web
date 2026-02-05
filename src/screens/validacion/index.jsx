import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import TSJColor from "../../assets/logos/tsjColor.png";
import IsotipoTSJ from "../../assets/logos/IsotipoTSJ.svg";
import "./styles/index.css";

export default function Validaciones() {
    const { uuid } = useParams();
    const [validacion, setValidacion] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchValidacion = async () => {
            try {
                setLoading(true);
                const response = await fetch(
                    `${import.meta.env.VITE_PUBLIC_VALIDACION}/validacion/${uuid}`,
                    {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            'api_key': import.meta.env.VITE_PUBLIC_API_KEY
                        }
                    }
                );

                if (!response.ok) {
                    throw new Error('Error al obtener la validación');
                }

                const data = await response.json();

                if (data.dataLeak && data.dataLeak.length > 0) {
                    setValidacion(data.dataLeak[0]);
                } else {
                    setError('No se encontró la validación');
                }
            } catch (err) {
                console.error('Error:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (uuid) {
            fetchValidacion();
        }
    }, [uuid]);

    if (loading) {
        return (
            <div className="firma-doc-container">
                <div className="firma-doc-card">
                    <p style={{ textAlign: 'center' }}>Cargando validación...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="firma-doc-container">
                <div className="firma-doc-card">
                    <p style={{ textAlign: 'center', color: 'red' }}>Error: {error}</p>
                </div>
            </div>
        );
    }

    if (!validacion) {
        return (
            <div className="firma-doc-container">
                <div className="firma-doc-card">
                    <p style={{ textAlign: 'center' }}>No se encontró dicho documento</p>
                </div>
            </div>
        );
    }

    // Formatear fecha
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('es-MX', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    return (
        <div className="firma-doc-container">
            <div className="firma-doc-card">
                <div className="firma-doc-header">
                    <div className="firma-doc-logo">
                        <img src={TSJColor} alt="Tecnológico Superior de Jalisco" />
                    </div>
                </div>

                <h1 className="firma-doc-heading">Validación de Documento</h1>

                <div className="firma-doc-section">
                    <h2 className="firma-doc-section-title">Datos de la persona</h2>
                    <div className="firma-doc-field">
                        <span className="firma-doc-label">Código:</span>
                        <span className="firma-doc-value">{validacion.owner_curp || 'N/A'}</span>
                    </div>
                    <div className="firma-doc-field">
                        <span className="firma-doc-label">Nombre(s):</span>
                        <span className="firma-doc-value">{validacion.owner_nombre || 'N/A'}</span>
                    </div>
                    <div className="firma-doc-field">
                        <span className="firma-doc-label">Apellido(s):</span>
                        <span className="firma-doc-value">{validacion.owner_apellidos || 'N/A'}</span>
                    </div>
                </div>

                <div className="firma-doc-section">
                    <h2 className="firma-doc-section-title">Datos del documento</h2>
                    <div className="firma-doc-field">
                        <span className="firma-doc-label">Categoría:</span>
                        <span className="firma-doc-value">{validacion.doc_tipo || 'N/A'}</span>
                    </div>
                    <div className="firma-doc-field">
                        <span className="firma-doc-label">Vigencia:</span>
                        <span className="firma-doc-value">{validacion.doc_estado || 'N/A'}</span>
                    </div>
                    <div className="firma-doc-field">
                        <span className="firma-doc-label">Fecha creación:</span>
                        <span className="firma-doc-value">{formatDate(validacion.doc_date)}</span>
                    </div>
                    <div className="firma-doc-field">
                        <span className="firma-doc-label">Sello digital:</span>
                        <span className="firma-doc-value firma-doc-value-wrap">{validacion.doc_sello || 'N/A'}</span>
                    </div>
                </div>

                <div className="firma-doc-watermark">
                    <img src={IsotipoTSJ} alt="TSJ" />
                </div>

                <footer className="firma-doc-footer">
                    <span>Tecnológico Superior de Jalisco - TSJ - Derechos reservados ©2026. | </span>
                    <a href="#">Política de privacidad y manejo de datos</a>
                </footer>
            </div>
        </div>
    );
}