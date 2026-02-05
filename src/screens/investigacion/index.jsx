import { useEffect, useState } from 'react'
import './index.css'
import MapJalisco from '../../components/jaliscoMap'
import UnidadAcademicaCard from '../../components/unidadAcademicaCard'
import axios from 'axios'

export const Investigacion = () => {
    const [unidades, setUnidades] = useState([]);

    useEffect(() => {
        axios.get("https://www.tecmm.edu.mx/apiCms/unidadesAcademicas")
            .then((res) => {
                setUnidades(res.data)
            })
            .catch((err) => {
                console.error("Error al obtener las unidades academicas:", err)
            })
    }, [])

    return (
        <div>
            <div className='mapaListaUnidadesContainer'>
                <div className='mapaUnidadesContainer'>
                    <MapJalisco />
                </div>
                <div className="listaUnidadesContainer">
                    <h1>Unidades Académicas</h1>
                    <div className="listaUnidadesScroll">
                        <div className="unidades-grid">
                            {unidades.map((unidad, index) => (
                                <UnidadAcademicaCard
                                    key={index}
                                    unidadInfo={unidad}
                                    redirectTo="investigacion"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
