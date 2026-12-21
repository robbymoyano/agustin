export default function Menu({ secciones, activa, onSelect }) {
  return (
    <nav className="menu">
      <span className="menu-titulo">🌈 Agustín</span>
      <ul>
        {secciones.map((s) => (
          <li key={s.id}>
            <button
              className={s.id === activa ? 'activo' : ''}
              onClick={() => onSelect(s.id)}
            >
              {s.icono} {s.nombre}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
