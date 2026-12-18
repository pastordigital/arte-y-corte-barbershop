// Contenido editable del sitio de Braga Barbershop (Natá, Coclé, Panamá).
// Teléfono, horario, cortes, servicios y fotos viven aquí: se cambian sin tocar el diseño.

export const BRAND = {
  name: 'Braga Barbershop',
  short: 'Braga',
  tagline: 'Barbería · Natá, Coclé',
  // Si se vacía, el botón de Instagram no aparece.
  instagram: 'https://www.instagram.com/bragabarbers/',
  instagramHandle: '@bragabarbers',
  // WhatsApp de citas (número publicado en Google Maps). Si se vacía, los botones llaman al teléfono.
  whatsapp: '50768065156',
  phone: '6806-5156',
  tel: '+50768065156',
  maps: 'https://maps.google.com/?cid=4920088456660944412',
  embed: 'https://maps.google.com/maps?q=8.341916,-80.5255323&z=16&output=embed',
  address: 'Manzana 020401, Natá',
  area: 'Natá de los Caballeros · Coclé'
};

// Enlace para escribir o llamar: WhatsApp si existe, si no el teléfono.
export const contactLink = text =>
  BRAND.whatsapp ? `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}` : `tel:${BRAND.tel}`;

// Horario de muestra (Google Maps dice "abierto 24 horas", por confirmar con el cliente).
// Día: 0 = domingo … 6 = sábado. [apertura, cierre] en horas.
export const SCHEDULE = {
  0: [9, 15],
  1: [9, 20],
  2: [9, 20],
  3: [9, 20],
  4: [9, 20],
  5: [9, 20],
  6: [8, 20]
};
export const HOURS = [
  ['Lunes a viernes', '9:00 a.m. – 8:00 p.m.'],
  ['Sábado', '8:00 a.m. – 8:00 p.m.'],
  ['Domingo', '9:00 a.m. – 3:00 p.m.']
];

// Fotos de muestra (Unsplash). Reemplazar por fotos reales de la barbería y de sus cortes.
const PHOTOS = {
  hero: 'photo-1622296089863-eb7fc530daa8',
  shop: 'photo-1585747860715-2ba37e788b70',
  tools: 'photo-1621605815971-fbc98d665033',
  design: 'photo-1599351431202-1e0f0137899a',
  top: 'photo-1622286342621-4bd786c2447c',
  clipper: 'photo-1605497788044-5a32c7078486',
  chair: 'photo-1512690459411-b9245aed614b',
  curly: 'photo-1567894340315-735d7c361db0',
  beardTrim: 'photo-1534297635766-a262cdcb8ee4',
  cutting: 'photo-1593702288056-7927b442d0fa',
  beardBw: 'photo-1532710093739-9470acff878f',
  razor: 'photo-1517832606299-7ae9b720a186',
  beardScissor: 'photo-1599011176306-4a96f1516d4d',
  towel: 'photo-1596728325488-58c87691e9af',
  classic: 'photo-1635273051937-a0ddef9573b6',
  kid: 'photo-1521490683712-35a1cb235d1c',
  fadeBack: 'photo-1493256338651-d82f7acb2b38',
  pole: 'photo-1519500528352-2d1460418d41',
  portrait: 'photo-1618049049816-43a00d5b0c3d',
  combs: 'photo-1587909209111-5097ee578ec3',
  redChair: 'photo-1592647420148-bfcc177e2117',
  shave: 'photo-1503951914875-452162b0f3f1'
};

// URL de Unsplash al ancho justo (formato automático: AVIF/WebP según el navegador).
export const img = (key, w = 800, q = 66) =>
  `https://images.unsplash.com/${PHOTOS[key] || key}?auto=format&fit=crop&w=${w}&q=${q}`;
export const srcSet = (key, widths, q) => widths.map(w => `${img(key, w, q)} ${w}w`).join(', ');

export const NAV_ITEMS = [
  {
    label: 'Cortes',
    description: 'Fades, taper, clásicos y diseños.',
    links: [
      { label: 'Elige tu corte', href: '#cortes' },
      { label: 'La pizarra', href: '#servicios' }
    ]
  },
  {
    label: 'La barbería',
    description: 'El ritual Braga y nuestros trabajos.',
    links: [
      { label: 'El ritual', href: '#ritual' },
      { label: 'Trabajos', href: '#trabajos' },
      { label: 'Datos de barbería', href: '#datos' }
    ]
  },
  {
    label: 'Visítanos',
    description: 'Natá de los Caballeros, Coclé.',
    links: [
      { label: 'Reservar turno', href: '#reservar' },
      { label: 'Cómo llegar', href: '#visitanos' }
    ]
  }
];

export const MARQUEE = 'Fade ✦ Barba ✦ Navaja ✦ Diseños ✦ Taper ✦ Toalla caliente ✦ Natá ✦ ';

// Catálogo de cortes (sección con scroll horizontal).
export const CUTS = [
  { name: 'Low fade', tag: 'El más pedido', text: 'Degradado bajo, limpio y discreto. Para la oficina, la iglesia o el fin de semana.', photo: 'fadeBack' },
  { name: 'Mid fade', tag: 'Equilibrio', text: 'Degradado a media altura con la parte de arriba a tu gusto: peinado, texturizado o en cresta.', photo: 'clipper' },
  { name: 'Taper', tag: 'Discreto', text: 'Solo patillas y nuca en degradado. Se ve ordenado y crece bonito.', photo: 'top' },
  { name: 'Crop texturizado', tag: 'Tendencia', text: 'Flequillo corto con textura y laterales en fade. Fácil de peinar en la mañana.', photo: 'portrait' },
  { name: 'Diseños y rayas', tag: 'Detalle a navaja', text: 'Líneas, figuras y diseños a mano alzada. Cuéntanos la idea o trae la foto.', photo: 'design' },
  { name: 'Clásico a tijera', tag: 'Caballero', text: 'Corte de caballero tradicional, a tijera y peine, con acabado natural.', photo: 'classic' },
  { name: 'Rizos', tag: 'Textura', text: 'Cortes pensados para pelo rizado: forma, volumen y laterales limpios.', photo: 'curly' },
  { name: 'Corte de niño', tag: 'Pequeños caballeros', text: 'Paciencia y buen pulso para los más pequeños de la casa.', photo: 'kid' }
];

// "La pizarra": servicios con duración aproximada. Precios por confirmar con la barbería.
export const BOARD = [
  {
    group: 'Cabello',
    items: [
      { name: 'Corte de caballero', note: 'Fade, taper o clásico', time: '40 min' },
      { name: 'Corte + lavado', note: 'Con masaje capilar', time: '50 min' },
      { name: 'Corte de niño', note: 'Hasta 12 años', time: '30 min' },
      { name: 'Diseño o rayas', note: 'Agregado al corte', time: '+15 min' },
      { name: 'Cerquillo', note: 'Retoque de contorno entre cortes', time: '15 min' }
    ]
  },
  {
    group: 'Barba',
    items: [
      { name: 'Perfilado de barba', note: 'Contornos a navaja', time: '20 min' },
      { name: 'Barba con toalla caliente', note: 'Vapor, navaja y bálsamo', time: '30 min' },
      { name: 'Afeitado clásico', note: 'Al ras, con navaja', time: '30 min' },
      { name: 'Cejas', note: 'Limpieza a navaja', time: '10 min' }
    ]
  },
  {
    group: 'Combos',
    items: [
      { name: 'Corte + barba', note: 'El combo completo', time: '60 min', star: true },
      { name: 'Padre e hijo', note: 'Dos cortes, un mismo turno', time: '70 min' },
      { name: 'Novio o graduación', note: 'Corte, barba y acabado para el día', time: '75 min' }
    ]
  }
];

export const SERVICE_OPTIONS = [
  ...CUTS.map(c => c.name),
  ...BOARD.flatMap(g => g.items.map(i => i.name))
].filter((v, i, a) => a.indexOf(v) === i);

// El ritual Braga, paso a paso.
export const RITUAL = [
  { n: '01', title: 'La consulta', text: 'Nos cuentas qué quieres, miramos tu tipo de pelo y la forma de tu cara. Si traes foto, mejor.', photo: 'cutting' },
  { n: '02', title: 'El corte', text: 'Máquina, tijera y paciencia. El degradado se trabaja por capas hasta que no se vea ni un escalón.', photo: 'clipper' },
  { n: '03', title: 'La navaja', text: 'Contornos, patillas y barba perfilados a navaja. Ahí está la diferencia entre un corte y un corte Braga.', photo: 'razor' },
  { n: '04', title: 'Toalla caliente', text: 'Vapor, bálsamo y el acabado final. Te levantas del sillón listo para la foto.', photo: 'towel' }
];

export const GALLERY = [
  { image: img('design', 760), label: 'Diseños', link: '#cortes' },
  { image: img('beardTrim', 760), label: 'Barba', link: '#servicios' },
  { image: img('fadeBack', 760), label: 'Fade', link: '#cortes' },
  { image: img('shave', 760), label: 'Navaja', link: '#ritual' },
  { image: img('curly', 760), label: 'Rizos', link: '#cortes' }
];

export const DATOS = [
  { value: 1522, label: 'Año en que se fundó Natá de los Caballeros, uno de los pueblos más antiguos del Pacífico americano.', plain: true },
  { value: 3, suffix: ' sem.', label: 'Lo que dura un fade bien definido. Después de eso, toca volver al sillón.' },
  { value: 1, suffix: ' cm', label: 'Más o menos lo que crece tu pelo en un mes. Por eso el degradado se pierde rápido.' },
  { value: 1540, label: 'Año en que Londres unió en un solo gremio a barberos y cirujanos. De ahí viene el poste rojo y blanco.', plain: true }
];

export const WHY = [
  { icon: 'razor', title: 'Navaja de verdad', text: 'Contornos y barbas a navaja, con hoja nueva para cada cliente.' },
  { icon: 'shield', title: 'Todo desinfectado', text: 'Máquinas, peines y capas limpios entre cada turno.' },
  { icon: 'clock', title: 'Tu turno se respeta', text: 'Reserva por WhatsApp y llegas directo al sillón.' },
  { icon: 'pin', title: 'Aquí en Natá', text: 'No tienes que ir a Penonomé ni a Aguadulce para un buen fade.' }
];
