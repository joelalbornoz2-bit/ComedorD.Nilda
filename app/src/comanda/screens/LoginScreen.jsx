import { useState } from 'react';
import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Avatar, Button } from '../../design-system/index.js';
import { MOZOS } from '../../data/comanda.js';
import { useComanda } from '../useComanda.js';

export function LoginScreen() {
  const [sel, setSel] = useState(0);
  const { login } = useComanda();
  const navigate = useNavigate();

  const handleLogin = () => {
    login(MOZOS[sel]);
    navigate('/comanda/mesas');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--ink-900)', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 460, minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--olive-700)' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '36px 26px', textAlign: 'center', gap: 6 }}>
          <img src="/assets/logo-badge.png" alt="" style={{ width: 116, height: 116, borderRadius: '50%', boxShadow: 'var(--shadow-lg)' }} />
          <div style={{ fontFamily: 'var(--font-script)', fontWeight: 700, fontSize: 30, color: 'var(--amber-300)', marginTop: 10 }}>Comandas</div>
          <div style={{ color: 'var(--olive-100)', fontSize: 14, maxWidth: 240 }}>Entre cerros y quebradas, el mejor sabor te espera</div>
        </div>
        <div style={{ background: 'var(--bg-app)', borderRadius: '28px 28px 0 0', padding: '24px 22px 30px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, color: 'var(--text-strong)', marginBottom: 4 }}>¿Quién toma las mesas?</div>
          <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 16 }}>Elegí tu usuario para empezar el turno</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
            {MOZOS.map((m, i) => (
              <button key={m.name} onClick={() => setSel(i)} style={{
                display: 'flex', alignItems: 'center', gap: 13, padding: '11px 14px', cursor: 'pointer', textAlign: 'left',
                background: 'var(--surface-card)', borderRadius: 'var(--radius-lg)',
                border: `2px solid ${i === sel ? 'var(--accent)' : 'var(--border)'}`,
                boxShadow: i === sel ? 'var(--shadow-focus)' : 'var(--shadow-xs)',
              }}>
                <Avatar name={m.name} tone={m.tone} size={44} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, color: 'var(--text-strong)', fontSize: 15 }}>{m.name}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{m.role}</div>
                </div>
                <span style={{
                  width: 22, height: 22, borderRadius: '50%', border: `2px solid ${i === sel ? 'var(--accent)' : 'var(--border-strong)'}`,
                  background: i === sel ? 'var(--accent)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-900)',
                }}>{i === sel && <Check size={14} strokeWidth={3} />}</span>
              </button>
            ))}
          </div>
          <Button variant="primary" size="lg" fullWidth onClick={handleLogin}>Entrar al turno</Button>
        </div>
      </div>
    </div>
  );
}
