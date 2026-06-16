export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <span className="footer-logo-r">R</span>
        <span className="footer-logo-40">40</span>
      </div>
      <p className="footer-route">
        <span>RN40</span> · Km 2.847 · Paraje El Sosneado · Mendoza · Argentina
      </p>

      <div className="footer-social">
        <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
        <a href="#" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>

      <div className="footer-badges">
        <span className="footer-badge">Ruta Nacional 40</span>
        <span className="footer-badge">Abierto todo el año</span>
        <span className="footer-badge">Desde 1998</span>
      </div>

      <p className="footer-copy">
        Hecho con <span className="footer-heart">♥</span> para los que viven
        sobre dos ruedas en la República Argentina
      </p>
    </footer>
  )
}
