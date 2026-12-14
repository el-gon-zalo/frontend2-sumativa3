import { afterEach, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Header from './Header'

afterEach(cleanup)

function renderizarHeader() {
    render(
        <MemoryRouter initialEntries={['/inicio-de-prueba']}>
            <Header />
            <Routes>
                <Route path="/inicio-de-prueba" element={<p>Página de prueba</p>} />
                <Route path="/" element={<p>Página Inicio</p>} />
                <Route path="/entrenamientos" element={<p>Página Entrenamientos</p>} />
                <Route path="/planificador" element={<p>Página Planificador</p>} />
                <Route path="/contacto" element={<p>Página Contacto</p>} />
            </Routes>
        </MemoryRouter>
    )
}

test.each([
    ['Inicio', '/'],
    ['Entrenamientos', '/entrenamientos'],
    ['Planificador', '/planificador'],
    ['Contacto', '/contacto']
])('el enlace %s navega a %s', async (nombre, ruta) => {
    const user = userEvent.setup()
    renderizarHeader()

    const enlace = screen.getByRole('link', { name: nombre })
    expect(enlace).toHaveAttribute('href', ruta)

    await user.click(enlace)

    expect(screen.getByText(`Página ${nombre}`)).toBeInTheDocument()
})