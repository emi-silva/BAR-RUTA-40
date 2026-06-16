const servicios = [
  {
    icon: '🏍️',
    titulo: 'Estacionamiento para motos',
    desc: 'Espacio techado con herramientas básicas, compresor y puesto de lavado. Dale cariño a tu máquina antes de seguir.',
  },
  {
    icon: '🍖',
    titulo: 'Parrilla al paso',
    desc: 'Asado criollo, choripán y bondiola con nuestra salsa "Ruta 40" — la que pica como el viento de la estepa patagónica.',
  },
  {
    icon: '🎸',
    titulo: 'Noches de fogón',
    desc: 'Guitarreada hasta que el cuerpo aguante. Si traés un instrumento, el primer trago lo ponemos nosotros.',
  },
  {
    icon: '🗺️',
    titulo: 'Mapa de viajeros',
    desc: 'Dejá tu banderín en nuestro mapamundi. Cada motoquero que pasa deja su marca en la madera. Ya somos más de 2.000.',
  },
  {
    icon: '🛌',
    titulo: 'Habitaciones para seguir',
    desc: 'Dormimos tranqui con ducha caliente, wifi y despertador a las 7 de la mañana. Suficiente para arrancar temprano.',
  },
  {
    icon: '🔧',
    titulo: 'Asistencia mecánica',
    desc: '"Lito" atiende el taller. Si algo falla entre San Rafael y Bariloche, acá te ponemos de nuevo en la ruta.',
  },
]

export default function Atmosphere() {
  return (
    <section className="atmosphere" id="ambiente">
      <div className="atmosphere-inner">
        <span className="section-tag">Servicios</span>
        <h2 className="section-title">
          Todo lo que necesitás en <span>la ruta</span>
        </h2>
        <p className="section-paragraph">
          No es solo un bar. Es un punto de reabastecimiento, un taller
          improvisado, un fogón donde se cruzan historias de la Patagonia al
          altiplano. Pensamos cada detalle para el viajero sobre dos ruedas.
        </p>

        <div className="features-grid">
          {servicios.map((s, i) => (
            <article className="feature-card" key={i}>
              <div className="feature-icon">{s.icon}</div>
              <h3>{s.titulo}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
