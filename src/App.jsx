import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import PiePagina from './components/PiePagina'
import Contacto from './components/pages/Contacto'
import Entrenamiento from './components/pages/Entrenamiento'
import Entrenamientos from './components/pages/Entrenamientos'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Cargando from './components/Cargando'
import PlanificadorProvider from './context/PlanificadorProvider'
import Planificador from './components/pages/Planificador'
import Inicio from './components/pages/Inicio'

function App() {
  const [entrenamientos, setEntrenamientos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const [resEntrenamientos] = await Promise.all([
          fetch("/api/entrenamientos"),
        ])

        if (!resEntrenamientos.ok) {
          throw new Error("Error al cargar los entrenamientos")
        }

        setEntrenamientos(await resEntrenamientos.json())

      } catch (error) {
        setError(error.message)

      } finally {
        setLoading(false)
      }
    }

    obtenerDatos()
  }, [])

  return (
    <Router>
      <PlanificadorProvider>
        <Header />
        <Hero />

        {loading ? (
          <Cargando />
        ) : error ? (
          <div style={{ color: "red", fontWeight: "bolder" }}>
            <img style={{ width: "30px" }} src="/img/warning.png" alt="Advertencia" />&nbsp;
            No se pudo cargar los datos.
          </div>
        ) : (
          <Routes>
            <Route path="/" element={<Inicio entrenamientos={entrenamientos}/>} />
            <Route path="/entrenamientos" element={<Entrenamientos entrenamientos={entrenamientos} setEntrenamientos={setEntrenamientos} />} />
            <Route path="/entrenamiento/:id" element={<Entrenamiento />} />

            <Route path="/contacto" element={<Contacto />} />
            <Route path="/planificador" element={<Planificador />} />
          </Routes>
        )}

        <PiePagina />
      </PlanificadorProvider>
    </Router>
  )
}

export default App