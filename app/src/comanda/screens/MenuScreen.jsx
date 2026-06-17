import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { Button, Input, QtyStepper, Tabs, Tag } from '../../design-system/index.js';
import { CATS, MENU, money, cartCount, cartTotal } from '../../data/comanda.js';
import { AppHeader } from '../AppHeader.jsx';
import { useComanda } from '../useComanda.js';

const TAG_TONE = { Picante: 'red', Estrella: 'amber' };

function DishRow({ dish, qty, onAdd, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 2px', borderBottom: '1px solid var(--divider)' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 800, color: 'var(--text-strong)', fontSize: 15 }}>{dish.name}</span>
          {dish.tags.map(tag => <Tag key={tag} tone={TAG_TONE[tag] || 'olive'} style={{ height: 22, fontSize: 11, padding: '0 9px' }}>{tag}</Tag>)}
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>{dish.desc}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--brown-700)', marginTop: 4 }}>{money(dish.price)}</div>
      </div>
      {qty > 0
        ? <QtyStepper value={qty} min={0} size="sm" onChange={(n) => onChange(dish, n)} />
        : <Button variant="accent" size="sm" onClick={() => onAdd(dish)} iconLeft={<Plus size={16} strokeWidth={3} style={{ marginRight: -2 }} />}>Agregar</Button>}
    </div>
  );
}

export function MenuScreen() {
  const { id } = useParams();
  const tableId = Number(id);
  const navigate = useNavigate();
  const { tables, getCart, addItem, setItemQty } = useComanda();
  const table = tables.find(t => t.id === tableId);
  const cart = getCart(tableId);
  const [cat, setCat] = useState('regionales');
  const [q, setQ] = useState('');

  const list = useMemo(
    () => MENU.filter(d => d.cat === cat && (q === '' || d.name.toLowerCase().includes(q.toLowerCase()))),
    [cat, q]
  );

  if (!table) return null;

  const count = cartCount(cart);
  const total = cartTotal(cart);

  return (
    <div style={{ minHeight: '100%' }}>
      <AppHeader title={`Mesa ${String(table.id).padStart(2, '0')}`} subtitle={`${table.salon} · ${table.seats} cubiertos`} onBack={() => navigate('/comanda/mesas')} />
      <div style={{ padding: '12px 18px 0', position: 'sticky', top: 69, background: 'var(--bg-app)', zIndex: 4 }}>
        <Input leadingIcon={<Search size={16} />} placeholder="Buscar plato…" value={q} onChange={(e) => setQ(e.target.value)} />
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '12px 0 12px' }}>
          <Tabs value={cat} onChange={setCat} items={CATS} />
        </div>
      </div>
      <div style={{ padding: '0 18px', paddingBottom: count ? 96 : 24 }}>
        {list.map(d => (
          <DishRow
            key={d.id}
            dish={d}
            qty={cart[d.id] || 0}
            onAdd={(dish) => addItem(tableId, dish)}
            onChange={(dish, n) => setItemQty(tableId, dish, n)}
          />
        ))}
        {list.length === 0 && <div style={{ padding: 30, textAlign: 'center', color: 'var(--text-muted)' }}>Sin resultados</div>}
      </div>
      {count > 0 && (
        <div style={{ position: 'sticky', left: 0, right: 0, bottom: 0, padding: '12px 18px', background: 'var(--surface-card)', borderTop: '1px solid var(--divider)', boxShadow: '0 -8px 24px rgba(43,25,15,.08)' }}>
          <Button variant="primary" size="lg" fullWidth onClick={() => navigate(`/comanda/mesa/${tableId}/comanda`)}
            iconRight={<span style={{ marginLeft: 'auto', fontFamily: 'var(--font-display)', fontWeight: 700 }}>{money(total)}</span>}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span style={{ background: 'rgba(255,255,255,.22)', borderRadius: 999, padding: '2px 9px', fontSize: 13 }}>{count}</span>
              Ver comanda
            </span>
          </Button>
        </div>
      )}
    </div>
  );
}
