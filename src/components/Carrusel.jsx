import { useEffect, useState, useCallback } from 'react'

// Muestra una tarjeta a la vez y se navega con las flechas del teclado.
// items: lista con { id, color, ... }
// renderTarjeta: dibuja el contenido de la tarjeta
// alActivar: qué pasa al hacer clic en la tarjeta o apretar Espacio/Enter
// alSalir: limpieza al cambiar de tarjeta o de menú (por ejemplo, cortar el sonido)
export default function Carrusel({ items, renderTarjeta, alActivar, alSalir }) {
  const [indice, setIndice] = useState(0)
  const item = items[indice]

  const siguiente = useCallback(
    () => setIndice((i) => (i + 1) % items.length),
    [items.length]
  )
  const anterior = useCallback(
    () => setIndice((i) => (i - 1 + items.length) % items.length),
    [items.length]
  )
  const activar = useCallback(() => alActivar(item), [item, alActivar])

  // Al cambiar de tarjeta o salir del menú, cortar lo que esté sonando.
  useEffect(() => () => alSalir?.(), [indice, alSalir])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault()
        siguiente()
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault()
        anterior()
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        activar()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [siguiente, anterior, activar])

  return (
    <section className="carrusel">
      <button className="flecha" onClick={anterior} aria-label="Anterior">
        ◀
      </button>

      <div
        key={item.id}
        className="tarjeta"
        style={{ '--color': item.color }}
        onClick={activar}
      >
        {renderTarjeta(item)}
      </div>

      <button className="flecha" onClick={siguiente} aria-label="Siguiente">
        ▶
      </button>

      <div className="puntos">
        {items.map((it, i) => (
          <span
            key={it.id}
            className={i === indice ? 'punto activo' : 'punto'}
            style={{ '--color': it.color }}
            onClick={() => setIndice(i)}
          />
        ))}
      </div>
    </section>
  )
}
