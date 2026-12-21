// Cada animal con su emoji, su sonido real (en public/sonidos) y un color.
// Créditos de los sonidos: public/sonidos/CREDITOS.md
export const animales = [
  { id: 'perro', nombre: 'Perro', articulo: 'El', emoji: '🐶', color: '#e8590c' },
  { id: 'gato', nombre: 'Gato', articulo: 'El', emoji: '🐱', color: '#f59f00' },
  { id: 'vaca', nombre: 'Vaca', articulo: 'La', emoji: '🐮', color: '#495057' },
  { id: 'cerdo', nombre: 'Cerdo', articulo: 'El', emoji: '🐷', color: '#f06595' },
  { id: 'pato', nombre: 'Pato', articulo: 'El', emoji: '🦆', color: '#2f9e44' },
  { id: 'oveja', nombre: 'Oveja', articulo: 'La', emoji: '🐑', color: '#868e96' },
  { id: 'gallo', nombre: 'Gallo', articulo: 'El', emoji: '🐓', color: '#e03131' },
  { id: 'caballo', nombre: 'Caballo', articulo: 'El', emoji: '🐴', color: '#a0522d' },
  { id: 'leon', nombre: 'León', articulo: 'El', emoji: '🦁', color: '#fab005' },
  { id: 'rana', nombre: 'Rana', articulo: 'La', emoji: '🐸', color: '#40c057' },
  { id: 'pollito', nombre: 'Pollito', articulo: 'El', emoji: '🐥', color: '#fcc419' },
  { id: 'mono', nombre: 'Mono', articulo: 'El', emoji: '🐵', color: '#9c6644' },
].map((a) => ({ ...a, sonido: `/sonidos/${a.id}.mp3` }))
