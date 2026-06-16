# Ruta 40 — Bar de ruta para motoqueros

**Parada obligada en la Ruta Nacional 40 · Km 2.847 · Paraje El Sosneado · Mendoza · Argentina**

Landing page de **Ruta 40**, un bar ficticio pero realista ubicado sobre la Ruta Nacional 40 argentina, pensado para motoqueros que recorren el país de punta a punta. El proyecto fue creado con React y simula un sitio web profesional con información del bar, servicios, carta de comidas, galería de imágenes y formulario de contacto.

---

## Tecnologías utilizadas

| Tecnología | Para qué se usa |
|---|---|
| **React 19** | Biblioteca principal para construir la interfaz de usuario con componentes reutilizables |
| **Vite** | Herramienta de desarrollo que compila el proyecto en milisegundos y lo recarga al instante |
| **CSS vanilla** | Todos los estilos están escritos a mano, sin frameworks tipo Bootstrap o Tailwind. Esto hace que el sitio sea liviano y único |
| **Google Fonts** | Tipografías **Archivo Black** (para títulos bien robustos) e **Inter** (para textos, legible y moderna) |
| **Unsplash** | Las imágenes de la galería y el hero son de fotógrafos reales, libres de uso |

---

## Estructura del proyecto

```
ruta40.bar/
├── public/
│   ├── images/          ← Las imágenes de la galería (tus fotos)
│   └── favicon.svg       ← El icono de la pestaña del navegador
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       — Barra de navegación fija con menú hamburguesa
│   │   ├── Hero.jsx         — Portada principal con foto de fondo
│   │   ├── About.jsx        — Sección "El bar" con la historia
│   │   ├── Atmosphere.jsx   — Servicios: estacionamiento, parrilla, fogón, etc.
│   │   ├── RouteMap.jsx     — Recorrido de la RN40 de punta a punta
│   │   ├── Menu.jsx         — Carta de comidas y bebidas con precios
│   │   ├── Gallery.jsx      — Galería de imágenes
│   │   ├── Contact.jsx      — Formulario de contacto e información
│   │   └── Footer.jsx       — Pie de página con redes sociales
│   ├── App.jsx              — Componente principal que arma la página
│   ├── App.css              — Todos los estilos del sitio
│   ├── index.css            — Estilos globales (colores, tipografías)
│   └── main.jsx             — Punto de entrada, renderiza la app
├── index.html            — Archivo HTML base (con meta tags para redes)
├── package.json          — Dependencias y scripts del proyecto
└── README.md             — Este archivo
```

---

## Secciones del sitio

### Inicio (Hero)
Portada con una foto de una moto en la ruta, el nombre del bar, ubicación y horarios. Tiene dos botones: "Conocé el lugar" y "Ver carta".

### El bar
Historia de **Don Gringo**, un motoquero cordobés que fundó el bar en 1998. Cuenta que hay más de 2.000 banderines de viajeros colgados del techo. Incluye una foto de la Cordillera de los Andes.

### Servicios (Ambiente)
Seis tarjetas con bordes redondeados que se iluminan al pasar el mouse:
- Estacionamiento para motos (con herramientas)
- Parrilla al paso
- Noches de fogón con guitarreada
- Mapa de viajeros con banderines
- Habitaciones con ducha y wifi
- Asistencia mecánica

### La ruta (RN40)
Recorrido de la Ruta Nacional 40 desde Cabo Vírgenes (Santa Cruz, km 0) hasta La Quiaca (Jujuy, km 8.400), con una parada destacada en "Ruta 40" ubicado en Mendoza (km 2.847).

### Carta
Menú dividido en tres categorías: para picar, platos fuertes y bebidas. Todos los precios están en pesos argentinos.

### Galería
Cinco fotos de paisajes argentinos que se ven en un grid que se adapta solo: 4 columnas en compu, 2 en tablet y 1 en celular.

### Contacto
Información de contacto (dirección ficticia, teléfono, horarios, link a Waze) y un formulario para enviar mensajes.

---

## Cómo correr el proyecto en tu máquina

Necesitás tener **Node.js** instalado (versión 18 o superior).

```bash
# 1. Instalá las dependencias
npm install

# 2. Iniciá el servidor de desarrollo
npm run dev
```

Esto abre el sitio en `http://localhost:5173` (o el puerto que indique la terminal). Cualquier cambio que hagas en los archivos se va a ver reflejado al toque.

### Para generar la versión final (producción)

```bash
npm run build
```

Esto crea una carpeta `dist/` con todo listo para subir a un servidor web.

---

## Detalles para hacerlo más real

Aunque el bar es ficticio, el proyecto incluye detalles que lo hacen creíble:
- **Dirección**: Paraje El Sosneado, Mendoza (existe en la vida real sobre la RN40)
- **Fundación**: 1998
- **Fundador**: Don Gringo, un motoquero cordobés
- **Precios**: en pesos argentinos, actualizados
- **Teléfono**: con código de área de Mendoza (2604)
- **Carta**: platos típicos argentinos (choripán, locro, fernet, malbec)
- **Coordenadas**: link a Waze con ubicación ficticia pero plausible
- **Meta tags**: para que se vea bien cuando se comparte en redes sociales

---

## Posibles mejoras futuras

- Agregar un mapa interactivo (Google Maps o Leaflet)
- Hacer el formulario de contacto funcional (con un backend o servicio como Formspree)
- Agregar más secciones como "Reseñas de viajeros" o "Eventos"
- Traducir a inglés para viajeros extranjeros
- Agregar modo oscuro (ya viene de serie 😄)

---

## Licencia

Hecho con ♥ para los que viven sobre dos ruedas en la República Argentina.
