export default function Hero() {
  return (
    <header className="hero" id="inicio">
      <div className="hero-overlay" />
      <div
        className="hero-bg"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1920&q=80)`,
        }}
      />

      <div className="hero-content">
        <div className="hero-badge">Ruta Nacional 40 · Argentina</div>

        <h1 className="hero-title">
          <span className="hero-title-line1">Ruta</span>
          <span className="hero-title-line2">40</span>
        </h1>

        <p className="hero-sub">Bar de ruta para motoqueros</p>

        <div className="hero-route">
          <span className="hero-route-sign">RN40</span>
          Km 2.847 · Paraje El Sosneado · Mendoza
        </div>

        <div className="hero-info">
          <span>🕐 Lun–Dom 7:00 a 23:00</span>
          <span className="hero-info-dot">·</span>
          <span>🍺 Abierto 365 días</span>
        </div>

        <div className="hero-cta">
          <a href="#nosotros" className="btn-primary">Conocé el lugar</a>
          <a href="#carta" className="btn-secondary">Ver carta</a>
        </div>
      </div>

      <div className="scroll-down">
        <span>Deslizá</span>
      </div>
    </header>
  )
}
