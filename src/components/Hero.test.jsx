import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import Hero from './Hero'

afterEach(cleanup)

test('muestra el título y los textos de bienvenida', () => {
    render(<Hero />)

    expect(screen.getByRole('heading', { level: 1, name: 'La Tiendita' }))
        .toBeInTheDocument()
    expect(screen.getByText('¡Todo Deporte!'))
        .toBeInTheDocument()
    expect(screen.getByText('Encuentra aquí todos los entrenamientos que buscas.'))
        .toBeInTheDocument()
})

test('muestra el logo con su texto alternativo', () => {
    render(<Hero />)

    const logo = screen.getByRole('img', { name: 'Logo La Tiendita' })

    expect(logo).toHaveAttribute('src')
    expect(logo).toHaveAttribute('width', '220')
    expect(logo).toHaveAttribute('height', '220')
})