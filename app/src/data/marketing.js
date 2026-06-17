// Doña Nilda — marketing site sample content (fictional, plausible Salta 2026 values).

export const CARTA_CATEGORIES = [
  { value: 'regionales', label: 'Regionales' },
  { value: 'parrilla', label: 'Parrilla' },
  { value: 'pizzas', label: 'Pizzas' },
  { value: 'bebidas', label: 'Bebidas' },
];

export const CARTA_HIGHLIGHTS = {
  regionales: [
    { name: 'Chancho a la olla', desc: 'Cocido lento en su jugo, con papas andinas y verdeo.', price: '$14.000', tag: 'Estrella', tone: 'amber', img: '/assets/dish-chancho.jpg' },
    { name: 'Sopa de maní', desc: 'Espesa, con charqui — la receta de la abuela.', price: '$9.000', tag: 'Casero', tone: 'olive', img: null },
    { name: 'Empanadas salteñas', desc: 'Carne cortada a cuchillo, jugosas. Por unidad.', price: '$2.500', tag: 'Del día', tone: 'red', img: null },
  ],
  parrilla: [
    { name: 'Lomito completo', desc: 'Con huevo, jamón, queso y papas.', price: '$14.000', tag: null, tone: 'amber', img: '/assets/dish-burger.jpg' },
    { name: 'Milanesa napolitana', desc: 'Bien tapada, con papas fritas.', price: '$13.000', tag: null, tone: 'olive', img: null },
    { name: 'Asado de tira', desc: 'Media porción a la parrilla.', price: '$16.000', tag: 'Fin de semana', tone: 'red', img: null },
  ],
  pizzas: [
    { name: 'Pizza con papas a caballo', desc: 'La especial de la casa, con huevo.', price: '$14.000', tag: 'Estrella', tone: 'amber', img: '/assets/dish-pizza.jpg' },
    { name: 'Pizza especial', desc: 'Jamón, morrón y huevo.', price: '$13.000', tag: null, tone: 'olive', img: null },
    { name: 'Napolitana', desc: 'Tomate, ajo y orégano.', price: '$12.000', tag: null, tone: 'red', img: null },
  ],
  bebidas: [
    { name: 'Jugo natural', desc: 'Naranja, pomelo o de estación.', price: '$4.500', tag: null, tone: 'amber', img: null },
    { name: 'Copa de vino', desc: 'Tinto de la casa.', price: '$5.000', tag: 'Casero', tone: 'olive', img: null },
    { name: 'Gaseosa línea', desc: 'Vaso o lata.', price: '$3.500', tag: null, tone: 'red', img: null },
  ],
};

export const TESTIMONIOS = [
  { name: 'Marisa A.', detail: 'Cliente · Salta capital', tone: 'brown', quote: '“El chancho a la olla es como el de mi abuela. Volvemos todos los fines de semana.”' },
  { name: 'Hernán G.', detail: 'Cliente · San Lorenzo', tone: 'olive', quote: '“Las empanadas son las mejores de la zona. El patio se llena de familias, muy buena onda.”' },
  { name: 'Rocío T.', detail: 'Cliente · Cerrillos', tone: 'amber', quote: '“Pedimos la pizza con papas a caballo y la sopa de maní — riquísimo, no te lo pierdas.”' },
];

export const GALERIA = [
  { src: '/assets/dish-chancho.jpg', alt: 'Chancho a la olla servido en mesa' },
  { src: '/assets/photo-patio.jpg', alt: 'Patio del comedor entre los cerros' },
  { src: '/assets/dish-pizza.jpg', alt: 'Pizza con papas a caballo' },
  { src: '/assets/dish-burger.jpg', alt: 'Lomito completo' },
];

export const FAQ = [
  { q: '¿Hay que reservar?', a: 'No es obligatorio, pero los fines de semana se llena rápido — te recomendamos reservar por WhatsApp.' },
  { q: '¿Aceptan tarjeta?', a: 'Sí, aceptamos efectivo, débito y crédito.' },
  { q: '¿Tienen opciones vegetarianas?', a: 'Sí — la humita en chala y varias entradas son vegetarianas. Preguntale a tu mozo.' },
  { q: '¿Puedo llevar comida para casa?', a: 'Sí, todos los platos están disponibles para llevar.' },
];
