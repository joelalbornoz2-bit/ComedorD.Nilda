import { useMemo, useState } from 'react';
import { INITIAL_TABLES, INITIAL_CARTS } from '../data/comanda.js';
import { ComandaContext } from './comandaContext.js';

export function ComandaProvider({ children }) {
  const [mozo, setMozo] = useState(null);
  const [tables, setTables] = useState(INITIAL_TABLES);
  const [carts, setCarts] = useState(INITIAL_CARTS);
  const [sentTables, setSentTables] = useState(() => new Set(INITIAL_TABLES.filter(t => t.status !== 'libre').map(t => t.id)));

  const login = (m) => setMozo(m);
  const logout = () => setMozo(null);

  const addItem = (tableId, dish) => {
    setCarts((c) => {
      const cart = c[tableId] || {};
      return { ...c, [tableId]: { ...cart, [dish.id]: (cart[dish.id] || 0) + 1 } };
    });
  };

  const setItemQty = (tableId, dish, qty) => {
    setCarts((c) => {
      const cart = { ...(c[tableId] || {}) };
      if (qty <= 0) delete cart[dish.id];
      else cart[dish.id] = qty;
      return { ...c, [tableId]: cart };
    });
  };

  const sendToCocina = (tableId, mozoName) => {
    setSentTables((s) => new Set(s).add(tableId));
    setTables((ts) => ts.map((t) => (
      t.id === tableId ? { ...t, status: 'nuevo', mozo: mozoName, mins: 0 } : t
    )));
  };

  const cobrarMesa = (tableId) => {
    setTables((ts) => ts.map((t) => (
      t.id === tableId ? { id: t.id, salon: t.salon, seats: t.seats, status: 'libre' } : t
    )));
    setSentTables((s) => { const next = new Set(s); next.delete(tableId); return next; });
    setCarts((c) => { const next = { ...c }; delete next[tableId]; return next; });
  };

  const value = useMemo(() => ({
    mozo, login, logout,
    tables, carts,
    sentTables,
    getCart: (tableId) => carts[tableId] || {},
    addItem, setItemQty,
    sendToCocina, cobrarMesa,
  }), [mozo, tables, carts, sentTables]);

  return <ComandaContext.Provider value={value}>{children}</ComandaContext.Provider>;
}
