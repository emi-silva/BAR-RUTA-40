import { useState } from 'react'

export default function Contact() {
  const [enviado, setEnviado] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setEnviado(true)
    setTimeout(() => setEnviado(false), 5000)
  }

  return (
    <section className="contact" id="contacto">
      <div className="contact-inner">
        <div className="contact-info">
          <span className="section-tag">Contacto</span>
          <h2 className="section-title">
            Pasá cuando <span>quieras</span>
          </h2>
          <p className="section-paragraph">
            No necesitás reserva. Acá siempre hay lugar para un motoquero más.
            Pero si querés coordinar una parada de grupo, escribinos y te
            tenemos la mesa lista con la jarra de cerveza fría.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <span className="contact-detail-label">Dirección</span>
              <p>RN40 Sur km 2.847 · Paraje El Sosneado · Mendoza</p>
            </div>
            <div className="contact-detail">
              <span className="contact-detail-label">Teléfono</span>
              <p><a href="tel:+542604553847">+54 9 2604 55-3847</a></p>
            </div>
            <div className="contact-detail">
              <span className="contact-detail-label">Horarios</span>
              <p>Lun a Dom · 7:00 a 23:00</p>
              <p className="contact-detail-sub">Octubre a marzo: abierto 24 h</p>
            </div>
            <div className="contact-detail">
              <span className="contact-detail-label">Waze / Google Maps</span>
              <p>
                <a href="https://waze.com/ul?ll=-34.987,-68.543&navigate=yes" target="_blank" rel="noopener noreferrer">
                  Ruta 40 Bar en Waze
                </a>
              </p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre"
            required
            className="contact-form-input"
          />
          <input
            type="email"
            placeholder="Email"
            required
            className="contact-form-input"
          />
          <textarea
            placeholder="Contanos cuándo llegás, de dónde venís y qué moto tenés..."
            required
            className="contact-form-input contact-form-textarea"
          />
          <button type="submit" className="btn-primary">
            {enviado ? '✓ Mensaje enviado' : 'Enviar mensaje'}
          </button>
        </form>
      </div>
    </section>
  )
}
