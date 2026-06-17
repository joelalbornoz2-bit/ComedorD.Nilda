import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar, Badge, Tabs } from '../../design-system/index.js';
import { money, cartTotal, cartCount } from '../../data/comanda.js';
import { AppHeader } from '../AppHeader.jsx';
import { useComanda } from '../useComanda.js';

function TableTile({ t, cart, onOpen }) {
  const libre = t.status === 'libre';
  const items = libre ? 0 : cartCount(cart);
  const total = libre ? 0 : cartTotal(cart);
  return (
    <button onClick={() => onOpen(t)} style={{
      textAlign: 'left', cursor: 'pointer', padding: 14, borderRadius: 'var(--radius-lg)',
      background: 'var(--surface-card)',
      border: `2px solid ${libre ? 'var(--border)' : 'var(--brown-200)'}`,
      boxShadow: 'var(--shadow-xs)', display: 'flex', flexDirection: 'column', gap: 9, minHeight: 112,
      borderStyle: libre ? 'dashed' : 'solid',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22, color: 'var(--text-strong)' }}>Mesa {String(t.id).padStart(2, '0')}</span>
        {libre
          ? <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.04em', color: 'var(--text-subtle)', textTransform: 'uppercase' }}>Libre</span>
          : <Badge status={t.status} dot />}
      </div>
      {libre ? (
        <div style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 'auto' }}>{t.seats} cubiertos · tocá para abrir</div>
      ) : (
        <div style={{ marginTop: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{items} platos · {t.mozo}</span>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--brown-700)' }}>{money(total)}</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-subtle)', marginTop: 2 }}>hace {t.mins} min</div>
        </div>
      )}
    </button>
  );
}

export function MesasScreen() {
  const { mozo, tables, carts } = useComanda();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('todas');

  const counts = useMemo(() => ({
    todas: tables.length,
    cocina: tables.filter(t => t.status === 'nuevo' || t.status === 'preparando').length,
    listas: tables.filter(t => t.status === 'listo').length,
  }), [tables]);

  const shown = tables.filter(t => {
    if (filter === 'cocina') return t.status === 'nuevo' || t.status === 'preparando';
    if (filter === 'listas') return t.status === 'listo';
    return true;
  });

  const bySalon = useMemo(() => {
    const g = {};
    shown.forEach(t => { (g[t.salon] = g[t.salon] || []).push(t); });
    return g;
  }, [shown]);

  const openTable = (t) => {
    if (t.status === 'libre') navigate(`/comanda/mesa/${t.id}/pedido`);
    else navigate(`/comanda/mesa/${t.id}/comanda`);
  };

  return (
    <div>
      <AppHeader
        title="Mesas"
        subtitle={`Turno de ${mozo.name.split(' ')[0]} · sáb. y dom.`}
        right={<Avatar name={mozo.name} tone={mozo.tone} size={40} />}
      />
      <div style={{ padding: '14px 18px 6px', display: 'flex', justifyContent: 'center' }}>
        <Tabs value={filter} onChange={setFilter} items={[
          { value: 'todas', label: 'Todas', count: counts.todas },
          { value: 'cocina', label: 'En cocina', count: counts.cocina },
          { value: 'listas', label: 'Listas', count: counts.listas },
        ]} />
      </div>
      <div style={{ padding: '8px 18px 24px' }}>
        {Object.keys(bySalon).map(salon => (
          <div key={salon} style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--text-muted)', margin: '6px 2px 10px' }}>{salon}</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {bySalon[salon].map(t => <TableTile key={t.id} t={t} cart={carts[t.id] || {}} onOpen={openTable} />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
