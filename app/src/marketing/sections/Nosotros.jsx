export function Nosotros() {
  return (
    <div id="nosotros" style={{ background: 'var(--cream-200)' }}>
      <div className="dn-container dn-grid-2" style={{ padding: '56px 28px' }}>
        <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', aspectRatio: '4/3', backgroundImage: 'url(/assets/photo-patio.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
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
