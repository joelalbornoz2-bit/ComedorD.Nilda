import { useState } from 'react';
import { Button, Card, Input, Select } from '../../design-system/index.js';

const INFO = [
  { t: 'Horario', a: 'Sábados y domingos', b: '12:00 a 17:00 hs', icon: '🕒' },
  { t: 'Dónde', a: 'Virgen de la Peña', b: 'Salta, Argentina', icon: '📍' },
  { t: 'Reservas', a: 'WhatsApp', b: '+54 387 000 0000', icon: '💬' },
];

const EMPTY = { nombre: '', telefono: '', fecha: '', personas: '2' };

export function Visita() {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [done, setDone] = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.telefono.trim() || !form.fecha) {
      setError('Completá nombre, teléfono y fecha para reservar.');
      setDone(null);
      return;
    }
    setError('');
    setDone({ ...form });
    setForm(EMPTY);
  };

  return (
    <div id="visita" className="dn-container" style={{ padding: '56px 28px' }}>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 34, color: 'var(--text-strong)', margin: '0 0 24px', textAlign: 'center' }}>Visitá Doña Nilda</h2>
      <div className="dn-grid-3" style={{ marginBottom: 36 }}>
        {INFO.map(c => (
          <Card key={c.t} padding="lg" elevation="sm" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 30, marginBottom: 8 }}>{c.icon}</div>
            <div style={{ fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{c.t}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, color: 'var(--text-strong)' }}>{c.a}</div>
            <div style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 2 }}>{c.b}</div>
          </Card>
        ))}
      </div>

      <Card padding="lg" elevation="md" style={{ maxWidth: 640, margin: '0 auto' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22, color: 'var(--text-strong)', marginBottom: 4 }}>Reservar una mesa</div>
        <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 18 }}>Te confirmamos por WhatsApp antes del fin de semana.</div>
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="dn-form-grid">
            <Input label="Nombre" placeholder="Tu nombre" value={form.nombre} onChange={set('nombre')} />
            <Input label="Teléfono / WhatsApp" placeholder="+54 387…" value={form.telefono} onChange={set('telefono')} />
          </div>
          <div className="dn-form-grid">
            <Input label="Fecha" type="date" value={form.fecha} onChange={set('fecha')} />
            <Select label="Personas" value={form.personas} onChange={set('personas')}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'persona' : 'personas'}</option>)}
            </Select>
          </div>
          {error && <div style={{ color: 'var(--danger)', fontSize: 13.5, fontWeight: 700 }}>{error}</div>}
          {done && (
            <div style={{ background: 'var(--status-listo-bg)', color: 'var(--green-600)', borderRadius: 'var(--radius-md)', padding: '11px 14px', fontWeight: 700, fontSize: 13.5 }}>
              ¡Listo, {done.nombre.split(' ')[0]}! Te escribimos al {done.telefono} para confirmar tu mesa del {done.fecha}.
            </div>
          )}
          <Button type="submit" variant="primary" size="lg" fullWidth>Reservar mesa</Button>
        </form>
      </Card>
    </div>
  );
}
