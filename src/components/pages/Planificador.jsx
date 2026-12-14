import { Link } from 'react-router-dom'
import usePlanificador from '../hooks/usePlanificador'

function Planificador() {
    const { items, quitarReserva, vaciarPlanificador } = usePlanificador()

    return (
        <main className="contenido">
            <h1 className="subtitle fs-1 fw-bold texto-primario mt-4">Planificador</h1>

            <img
                src="/img/planificador.jpg"
                alt="Logo Planificador"
                width="150"
                height="150"
                className="d-block mx-auto mb-4"
                title="Logo"
                loading="lazy"
            />

            {items.length === 0 ? (
                <p className="text-secondary">Aún no tienes nada agregado al planificador.</p>
            ) : (
                <>
                    <ul className="list-group">
                        {items.map(item => (
                            <li key={item.clave} className="list-group-item d-flex justify-content-between align-items-center">
                                <span className="text-start">
                                   
                                    <strong>{item.nombre}</strong><br />
                                    <small className="text-secondary">
                                        {item.zona}, {item.categoria}
                                    </small>
                                </span>
                                <button
                                    type="button"
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => quitarReserva(item.clave)}
                                >
                                    Quitar
                                </button>
                            </li>
                        ))}
                    </ul>

                    <p className="fs-4 fw-bold mt-4">
                        Entrenamientos agregados: <span className="texto-primario">{items.length}</span>
                    </p>

                    
                </>
            )}

            <div className="mt-5 d-flex justify-content-center gap-3">
                <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={vaciarPlanificador}
                    disabled={items.length === 0}
                >
                    Vaciar planificador
                </button>

                <Link to="/entrenamientos" className="btn btn-todos">Ver entrenamientos</Link>
            </div>
        </main>
    )
}

export default Planificador