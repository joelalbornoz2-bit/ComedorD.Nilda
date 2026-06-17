import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Badge, Button, Card, Input, QtyStepper } from '../../design-system/index.js';
import { MENU, money } from '../../data/comanda.js';
import { AppHeader } from '../AppHeader.jsx';
import { useComanda } from '../useComanda.js';

export function ComandaScreen() {
  const { id } = useParams();
  const tableId = Number(id);
  const navigate = useNavigate();
  const { tables, getCart, setItemQty, sentTables, sendToCocina, cobrarMesa, mozo } = useComanda();
  const [note, setNote] = useState('');

  const table = tables.find(t => t.id === tableId);
  const cart = getCart(tableId);
  const sent = sentTables.has(tableId);

  if (!table) return null;

  const lines = MENU.filter(d => (cart[d.id] || 0) > 0);
  const total = lines.reduce((s, d) => s + cart[d.id] * d.price, 0);

  const handleSend = () => {
    sendToCocina(tableId, mozo.name);
    navigate('/comanda/mesas');
  };
  const handleCobrar = () => {
    cobrarMesa(tableId);
    navigate('/comanda/mesas');
  };

  return (
    <div style={{ minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <AppHeader
        title={`Comanda · Mesa ${String(table.id).padStart(2, '0')}`}
        subtitle={table.salon}
        onBack={() => navigate(sent ? '/comanda/mesas' : `/comanda/mesa/${tableId}/pedido`)}
        right={sent ? <Badge status={table.status} dot /> : null}
      />
      <div style={{ flex: 1, padding: '16px 18px', paddingBottom: 140 }}>
        {sent && (
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', background: 'var(--status-listo-bg)', color: 'var(--green-600)', padding: '11px 14px', borderRadius: 'var(--radius-md)', marginBottom: 14, fontWeight: 700, fontSize: 13.5 }}>
            <CheckCircle2 size={18} /> Comanda enviada a la cocina
          </div>
        )}
        {lines.length === 0 ? (
          <div style={{ padding: 30, textAlign: 'center', color: 'var(--text-muted)' }}>Todavía no agregaste platos.</div>
        ) : (
          <Card padding="none" elevation="sm">
            {lines.map((d, i) => (
              <div key={d.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px', borderBottom: i < lines.length - 1 ? '1px solid var(--divider)' : 'none' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, color: 'var(--text-strong)', fontSize: 14.5 }}>{d.name}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{money(d.price)} c/u</div>
                </div>
                <QtyStepper value={cart[d.id]} min={0} size="sm" onChange={(n) => setItemQty(tableId, d, n)} />
                <div style={{ width: 74, textAlign: 'right', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--brown-700)' }}>{money(cart[d.id] * d.price)}</div>
              </div>
            ))}
          </Card>
        )}
        <div style={{ marginTop: 14 }}>
          <Input label="Nota para la cocina" placeholder="Ej. sin sal, picante aparte…" value={note} onChange={(e) => setNote(e.target.value)} />
        </div>
      </div>
      <div style={{ position: 'sticky', left: 0, right: 0, bottom: 0, padding: '14px 18px', background: 'var(--surface-card)', borderTop: '1px solid var(--divider)', boxShadow: '0 -8px 24px rgba(43,25,15,.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.04em' }}>Total</span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 30, color: 'var(--red-600)' }}>{money(total)}</span>
        </div>
        {sent
          ? <Button variant="accent" size="lg" fullWidth onClick={handleCobrar}>Cobrar mesa</Button>
          : <Button variant="primary" size="lg" fullWidth disabled={lines.length === 0} onClick={handleSend}>Enviar a cocina</Button>}
      </div>
    </div>
  );
}
