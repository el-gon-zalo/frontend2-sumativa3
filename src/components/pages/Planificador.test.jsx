import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import { MemoryRouter } from 'react-router-dom'
import PlanificadorProvider from '../../context/PlanificadorProvider.jsx'
import usePlanificador from '../hooks/usePlanificador'
import Planificador from './Planificador'

const entrenamientos = [
    { clave: 'entrenamiento-1', id: 1, nombre: 'Curl de biceps', zona: 'Brazos', categoria: 'Fuerza' },
    { clave: 'entrenamiento-2', id: 2, nombre: 'Press de banca', zona: 'Pecho', categoria: 'Fuerza' }
]

function AgregarDePrueba() {
    const { agregarReserva } = usePlanificador()

    return (
        <button type="button" onClick={() => entrenamientos.forEach(agregarReserva)}>
            Agregar de prueba
        </button>
    )
}

async function renderizarConEntrenamientos() {
    const user = userEvent.setup()

    render(
        <PlanificadorProvider>
            <MemoryRouter>
                <AgregarDePrueba />
                <Planificador />
            </MemoryRouter>
        </PlanificadorProvider>
    )

    await user.click(screen.getByRole('button', { name: 'Agregar de prueba' }))

    return user
}

afterEach(cleanup)

test('el contador muestra cuántos entrenamientos se han agregado', async () => {
    await renderizarConEntrenamientos()

    expect(screen.getByText(/Entrenamientos agregados/))
        .toHaveTextContent('Entrenamientos agregados: 2')
})

test('al vaciar el planificador, no quedan entrenamientos', async () => {
    const user = await renderizarConEntrenamientos()
    const botonVaciar = screen.getByRole('button', { name: 'Vaciar planificador' })

    await user.click(botonVaciar)

    expect(screen.getByText('Aún no tienes nada agregado al planificador.'))
        .toBeInTheDocument()
    expect(screen.queryByText('Curl de biceps')).not.toBeInTheDocument()
    expect(botonVaciar).toBeDisabled()
})