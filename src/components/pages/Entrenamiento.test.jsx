import { afterEach, expect, test, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import PlanificadorProvider from '../../context/PlanificadorProvider.jsx'
import Entrenamiento from './Entrenamiento'

//Esto es para que los tests no se solapen entre ellos
afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
})

function renderizarEntrenamiento(id) {
    render(
        <PlanificadorProvider>
            <MemoryRouter initialEntries={[`/entrenamiento/${id}`]}>
                <Routes>
                    <Route path="/entrenamiento/:id" element={<Entrenamiento />} />
                </Routes>
            </MemoryRouter>
        </PlanificadorProvider>
    )
}

//Testeo de id inexistente
test('muestra un aviso cuando GraphQL devuelve un entrenamiento inexistente', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ data: { entrenamiento: null } })
    }))

    renderizarEntrenamiento(999)

    expect(await screen.findByText('Entrenamiento no encontrado.'))
        .toBeInTheDocument()
})

//Testeo de agregar al planificador
test('al agregar un entrenamiento, el botón permite quitarlo', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
            data: { entrenamiento: { nombre: 'Curl de biceps', zona: 'Brazos', categoria: 'Fuerza' } }
        })
    }))
    const user = userEvent.setup()

    renderizarEntrenamiento(1)

    await user.click(await screen.findByRole('button', { name: 'Agregar al planificador' }))

    expect(screen.getByRole('button', { name: 'Quitar del planificador' }))
        .toBeInTheDocument()
})