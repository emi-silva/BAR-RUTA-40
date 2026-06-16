export default function About() {
  return (
    <section className="about" id="nosotros">
      <div className="about-inner">
        <div className="about-text">
          <span className="section-tag">Desde 1998</span>
          <h2 className="section-title">
            El punto de <span>encuentro</span> de la ruta
          </h2>

          <p className="section-paragraph">
            Enclavado en un recodo perdido de la Ruta Nacional 40, en el paraje
            mendocino de <strong>El Sosneado</strong>, este bar nació del rugir
            de los motores y el polvo del camino. Allá por 1998,{' '}
            <strong>Don Gringo</strong> —un motoquero cordobés que llevaba más
            de 20 años recorriendo el país— decidió ponerle freno a la
            interminable ruta y abrir un refugio para viajeros.
          </p>

          <p className="section-paragraph">
            Acá las tablas de madera guardan historias de travesías de Ushuaia a
            La Quiaca, las paredes están tapizadas de banderas de todo el mundo,
            y el aroma a asado y nafta se mezcla en el aire como un viejo abrazo
            de camino. Cada motoquero que llega firma el libro de visitas y
            cuelga su banderín en el techo. Hoy hay más de 2.000.
          </p>

          <p className="section-paragraph section-paragraph--emphasis">
            "La ruta no termina nunca. Solo hacés una pausa para cargar nafta,
            comer un buen choripán y escuchar la historia del que viene de
            frente."
            <br />
            <span className="section-paragraph-author">— Don Gringo, fundador</span>
          </p>

          <a href="#ruta" className="btn-primary">Conocé la travesía</a>
        </div>

        <div className="about-image-wrapper">
          <div className="about-image-decoration">RN40</div>
          <img
            className="about-image"
            src="/images/about.jpg"
            alt="Vista panorámica de la Cordillera de los Andes desde la Ruta 40"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
