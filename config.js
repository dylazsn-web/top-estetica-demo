/* ==========================================================================
   CONFIG DEL TALLER: es lo único que se cambia por cliente.
   Todo lo que dice EJEMPLO o [completar] se reemplaza con los datos reales
   antes de mostrarle la página al dueño. Ver LEEME.md.
   ========================================================================== */
window.TALLER = {
  // true muestra la franja «Demo con datos de ejemplo» y las marcas [completar].
  // Ponlo en false cuando ya cargaste los datos reales del taller.
  modoEjemplo: false,

  nombre: 'Top',
  bajada: 'Estética Automotriz',
  ciudad: 'Concepción',
  direccion: 'Ricardo Claro 1065',
  whatsapp: '56942541054',
  instagram: 'https://www.instagram.com/topesteticaautomotriz/',
  google: '',                     // URL de la ficha o de las reseñas en Google. Vacío oculta el enlace

  // Título grande del inicio. Usa \n para cortar la línea donde quieras.
  titulo: 'Pintura,\npulido y\ncerámico',
  subtitulo: 'Desabolladura, pintura, pulido y protección cerámica o PPF en Ricardo Claro 1065. Eliges el servicio, ves el precio desde y reservas por WhatsApp.',

  // Color de acento de la marca del taller (puntos, aguja, detalles). Uno oscuro o saturado se ve mejor sobre el gris claro.
  colores: { acento: '#d9621a' },

  // Precios «desde» en CLP para un sedán. EJEMPLO: no son precios de ningún taller.
  // usaTamano: el tamaño del vehículo cambia el precio. usaPintura: el estado de la pintura cambia el precio.
  // destacado: aparece en el inicio y en el tacómetro. unidad: texto opcional después del precio.
  servicios: [
    { id: 'pintura',    nombre: 'Desabolladura y pintura', corto: 'Desabolladura', incluye: 'Reparación y pintura igualada',           para: 'Para choques leves, rayones y abollones.',   precio: 80000,  usaTamano: false, usaPintura: false, destacado: true, unidad: 'por pieza' },
    { id: 'detailing',  nombre: 'Pulido',                 corto: 'Pulido',         incluye: 'Lavado, descontaminado y pulido',         para: 'Para pintura opaca o con rayas finas.',      precio: 90000,  usaTamano: true,  usaPintura: true,  destacado: true },
    { id: 'ceramico',   nombre: 'Sellado cerámico',       corto: 'Cerámico',       incluye: 'Tratamiento cerámico que protege y repele el agua', para: 'Para que el brillo dure.',         precio: 200000, usaTamano: true,  usaPintura: true,  destacado: true },
    { id: 'ppf',        nombre: 'PPF, film de protección', corto: 'PPF',           incluye: 'Film transparente en el frente',          para: 'Para las piedras de la carretera.',          precio: 400000, usaTamano: true,  usaPintura: false, destacado: true },
    { id: 'lavado',     nombre: 'Lavado detallado',       corto: 'Lavado',         incluye: 'Lavado exterior e interior a mano',       para: 'Para dejar el auto limpio por dentro y por fuera.', precio: 30000, usaTamano: true, usaPintura: false, destacado: false },
  ],

  // El tamaño multiplica los servicios con usaTamano. EJEMPLO.
  tamanos: [
    { id: 'city',      nombre: 'City car',  mult: 0.9 },
    { id: 'sedan',     nombre: 'Sedán',     mult: 1 },
    { id: 'suv',       nombre: 'SUV',       mult: 1.2 },
    { id: 'camioneta', nombre: 'Camioneta', mult: 1.35 },
  ],

  // El estado de la pintura multiplica los servicios con usaPintura. EJEMPLO.
  pinturas: [
    { id: 'cuidada',  nombre: 'Bien cuidada',       linea: 'Sin rayas a la vista',         msg: 'bien cuidada',       mult: 1 },
    { id: 'finas',    nombre: 'Con rayas finas',    linea: 'Se ven al sol, no se sienten', msg: 'con rayas finas',    mult: 1.1 },
    { id: 'marcadas', nombre: 'Con rayas marcadas', linea: 'Se sienten al pasar la uña',   msg: 'con rayas marcadas', mult: 1.25 },
  ],

  // Horario real del taller en hora de Chile. EJEMPLO. Día sin tramos = cerrado.
  // Cada tramo es ['HH:MM', 'HH:MM']. Se puede poner más de uno (ej. corte para almorzar).
  horario: {
    zona: 'America/Santiago',
    dias: {
      lun: [['09:30', '19:00']],
      mar: [['09:30', '19:00']],
      mie: [['09:30', '19:00']],
      jue: [['09:30', '19:00']],
      vie: [['09:30', '19:00']],
      sab: [['10:00', '17:00']],
      dom: [],
    },
    feriados: ['2026-12-25', '2027-01-01', '2027-04-02', '2027-04-03', '2027-05-01', '2027-05-21'],
  },

  // Cotizador: cuántos días se ofrecen y los bloques para elegir. EJEMPLO.
  agenda: {
    diasAMostrar: 6,
    bloques: [
      { id: 'manana', nombre: 'Mañana', rango: '9:30 a 13:00' },
      { id: 'tarde',  nombre: 'Tarde',  rango: '14:30 a 19:00' },
    ],
  },
  redondeo: 1000, // el total se redondea a miles

  // Fotos del Instagram del taller (rutas dentro de fotos/ o URLs). Lista vacía o rutas vacías muestran los espacios marcados.
  // Recomendado: 6 fotos de unos 960 px de ancho, JPG o WebP de menos de 200 KB cada una.
  // La galería las muestra en 4:5 (el formato de Instagram) sin estirarlas; al tocarlas se ven completas.
  // pos (opcional): qué parte de la foto queda a la vista si hay que recortarla, ej. pos: '50% 30%' (horizontal y vertical).
  fotos: [
    { src: 'fotos/audi.jpg',    texto: 'Audi A3 en el estudio, con luces LED' },
    { src: 'fotos/volvo.jpg',   texto: 'Volvo eléctrico en el estudio' },
    { src: 'fotos/ferrari.jpg', texto: 'Ferrari con la pintura pulida' },
    { src: 'fotos/gtr.jpg',     texto: 'Nissan GT-R blanco', pos: '50% 40%' },
    { src: 'fotos/mazda.jpg',   texto: 'Mazda CX-30 con brillo profundo' },
    { src: 'fotos/taos.jpg',    texto: 'Volkswagen Taos blanco' },
  ],

  // Reseñas REALES de Google del taller, copiadas tal cual. Nunca inventarlas.
  // estrellas (opcional): las que puso esa persona en Google, de 1 a 5. Vacío no muestra estrellas.
  // Mientras estén vacías se muestran como espacios por completar.
  resenas: {
    nota: '5,0',
    total: '33',
    lista: [
      { autor: 'Iván Enrique Sánchez Espinaza', texto: 'Excelente servicio, muy profesional y completo. Destaco la buena atención y la comunicación certera, la disposición y el compromiso durante todo el proceso. Hace más de 6 años que todos los trabajos los hago con ellos. 100% recomendable.', cuando: 'hace 2 meses', estrellas: '' },
      { autor: 'Andrea Maureira', texto: 'Buena Atención rápido eficiente y con buen resultado terminaciones excelente ni se noto la reparación.', cuando: 'hace una semana', estrellas: '' },
      { autor: 'Sergio Navarrete', texto: 'Excelente trabajo, de gran calidad. Una atención excepcional. Mi Audi A3 quedó, un 10 de 10. Lo mejor, atendido por su dueño, Matías.', cuando: 'hace una semana', estrellas: '' },
    ],
  },
};
