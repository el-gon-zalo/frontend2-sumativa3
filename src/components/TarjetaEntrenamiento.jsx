import { useState } from "react"
import { Link } from 'react-router-dom'

function TarjetaEntrenamiento({entrenamiento}) {

    return <div className="card mt-4 card-primaria">
        <img src={entrenamiento.img} className="card-img-top"/>
        <div className="card-body">            
            <h5 className="card-title">
                <p className="fs-3 fw-bold texto-primario" aria-current="page">{entrenamiento.nombre}</p>
            </h5>
            <p className="card-text text-secondary">{entrenamiento.categoria}</p>
            <p className="card-text fs-5">Zona que entrena: {entrenamiento.zona}</p>

            <div className="mt-auto pt-4">
 
                <Link to={"/entrenamiento/" + entrenamiento.id} className="btn btn-todos">
                    Ver detalle
                </Link>
 
            </div>


            
        </div>
    </div>
}

export default TarjetaEntrenamiento