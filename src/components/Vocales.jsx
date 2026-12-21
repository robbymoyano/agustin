import Carrusel from './Carrusel'
import { vocales } from '../data/vocales'
import { decir, callar } from '../utils/voz'

const alActivar = (v) => decir(`${v.letra}. ${v.palabra}`)

export default function Vocales() {
  return (
    <Carrusel
      items={vocales}
      alActivar={alActivar}
      alSalir={callar}
      renderTarjeta={(v) => (
        <>
          <div className="letra">
            {v.letra}
            <span className="minuscula">{v.letra.toLowerCase()}</span>
          </div>
          <div className="emoji">{v.emoji}</div>
          <div className="palabra">
            <strong>{v.palabra[0]}</strong>
            {v.palabra.slice(1)}
          </div>
        </>
      )}
    />
  )
}
