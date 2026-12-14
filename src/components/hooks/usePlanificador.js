import { useContext } from 'react'
import PlanificadorContext from '../../context/PlanificadorContext.js'

function usePlanificador() {
    const contexto = useContext(PlanificadorContext)

    if (!contexto) {
        throw new Error('usePlanificador debe utilizarse dentro de un PlanificadorProvider.')
    }

    return contexto
}

export default usePlanificador