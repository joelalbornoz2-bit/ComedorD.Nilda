/* Doña Nilda — Comanda app screens + state machine. Exports App to window. */
const { useState, useMemo } = React;
const DS = window.DoANildaDesignSystem_50153b;
const { Button, Badge, Tag, Card, Avatar, Input, Select, QtyStepper, Tabs } = DS;
const { MENU, CATS, TABLES, MOZOS, money } = window.ComandaData;

const STATUS_LABEL = { nuevo: 'Nuevo', preparando: 'En cocina', listo: 'Listo', entregado: 'Entregado', pagado: 'Pagado' };

/* ---------- Login ---------- */
function LoginScreen({ onLogin }) {
  const [sel, setSel] = useState(0);
  return (
    <div style={{ minHeight: '100%', display: 'flex', flexDirection: 'column', background: 'var(--olive-700)' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '36px 26px', textAlign: 'center', gap: 6 }}>
        <img src="../../assets/logo-badge.png" alt="" style={{ width: 116, height: 116, borderRadius: '50%', boxShadow: 'var(--shadow-lg)' }} />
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
                background: i === sel ? 'var(--accent)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-900)', fontSize: 13, fontWeight: 900,
              }}>{i === sel ? '✓' : ''}</span>
            </button>
          ))}
        </div>
        <Button variant="primary" size="lg" fullWidth onClick={() => onLogin(MOZOS[sel])}>Entrar al turno</Button>
      </div>
    </div>
  );
}

/* ---------- Mesas (floor overview) ---------- */
function TableTile({ t, onOpen }) {
  const libre = t.status === 'libre';
  return (
    <button onClick={() => onOpen(t)} style={{
      textAlign: 'left', cursor: 'pointer', padding: 14, borderRadius: 'var(--radius-lg)',
      background: libre ? 'var(--surface-card)' : 'var(--surface-card)',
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
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{t.items} platos · {t.mozo}</span>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--brown-700)' }}>{money(t.total)}</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-subtle)', marginTop: 2 }}>hace {t.mins} min</div>
        </div>
      )}
    </button>
  );
}

function MesasScreen({ mozo, tables, onOpenTable }) {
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
              {bySalon[salon].map(t => <TableTile key={t.id} t={t} onOpen={onOpenTable} />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Menu / tomar pedido ---------- */
function DishRow({ dish, qty, onAdd, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 2px', borderBottom: '1px solid var(--divider)' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 800, color: 'var(--text-strong)', fontSize: 15 }}>{dish.name}</span>
          {dish.tags.map(tag => <Tag key={tag} tone={tag === 'Picante' ? 'red' : tag === 'Estrella' ? 'amber' : 'olive'} style={{ height: 22, fontSize: 11, padding: '0 9px' }}>{tag}</Tag>)}
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>{dish.desc}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--brown-700)', marginTop: 4 }}>{money(dish.price)}</div>
      </div>
      {qty > 0
        ? <QtyStepper value={qty} min={0} size="sm" onChange={(n) => onChange(dish, n)} />
        : <Button variant="accent" size="sm" onClick={() => onAdd(dish)} iconLeft={<span style={{ fontSize: 16, marginRight: -2 }}>＋</span>}>Agregar</Button>}
    </div>
  );
}

function MenuScreen({ table, cart, onAdd, onChange, onBack, onViewComanda }) {
  const [cat, setCat] = useState('regionales');
  const [q, setQ] = useState('');
  const list = MENU.filter(d => d.cat === cat && (q === '' || d.name.toLowerCase().includes(q.toLowerCase())));
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = MENU.reduce((s, d) => s + (cart[d.id] || 0) * d.price, 0);
  return (
    <div style={{ minHeight: '100%' }}>
      <AppHeader title={`Mesa ${String(table.id).padStart(2, '0')}`} subtitle={`${table.salon} · ${table.seats} cubiertos`} onBack={onBack} />
      <div style={{ padding: '12px 18px 0', position: 'sticky', top: 69, background: 'var(--bg-app)', zIndex: 4 }}>
        <Input leadingIcon={<span>🔍</span>} placeholder="Buscar plato…" value={q} onChange={(e) => setQ(e.target.value)} />
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '12px 0 12px' }}>
          <Tabs value={cat} onChange={setCat} items={CATS} />
        </div>
      </div>
      <div style={{ padding: '0 18px', paddingBottom: count ? 96 : 24 }}>
        {list.map(d => <DishRow key={d.id} dish={d} qty={cart[d.id] || 0} onAdd={onAdd} onChange={onChange} />)}
        {list.length === 0 && <div style={{ padding: 30, textAlign: 'center', color: 'var(--text-muted)' }}>Sin resultados</div>}
      </div>
      {count > 0 && (
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 22, padding: '12px 18px', background: 'var(--surface-card)', borderTop: '1px solid var(--divider)', boxShadow: '0 -8px 24px rgba(43,25,15,.08)' }}>
          <Button variant="primary" size="lg" fullWidth onClick={onViewComanda}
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

/* ---------- Comanda detail ---------- */
function ComandaScreen({ table, cart, onChange, onBack, onSend, sent }) {
  const lines = MENU.filter(d => (cart[d.id] || 0) > 0);
  const total = lines.reduce((s, d) => s + cart[d.id] * d.price, 0);
  return (
    <div style={{ minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <AppHeader title={`Comanda · Mesa ${String(table.id).padStart(2, '0')}`} subtitle={table.salon} onBack={onBack}
        right={sent ? <Badge status="nuevo" dot /> : null} />
      <div style={{ flex: 1, padding: '16px 18px', paddingBottom: 120 }}>
        {sent && (
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', background: 'var(--status-listo-bg)', color: 'var(--green-600)', padding: '11px 14px', borderRadius: 'var(--radius-md)', marginBottom: 14, fontWeight: 700, fontSize: 13.5 }}>
            <span style={{ fontSize: 17 }}>✓</span> Comanda enviada a la cocina
          </div>
        )}
        <Card padding="none" elevation="sm">
          {lines.map((d, i) => (
            <div key={d.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px', borderBottom: i < lines.length - 1 ? '1px solid var(--divider)' : 'none' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, color: 'var(--text-strong)', fontSize: 14.5 }}>{d.name}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{money(d.price)} c/u</div>
              </div>
              <QtyStepper value={cart[d.id]} min={0} size="sm" onChange={(n) => onChange(d, n)} />
              <div style={{ width: 74, textAlign: 'right', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--brown-700)' }}>{money(cart[d.id] * d.price)}</div>
            </div>
          ))}
        </Card>
        <div style={{ marginTop: 14 }}>
          <Input label="Nota para la cocina" placeholder="Ej. sin sal, picante aparte…" />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 22, padding: '14px 18px', background: 'var(--surface-card)', borderTop: '1px solid var(--divider)', boxShadow: '0 -8px 24px rgba(43,25,15,.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.04em' }}>Total</span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 30, color: 'var(--red-600)' }}>{money(total)}</span>
        </div>
        {sent
          ? <Button variant="accent" size="lg" fullWidth onClick={onBack}>Cobrar mesa</Button>
          : <Button variant="primary" size="lg" fullWidth onClick={onSend}>Enviar a cocina</Button>}
      </div>
    </div>
  );
}

/* ---------- App shell ---------- */
function App() {
  const [screen, setScreen] = useState('login');
  const [mozo, setMozo] = useState(MOZOS[0]);
  const [tables, setTables] = useState(TABLES);
  const [table, setTable] = useState(null);
  const [cart, setCart] = useState({});
  const [sent, setSent] = useState(false);

  const openTable = (t) => {
    setTable(t); setSent(false);
    if (t.status === 'libre') { setCart({}); setScreen('menu'); }
    else { setCart({ [MENU[1].id]: 2, [MENU[5].id]: 6, [MENU.find(m => m.cat === 'bebidas').id]: 2 }); setSent(true); setScreen('comanda'); }
  };
  const add = (d) => setCart(c => ({ ...c, [d.id]: (c[d.id] || 0) + 1 }));
  const change = (d, n) => setCart(c => { const x = { ...c }; if (n <= 0) delete x[d.id]; else x[d.id] = n; return x; });
  const send = () => { setSent(true); setScreen('mesas'); };

  let view;
  if (screen === 'login') view = <LoginScreen onLogin={(m) => { setMozo(m); setScreen('mesas'); }} />;
  else if (screen === 'mesas') view = <MesasScreen mozo={mozo} tables={tables} onOpenTable={openTable} />;
  else if (screen === 'menu') view = <MenuScreen table={table} cart={cart} onAdd={add} onChange={change} onBack={() => setScreen('mesas')} onViewComanda={() => setScreen('comanda')} />;
  else if (screen === 'comanda') view = <ComandaScreen table={table} cart={cart} onChange={change} onBack={() => setScreen(sent ? 'mesas' : 'menu')} onSend={send} sent={sent} />;

  return <PhoneShell>{view}</PhoneShell>;
}

window.ComandaApp = App;
