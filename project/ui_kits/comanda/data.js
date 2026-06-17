/* Doña Nilda — Comanda app sample data (fictional, plausible Salta 2026 prices in AR$). */
(function () {
  const money = (n) => '$' + n.toLocaleString('es-AR');

  const MENU = [
    // Regionales
    { id: 'r1', cat: 'regionales', name: 'Sopa de maní', desc: 'Crema espesa con charqui y verdeo', price: 9000, tags: ['Casero'] },
    { id: 'r2', cat: 'regionales', name: 'Chancho a la olla', desc: 'Cocido lento, con papas andinas', price: 14000, tags: ['Estrella'] },
    { id: 'r3', cat: 'regionales', name: 'Picante de pollo', desc: 'Con arroz y papa', price: 12000, tags: ['Picante'] },
    { id: 'r4', cat: 'regionales', name: 'Sábalo frito', desc: 'Río arriba, con ensalada criolla', price: 15000, tags: [] },
    { id: 'r5', cat: 'regionales', name: 'Tamales salteños', desc: 'Por unidad, en chala', price: 4000, tags: [] },
    { id: 'r6', cat: 'regionales', name: 'Empanada salteña', desc: 'Carne cortada a cuchillo · por unidad', price: 2500, tags: ['Del día'] },
    { id: 'r7', cat: 'regionales', name: 'Locro', desc: 'Olla del fin de semana', price: 13000, tags: ['Fin de semana'] },
    { id: 'r8', cat: 'regionales', name: 'Humita en chala', desc: 'Choclo, por unidad', price: 4000, tags: ['Vegetariano'] },

    // Parrilla
    { id: 'p1', cat: 'parrilla', name: 'Milanesa napolitana', desc: 'Con papas fritas', price: 13000, tags: [] },
    { id: 'p2', cat: 'parrilla', name: 'Lomito completo', desc: 'Con huevo, jamón y queso', price: 14000, tags: [] },
    { id: 'p3', cat: 'parrilla', name: 'Hamburguesa casera', desc: 'Con papas', price: 11000, tags: [] },
    { id: 'p4', cat: 'parrilla', name: 'Asado de tira', desc: '½ kg, a la parrilla', price: 16000, tags: [] },
    { id: 'p5', cat: 'parrilla', name: 'Chorizo a la pomada', desc: 'En pan', price: 6000, tags: [] },

    // Pizzas
    { id: 'z1', cat: 'pizzas', name: 'Pizza común', desc: 'Muzzarella', price: 10000, tags: [] },
    { id: 'z2', cat: 'pizzas', name: 'Pizza especial', desc: 'Jamón, morrón y huevo', price: 13000, tags: [] },
    { id: 'z3', cat: 'pizzas', name: 'Napolitana', desc: 'Tomate y ajo', price: 12000, tags: [] },
    { id: 'z4', cat: 'pizzas', name: 'Con papas a caballo', desc: 'Especial de la casa', price: 14000, tags: ['Estrella'] },

    // Bebidas
    { id: 'b1', cat: 'bebidas', name: 'Jugo natural', desc: 'Naranja, pomelo o de estación', price: 4500, tags: [] },
    { id: 'b2', cat: 'bebidas', name: 'Gaseosa línea', desc: 'Vaso o lata', price: 3500, tags: [] },
    { id: 'b3', cat: 'bebidas', name: 'Copa de vino', desc: 'Tinto de la casa', price: 5000, tags: [] },
    { id: 'b4', cat: 'bebidas', name: 'Agua saborizada', desc: 'Botella', price: 3000, tags: [] },
  ];

  const CATS = [
    { value: 'regionales', label: 'Regionales' },
    { value: 'parrilla', label: 'Parrilla' },
    { value: 'pizzas', label: 'Pizzas' },
    { value: 'bebidas', label: 'Bebidas' },
  ];

  // Tables — some already have open comandas with statuses.
  const TABLES = [
    { id: 1, salon: 'Patio', seats: 4, status: 'preparando', total: 38500, items: 5, mozo: 'Carla', mins: 12 },
    { id: 2, salon: 'Patio', seats: 2, status: 'libre' },
    { id: 3, salon: 'Patio', seats: 6, status: 'listo', total: 61000, items: 7, mozo: 'José', mins: 22 },
    { id: 4, salon: 'Patio', seats: 4, status: 'libre' },
    { id: 5, salon: 'Salón', seats: 4, status: 'entregado', total: 27000, items: 4, mozo: 'Nilda', mins: 35 },
    { id: 6, salon: 'Salón', seats: 2, status: 'nuevo', total: 9000, items: 2, mozo: 'Carla', mins: 2 },
    { id: 7, salon: 'Salón', seats: 6, status: 'libre' },
    { id: 8, salon: 'Salón', seats: 4, status: 'libre' },
    { id: 9, salon: 'Mostrador', seats: 1, status: 'pagado', total: 7000, items: 2, mozo: 'José', mins: 50 },
    { id: 10, salon: 'Mostrador', seats: 1, status: 'libre' },
  ];

  const MOZOS = [
    { name: 'Nilda Ríos', tone: 'brown', role: 'Encargada' },
    { name: 'Carla M.', tone: 'amber', role: 'Mozo' },
    { name: 'José P.', tone: 'olive', role: 'Mozo' },
  ];

  window.ComandaData = { MENU, CATS, TABLES, MOZOS, money };
})();
