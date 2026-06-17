/* Doña Nilda — Marketing website. IIFE-scoped; exports window.DonaWeb. */
(function () {
  const { useState } = React;
  const DS = window.DoANildaDesignSystem_50153b;
  const { Button, Tag, Card, Badge, Tabs } = DS;

  const NAV = ['Inicio', 'La carta', 'Nosotros', 'Visitá'];

  const HIGHLIGHTS = {
    regionales: [
      { name: 'Chancho a la olla', desc: 'Cocido lento en su jugo, con papas andinas y verdeo.', price: '$14.000', tag: 'Estrella', tone: 'amber', img: '../../assets/dish-chancho.jpg' },
      { name: 'Sopa de maní', desc: 'Espesa, con charqui — la receta de la abuela.', price: '$9.000', tag: 'Casero', tone: 'olive', img: null },
      { name: 'Empanadas salteñas', desc: 'Carne cortada a cuchillo, jugosas. Por unidad.', price: '$2.500', tag: 'Del día', tone: 'red', img: null },
    ],
    parrilla: [
      { name: 'Lomito completo', desc: 'Con huevo, jamón, queso y papas.', price: '$14.000', tag: null, tone: 'amber', img: '../../assets/dish-burger.jpg' },
      { name: 'Milanesa napolitana', desc: 'Bien tapada, con papas fritas.', price: '$13.000', tag: null, tone: 'olive', img: null },
      { name: 'Asado de tira', desc: 'Media porción a la parrilla.', price: '$16.000', tag: 'Fin de semana', tone: 'red', img: null },
    ],
    pizzas: [
      { name: 'Pizza con papas a caballo', desc: 'La especial de la casa, con huevo.', price: '$14.000', tag: 'Estrella', tone: 'amber', img: '../../assets/dish-pizza.jpg' },
      { name: 'Pizza especial', desc: 'Jamón, morrón y huevo.', price: '$13.000', tag: null, tone: 'olive', img: null },
      { name: 'Napolitana', desc: 'Tomate, ajo y orégano.', price: '$12.000', tag: null, tone: 'red', img: null },
    ],
  };

  /* ---- placeholder dish image block (no photo) ---- */
  function DishMedia({ img, name, tone }) {
    if (img) return <div style={{ height: 168, backgroundImage: `url(${img})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />;
    const bg = { amber: 'var(--amber-100)', olive: 'var(--olive-100)', red: 'var(--red-100)' }[tone] || 'var(--cream-200)';
    const fg = { amber: 'var(--amber-700)', olive: 'var(--olive-700)', red: 'var(--red-700)' }[tone] || 'var(--stone-600)';
    return (
      <div style={{ height: 168, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
        <span style={{ fontFamily: 'var(--font-script)', fontWeight: 700, fontSize: 30, color: fg, textAlign: 'center', lineHeight: 1.05 }}>{name}</span>
      </div>
    );
  }

  function DishCard({ d }) {
    return (
      <Card padding="none" elevation="sm" interactive style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <DishMedia img={d.img} name={d.name} tone={d.tone} />
        <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, color: 'var(--text-strong)', flex: 1 }}>{d.name}</span>
            {d.tag && <Tag tone={d.tone} style={{ height: 24, fontSize: 11 }}>{d.tag}</Tag>}
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.5, flex: 1 }}>{d.desc}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--brown-700)', marginTop: 4 }}>{d.price}</div>
        </div>
      </Card>
    );
  }

  function TopNav() {
    return (
      <div style={{ position: 'sticky', top: 0, zIndex: 20, background: 'rgba(248,241,229,.92)', backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--divider)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '12px 28px', display: 'flex', alignItems: 'center', gap: 24 }}>
          <img src="../../assets/logo-dona-nilda.png" alt="Doña Nilda" style={{ height: 38 }} />
          <div style={{ flex: 1, display: 'flex', gap: 26, marginLeft: 12 }}>
            {NAV.map((n, i) => (
              <a key={n} href="#" style={{ textDecoration: 'none', fontWeight: 700, fontSize: 14.5, color: i === 0 ? 'var(--brown-700)' : 'var(--text-muted)' }}>{n}</a>
            ))}
          </div>
          <Button variant="primary" size="sm">Reservar mesa</Button>
        </div>
      </div>
    );
  }

  function Hero() {
    return (
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '56px 28px 40px', display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 48, alignItems: 'center' }}>
        <div>
          <div style={{ fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', fontSize: 12.5, color: 'var(--red-600)', marginBottom: 14 }}>Comedor salteño · desde la olla a tu mesa</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 56, lineHeight: 1.02, color: 'var(--brown-700)', margin: '0 0 18px' }}>Sabores de<br/>nuestra tierra</h1>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--text-body)', maxWidth: 440, margin: '0 0 26px' }}>Cocina casera de Salta entre cerros y quebradas. Chancho a la olla, empanadas, tamales y parrilla, como en casa.</p>
          <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
            <Button variant="accent" size="lg">Ver la carta</Button>
            <Button variant="secondary" size="lg">Cómo llegar</Button>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Tag tone="olive">🕒 Sáb. y dom. · 12 a 17 hs</Tag>
            <Tag tone="brand">📍 Virgen de la Peña</Tag>
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <div style={{ borderRadius: 'var(--radius-2xl)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '6px solid var(--white)', aspectRatio: '1/1', backgroundImage: 'url(../../assets/hero-chancho.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div style={{ position: 'absolute', bottom: -16, left: -16, background: 'var(--white)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-md)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src="../../assets/logo-badge.png" alt="" style={{ width: 48, height: 48, borderRadius: '50%' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-script)', fontWeight: 700, fontSize: 22, color: 'var(--red-500)', lineHeight: 1 }}>¡Riquísimo!</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>plato más pedido</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function HoursStrip() {
    return (
      <div style={{ background: 'var(--olive-700)', color: 'var(--olive-100)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '18px 28px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, flexWrap: 'wrap', textAlign: 'center' }}>
          <span style={{ fontFamily: 'var(--font-script)', fontWeight: 700, fontSize: 26, color: 'var(--amber-300)' }}>Un lugar para disfrutar en familia</span>
          <span style={{ fontSize: 14.5, fontWeight: 600 }}>Sábados y domingos · 12:00 a 17:00 hs · Virgen de la Peña, Salta</span>
        </div>
      </div>
    );
  }

  function Carta() {
    const [cat, setCat] = useState('regionales');
    return (
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '56px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap', marginBottom: 26 }}>
          <div>
            <div style={{ fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', fontSize: 12.5, color: 'var(--red-600)', marginBottom: 8 }}>La carta</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 38, color: 'var(--text-strong)', margin: 0 }}>Lo que sale de la cocina</h2>
          </div>
          <Tabs value={cat} onChange={setCat} items={[
            { value: 'regionales', label: 'Regionales' },
            { value: 'parrilla', label: 'Parrilla' },
            { value: 'pizzas', label: 'Pizzas' },
          ]} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22 }}>
          {HIGHLIGHTS[cat].map(d => <DishCard key={d.name} d={d} />)}
        </div>
      </div>
    );
  }

  function Nosotros() {
    return (
      <div style={{ background: 'var(--cream-200)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '56px 28px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, alignItems: 'center' }}>
          <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', aspectRatio: '4/3', backgroundImage: 'url(../../assets/photo-patio.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
          <div>
            <div style={{ fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', fontSize: 12.5, color: 'var(--red-600)', marginBottom: 10 }}>Nosotros</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 34, color: 'var(--text-strong)', margin: '0 0 16px', lineHeight: 1.1 }}>Comida de campo, mesa de familia</h2>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--text-body)', margin: '0 0 14px' }}>Doña Nilda es un comedor de fin de semana entre los cerros. Cocinamos a leña y a olla, con recetas que pasan de generación en generación.</p>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--text-body)', margin: 0 }}>Vení con la familia y los amigos: mesa larga, jugo natural y el mejor sabor de la zona.</p>
          </div>
        </div>
      </div>
    );
  }

  function Visita() {
    const cards = [
      { t: 'Horario', a: 'Sábados y domingos', b: '12:00 a 17:00 hs', icon: '🕒' },
      { t: 'Dónde', a: 'Virgen de la Peña', b: 'Salta, Argentina', icon: '📍' },
      { t: 'Reservas', a: 'WhatsApp', b: '+54 387 000 0000', icon: '💬' },
    ];
    return (
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '56px 28px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 34, color: 'var(--text-strong)', margin: '0 0 24px', textAlign: 'center' }}>Visitá Doña Nilda</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {cards.map(c => (
            <Card key={c.t} padding="lg" elevation="sm" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 30, marginBottom: 8 }}>{c.icon}</div>
              <div style={{ fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{c.t}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, color: 'var(--text-strong)' }}>{c.a}</div>
              <div style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 2 }}>{c.b}</div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  function Footer() {
    return (
      <div style={{ background: 'var(--brown-800)', color: 'var(--brown-100)' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '40px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <img src="../../assets/logo-badge.png" alt="" style={{ width: 56, height: 56, borderRadius: '50%' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-script)', fontWeight: 700, fontSize: 24, color: 'var(--amber-300)' }}>Entre cerros y quebradas</div>
              <div style={{ fontSize: 13.5, opacity: .85 }}>el mejor sabor te espera</div>
            </div>
          </div>
          <div style={{ fontSize: 13, opacity: .75, textAlign: 'right' }}>Doña Nilda · Comedor · Virgen de la Peña, Salta<br/>Sáb. y dom. de 12 a 17 hs</div>
        </div>
      </div>
    );
  }

  function Site() {
    return (
      <div style={{ background: 'var(--bg-app)', fontFamily: 'var(--font-body)', color: 'var(--text-body)' }}>
        <TopNav />
        <Hero />
        <HoursStrip />
        <Carta />
        <Nosotros />
        <Visita />
        <Footer />
      </div>
    );
  }

  window.DonaWeb = Site;
})();
