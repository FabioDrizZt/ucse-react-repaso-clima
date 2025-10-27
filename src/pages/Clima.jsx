import { useNavigate, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'

export default function Clima() {
    const { id } = useParams()
    const [ciudad] = useFetch(id)
    const navigate = useNavigate()

    if (!ciudad) return <div>No se encontró la ciudad</div>

    return (
        <div>
            <h1>Clima</h1>
            <table id="tablaClima">
                <tbody>
                    <tr>
                        <th>Ciudad</th>
                        <td>{ciudad.nombre}</td>
                    </tr>
                    <tr>
                        <th>Temperatura</th>
                        <td>{ciudad.temperatura} °C</td>
                    </tr>
                    <tr>
                        <th>Humedad</th>
                        <td>{ciudad.humedad} %</td>
                    </tr>
                    <tr>
                        <th>Condición</th>
                        <td>{ciudad.condicion}</td>
                    </tr>
                </tbody>
            </table>
            <h2>Historial de consultas</h2>
            <ul id="listaHistorial"></ul>

            <button onClick={()=>navigate(-1)} id="volverAtras">Volver a la Página Anterior</button>
            <button id="limpiarHistorial">Limpiar Historial</button>
        </div>
    )
}
