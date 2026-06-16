const paradas = [
  { nro: '01', nombre: 'Cabo Vírgenes', ubicacion: 'Santa Cruz', km: 'km 0' },
  { nro: '02', nombre: 'El Calafate', ubicacion: 'Santa Cruz', km: 'km 320' },
  { nro: '03', nombre: 'Bariloche', ubicacion: 'Río Negro', km: 'km 1.890' },
  { nro: '⭐', nombre: 'Ruta 40', ubicacion: 'Mendoza', km: 'km 2.847', active: true },
  { nro: '04', nombre: 'San Juan', ubicacion: 'San Juan', km: 'km 3.200' },
  { nro: '05', nombre: 'Salta', ubicacion: 'Salta', km: 'km 5.600' },
  { nro: '06', nombre: 'La Quiaca', ubicacion: 'Jujuy', km: 'km 8.400' },
]

export default function RouteMap() {
  return (
    <section className="route" id="ruta">
      <div className="route-inner">
        <span className="section-tag">RN40 · 8.400 km</span>
        <h2 className="section-title">
          De Ushuaia a La Quiaca sobre <span>dos ruedas</span>
        </h2>
        <p className="section-paragraph">
          La ruta madre de Argentina cruza 11 provincias, 27 pasos de montaña
          y mil historias. Recorre la Patagonia, la Cordillera de los Andes, la
          Puna y el altiplano. Nosotros estamos justo en el medio, esperando
          que frenés un rato.
        </p>

        <div className="route-stops">
          {paradas.map((p, i) => (
            <div className={`route-stop${p.active ? ' active' : ''}`} key={i}>
              <div className="route-stop-number">{p.nro}</div>
              <div className="route-stop-name">{p.nombre}</div>
              <div className="route-stop-ubicacion">{p.ubicacion}</div>
              <div className="route-stop-km">{p.km}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
