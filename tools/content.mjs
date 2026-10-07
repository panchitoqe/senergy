/**
 * Contenido del sitio Senergy — Servicios en Energía S.A.C.
 * Editar este archivo y ejecutar `node tools/build.mjs` para regenerar las páginas.
 */

export const site = {
  name: 'Senergy',
  legalName: 'SENERGY SERVICIOS EN ENERGÍA S.A.C.',
  tagline: 'Servicios en Energía',
  description:
    'Soluciones integrales en energía: gestión energética, pruebas eléctricas, mantenimiento de subestaciones, celdas de media tensión y cumplimiento OSINERGMIN para Usuarios Libres en Perú.',
  phone: '+51 915-213-302',
  phoneHref: '+51915213302',
  landline: '(01) 288-0093',
  email: 'ventas@senergyperu.com',
  email2: 'jhuayta@senergyperu.com',
  whatsapp:
    'https://wa.me/51915213302?text=Quisiera%20informaci%C3%B3n%20sobre%20los%20servicios%20de%20Senergy',
  address: {
    street: 'Sector 2, Gr 18, MZ L, Lt 9 — Villa El Salvador',
    city: 'Lima',
    region: 'Lima',
    country: 'Perú',
    countryCode: 'PE',
    postal: '15823',
  },
  social: {
    facebook: 'https://www.facebook.com/usu.ario/',
    youtube: 'https://www.youtube.com/watch?v=WW4ByVIhsUQ',
  },
  hours: 'Lun – Vie · 8:00 a. m. – 6:00 p. m.',
  founded: '2016',
  domain: 'https://www.senergyperu.com/',
};

/* ------------------------------------------------------------------ */
/* Iconos SVG en línea (sin librerías externas de iconos)              */
/* ------------------------------------------------------------------ */
export const icons = {
  bolt: 'M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2z',
  shield: 'M12 2 4 5.5v6c0 5 3.4 9.3 8 10.5 4.6-1.2 8-5.5 8-10.5v-6L12 2z',
  grid: 'M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z',
  wrench:
    'M21 6.5a5.5 5.5 0 0 1-7.6 5L8 16.9a2.5 2.5 0 1 1-3.5-3.5l5.4-5.4A5.5 5.5 0 0 1 17.5 3l-3 3 2.5 2.5 3-3c.3.6.5 1.3.5 2z',
  meter:
    'M12 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7V3zm0 4a5 5 0 1 0 5 5h-2a3 3 0 1 1-3-3V7zm-1 3 4 4-1.4 1.4-4-4L11 10z',
  scale:
    'M12 2v20M5 6h14M7 6l-3 7h6L7 6zm10 0-3 7h6l-3-7zM4 22h16',
  chat: 'M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4V6a2 2 0 0 1 2-2z',
  tower:
    'M12 2 6 22M12 2l6 20M4 9h16M6 15h12M9 21h6M12 2v19',
  plug:
    'M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8zm6 9v5',
  panel:
    'M3 4h18v16H3V4zm3 3h5v5H6V7zm8 0h4M14 10h4M6 15h5v2H6v-2zm8 0h4M14 17h4',
  battery:
    'M3 8h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H3V8zm18 2v4h1v-4h-1zM6 11v2M9 11v2',
  certificate:
    'M12 2 4 5v6c0 4.4 3.2 8.4 8 9.6 4.8-1.2 8-5.2 8-9.6V5l-8-3zm-1 6h2v6h-2V8zm0 8h2v2h-2v-2z',
  chart:
    'M4 20V10M10 20V4M16 20v-7M22 20H2',
  users:
    'M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm8 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3.3 2.7-6 6-6s6 2.7 6 6H2zm12 0c0-2.2-.8-4.2-2-5.6 2.9.4 5.2 2.7 5.2 5.6H14z',
  clock: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 10V6h-2v7l5 3 1-1.7-4-2.3z',
  check: 'M20 6 9 17l-5-5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  sun: 'M12 7a5 5 0 1 0 5 5 5 5 0 0 0-5-5zm0-5v2M12 19v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
  mail: 'M3 5h18v14H3V5zm0 1 9 7 9-7',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z',
  phone: 'M6.6 2h3l1.5 4-2 1.4a13 13 0 0 0 6.5 6.5l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A18 18 0 0 1 4.6 4.2 2 2 0 0 1 6.6 2z',
  whatsapp:
    'M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.3 14c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6a11 11 0 0 1-4.2-4c-.3-.6-.7-1.4-.7-2.2 0-.8.4-1.6.7-1.9.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2 0 .4-.1.6l-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.2.1.4 0 .5-.1l.8-1c.2-.2.3-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.6-.1 1.2z',
  factory:
    'M2 21V9l6 4V9l6 4V4h4a2 2 0 0 1 2 2v15H2zM6 17h2M11 17h2M16 17h2',
  leaf: 'M20 4C10 4 4 9 4 17v3h3c8 0 13-6 13-16zM4 20c4-6 8-9 12-11',
  building:
    'M4 21V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15M14 10h4a2 2 0 0 1 2 2v9M2 21h20M8 8h2M8 12h2M8 16h2M17 14h1M17 18h1',
};

/* ------------------------------------------------------------------ */
/* Productos                                                           */
/* ------------------------------------------------------------------ */
export const products = [
  {
    slug: 'celdas-unisec',
    title: 'Celdas UniSec ABB',
    tagline: 'Celdas de media tensión encapsuladas y compactas',
    icon: 'bolt',
    metaDescription:
      'Celdas UniSec ABB hasta 24 kV: distribución primaria compacta, segura y libre de SF6. Suministro, instalación y puesta en servicio por Senergy en Perú.',
    lead:
      'Somos canal de ventas autorizado de las celdas UniSec de ABB, la solución de distribución primaria compacta y libre de SF6 para subestaciones de 24 kV. Un diseño pensado para maximizar la seguridad del personal y minimizar el espacio ocupado.',
    image: 'img/productos/celdas-unisec.svg',
    highlights: [
      {
        icon: 'shield',
        title: 'Seguridad probada',
        text: 'Arco interno contenido y compartimentos cerrados que protegen al operario durante la maniobra.',
      },
      {
        icon: 'grid',
        title: 'Diseño compacto',
        text: 'Anchura reducida por celda, ideal para subestaciones urbanas y salas técnicas con espacio limitado.',
      },
      {
        icon: 'leaf',
        title: 'Libre de SF6',
        text: 'Aislamiento sin gases de efecto invernadero, alineado con los objetivos de sostenibilidad del sector.',
      },
      {
        icon: 'wrench',
        title: 'Mantenimiento simple',
        text: 'Acceso frontal y componentes modulares que reducen los tiempos de intervención y paradas.',
      },
    ],
    sections: [
      {
        title: 'Una celda pensada para distribución primaria',
        paragraphs: [
          'UniSec es la familia de celdas de media tensión de ABB para aplicaciones de distribución secundaria e industrial. Cada celda integra el interruptor de vacío, el seccionador, los transformadores de medida y los sistemas de protección en un módulo estanco, lo que reduce drásticamente los riesgos asociados a arcos eléctricos.',
          'En Senergy nos encargamos del ciclo completo: selección del esquema unifilar, suministro, montaje, conexionado, pruebas de puesta en servicio y capacitación al personal de operación de la planta.',
        ],
        list: [
          'Tensiones nominales hasta 24 kV y corrientes hasta 1250 A.',
          'Interruptor de vacío de alta durabilidad con hasta 30 000 operaciones.',
          'Esquemas de alimentación, acoplador, transformador y salida de línea.',
          'Compatibilidad con relés de protección ABB de la serie REF.',
          'Interbloqueos mecánicos y eléctricos que impiden operaciones erróneas.',
        ],
      },
      {
        title: 'Aplicaciones frecuentes',
        paragraphs: [
          'Es la elección habitual en subestaciones de clientes industriales, centros comerciales, hospitales, centros de datos, plantas de agroindustria y proyectos de generación distribuida donde la continuidad del suministro es crítica.',
        ],
        list: [
          'Subestaciones de transformación 22.9/0.4 kV y 22.9/2.4 kV.',
          'Salas de celdas en industria con alto nivel de exigencia de seguridad.',
          'Proyectos de repotenciación donde el espacio disponible es limitado.',
          'Instalaciones con requisitos ambientales de operación libre de SF6.',
        ],
      },
    ],
    specs: [
      ['Tensión nominal', '12 kV / 17.5 kV / 24 kV'],
      ['Corriente nominal', '630 A – 1250 A'],
      ['Corriente de cortocircuito', '20 kA / 25 kA – 3 s'],
      ['Aislamiento', 'Sin SF6 (aire + sólido)'],
      ['Grado de protección', 'IP4X / IP5X según configuración'],
      ['Fabricante', 'ABB'],
      ['Norma aplicable', 'IEC 62271-200'],
    ],
    faqs: [
      {
        q: '¿Cuál es la vida útil de una celda UniSec?',
        a: 'Las celdas UniSec están diseñadas para más de 30 años de vida útil en condiciones normales de operación, con el mantenimiento preventivo recomendado por el fabricante.',
      },
      {
        q: '¿Senergy realiza la instalación y puesta en servicio?',
        a: 'Sí. Nuestro equipo ejecuta el montaje, el conexionado, las pruebas dieléctricas y funcionales, y la capacitación del personal de operación, dejando la documentación técnica al día.',
      },
      {
        q: '¿Es compatible con mis relés de protección actuales?',
        a: 'En la mayoría de casos sí. Las celdas admiten relés ABB de la serie REF y equipos de terceros mediante transformadores de corriente y tensiones estándar. Revisamos su esquema unifilar antes de cotizar.',
      },
    ],
    related: ['celdas-voltsec', 'reles-proteccion', 'transformadores'],
  },
  {
    slug: 'celdas-voltsec',
    title: 'Celdas VOLTSEC 24 kV',
    tagline: 'Celdas modulares con interruptor de vacío',
    icon: 'panel',
    metaDescription:
      'Celdas de media tensión VOLTSEC hasta 24 kV con interruptor de vacío: solución modular y competitiva para distribución industrial. Suministro y montaje en todo el Perú.',
    lead:
      'Nuestras celdas VOLTSEC de media tensión hasta 24 kV son la elección ideal para proteger y gestionar la distribución eléctrica en entornos industriales y comerciales, con una relación costo-beneficio difícil de igualar.',
    image: 'img/productos/celdas-voltsec.svg',
    highlights: [
      {
        icon: 'bolt',
        title: 'Interruptor de vacío',
        text: 'Tecnología de corte en vacío, con bajo mantenimiento y alta confiabilidad de extinción de arco.',
      },
      {
        icon: 'grid',
        title: 'Arquitectura modular',
        text: 'Se amplía celda a celda conforme crece la demanda, sin rehacer la sala de fuerza.',
      },
      {
        icon: 'shield',
        title: 'Arc-fault containment',
        text: 'Diseño que contiene los efectos de un arco interno y protege al personal de operación.',
      },
      {
        icon: 'chart',
        title: 'Costo competitivo',
        text: 'Alternativa técnica y económicamente viable frente a celdas importadas de marcas premium.',
      },
    ],
    sections: [
      {
        title: 'Distribución primaria confiable',
        paragraphs: [
          'VOLTSEC es nuestra línea de celdas de media tensión desarrollada para aplicaciones de distribución primaria donde se requiere robustez mecánica, continuidad de servicio y facilidad de mantenimiento.',
          'Cada celda se fabrica y prueba bajo protocolos de calidad verificables, con ensayos dieléctricos, de resistencia de contacto y de funcionamiento antes de salir de fábrica.',
        ],
        list: [
          'Tensión nominal hasta 24 kV y corriente hasta 1250 A.',
          'Interruptor de vacío con mecanismo de operación de bajo consumo.',
          'Compartimentos separados para aparato de maniobra y cableado.',
          'Ventanas de inspección y posición visible de apertura/cierre.',
          'Compatibilidad con esquemas de protección y automatización.',
        ],
      },
      {
        title: 'Servicio integral de suministro',
        paragraphs: [
          'No solo entregamos el equipo: acompañamos el proyecto desde la ingeniería de detalle hasta la puesta en marcha, incluyendo la coordinación con la distribuidora cuando el proyecto lo requiere.',
        ],
        list: [
          'Ingeniería de detalle y esquemas unifilares.',
          'Fabricación y ensayos de fábrica (FAT).',
          'Transporte, montaje y conexionado en sitio.',
          'Pruebas de puesta en servicio (SAT) y protocolos firmados.',
          'Capacitación de operación y mantenimiento.',
        ],
      },
    ],
    specs: [
      ['Tensión nominal', '12 kV / 24 kV'],
      ['Corriente nominal', '630 A – 1250 A'],
      ['Corriente de cortocircuito', '20 kA / 25 kA – 3 s'],
      ['Frecuencia', '50 / 60 Hz'],
      ['Grado de protección', 'IP4X'],
      ['Aparato de corte', 'Interruptor de vacío'],
      ['Norma aplicable', 'IEC 62271-200'],
    ],
    faqs: [
      {
        q: '¿Cuánto tiempo toma la entrega?',
        a: 'Depende de la configuración y del número de celdas. Como referencia, un conjunto estándar se entrega entre 6 y 10 semanas desde la aprobación de la ingeniería de detalle.',
      },
      {
        q: '¿Puedo reemplazar celdas antiguas manteniendo la sala actual?',
        a: 'En muchos casos sí. Realizamos una visita técnica para verificar dimensiones, esquema unifilar y condiciones de la instalación antes de proponer la solución.',
      },
    ],
    related: ['celdas-unisec', 'transformadores', 'tableros'],
  },
  {
    slug: 'reles-proteccion',
    title: 'Relés de protección ABB',
    tagline: 'Protección selectiva para su sistema eléctrico',
    icon: 'shield',
    metaDescription:
      'Relés de protección ABB REF601, REF611, REF615, REX615 y más. Suministro, parametrización y pruebas de relés de protección para media y baja tensión en Perú.',
    lead:
      'Suministramos equipos marca ABB que aseguran la protección y la eficiencia de su sistema eléctrico: REF601, REF611, REF615, REX615, RED615, RET615 y más. Con parametrización, pruebas y puesta en servicio incluidas.',
    image: 'img/productos/reles-proteccion.svg',
    highlights: [
      {
        icon: 'shield',
        title: 'Selectividad garantizada',
        text: 'Estudiamos la coordinación de protecciones para aislar solo la falla y evitar paradas innecesarias.',
      },
      {
        icon: 'meter',
        title: 'Medición integrada',
        text: 'Valores eléctricos, energía y calidad de energía en el mismo equipo, sin instrumentación adicional.',
      },
      {
        icon: 'chat',
        title: 'Comunicación industrial',
        text: 'IEC 61850, Modbus TCP/RTU y DNP3 para integrar su subestación al SCADA de la planta.',
      },
      {
        icon: 'wrench',
        title: 'Parametrización incluida',
        text: 'Configuramos los ajustes de protección según su estudio de coordinación y dejamos el reporte documentado.',
      },
    ],
    sections: [
      {
        title: 'La gama ABB que cubre su instalación',
        paragraphs: [
          'Los relés de la familia REF6xx son el estándar de facto en protección de alimentadores y transformadores de distribución. Su plataforma modular permite cubrir desde tableros sencillos hasta subestaciones automatizadas completas.',
          'En Senergy no solo vendemos el relé: nos aseguramos de que quede correctamente ajustado, probado y documentado, porque un relé mal parametrizado es tan riesgoso como no tenerlo.',
        ],
        list: [
          'REF601 / REF611 / REF615 — protección de alimentadores y transformadores.',
          'REX615 — protección de generación y sistemas de cogeneración.',
          'RED615 — protección diferencial de línea y cable.',
          'RET615 — protección de transformadores de potencia.',
          'SPA / SCP — comunicación y automatización de subestaciones.',
        ],
      },
      {
        title: 'Servicios asociados',
        paragraphs: [
          'Acompañamos cada suministro con los servicios que hacen que la protección realmente funcione en campo.',
        ],
        list: [
          'Estudio de coordinación y selectividad de protecciones.',
          'Parametrización y verificación de ajustes en sitio.',
          'Pruebas primarias y secundarias con equipos de inyección.',
          'Integración con SCADA y pruebas de comunicación.',
          'Capacitación al personal de operación y mantenimiento.',
        ],
      },
    ],
    specs: [
      ['Marcas', 'ABB'],
      ['Series', 'REF601 · REF611 · REF615 · REX615 · RED615 · RET615'],
      ['Alimentación', '24 – 250 V CD / 100 – 240 V CA'],
      ['Comunicación', 'IEC 61850 · Modbus TCP/RTU · DNP3'],
      ['Funciones ANSI', '50/51 · 50N/51N · 59 · 27 · 67 · 87 · 49'],
      ['Aplicación', 'Media y baja tensión'],
    ],
    faqs: [
      {
        q: '¿Realizan las pruebas del relé después de instalarlo?',
        a: 'Sí. Ejecutamos pruebas secundarias con equipo de inyección, verificamos las curvas de operación y entregamos el protocolo de pruebas firmado.',
      },
      {
        q: '¿Pueden revisar los ajustes actuales de mis protecciones?',
        a: 'Sí. Ofrecemos una auditoría de coordinación donde revisamos los ajustes existentes, detectamos fallas de selectividad y proponemos los valores corregidos.',
      },
    ],
    related: ['celdas-unisec', 'reles-rechazo', 'servicios/pruebas-electricas'],
  },
  {
    slug: 'reles-rechazo',
    title: 'Relés para rechazo de carga',
    tagline: 'Cumplimiento OSINERGMIN para Usuarios Libres',
    icon: 'meter',
    metaDescription:
      'Relés y esquemas de rechazo de carga para Usuarios Libres: cumplimiento de normativas OSINERGMIN, limitación de potencia y medición de energía certificada.',
    lead:
      'Implementamos esquemas de rechazo de carga, limitadores de potencia, protección de falla a tierra y sistemas de medición de energía, para que su empresa cumpla con las normativas OSINERGMIN como Usuario Libre sin sorpresas en la fiscalización.',
    image: 'img/productos/reles-rechazo.svg',
    highlights: [
      {
        icon: 'certificate',
        title: 'Cumplimiento normativo',
        text: 'Esquemas que se ajustan a lo exigido por OSINERGMIN y a los procedimientos de operación del COES.',
      },
      {
        icon: 'bolt',
        title: 'Rechazo automático',
        text: 'Desconexión selectiva de cargas no críticas ante eventos de frecuencia o tensión, sin parar la planta.',
      },
      {
        icon: 'chart',
        title: 'Ahorro real',
        text: 'Una correcta gestión de potencia y energía reactiva se traduce directamente en menor facturación.',
      },
      {
        icon: 'meter',
        title: 'Medición confiable',
        text: 'Equipos de medición con registro de demanda y energía, respaldados por certificados de calibración.',
      },
    ],
    sections: [
      {
        title: 'Por qué es obligatorio para Usuarios Libres',
        paragraphs: [
          'Los Usuarios Libres —clientes con demanda igual o superior a 100 kW conectados en media tensión— están sujetos a obligaciones específicas de operación, medición y respuesta ante emergencias del sistema eléctrico.',
          'El incumplimiento de estas obligaciones puede derivar en sanciones, en la pérdida de la condición de Usuario Libre y en costos operativos evitables. Nuestro trabajo es que eso no ocurra.',
        ],
        list: [
          'Esquemas de rechazo de carga por baja frecuencia y baja tensión.',
          'Limitadores de potencia contratada con disparo selectivo.',
          'Protección de falla a tierra en sistemas con neutro aislado o impedante.',
          'Sistemas de medición de energía y demanda con registro.',
          'Protocolos de pruebas y evidencias para la fiscalización.',
        ],
      },
      {
        title: 'Cómo trabajamos',
        paragraphs: [
          'Cada instalación es distinta: depende del esquema de conexión, de las cargas críticas del cliente y del contrato de suministro vigente.',
        ],
        list: [
          'Diagnóstico de la situación actual frente a la normativa.',
          'Diseño del esquema de rechazo y selección de equipos.',
          'Instalación, parametrización y pruebas en sitio.',
          'Elaboración de protocolos y documentación de respaldo.',
          'Soporte ante fiscalizaciones y auditorías.',
        ],
      },
    ],
    specs: [
      ['Público objetivo', 'Usuarios Libres (≥ 100 kW, media tensión)'],
      ['Funciones', 'Rechazo de carga · Limitación de potencia · Falla a tierra'],
      ['Medición', 'Energía activa, reactiva y demanda con registro'],
      ['Normativa', 'Procedimientos Técnicos OSINERGMIN · COES'],
      ['Registro', 'Eventos y oscilografías descargables'],
    ],
    faqs: [
      {
        q: '¿Cómo sé si soy Usuario Libre?',
        a: 'Si su empresa tiene una demanda contratada igual o superior a 100 kW y está conectada en media tensión, encaja en la condición de Usuario Libre. Podemos revisar su contrato y confirmarlo.',
      },
      {
        q: '¿Qué pasa si no cumplo con el rechazo de carga?',
        a: 'Puede enfrentar sanciones de OSINERGMIN y perder la condición de Usuario Libre, con el consecuente impacto económico. Implementar el esquema es siempre más barato que el incumplimiento.',
      },
    ],
    related: ['servicios/osinergmin', 'reles-proteccion', 'servicios/asesoramiento'],
  },
  {
    slug: 'banco-condensadores',
    title: 'Banco de Condensadores',
    tagline: 'Corrección del factor de potencia',
    icon: 'plug',
    metaDescription:
      'Diseño, fabricación y suministro de bancos de condensadores para corregir el factor de potencia y reducir el pago por energía reactiva en su facturación eléctrica.',
    lead:
      'Diseñamos, fabricamos y suministramos bancos de condensadores que reducen el pago por energía reactiva en su facturación de electricidad. Un retorno de inversión que suele medirse en pocos meses.',
    image: 'img/productos/banco-condensadores.svg',
    highlights: [
      {
        icon: 'chart',
        title: 'Ahorro inmediato',
        text: 'Elimina los recargos por energía reactiva que hoy encarecen su factura de electricidad.',
      },
      {
        icon: 'bolt',
        title: 'Menor caída de tensión',
        text: 'Mejora el perfil de tensión y libera capacidad de los transformadores y conductores.',
      },
      {
        icon: 'wrench',
        title: 'Fabricación a medida',
        text: 'Escalones, tipo de conexión y grado de protección definidos según su carga real.',
      },
      {
        icon: 'shield',
        title: 'Protección incluida',
        text: 'Contactores de conmutación, fusibles, reactores de detección de armónicos y ventilación.',
      },
    ],
    sections: [
      {
        title: 'Qué ganamos corrigiendo el factor de potencia',
        paragraphs: [
          'Cuando el factor de potencia cae por debajo de lo establecido en el contrato, la distribuidora aplica recargos por energía reactiva que pueden representar una fracción importante de la facturación mensual.',
          'Un banco de condensadores bien dimensionado compensa esa potencia reactiva en el punto de conexión, y el ahorro se ve desde la primera factura.',
        ],
        list: [
          'Eliminación del recargo por energía reactiva.',
          'Liberación de capacidad en transformadores y conductores.',
          'Reducción de pérdidas por efecto Joule en la instalación.',
          'Mejora de la estabilidad de tensión en los equipos.',
          'Retorno de inversión típico entre 6 y 18 meses.',
        ],
      },
      {
        title: 'Diseño, fabricación y puesta en marcha',
        paragraphs: [
          'Cada banco se dimensiona a partir del análisis de la curva de carga real de la planta, no de estimaciones. Eso evita sobrecorrecciones que generan sobretensiones y armónicos.',
        ],
        list: [
          'Análisis de curva de carga y factor de potencia real.',
          'Cálculo de escalones y selección de condensadores.',
          'Detección de armónicos y diseño de filtrado si corresponde.',
          'Fabricación del tablero con componentes de primer nivel.',
          'Puesta en marcha, medición y verificación del resultado.',
        ],
      },
    ],
    specs: [
      ['Potencia', 'Desde 25 kVAr hasta 1000 kVAr'],
      ['Tensión', '220 V – 440 V (baja tensión) · media tensión a solicitud'],
      ['Escalones', 'Automáticos por contactores o tiristores'],
      ['Grado de protección', 'IP31 / IP54 / IP65'],
      ['Componentes', 'Condensadores, contactores, fusibles, reactores'],
      ['Norma aplicable', 'IEC 61439 · NTP-IEC 60831'],
    ],
    faqs: [
      {
        q: '¿Cómo calculo el tamaño del banco que necesito?',
        a: 'Con la lectura de energía y demanda de los últimos meses se puede estimar con precisión. Nosotros analizamos su factura y su curva de carga y le proponemos el dimensionamiento óptimo.',
      },
      {
        q: '¿Necesito mantenimiento periódico?',
        a: 'Sí. Recomendamos inspección semestral y medición de corrientes por escalón, con reemplazo de condensadores degradados para mantener el rendimiento.',
      },
    ],
    related: ['tableros', 'servicios/mantenimiento', 'transformadores'],
  },
  {
    slug: 'transformadores',
    title: 'Transformadores de Potencia',
    tagline: 'Suministro con pruebas in situ',
    icon: 'tower',
    metaDescription:
      'Transformadores trifásicos de potencia de 100 kVA a 2500 kVA y hasta 30 kV. Suministro, montaje, pruebas in situ y puesta en servicio en todo el Perú.',
    lead:
      'Suministramos transformadores trifásicos desde 100 kVA hasta 2500 kVA, con niveles de tensión de hasta 30 kV. Todos nuestros transformadores se entregan con pruebas in situ y protocolo de resultados.',
    image: 'img/productos/transformadores.svg',
    highlights: [
      {
        icon: 'tower',
        title: 'Amplio rango',
        text: 'Desde 100 kVA para cargas comerciales hasta 2500 kVA para grandes industrias.',
      },
      {
        icon: 'certificate',
        title: 'Pruebas incluidas',
        text: 'Ensayos de rutina y especiales en sitio, con protocolos firmados para su respaldo.',
      },
      {
        icon: 'wrench',
        title: 'Montaje integral',
        text: 'Transporte, descarga, montaje, conexionado y puesta en servicio bajo un mismo responsable.',
      },
      {
        icon: 'shield',
        title: 'Garantía de fábrica',
        text: 'Equipos nuevos con garantía del fabricante y repuestos garantizados a largo plazo.',
      },
    ],
    sections: [
      {
        title: 'Transformadores para cada necesidad',
        paragraphs: [
          'El transformador es el corazón de su instalación eléctrica. Un equipo bien seleccionado e instalado opera durante décadas; uno mal dimensionado se convierte en un problema permanente de pérdidas, sobrecalentamiento y disponibilidad.',
          'Trabajamos con fabricantes certificados y acompañamos cada proyecto desde la especificación técnica hasta la puesta en servicio, incluyendo la coordinación con la empresa distribuidora.',
        ],
        list: [
          'Transformadores secos (tipo seco) y de aceite.',
          'Refrigeración ONAN / ONAF según la aplicación.',
          'Taps de regulación en carga o en vacío.',
          'Termómetros, nivel de aceite y presostatos según especificación.',
          'Ensayos de fábrica y pruebas in situ antes de energizar.',
        ],
      },
      {
        title: 'Pruebas in situ incluidas',
        paragraphs: [
          'Antes de poner en servicio cualquier transformador, verificamos su estado con un conjunto de ensayos que deja evidencia documental del correcto funcionamiento.',
        ],
        list: [
          'Relación de transformación y grupo de conexión.',
          'Resistencia de devanados.',
          'Factor de potencia y capacidad del tanque (tan δ).',
          'Pruebas dieléctricas de aceite y cromatografía (DGA).',
          'Aislamiento entre devanados y respecto a tierra.',
        ],
      },
    ],
    specs: [
      ['Potencia', '100 kVA – 2500 kVA'],
      ['Tensión primaria', 'Hasta 30 kV'],
      ['Tensión secundaria', '400 V / 440 V / 2.4 kV / 4.16 kV'],
      ['Tipo', 'Seco (cast resin) o de aceite'],
      ['Refrigeración', 'AN / AF / ONAN / ONAF'],
      ['Ensayos', 'Rutina y especiales, in situ'],
      ['Norma aplicable', 'IEC 60076 · NTP-IEC'],
    ],
    faqs: [
      {
        q: '¿Los transformadores incluyen instalación?',
        a: 'Podemos hacerlo. Ofrecemos el paquete completo de suministro, transporte, montaje, conexionado, pruebas y puesta en servicio, o solo el suministro si usted ya tiene contratista.',
      },
      {
        q: '¿Qué pruebas se hacen antes de energizar?',
        a: 'Relación de transformación, resistencia de devanados, factor de potencia, pruebas dieléctricas de aceite, cromatografía de gases y aislamiento. Todo se documenta en un protocolo firmado.',
      },
    ],
    related: ['celdas-voltsec', 'servicios/pruebas-electricas', 'banco-condensadores'],
  },
  {
    slug: 'tableros',
    title: 'Tableros Eléctricos',
    tagline: 'Autosoportados y adosados con protección IP65',
    icon: 'panel',
    metaDescription:
      'Tableros eléctricos autosoportados y adosados con protección IP65. Diseño, fabricación y montaje de tableros de fuerza, control y MCC para la industria en Perú.',
    lead:
      'Ofrecemos una gama completa de tableros autosoportados y adosados, con protección IP65, para garantizar la seguridad, eficiencia y confiabilidad de sus instalaciones eléctricas.',
    image: 'img/productos/tableros.svg',
    highlights: [
      {
        icon: 'panel',
        title: 'Fabricación a medida',
        text: 'Cada tablero se diseña según su esquema unifilar y el espacio disponible en la sala de fuerza.',
      },
      {
        icon: 'shield',
        title: 'Protección IP65',
        text: 'Adecuados para ambientes con polvo, humedad y salpicaduras, típicos de la industria.',
      },
      {
        icon: 'bolt',
        title: 'Componentes de primer nivel',
        text: 'Interruptores, contactores y protecciones de marcas reconocidas, con repuestos disponibles.',
      },
      {
        icon: 'certificate',
        title: 'Ensayos de fábrica',
        text: 'Pruebas dieléctricas, de continuidad y de funcionamiento antes de la entrega.',
      },
    ],
    sections: [
      {
        title: 'Del diseño a la puesta en servicio',
        paragraphs: [
          'Fabricamos tableros de fuerza y control, tableros de distribución, arrancadores suaves, variadores de velocidad y centros de control de motores (MCC), con documentación técnica completa.',
          'Nuestro proceso incluye ingeniería de detalle, selección de componentes, ensamble, cableado, pruebas, rotulado y entrega de planos as-built.',
        ],
        list: [
          'Tableros autosoportados para salas de fuerza.',
          'Tableros adosados y de muro para distribución secundaria.',
          'MCC y arrancadores para motores industriales.',
          'Tableros de control y automatización con PLC.',
          'Paneles de banco de condensadores y corrección de factor de potencia.',
        ],
      },
    ],
    specs: [
      ['Tipo', 'Autosoportados · Adosados · De muro'],
      ['Grado de protección', 'IP31 · IP54 · IP65'],
      ['Corriente nominal', 'Hasta 6300 A'],
      ['Resistencia al cortocircuito', 'Hasta 65 kA – 1 s'],
      ['Norma aplicable', 'IEC 61439-1/2'],
      ['Documentación', 'Planos as-built, manual y certificados'],
    ],
    faqs: [
      {
        q: '¿Pueden fabricar según mis planos?',
        a: 'Sí. Trabajamos tanto con ingeniería propia como con planos del cliente, verificando siempre la coherencia técnica y el cumplimiento normativo.',
      },
    ],
    related: ['banco-condensadores', 'transformadores', 'servicios/proyectos'],
  },
];

/* ------------------------------------------------------------------ */
/* Servicios                                                           */
/* ------------------------------------------------------------------ */
export const services = [
  {
    slug: 'proyectos',
    title: 'Elaboración de Proyectos en Media y Baja Tensión',
    tagline: 'De la ingeniería a la puesta en servicio',
    icon: 'chart',
    metaDescription:
      'Ingeniería, diseño, gestión, implementación y puesta en servicio de proyectos eléctricos en media y baja tensión para la industria y el sector comercial en Perú.',
    lead:
      'Acompañamos su proyecto desde el diseño y la ingeniería hasta la gestión, implementación y puesta en servicio. Un solo interlocutor responsable de principio a fin.',
    image: 'img/servicios/proyectos.svg',
    highlights: [
      {
        icon: 'chart',
        title: 'Ingeniería de detalle',
        text: 'Esquemas unifilares, cálculos de cortocircuito, coordinación de protecciones y memoria descriptiva.',
      },
      {
        icon: 'certificate',
        title: 'Gestión de trámites',
        text: 'Coordinación con la distribuidora, entidades locales y organismos reguladores según el proyecto.',
      },
      {
        icon: 'wrench',
        title: 'Implementación',
        text: 'Supervisión de obra, montaje de equipos, conexionado y control de calidad en cada etapa.',
      },
      {
        icon: 'bolt',
        title: 'Puesta en servicio',
        text: 'Pruebas finales, energización y capacitación del personal que operará la instalación.',
      },
    ],
    sections: [
      {
        title: 'Un proyecto eléctrico bien hecho empieza en el diseño',
        paragraphs: [
          'La mayoría de problemas que vemos en campo —sobrecalentamientos, disparos indeseados, ampliaciones costosas— tienen su origen en una ingeniería inicial deficiente. Por eso dedicamos especial atención a esta etapa.',
          'Nuestro equipo cuenta con experiencia en proyectos de generación, transmisión y distribución, y con el conocimiento normativo necesario para que la instalación pase cualquier revisión.',
        ],
        list: [
          'Estudios de carga y análisis de expansión futura.',
          'Cálculo de cortocircuito y coordinación de protecciones.',
          'Diseño de sistemas de puesta a tierra.',
          'Ingeniería de detalle y planos ejecutivos.',
          'Presupuesto y cronograma de obra.',
        ],
      },
      {
        title: 'Ejecución controlada',
        paragraphs: [
          'Durante la obra mantenemos control de calidad en cada hito, con reportes de avance y verificación de que lo construido coincida con lo diseñado.',
        ],
        list: [
          'Supervisión técnica de obra civil y eléctrica.',
          'Control de materiales y certificaciones.',
          'Pruebas intermedias y finales.',
          'Entrega de planos as-built y documentación final.',
          'Soporte durante el período de garantía.',
        ],
      },
    ],
    specs: [
      ['Alcance', 'Media tensión (hasta 30 kV) y baja tensión'],
      ['Entregables', 'Memoria, planos, presupuesto, cronograma'],
      ['Normativa', 'NEC Perú · Normas Técnicas del MINEM · OSINERGMIN'],
      ['Cobertura', 'Todo el Perú'],
      ['Modalidad', 'Llave en mano o por etapas'],
    ],
    faqs: [
      {
        q: '¿Trabajan con proyectos fuera de Lima?',
        a: 'Sí. Desarrollamos proyectos en todo el territorio nacional, con equipos desplazados y coordinación remota cuando el proyecto lo permite.',
      },
      {
        q: '¿Puedo contratar solo la ingeniería?',
        a: 'Claro. Podemos entregar únicamente la ingeniería de detalle para que su contratista habitual ejecute la obra, o asumir el proyecto completo llave en mano.',
      },
    ],
    related: ['mantenimiento', 'pruebas-electricas', 'asesoramiento'],
  },
  {
    slug: 'mantenimiento',
    title: 'Mantenimiento de Subestaciones Eléctricas',
    tagline: 'Predictivo, preventivo y correctivo',
    icon: 'wrench',
    metaDescription:
      'Mantenimiento predictivo, preventivo y correctivo de subestaciones eléctricas: termografía, análisis de aceite, pruebas de aislamiento y reparación de equipos.',
    lead:
      'Realizamos mantenimientos predictivos, preventivos y correctivos para garantizar la seguridad y la confiabilidad de sus subestaciones eléctricas, minimizando las paradas no programadas.',
    image: 'img/servicios/mantenimiento.svg',
    highlights: [
      {
        icon: 'meter',
        title: 'Predictivo',
        text: 'Termografía infrarroja, análisis de aceite y monitoreo de condición para anticipar fallas.',
      },
      {
        icon: 'clock',
        title: 'Preventivo',
        text: 'Planes programados según criticidad, con checklist y reportes de cada intervención.',
      },
      {
        icon: 'wrench',
        title: 'Correctivo',
        text: 'Diagnóstico y reparación de fallas con respuesta rápida para reducir el tiempo fuera de servicio.',
      },
      {
        icon: 'shield',
        title: 'Seguridad operativa',
        text: 'Procedimientos de trabajo seguro, análisis de riesgo y bloqueo/etiquetado (LOTO).',
      },
    ],
    sections: [
      {
        title: 'Mantenimiento basado en condición',
        paragraphs: [
          'Un mantenimiento puramente calendarizado a veces interviene equipos sanos y a veces deja pasar equipos que fallarán pronto. El enfoque por condición combina ambas lógicas: calendario base + mediciones que deciden dónde intervenir primero.',
          'Eso se traduce en menos paradas, menos repuestos consumidos y mayor vida útil de los activos.',
        ],
        list: [
          'Termografía infrarroja de tableros y conexiones.',
          'Análisis de aceite dieléctrico y cromatografía de gases (DGA).',
          'Medición de resistencia de aislamiento y factor de potencia.',
          'Termografía y análisis de vibraciones en motores.',
          'Revisión de protecciones y sistemas de puesta a tierra.',
        ],
      },
      {
        title: 'Planes de mantenimiento a la medida',
        paragraphs: [
          'Diseñamos el plan según la criticidad de cada activo, la antigüedad del equipo y las condiciones ambientales de la instalación.',
        ],
        list: [
          'Inventario de activos y clasificación por criticidad.',
          'Plan anual con frecuencias y actividades definidas.',
          'Ejecución con reportes fotográficos y mediciones.',
          'Base de datos de historial por equipo.',
          'Indicadores de disponibilidad y recomendaciones.',
        ],
      },
    ],
    specs: [
      ['Tipo de activos', 'Subestaciones, tableros, transformadores, motores'],
      ['Enfoque', 'Predictivo · Preventivo · Correctivo'],
      ['Herramientas', 'Cámara termográfica, analizador de redes, equipo DGA'],
      ['Reportes', 'Informe técnico con evidencia fotográfica'],
      ['Cobertura', 'Planes anuales o intervenciones puntuales'],
    ],
    faqs: [
      {
        q: '¿Con qué frecuencia debo mantener mi subestación?',
        a: 'Depende de la criticidad y el ambiente. Como referencia, una subestación industrial típica requiere inspección trimestral y mantenimiento mayor anual.',
      },
      {
        q: '¿Incluyen el reporte técnico?',
        a: 'Sí. Cada intervención se documenta con mediciones, fotografías, hallazgos y recomendaciones priorizadas.',
      },
    ],
    related: ['pruebas-electricas', 'proyectos', 'banco-condensadores'],
  },
  {
    slug: 'pruebas-electricas',
    title: 'Pruebas Eléctricas a Equipos de Media Tensión',
    tagline: 'Diagnóstico confiable con equipos certificados',
    icon: 'battery',
    metaDescription:
      'Pruebas eléctricas a transformadores de potencia, cables de media tensión, relés de protección y reclosers. Diagnóstico, protocolos y certificación en todo el Perú.',
    lead:
      'Realizamos pruebas a transformadores de potencia, cables de media tensión, relés de protección, reclosers y más. Diagnóstico objetivo, equipos calibrados y protocolos que respaldan cada resultado.',
    image: 'img/servicios/pruebas-electricas.svg',
    highlights: [
      {
        icon: 'battery',
        title: 'Equipos calibrados',
        text: 'Instrumentos con certificados de calibración vigentes, trazables a patrones internacionales.',
      },
      {
        icon: 'certificate',
        title: 'Protocolos firmados',
        text: 'Cada prueba se documenta con valores medidos, valores de referencia y criterio de evaluación.',
      },
      {
        icon: 'users',
        title: 'Personal certificado',
        text: 'Ingenieros y técnicos especializados en alta y media tensión, con experiencia en campo.',
      },
      {
        icon: 'clock',
        title: 'Resultados ágiles',
        text: 'Informes preliminares en 48 horas para que pueda tomar decisiones sin demoras.',
      },
    ],
    sections: [
      {
        title: 'Qué equipos evaluamos',
        paragraphs: [
          'Las pruebas eléctricas permiten conocer el estado real de un equipo sin necesidad de desarmarlo. Un diagnóstico oportuno evita fallas catastróficas y prolonga la vida útil de los activos.',
        ],
        list: [
          'Transformadores de potencia y de distribución.',
          'Cables de media tensión y sus empalmes.',
          'Relés de protección y esquemas de mando.',
          'Reclosers y seccionadores.',
          'Celdas de media tensión y interruptores.',
        ],
      },
      {
        title: 'Ensayos que ejecutamos',
        paragraphs: [
          'Aplicamos los ensayos recomendados por las normas IEC y las guías internacionales de diagnóstico, interpretados por ingenieros con experiencia real en campo.',
        ],
        list: [
          'Relación de transformación y grupo de conexión.',
          'Resistencia de devanados.',
          'Factor de potencia / tan δ y capacidad del tanque.',
          'Pruebas dieléctricas de aceite y cromatografía de gases (DGA).',
          'Resistencia de aislamiento e índice de polarización.',
          'Pruebas de funcionamiento de relés con inyección secundaria.',
          'VLF y armónica de damped AC para cables.',
        ],
      },
    ],
    specs: [
      ['Equipos', 'Transformadores · Cables · Relés · Reclosers · Celdas'],
      ['Normas', 'IEC 60076 · IEEE C57 · IEC 60840 · IEC 60270'],
      ['Instrumentos', 'Certificados y trazables'],
      ['Entregables', 'Protocolo de pruebas e informe de diagnóstico'],
      ['Tiempo de informe', 'Preliminar en 48 h'],
    ],
    faqs: [
      {
        q: '¿Puedo hacer las pruebas con el equipo en servicio?',
        a: 'La mayoría de ensayos requieren el equipo fuera de servicio y con sus conexiones aisladas. Coordinamos la ventana de parada para minimizar el impacto en su producción.',
      },
      {
        q: '¿Los protocolos sirven para OSINERGMIN o para la distribuidora?',
        a: 'Sí. Nuestros protocolos están elaborados para ser presentados como evidencia ante OSINERGMIN, distribuidoras y auditorías de terceros.',
      },
    ],
    related: ['mantenimiento', 'transformadores', 'osinergmin'],
  },
  {
    slug: 'osinergmin',
    title: 'Cumplimiento de Normativas OSINERGMIN para Clientes Libres',
    tagline: 'Regularidad normativa sin sorpresas',
    icon: 'scale',
    metaDescription:
      'Implementación de esquemas de rechazo de carga, limitador de potencia, protección de falla a tierra y medición de energía para cumplir la normativa OSINERGMIN como Usuario Libre.',
    lead:
      'Implementamos esquemas de rechazo de carga, limitador de potencia, protección de falla a tierra y sistemas de medición de energía, para que su empresa opere con plena tranquilidad regulatoria.',
    image: 'img/servicios/osinergmin.svg',
    highlights: [
      {
        icon: 'scale',
        title: 'Diagnóstico normativo',
        text: 'Revisamos su situación actual frente a la normativa y le decimos exactamente qué falta.',
      },
      {
        icon: 'bolt',
        title: 'Implementación técnica',
        text: 'Diseño, suministro, instalación y parametrización de los esquemas requeridos.',
      },
      {
        icon: 'certificate',
        title: 'Evidencia documental',
        text: 'Protocolos, certificados y procedimientos listos para presentar en una fiscalización.',
      },
      {
        icon: 'users',
        title: 'Acompañamiento',
        text: 'Soporte durante auditorías y ante requerimientos de OSINERGMIN o la distribuidora.',
      },
    ],
    sections: [
      {
        title: 'Obligaciones del Usuario Libre',
        paragraphs: [
          'Ser Usuario Libre trae ventajas económicas, pero también responsabilidades técnicas y documentales muy específicas. Cumplirlas no es opcional, y el costo del incumplimiento supera con creces el de la implementación.',
        ],
        list: [
          'Rechazo automático de carga ante eventos de frecuencia o tensión.',
          'Limitación de potencia contratada con disparo selectivo.',
          'Protección de falla a tierra según el esquema de conexión.',
          'Sistemas de medición de energía y demanda con registro.',
          'Reportes periódicos y evidencias de pruebas.',
        ],
      },
      {
        title: 'Nuestro proceso de cumplimiento',
        paragraphs: [
          'Trabajamos con un enfoque de checklist: cada requisito se revisa, se implementa y se documenta, dejando trazabilidad completa.',
        ],
        list: [
          'Revisión del contrato y de la condición de Usuario Libre.',
          'Auditoría técnica de la instalación frente a la normativa.',
          'Plan de implementación priorizado por riesgo.',
          'Ejecución, pruebas y emisión de protocolos.',
          'Soporte continuo ante fiscalizaciones.',
        ],
      },
    ],
    specs: [
      ['Público', 'Usuarios Libres y potenciales Usuarios Libres'],
      ['Alcance', 'Rechazo de carga · Potencia · Falla a tierra · Medición'],
      ['Normativa', 'Procedimientos Técnicos OSINERGMIN · COES'],
      ['Entregables', 'Informe de brechas, protocolos, certificados'],
      ['Soporte', 'Durante auditorías y fiscalizaciones'],
    ],
    faqs: [
      {
        q: '¿Qué pasa si ya soy Usuario Libre y no cumplo?',
        a: 'Puede enfrentar sanciones y, en casos extremos, perder la condición de Usuario Libre. Lo primero es un diagnóstico de brechas para saber qué corregir con prioridad.',
      },
      {
        q: '¿Cuánto toma la implementación completa?',
        a: 'Depende del número de brechas. Un esquema de rechazo de carga típico se implementa en 4 a 8 semanas desde la aprobación del diseño.',
      },
    ],
    related: ['reles-rechazo', 'pruebas-electricas', 'asesoramiento'],
  },
  {
    slug: 'asesoramiento',
    title: 'Asesoramiento en Mercados Eléctricos',
    tagline: 'Decisiones de compra de energía con criterio técnico',
    icon: 'chat',
    metaDescription:
      'Asesoría en mercados eléctricos: análisis de contrato de electricidad, cambio de usuario regulado a libre, gestión ante el COES y optimización de costos energéticos.',
    lead:
      'Analizamos su contrato de electricidad, gestionamos el cambio de usuario regulado a libre o viceversa, y le ayudamos a tomar decisiones energéticas con información confiable y criterio técnico.',
    image: 'img/servicios/asesoramiento.svg',
    highlights: [
      {
        icon: 'chart',
        title: 'Análisis de contrato',
        text: 'Revisamos su contrato de suministro y detectamos oportunidades de ahorro concretas.',
      },
      {
        icon: 'users',
        title: 'Cambio de condición',
        text: 'Gestionamos el tránsito entre usuario regulado y usuario libre, con todo el soporte documental.',
      },
      {
        icon: 'meter',
        title: 'Optimización de costos',
        text: 'Estrategias de compra, demanda y factor de potencia orientadas a reducir la facturación.',
      },
      {
        icon: 'scale',
        title: 'Visión regulatoria',
        text: 'Conocimiento del marco OSINERGMIN y COES para anticipar cambios que afecten su negocio.',
      },
    ],
    sections: [
      {
        title: 'Energía como variable de negocio',
        paragraphs: [
          'Para muchas industrias la energía es uno de los tres principales costos operativos. Sin embargo, pocos equipos de gestión cuentan con información confiable para decidir cuándo y cómo comprarla.',
          'Nuestro trabajo es cerrar esa brecha: traducir el mercado eléctrico a decisiones concretas con impacto medible en su cuenta de resultados.',
        ],
        list: [
          'Análisis comparativo entre mercado regulado y mercado libre.',
          'Evaluación de ofertas de comercializadores.',
          'Proyección de costos energéticos según escenarios.',
          'Revisión de penalidades por factor de potencia y demanda.',
          'Acompañamiento en procesos ante OSINERGMIN y COES.',
        ],
      },
      {
        title: 'Para quién es este servicio',
        paragraphs: [
          'Principalmente para empresas con demanda significativa que buscan controlar su costo energético o que están evaluando cambiar de condición en el mercado.',
        ],
        list: [
          'Industria manufacturera y agroindustria.',
          'Centros comerciales, hoteles y edificaciones corporativas.',
          'Clientes que superan los 100 kW de demanda.',
          'Empresas con planes de expansión o nuevos proyectos.',
        ],
      },
    ],
    specs: [
      ['Servicio', 'Asesoría técnica y comercial'],
      ['Entregables', 'Informe de análisis, escenarios y recomendaciones'],
      ['Ámbito', 'Mercado regulado y mercado libre'],
      ['Cobertura', 'Todo el Perú'],
      ['Modalidad', 'Por proyecto o consultoría continua'],
    ],
    faqs: [
      {
        q: '¿Conviene ser Usuario Libre?',
        a: 'Depende de su perfil de consumo, su curva de carga y las ofertas disponibles en el mercado. Lo analizamos con sus datos reales y le damos una recomendación fundamentada.',
      },
      {
        q: '¿Cobran por la primera evaluación?',
        a: 'La primera revisión de su contrato y facturación la hacemos sin costo, como punto de partida para definir si tiene sentido trabajar juntos.',
      },
    ],
    related: ['osinergmin', 'reles-rechazo', 'proyectos'],
  },
];

/* ------------------------------------------------------------------ */
/* Contenido de apoyo                                                  */
/* ------------------------------------------------------------------ */
export const values = [
  {
    icon: 'shield',
    title: 'Seguridad',
    text: 'Priorizamos el respeto por la vida. Cada intervención se ejecuta bajo procedimientos de trabajo seguro y análisis de riesgo.',
  },
  {
    icon: 'users',
    title: 'Foco en el cliente',
    text: 'Privilegiamos, a través de la experiencia del cliente, la excelencia del servicio brindado.',
  },
  {
    icon: 'certificate',
    title: 'Ética',
    text: 'Actuamos con integridad, respetando a las personas, las normas y los principios éticos.',
  },
  {
    icon: 'award',
    title: 'Responsabilidad',
    text: 'Nos conducimos con alto nivel de exigencia para el cumplimiento de los objetivos, cuidando sus recursos y bienes como propios.',
  },
];

export const stats = [
  { value: 250, suffix: '+', label: 'Clientes satisfechos', note: 'Siempre brindando el mejor servicio' },
  { value: 240, suffix: '+', label: 'Proyectos', note: 'Proyectos ejecutados con éxito' },
  { value: 650, suffix: '+', label: 'Horas de soporte', note: 'Acompañamiento continuo al cliente' },
  { value: 25, suffix: '', label: 'Colaboradores', note: 'Equipo multidisciplinario especializado' },
];

export const sectors = [
  {
    icon: 'factory',
    title: 'Industria',
    text: 'Plantas manufactureras, alimentos, bebidas, química y metalmecánica con alta exigencia de continuidad.',
  },
  {
    icon: 'leaf',
    title: 'Agroindustria',
    text: 'Procesamiento, frío y riego, donde una falla eléctrica compromete la campaña completa.',
  },
  {
    icon: 'building',
    title: 'Comercial e inmobiliario',
    text: 'Centros comerciales, hoteles, edificaciones corporativas y centros de datos.',
  },
  {
    icon: 'tower',
    title: 'Generación y distribución',
    text: 'Generadores, distribuidoras y proyectos de energía que requieren cumplimiento normativo.',
  },
];

export const process = [
  {
    step: '01',
    title: 'Diagnóstico',
    text: 'Visitamos su instalación, revisamos documentación y medimos el estado real de sus activos eléctricos.',
  },
  {
    step: '02',
    title: 'Propuesta técnica',
    text: 'Presentamos una solución con alcance claro, cronograma, presupuesto y criterios de aceptación verificables.',
  },
  {
    step: '03',
    title: 'Ejecución',
    text: 'Implementamos con control de calidad, reportes de avance y cumplimiento de normas de seguridad.',
  },
  {
    step: '04',
    title: 'Entrega y soporte',
    text: 'Pruebas finales, documentación completa, capacitación y soporte continuo después de la entrega.',
  },
];

export const faqs = [
  {
    q: '¿En qué regiones del Perú trabajan?',
    a: 'Prestamos servicios en todo el territorio nacional. Nuestro principal centro de operaciones está en Lima, pero contamos con equipos desplazados que atienden proyectos en provincias.',
  },
  {
    q: '¿Atienden solo a grandes empresas?',
    a: 'No. Acompañamos a pequeños, medianos y grandes consumidores de energía eléctrica. La solución se dimensiona según la necesidad real de cada cliente.',
  },
  {
    q: '¿Qué es un Usuario Libre?',
    a: 'Es un cliente con demanda igual o superior a 100 kW conectado en media tensión, que puede comprar su energía en el mercado libre. Tiene beneficios económicos pero también obligaciones técnicas ante OSINERGMIN.',
  },
  {
    q: '¿Ofrecen contratos de mantenimiento anuales?',
    a: 'Sí. Contamos con planes de mantenimiento preventivo y predictivo con periodicidad definida, respuesta prioritaria y reportes periódicos.',
  },
  {
    q: '¿Cómo solicito una cotización?',
    a: 'Puede escribirnos por WhatsApp, llenar el formulario de contacto o enviarnos un correo. Con su esquema unifilar o su última factura podemos darle una primera estimación.',
  },
];

export const testimonials = [
  {
    quote:
      'Implementaron el esquema de rechazo de carga y pasamos la fiscalización sin observaciones. El acompañamiento durante todo el proceso fue impecable.',
    author: 'Jefe de Mantenimiento',
    company: 'Empresa agroindustrial — Ica',
  },
  {
    quote:
      'Las pruebas al transformador nos permitieron detectar una falla incipiente antes de que se convirtiera en una parada de planta. Eso solo ya pagó el servicio.',
    author: 'Gerente de Operaciones',
    company: 'Industria manufacturera — Lima',
  },
  {
    quote:
      'Con el banco de condensadores eliminamos por completo el recargo por energía reactiva. El retorno de inversión fue más rápido de lo previsto.',
    author: 'Jefe de Servicios Generales',
    company: 'Centro comercial — Arequipa',
  },
];

export const clients = [
  { name: 'BASA', url: 'http://www.basa.com.pe/' },
  { name: 'Gloria', url: 'https://www.gloria.com.pe/' },
  { name: 'Atria Energía', url: 'https://atriaenergia.com/' },
  { name: 'ACP Agro', url: 'https://www.acpagro.com/' },
  { name: 'AgroAurora', url: 'https://pe.linkedin.com/company/agroaurora-sac' },
  { name: 'Surpack', url: 'https://www.surpack.com.pe/index.php/es/' },
  { name: 'Colliers', url: 'https://www.colliers.com/es-pe' },
];

export const portfolio = [
  {
    title: 'Subestación de transformación 22.9/0.4 kV',
    category: 'industria',
    categoryLabel: 'Industria',
    description: 'Ingeniería, suministro de celdas de media tensión y puesta en servicio.',
    image: 'img/portafolio/proyecto-1.svg',
  },
  {
    title: 'Auditoría energética y corrección de factor de potencia',
    category: 'energia',
    categoryLabel: 'Eficiencia energética',
    description: 'Diagnóstico de consumo e implementación de banco de condensadores.',
    image: 'img/portafolio/proyecto-2.svg',
  },
  {
    title: 'Esquema de rechazo de carga para Usuario Libre',
    category: 'energia',
    categoryLabel: 'Normativa',
    description: 'Diseño e instalación del esquema exigido por OSINERGMIN.',
    image: 'img/portafolio/proyecto-3.svg',
  },
  {
    title: 'Mantenimiento mayor de subestación industrial',
    category: 'industria',
    categoryLabel: 'Mantenimiento',
    description: 'Termografía, pruebas dieléctricas y reparación de celdas.',
    image: 'img/portafolio/proyecto-4.svg',
  },
  {
    title: 'Pruebas a transformador de potencia 2500 kVA',
    category: 'industria',
    categoryLabel: 'Pruebas',
    description: 'Ensayos rutina y especiales, cromatografía de gases e informe de diagnóstico.',
    image: 'img/portafolio/proyecto-5.svg',
  },
  {
    title: 'Tableros de fuerza y control para planta de procesos',
    category: 'agroindustria',
    categoryLabel: 'Agroindustria',
    description: 'Diseño, fabricación y montaje de tableros IP65.',
    image: 'img/portafolio/proyecto-6.svg',
  },
  {
    title: 'Coordinación de protecciones en red interna',
    category: 'energia',
    categoryLabel: 'Protecciones',
    description: 'Estudio de selectividad y parametrización de relés ABB.',
    image: 'img/portafolio/proyecto-7.svg',
  },
  {
    title: 'Proyecto eléctrico llave en mano — centro comercial',
    category: 'comercial',
    categoryLabel: 'Comercial',
    description: 'Ingeniería, obra eléctrica y puesta en servicio integral.',
    image: 'img/portafolio/proyecto-8.svg',
  },
];

export const portfolioFilters = [
  { key: '*', label: 'Todos' },
  { key: 'industria', label: 'Industria' },
  { key: 'agroindustria', label: 'Agroindustria' },
  { key: 'comercial', label: 'Comercial' },
  { key: 'energia', label: 'Energía y normativa' },
];

export const blogPosts = [
  {
    slug: 'que-es-usuario-libre',
    title: '¿Qué es un Usuario Libre y cuándo conviene serlo?',
    excerpt:
      'Todo lo que necesitas saber sobre la condición de Usuario Libre: requisitos, beneficios, obligaciones y cómo evaluar si te conviene cambiar.',
    category: 'Mercado eléctrico',
    date: '2025-11-18',
    readTime: '6 min',
    image: 'img/blog/blog-1.svg',
    body: [
      {
        h: 'La definición, en simple',
        p: [
          'En el mercado eléctrico peruano, un Usuario Libre es aquel cliente que tiene una demanda contratada igual o superior a 100 kW y está conectado en media tensión. Esa condición le permite comprar su energía directamente a un generador o comercializador, en lugar de hacerlo a la empresa distribuidora bajo tarifas reguladas.',
          'El mercado libre existe precisamente para que los grandes consumidores puedan negociar mejores condiciones. Pero esa libertad viene acompañada de responsabilidades técnicas y documentales muy específicas.',
        ],
      },
      {
        h: 'Qué ganas al ser Usuario Libre',
        p: [
          'El beneficio principal es económico: al negociar directamente el precio de la energía, muchas empresas logran reducciones significativas en su facturación mensual. Además, pueden acceder a esquemas de suministro a plazo fijo que dan previsibilidad al costo energético.',
          'También hay beneficios operativos: al estar obligado a instalar sistemas de medición y rechazo de carga, la empresa gana visibilidad sobre su consumo y mejora su gestión energética.',
        ],
        list: [
          'Precio de energía negociado directamente con el proveedor.',
          'Previsibilidad del costo energético con contratos de plazo.',
          'Mayor información sobre la curva de carga de la planta.',
          'Mejora de la eficiencia energética como efecto indirecto.',
        ],
      },
      {
        h: 'Las obligaciones que no puedes ignorar',
        p: [
          'Aquí es donde muchas empresas fallan. Ser Usuario Libre implica cumplir con los Procedimientos Técnicos de OSINERGMIN y con las disposiciones del COES. Las más relevantes son el esquema de rechazo de carga, la limitación de potencia contratada, la protección de falla a tierra y los sistemas de medición de energía con registro.',
          'El incumplimiento puede derivar en sanciones económicas e incluso en la pérdida de la condición de Usuario Libre, lo que obliga a volver al mercado regulado en condiciones normalmente menos favorables.',
        ],
      },
      {
        h: '¿Cuándo conviene cambiar?',
        p: [
          'No siempre conviene. La respuesta depende de tu perfil de consumo, tu curva de carga, el nivel de tensión de conexión y las ofertas disponibles en el mercado en el momento de la evaluación.',
          'Lo recomendable es analizar la facturación de los últimos meses, proyectar el consumo futuro y comparar escenarios. En Senergy hacemos esa primera evaluación sin costo, para que la decisión se tome con información y no con suposiciones.',
        ],
      },
    ],
  },
  {
    slug: 'energia-reactiva-ahorro',
    title: 'Energía reactiva: el ítem invisible que encarece tu factura',
    excerpt:
      'El recargo por energía reactiva suele pasar desapercibido. Te explicamos cómo detectarlo y cómo un banco de condensadores lo elimina.',
    category: 'Eficiencia energética',
    date: '2025-10-02',
    readTime: '5 min',
    image: 'img/blog/blog-2.svg',
    body: [
      {
        h: 'Qué es la energía reactiva',
        p: [
          'Cuando una instalación tiene muchos motores, transformadores y equipos de inducción, parte de la energía que circula no realiza trabajo útil: se usa para generar los campos magnéticos que esos equipos necesitan para funcionar. Esa es la energía reactiva.',
          'La energía reactiva circula por las mismas líneas y transformadores que la energía activa, ocupando capacidad y generando pérdidas. Por eso las distribuidoras penalizan su consumo cuando supera ciertos límites.',
        ],
      },
      {
        h: 'Cómo detectar el recargo en tu factura',
        p: [
          'Busca en tu factura eléctrica los conceptos de "energía reactiva" o "exceso de energía reactiva". Si aparecen, estás pagando por algo que tu instalación podría compensar localmente.',
          'Otro indicador es el factor de potencia. Si tu instalación opera por debajo de 0.95, es muy probable que exista un recargo. Una lectura de energía y demanda de los últimos meses es suficiente para confirmarlo.',
        ],
        list: [
          'Revisa los ítems de energía reactiva en la factura.',
          'Compara el factor de potencia con el límite contractual.',
          'Identifica los equipos de inducción y su horario de operación.',
          'Solicita un análisis de curva de carga.',
        ],
      },
      {
        h: 'La solución: banco de condensadores',
        p: [
          'Un banco de condensadores compensa la energía reactiva en el punto de conexión, de manera que la distribuidora deja de facturarla. Es una de las inversiones con retorno más rápido que existen en gestión energética.',
          'El dimensionamiento es clave. Un banco mal calculado puede sobrecorriger el factor de potencia, generar sobretensiones y amplificar armónicos. Por eso el diseño siempre debe partir de la medición real de la planta.',
        ],
      },
      {
        h: 'Resultados que puedes esperar',
        p: [
          'En instalaciones con recargo activo, la eliminación del ítem de energía reactiva es inmediata y se refleja desde la factura siguiente. El retorno de inversión típico de un banco de condensadores está entre 6 y 18 meses.',
          'Además del ahorro directo, se liberan transformadores y conductores, se reducen pérdidas por efecto Joule y mejora el perfil de tensión de la instalación.',
        ],
      },
    ],
  },
  {
    slug: 'mantenimiento-predictivo-subestaciones',
    title: 'Mantenimiento predictivo de subestaciones: 5 mediciones clave',
    excerpt:
      'Termografía, DGA, factor de potencia, resistencia de aislamiento y pruebas de relés: las mediciones que anticipan la mayoría de fallas.',
    category: 'Mantenimiento',
    date: '2025-08-21',
    readTime: '7 min',
    image: 'img/blog/blog-3.svg',
    body: [
      {
        h: 'Por qué predecir en lugar de reaccionar',
        p: [
          'Una falla en una subestación no solo cuesta el reparo: cuesta la producción detenida, los equipos dañados en cascada y, en algunos casos, la seguridad del personal. El mantenimiento predictivo busca detectar la falla mientras todavía es incipiente.',
          'El principio es simple: la mayoría de los equipos dan señales de degradación mucho antes de fallar. El trabajo está en medir esas señales y saber interpretarlas.',
        ],
      },
      {
        h: 'Las cinco mediciones que más fallas anticipan',
        p: [
          'No todas las mediciones aportan el mismo valor. Estas cinco son las que, en nuestra experiencia de campo, detectan la mayor cantidad de problemas antes de que se conviertan en paradas.',
        ],
        list: [
          'Termografía infrarroja: detecta conexiones flojas, sobrecargas y contactos degradados sin contacto físico.',
          'Cromatografía de gases disueltos en aceite (DGA): revela arcos, sobrecalentamientos y degradación del aislamiento en transformadores.',
          'Factor de potencia / tan δ: evalúa el estado del aislamiento sólido y líquido.',
          'Resistencia de aislamiento e índice de polarización: mide la humedad y la contaminación del aislamiento.',
          'Pruebas de relés con inyección secundaria: verifica que la protección realmente actuará cuando haga falta.',
        ],
      },
      {
        h: 'Con qué frecuencia medir',
        p: [
          'La frecuencia depende de la criticidad del activo, su antigüedad y las condiciones ambientales. Una subestación industrial típica se beneficia de inspección termográfica trimestral y un mantenimiento mayor anual.',
          'Los transformadores críticos merecen análisis de aceite al menos una vez al año, y con mayor frecuencia si ya presentaron señales de alerta.',
        ],
      },
      {
        h: 'Del dato a la decisión',
        p: [
          'De nada sirve acumular mediciones si no se traducen en acciones. Cada informe debe entregar hallazgos priorizados: qué es urgente, qué es programable y qué está en buen estado.',
          'Ese es el valor real del mantenimiento predictivo: convertir información técnica en un plan de acción concreto que protege la continuidad de su operación.',
        ],
      },
    ],
  },
];
