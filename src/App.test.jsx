import { afterEach, expect, test, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import App from './App'

vi.mock('./components/Cargando', () => ({
    default: () => <p>Cargando de prueba</p>
}))

const curl = {
    id: 1,
    nombre: 'Curl de biceps',
    img: '/img/curl-de-biceps.jpg',
    zona: 'Brazos',
    categoria: 'Fuerza',
    texto: 'Ejercicio de brazos'
}

function responder(datos, ok = true) {
    return { ok, json: async () => datos }
}

function simularFetchExitoso() {
    vi.stubGlobal('fetch', vi.fn(async url =>
        url === '/graphql'
            ? responder({ data: { entrenamiento: curl } })
            : responder([curl])
    ))
}

function renderizarEn(ruta) {
    window.history.pushState({}, '', ruta)
    render(<App />)
}

afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
})

test('muestra la carga y luego los entrenamientos', async () => {
    simularFetchExitoso()
    renderizarEn('/entrenamientos')

    expect(screen.getByText('Cargando de prueba')).toBeInTheDocument()
    expect(await screen.findByText('Curl de biceps')).toBeInTheDocument()
    expect(screen.queryByText('Cargando de prueba')).not.toBeInTheDocument()
})

test('muestra un error cuando falla la carga', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(responder(null, false)))
    renderizarEn('/entrenamientos')

    expect(await screen.findByText(/No se pudo cargar los datos/))
        .toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Advertencia' }))
        .toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Planificador' }))
        .toBeInTheDocument()
})

test('agrega un entrenamiento y lo muestra en el planificador', async () => {
    const user = userEvent.setup()
    simularFetchExitoso()
    renderizarEn('/entrenamientos')

    await user.click(await screen.findByRole('link', { name: 'Ver detalle' }))
    await user.click(await screen.findByRole('button', { name: 'Agregar al planificador' }))
    await user.click(screen.getByRole('link', { name: 'Planificador' }))

    expect(screen.getByText('Curl de biceps')).toBeInTheDocument()
    expect(screen.getByText(/Entrenamientos agregados/))
        .toHaveTextContent('Entrenamientos agregados: 1')
})