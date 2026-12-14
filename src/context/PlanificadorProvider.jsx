import { useState } from 'react'
import PlanificadorContext from './PlanificadorContext.js'

function PlanificadorProvider({ children }) {
    const [items, setItems] = useState([])

    const estaReservada = (clave) => items.some(item => item.clave === clave)

    const agregarReserva = (reserva) => {
        setItems(actuales =>
            actuales.some(item => item.clave === reserva.clave)
                ? actuales
                : [...actuales, reserva]
        )
    }

    const quitarReserva = (clave) => {
        setItems(actuales => actuales.filter(item => item.clave !== clave))
    }

    const vaciarPlanificador = () => setItems([])

    return (
        <PlanificadorContext.Provider
            value={{ items, estaReservada, agregarReserva, quitarReserva, vaciarPlanificador }}
        >
            {children}
        </PlanificadorContext.Provider>
    )
}

export default PlanificadorProvider