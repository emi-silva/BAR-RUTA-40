const categorias = [
  {
    titulo: 'Para picar',
    items: [
      { nombre: 'Choripán "Ruta 40"', desc: 'Chorizo artesanal, chimichurri, salsa criolla', precio: '$5.400' },
      { nombre: 'Provoleta a la parrilla', desc: 'Queso provolone con orégano y aceite de oliva', precio: '$6.240' },
      { nombre: 'Empanadas de la casa (x3)', desc: 'Carne picante / Jamón y queso / Pollo', precio: '$4.560' },
      { nombre: 'Papas fritas con cheddar y panceta', desc: 'Para compartir entre dos motores', precio: '$5.880' },
    ],
  },
  {
    titulo: 'Platos fuertes',
    items: [
      { nombre: 'Bife de chorizo con guarnición', desc: '300 g de carne argentina con papas o ensalada', precio: '$11.400' },
      { nombre: 'Parrillada para motoquero', desc: 'Costillas, chorizo, morcilla, pollo, provoleta', precio: '$16.800' },
      { nombre: 'Lomo a la llamita', desc: 'Lomo de res con salsa de llama (viene de la puna jujeña)', precio: '$12.960' },
      { nombre: 'Locro de la abuela', desc: 'Vigilia de garbanzos, maíz, zapallo y carne', precio: '$9.000' },
    ],
  },
  {
    titulo: 'Bebidas',
    items: [
      { nombre: 'Cerveza tirada Rubia / Negra', desc: 'Pinta artesanal de la zona', precio: '$4.200' },
      { nombre: 'Fernet con coca', desc: 'El clásico cordobés que cruza la 40', precio: '$5.040' },
      { nombre: 'Vino tinto de bodega local', desc: 'Malbec / Bonarda (copa)', precio: '$4.560' },
      { nombre: 'Gaseosa / Agua', desc: 'Para los que siguen manejando', precio: '$2.400' },
    ],
  },
]

export default function Menu() {
  return (
    <section className="menu" id="carta">
      <div className="menu-inner">
        <span className="section-tag">Para el camino</span>
        <h2 className="section-title">
          Comida de ruta que <span>llena</span> el alma
        </h2>
        <p className="section-paragraph">
          Nada de platos complicados. Comida de la que te da fuerzas para seguir
          manejando los próximos 500 km. Todo hecho a la parrilla, como tiene
          que ser.
        </p>

        <div className="menu-grid">
          {categorias.map((cat, i) => (
            <div className="menu-category" key={i}>
              <h3>{cat.titulo}</h3>
              {cat.items.map((item, j) => (
                <div className="menu-item" key={j}>
                  <div>
                    <span className="menu-item-name">{item.nombre}</span>
                    <span className="menu-item-desc">{item.desc}</span>
                  </div>
                  <span className="menu-item-price">{item.precio}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
