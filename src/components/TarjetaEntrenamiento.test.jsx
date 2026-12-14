import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { MemoryRouter } from 'react-router-dom'
import TarjetaEntrenamiento from './TarjetaEntrenamiento'

test('la tarjeta muestra el entrenamiento y enlaza a su detalle', () => {
    const entrenamiento = {
        id: 1,
        nombre: 'Curl de biceps',
        img: '/img/curl-de-biceps.jpg',
        zona: 'Brazos',
        categoria: 'Fuerza'
    }

    render(
        <MemoryRouter>
            <TarjetaEntrenamiento entrenamiento={entrenamiento} />
        </MemoryRouter>
    )

    expect(screen.getByText('Curl de biceps')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver detalle' }))
        .toHaveAttribute('href', '/entrenamiento/1')
})