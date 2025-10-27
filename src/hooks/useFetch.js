import {useState, useEffect} from 'react'
import axios from 'axios'

export default function useFetch(id = '') {
  const [ciudades, setCiudades] = useState([])
    
  useEffect(() => {
    axios('/datos.json')
      .then(res => {setCiudades(
        id ? res.data.ciudades.find(c => c.id == id) : res.data.ciudades
    )})
      .catch(err => console.log(err))
  }, [id])

  return [ciudades]
}
