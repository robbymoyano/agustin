// Lee un texto en voz alta usando la voz del navegador.
// Devuelve una promesa que se cumple cuando termina de hablar.
export function decir(texto) {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) return resolve()
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(texto)
    u.lang = 'es-ES'
    u.rate = 0.8
    // Por si el navegador nunca avisa que terminó.
    const respaldo = setTimeout(resolve, 3000)
    u.onend = u.onerror = () => {
      clearTimeout(respaldo)
      resolve()
    }
    window.speechSynthesis.speak(u)
  })
}

export function callar() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}
