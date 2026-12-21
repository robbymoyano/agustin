import Carrusel from './Carrusel'
import { animales } from '../data/animales'
import { decir, callar } from '../utils/voz'
import { reproducir, detener } from '../utils/sonido'

// Primero dice el nombre ("El perro") y después suena el animal de verdad.
let turno = 0
async function alActivar(a) {
  const mio = ++turno
  detener()
  await decir(`${a.articulo} ${a.nombre.toLowerCase()}`)
  if (mio === turno) reproducir(a.sonido)
}

function alSalir() {
  turno++
  callar()
  detener()
}

export default function Animales() {
  return (
    <Carrusel
      items={animales}
      alActivar={alActivar}
      alSalir={alSalir}
      renderTarjeta={(a) => (
        <>
          <div className="emoji-grande">{a.emoji}</div>
          <div className="nombre">{a.nombre}</div>
          <div className="sonido">🔊</div>
        </>
      )}
    />
  )
}
