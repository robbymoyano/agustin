import { useState } from 'react'
import Menu from './components/Menu'
import Vocales from './components/Vocales'
import Animales from './components/Animales'

// Para agregar un juego nuevo: crea el componente y súmalo aquí.
const secciones = [
  { id: 'vocales', nombre: 'Vocales', icono: '🔤', componente: Vocales },
  { id: 'animales', nombre: 'Animales', icono: '🐾', componente: Animales },
]

export default function App() {
  const [activa, setActiva] = useState(secciones[0].id)
  const Seccion = secciones.find((s) => s.id === activa).componente

  return (
    <div className="app">
      <Menu secciones={secciones} activa={activa} onSelect={setActiva} />
      <main>
        <Seccion />
      </main>
    </div>
  )
}
