import "./Entrenamientos.css"
import TarjetaEntrenamiento from '../TarjetaEntrenamiento'
import { Link } from 'react-router-dom'

function Entrenamientos({ entrenamientos }) {
    return <main className="contenido">
        <div className="subtitle fs-1 mt-5">Entrenamientos:</div>
            
        <div className="entrenamientos-cont">
            {entrenamientos.map(entrenamiento => (
                <TarjetaEntrenamiento key={entrenamiento.id} entrenamiento={entrenamiento} />
            ))}
        </div>
    </main>  
}

export default Entrenamientos
