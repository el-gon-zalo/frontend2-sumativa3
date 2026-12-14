import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { MemoryRouter } from 'react-router-dom'
import Entrenamientos from './Entrenamientos'

const entrenamientos = [
    { id: 1, nombre: 'Curl de biceps', img: '/img/curl-de-biceps.jpg', zona: 'Brazos', categoria: 'Fuerza' },
    { id: 8, nombre: 'Running', img: '/img/running.jpg', zona: 'Cuerpo completo', categoria: 'Cardio' }
]

function renderizarEntrenamientos(lista) {
    render(
        <MemoryRouter>
            <Entrenamientos entrenamientos={lista} />
        </MemoryRouter>
    )
}

afterEach(cleanup)

test('muestra una tarjeta por cada entrenamiento, con su enlace al detalle', () => {
    renderizarEntrenamientos(entrenamientos)

    expect(screen.getByText('Curl de biceps')).toBeInTheDocument()
    expect(screen.getByText('Running')).toBeInTheDocument()

    const enlaces = screen.getAllByRole('link', { name: 'Ver detalle' })

    expect(enlaces).toHaveLength(2)
    expect(enlaces[0]).toHaveAttribute('href', '/entrenamiento/1')
    expect(enlaces[1]).toHaveAttribute('href', '/entrenamiento/8')
})

test('con una lista vacía muestra el título y ninguna tarjeta', () => {
    renderizarEntrenamientos([])

    expect(screen.getByText('Entrenamientos:')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Ver detalle' }))
        .not.toBeInTheDocument()
})