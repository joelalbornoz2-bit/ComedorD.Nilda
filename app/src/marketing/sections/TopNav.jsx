import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../../design-system/index.js';

const NAV = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'carta', label: 'La carta' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'visita', label: 'Visitá' },
];

export function TopNav({ onReservar }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('inicio');

  useEffect(() => {
    const sections = NAV.map(n => document.getElementById(n.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 20, background: 'rgba(248,241,229,.92)', backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--divider)' }}>
      <div className="dn-container" style={{ padding: '12px 28px', display: 'flex', alignItems: 'center', gap: 24 }}>
        <a href="#inicio" onClick={(e) => { e.preventDefault(); goTo('inicio'); }} style={{ display: 'inline-flex' }}>
          <img src="/assets/logo-dona-nilda.png" alt="Doña Nilda" style={{ height: 38 }} />
        </a>
        <div className="dn-nav-links" style={{ flex: 1, marginLeft: 12 }}>
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={(e) => { e.preventDefault(); goTo(n.id); }}
              style={{ textDecoration: 'none', fontWeight: 700, fontSize: 14.5, color: active === n.id ? 'var(--brown-700)' : 'var(--text-muted)' }}
            >{n.label}</a>
          ))}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="dn-nav-cta">
            <Button variant="primary" size="sm" onClick={onReservar}>Reservar mesa</Button>
          </span>
          <button
            className="dn-nav-toggle"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen(!open)}
            style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center', border: '2px solid var(--border-strong)', background: 'var(--surface-card)', borderRadius: 'var(--radius-md)', color: 'var(--brown-700)', cursor: 'pointer' }}
          >{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {open && (
        <div style={{ borderTop: '1px solid var(--divider)', padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 14, background: 'var(--bg-canvas)' }}>
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={(e) => { e.preventDefault(); goTo(n.id); }}
              style={{ textDecoration: 'none', fontWeight: 700, fontSize: 16, color: active === n.id ? 'var(--brown-700)' : 'var(--text-body)' }}
            >{n.label}</a>
          ))}
          <Button variant="primary" size="md" fullWidth onClick={() => { setOpen(false); onReservar?.(); }}>Reservar mesa</Button>
        </div>
      )}
    </div>
  );
}
