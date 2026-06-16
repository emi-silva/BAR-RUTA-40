const imagenes = [
  {
    src: '/images/1.jpg',
    alt: 'Paisaje de la Ruta 40 — atardecer en la estepa patagónica',
  },
  {
    src: '/images/2.jpg',
    alt: 'Quebrada de las Flechas — Ruta Nacional 40, Salta',
  },
  {
    src: '/images/3.jpg',
    alt: 'Cabo Vírgenes — el kilómetro cero de la Ruta 40',
  },
  {
    src: '/images/4.jpg',
    alt: 'Paisaje andino desde la ruta — Cordillera de los Andes',
  },
  {
    src: '/images/5.jpg',
    alt: 'Camino de montaña — la ruta soñada para motoqueros',
  },
]

export default function Gallery() {
  return (
    <section className="gallery" id="galeria">
      <div className="gallery-inner">
        <span className="section-tag">Galería</span>
        <h2 className="section-title">
          La ruta vista desde <span>acá</span>
        </h2>
        <p className="section-paragraph">
          Fotos de la Ruta 40, la cordillera y los paisajes que te esperan
          cuando recorrés Argentina sobre dos ruedas.
        </p>

        <div className="gallery-grid">
          {imagenes.map((img, i) => (
            <a
              className={`gallery-item${i === 1 ? ' gallery-item--featured' : ''}`}
              key={i}
              href={img.src}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
