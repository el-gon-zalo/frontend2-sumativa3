import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Cargando from '../Cargando'
import usePlanificador from '../hooks/usePlanificador.js'


const OBTENER_ENTRENAMIENTO = `
    query ObtenerEntrenamiento($id: Int!) {
        entrenamiento(id: $id) {
            nombre
            img
            zona
            categoria
            texto
        }
    }
`

function Entrenamiento() {
    const { id } = useParams()
    return <DetalleEntrenamiento key={id} id={Number(id)} />
}

function DetalleEntrenamiento({ id }) {
    const [entrenamiento, setEntrenamiento] = useState(null)
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)

        const { estaReservada, agregarReserva, quitarReserva } = usePlanificador()

    const clave = `entrenamiento-${id}`
    const agregado = estaReservada(clave)

    const alternarPlanificador = () => {
        if (agregado) {
            quitarReserva(clave)
            return
        }

        agregarReserva({
            clave,
            id,
            nombre: entrenamiento.nombre,
            img: entrenamiento.img,
            zona: entrenamiento.zona,
            categoria: entrenamiento.categoria,
            recomendacion: entrenamiento.recomendacion
        })
    }

    useEffect(() => {
        const controlador = new AbortController()

        async function obtenerEntrenamiento() {
            try {
                const respuesta = await fetch('/graphql', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        query: OBTENER_ENTRENAMIENTO,
                        variables: { id }
                    }),
                    signal: controlador.signal
                })

                if (!respuesta.ok) {
                    throw new Error('No se pudo cargar la ficha del entrenamiento.')
                }

                const resultado = await respuesta.json()

                if (resultado.errors?.length) {
                    throw new Error(resultado.errors[0].message)
                }

                setEntrenamiento(resultado.data.entrenamiento)
            } catch (error) {
                if (!controlador.signal.aborted) {
                    setError(error.message)
                }
            } finally {
                if (!controlador.signal.aborted) {
                    setCargando(false)
                }
            }
        }

        obtenerEntrenamiento()

        return () => controlador.abort()
    }, [id])

    return (
        <main className="contenido">
            {cargando ? (
                <Cargando />
            ) : error ? (
                <p role="alert">{error}</p>
            ) : entrenamiento ? (
                <>
                    <h1 className="subtitle fs-1 fw-bold texto-primario mt-4">{entrenamiento.nombre}</h1>
                    <img
                        src={entrenamiento.img}
                        alt={`Portada de ${entrenamiento.nombre}`}
                        className="img-fluid d-block mx-auto mb-3"
                        style={{ width: '400px' }}
                    />
                    
                    <p className="card-text text-secondary">{entrenamiento.categoria}</p>
                    <p className="card-text fs-5">Zona que entrena: {entrenamiento.zona}</p>
                    <p>Descripción: {entrenamiento.texto}</p>

                    <p>Recomendación: {entrenamiento.recomendacion}</p>

                    <div className="mt-auto pt-4">
                        <button
                            type="button"
                            className="btn btn-todos btn-lg fs-6"
                            onClick={alternarPlanificador}
                        >
                            {agregado ? 'Quitar del planificador' : 'Agregar al planificador'}
                        </button>
                    </div>
                </>
            ) : (
                <p>Entrenamiento no encontrado.</p>
            )}


                    <div className="mt-5 d-flex justify-content-between w-100">
 
                        <Link to={`/entrenamientos`} className="btn btn-todos mt-5">
                            Volver a entrenamientos
                        </Link>
                        <Link to={`/planificador`} className="btn btn-todos mt-5">
                            Ir al planificador
                        </Link>
 
                    </div>

        </main>
    )
}

export default Entrenamiento
