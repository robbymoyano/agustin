// Reproduce un archivo de audio, cortando el que estuviera sonando antes.
let actual = null

export function reproducir(src) {
  detener()
  actual = new Audio(src)
  actual.play().catch(() => {})
}

export function detener() {
  if (actual) {
    actual.pause()
    actual = null
  }
}
