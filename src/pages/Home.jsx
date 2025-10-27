import {useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useFetch from '../hooks/useFetch'

export default function Home() {
  const [ciudades] = useFetch()
  const [ciudadSeleccionada, setCiudadSeleccionada] = useState('')
  const navigate = useNavigate()

  
  const handleSeleccion = (e) => {
    setCiudadSeleccionada(e.target.value)
  }

  const handleForm = (e) => {
    e.preventDefault()
    navigate(`clima/${ciudadSeleccionada}`)
  }

  return (
    <>
        <h1>Consulta de Clima - Selección de Ciudad</h1>
        <form onSubmit={handleForm} id="formClima">
            <label htmlFor="ciudades">Seleccione una ciudad:</label>
            <select onChange={(e)=>handleSeleccion(e)} id="ciudades">
                {ciudades.map(ciudad => (
                    <option  key={ciudad.id} value={ciudad.id}>
                        {ciudad.nombre}
                    </option>
                ))}
            </select>
            <button type="submit">Consultar Clima</button>
        </form>

        <br/>
        <Link to="clima.html">Ir a la página de clima</Link>
        
        <h2>Historial de Consultas</h2>
        <ul id="listaHistorial"></ul>
        
        <button id="verHistorial">Ver Historial de Consultas</button>
    </>
  )
}
