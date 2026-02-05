import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./index.css";

export default function InvestUA() {
    const { unidad } = useParams();
    const navigate = useNavigate();
    const [headerImage, setHeaderImage] = useState("");
    const [investigadores, setInvestigadores] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const unidadParam = unidad.split("-").join("%20");
                const unidadName = unidad
                    .split("-")
                    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                    .join(" ");

                const res = await fetch(`https://tecmm.edu.mx/apiCms/investigadores/${unidadParam}`);
                const data = await res.json();
                setInvestigadores(data);

                const resUnidades = await fetch(`https://www.tecmm.edu.mx/apiCms/unidadesAcademicas`);
                const unidades = await resUnidades.json();

                const match = unidades.find(
                    (u) => u.name.toLowerCase().trim() === unidadName.toLowerCase().trim()
                );

                setHeaderImage(match?.image || "https://via.placeholder.com/1600x400");
            } catch (error) {
                console.error("Error al obtener los datos:", error);
                setHeaderImage("https://via.placeholder.com/1600x400");
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [unidad]);

    if (loading) {
        return <p className="loading">Cargando investigadores...</p>;
    }

    if (!investigadores || investigadores.length === 0) {
        return (
            <div className="invest-wrapper">
                <div className="invest-header">
                    <img
                        src={headerImage}
                        alt={`Unidad ${unidad}`}
                        className="invest-header-img"
                    />
                    <div className="invest-header-overlay">
                        <h1 className="invest-header-title">
                            UNIDAD {unidad.replace(/-/g, " ").toUpperCase()}
                        </h1>
                    </div>
                </div>

                <div className="no-data-section">
                    <h2>No hay investigadores registrados para esta unidad académica.</h2>
                    <button className="back-button" onClick={() => navigate(-1)}>
                        Regresar
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="invest-wrapper">
            <div className="invest-header">
                <img
                    src={headerImage}
                    alt={`Unidad ${unidad}`}
                    className="invest-header-img"
                />
                <div className="invest-header-overlay">
                    <h1 className="invest-header-title">
                        UNIDAD {investigadores[0]?.name?.toUpperCase() || unidad.toUpperCase()}
                    </h1>
                </div>
            </div>

            <div className="invest-content">
                {investigadores.map((inv, index) => (
                    <section
                        key={inv.id}
                        className={`invest-section ${index % 2 === 0 ? "purple-bg" : "grey-bg"}`}
                    >
                        <div className="invest-card">
                            <div className="invest-photo-container">
                                <img
                                    src={inv.urlPhoto || "https://via.placeholder.com/300"}
                                    alt={inv.nombre}
                                    className="invest-photo"
                                />
                                <div className="invest-buttons">
                                    {inv.CV && (
                                        <a href={inv.CV} target="_blank" rel="noopener noreferrer">
                                            CV
                                        </a>
                                    )}
                                    {inv.ORCID && (
                                        <a href={inv.ORCID} target="_blank" rel="noopener noreferrer">
                                            ORCID
                                        </a>
                                    )}
                                    {inv.ScholarGoogle && (
                                        <a
                                            href={inv.ScholarGoogle}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            SCHOLAR GOOGLE
                                        </a>
                                    )}
                                </div>
                            </div>

                            <div className="invest-info">
                                <h2 className="invest-name">{inv.nombre}</h2>
                                <div className="invest-desc">
                                    {inv.descripcion
                                        ?.split(/\n+/)
                                        .filter((p) => p.trim() !== "")
                                        .map((paragraph, idx) => (
                                            <p key={idx} className="invest-paragraph">
                                                {paragraph}
                                            </p>
                                        ))}
                                </div>
                            </div>
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
}
