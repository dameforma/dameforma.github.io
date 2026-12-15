import type { Lang, PageKey } from './content';

export const ui = {
  es: {
    logoLabel: 'DAMEFORMA, inicio', homeSuffix: ', inicio', descriptor: 'Diseño a medida · Vigo', footerTagline: 'Le damos forma a tus ideas y piezas a medida.',
    menu: 'Menú', close: 'Cerrar menú', navigation: 'Navegación principal', footerNav: 'Pie de página', breadcrumbLabel: 'Migas de pan', skipLink: 'Ir al contenido', currentLanguage: 'idioma actual',
    langNames: { es: 'Español', gl: 'Galego', en: 'English' } as Record<Lang, string>,
    viewConcept: 'Ver ejemplo relacionado', examplesAll: 'Ver todos los ejemplos', processBlurb: 'Tú traes el contexto. Nosotros aportamos el criterio de diseño y la fabricación.',
    atGlanceTitle: 'DAMEFORMA, de un vistazo',
    atGlance: ['Estudio de diseño de producto, impresión 3D y prototipado con base en Vigo', 'Trabajamos en remoto para empresas y particulares de España y Europa', 'Piezas únicas y pequeñas series: del prototipo a la pieza final', 'Impresión 3D FDM: PLA, PETG, ABS, ASA, TPU, PC y nailon, con fibra de carbono cuando hace falta', 'Prototipos con electrónica: ESP32, Arduino y Raspberry Pi', 'Empieza con una idea, una foto o unas medidas — no necesitas un archivo 3D', 'Idiomas: español, galego e inglés'],
    needCards: [
      { title: 'Bodas, eventos y casa', examples: ['Un topper con vuestros nombres para la tarta', 'Marcasitios para vuestra mesa', 'Un recuerdo para cada invitado'], links: ['events', 'modular', 'textile'] as PageKey[] },
      { title: 'Para tu negocio o taller', examples: ['Un soporte para tu menú o tu QR', 'Letreros y etiquetas de tu espacio', 'Piezas para tu forma de trabajar'], links: ['business', 'companies'] as PageKey[] },
      { title: 'Esa pieza que ya no encuentras', examples: ['El repuesto que ya no venden', 'Un adaptador entre dos piezas', 'Una carcasa hecha desde cero'], links: ['engineering', '3d-printing'] as PageKey[] },
      { title: 'Una primera versión para probar', examples: ['Un prototipo para validar tu idea', 'Comprobar encaje y uso', 'Ajustar antes de fabricar en serio'], links: ['prototyping', 'solutions'] as PageKey[] }
    ],
    steps3: [
      { title: 'Cuéntanoslo', body: 'Una foto, unas medidas o simplemente un problema: cuéntanos qué tienes, también un archivo STL si ya lo tienes.' },
      { title: 'Lo diseñamos y lo validas', body: 'Preparamos la propuesta y ajustamos contigo antes de fabricar.' },
      { title: 'Lo fabricamos y te lo entregamos', body: 'Convertimos el diseño validado en un objeto útil, listo para usar.' }
    ],
    concepts: ['Un soporte para enseñar tu menú', 'Un organizador que crece con tu taller', 'Una carcasa electrónica hecha desde cero'],
    conceptDescription: 'Problema: un mostrador desordenado. Objeto: un soporte a medida para el menú, las cartas y el QR.',
    projectNote: 'Problema: herramientas sin sitio fijo. Objeto: un sistema modular que crece con tu taller.',
    projectPiece: 'Problema: una carcasa que no se encuentra. Objeto: una pieza diseñada desde cero para tu equipo.',
    exampleAlts: ['Imagen conceptual de soportes QR y para tablet a medida en un mostrador.', 'Imagen conceptual de un organizador modular de escritorio a medida.', 'Imagen conceptual de un prototipo de carcasa electrónica a medida.'],
    weddingConcept: 'Marcasitios y números de mesa para vuestra boda', weddingBody: 'Problema: una mesa sin personalidad. Objeto: marcasitios, número de mesa y detalles a juego para vuestro gran día.', weddingAlt: 'Imagen conceptual de una mesa de boda con marcasitio, número de mesa y detalles en forma de corazón.',
    eventIntakeTitle: 'Para pedir presupuesto, prepara:', eventIntakeItems: ['La fecha del evento', 'Nombres: de la pareja y lista de invitados (aproximada para empezar)', 'Cantidades aproximadas (invitados y mesas)', 'Una foto de referencia o el estilo que te gusta'], eventIntakeNote: 'Revisamos nombres, fecha y diseño contigo antes de fabricar la serie.', eventsCompanyHint: '¿Evento de empresa? También hacemos piezas para eventos corporativos:',
    includesHeading: 'Qué incluye', relatedTitle: 'Servicios relacionados',
    noForm: 'Escríbenos directamente', formReady: 'Solicitud de presupuesto', quoteChecklistTitle: 'Qué preparar antes de escribirnos', whatNext: 'Recibiremos tu mensaje y te diremos cómo plantearíamos tu pieza. Prepara estos datos al máximo de lo que sepas:',
    contactFallback: 'Si prefieres, también puedes contactar directamente por email.', formNotice: 'El formulario online aún no está disponible en tu idioma. Envíanos estos datos por email, con el asunto ya preparado, y te responderemos.', externalFormNote: 'El formulario se abrirá en Google Forms. Allí podrás revisar los datos, aceptar la política de privacidad y enviar la solicitud.',
    newTabNote: '(se abre en una pestaña nueva)', mailSubject: 'DAMEFORMA — Solicitud de presupuesto',
    submitExternal: 'Abrir formulario de presupuesto', emailFallback: 'Contactar por email', notFoundTitle: 'Esta forma todavía no existe.', notFoundBody: 'La página que buscas no está disponible. Elige tu idioma para volver al inicio.', backHome: 'Volver al inicio',
    instagramTitle: 'En Instagram, día a día', instagramLead: 'El taller en marcha: piezas, pruebas y algún que otro cable rebelde. Síguenos y cuéntanos qué necesitas que hagamos.', instagramFollow: 'Seguir en Instagram', instagramViewPost: 'Ver publicación', instagramPrev: 'Publicaciones anteriores', instagramNext: 'Publicaciones siguientes'
  },
  gl: {
    logoLabel: 'DAMEFORMA, inicio', homeSuffix: ', inicio', descriptor: 'Deseño á medida · Vigo', footerTagline: 'Dámoslle forma ás túas ideas e pezas á medida.',
    menu: 'Menú', close: 'Pechar menú', navigation: 'Navegación principal', footerNav: 'Pé de páxina', breadcrumbLabel: 'Migallas de pan', skipLink: 'Ir ao contido', currentLanguage: 'idioma actual',
    langNames: { es: 'Español', gl: 'Galego', en: 'English' } as Record<Lang, string>,
    viewConcept: 'Ver exemplo relacionado', examplesAll: 'Ver todos os exemplos', processBlurb: 'Ti achegas o contexto. Nós achegamos o criterio de deseño e a fabricación.',
    atGlanceTitle: 'DAMEFORMA, dunha ollada',
    atGlance: ['Estudio de deseño de produto, impresión 3D e prototipado con base en Vigo', 'Traballamos en remoto para empresas e particulares de España e Europa', 'Pezas únicas e pequenas series: do prototipo á peza final', 'Impresión 3D FDM: PLA, PETG, ABS, ASA, TPU, PC e nailon, con fibra de carbono cando fai falta', 'Prototipos con electrónica: ESP32, Arduino e Raspberry Pi', 'Comeza cunha idea, unha foto ou unhas medidas — non precisas un arquivo 3D', 'Idiomas: español, galego e inglés'],
    needCards: [
      { title: 'Bodas, eventos e casa', examples: ['Un topper cos vosos nomes para a tarta', 'Marcaprazas para a vosa mesa', 'Un recordo para cada convidado'], links: ['events', 'modular', 'textile'] as PageKey[] },
      { title: 'Para o teu negocio ou obradoiro', examples: ['Un soporte para o teu menú ou o teu QR', 'Letreiros e etiquetas do teu espazo', 'Pezas para a túa maneira de traballar'], links: ['business', 'companies'] as PageKey[] },
      { title: 'Esa peza que xa non atopas', examples: ['A peza de reposto que xa non venden', 'Un adaptador entre dúas pezas', 'Unha carcasa feita desde cero'], links: ['engineering', '3d-printing'] as PageKey[] },
      { title: 'Unha primeira versión para probar', examples: ['Un prototipo para validar a túa idea', 'Comprobar encaixe e uso', 'Axustar antes de fabricar en serio'], links: ['prototyping', 'solutions'] as PageKey[] }
    ],
    steps3: [
      { title: 'Cóntanoslo', body: 'Unha foto, unhas medidas ou simplemente un problema: cóntanos que tes, tamén un arquivo STL se xa o tes.' },
      { title: 'Deseñámolo e valídaslo', body: 'Preparamos a proposta e axustamos contigo antes de fabricar.' },
      { title: 'Fabricámolo e entregámolo', body: 'Convertimos o deseño validado nun obxecto útil, listo para usar.' }
    ],
    concepts: ['Un soporte para amosar o teu menú', 'Un organizador que medra co teu obradoiro', 'Unha carcasa electrónica feita desde cero'],
    conceptDescription: 'Problema: un mostrador desordenado. Obxecto: un soporte á medida para o menú, as cartas e o QR.',
    projectNote: 'Problema: ferramentas sen sitio fixo. Obxecto: un sistema modular que medra co teu obradoiro.',
    projectPiece: 'Problema: unha carcasa que non se atopa. Obxecto: unha peza deseñada desde cero para o teu equipo.',
    exampleAlts: ['Imaxe conceptual de soportes QR e para tablet á medida nun mostrador.', 'Imaxe conceptual dun organizador modular de escritorio á medida.', 'Imaxe conceptual dun prototipo de carcasa electrónica á medida.'],
    weddingConcept: 'Marcaprazas e números de mesa para a vosa voda', weddingBody: 'Problema: unha mesa sen personalidade. Obxecto: marcaprazas, número de mesa e detalles a xogo para o voso gran día.', weddingAlt: 'Imaxe conceptual dunha mesa de voda con marcaprazas, número de mesa e detalles en forma de corazón.',
    eventIntakeTitle: 'Para pedir orzamento, prepara:', eventIntakeItems: ['A data do evento', 'Nomes: da parella e lista de convidados (aproximada para empezar)', 'Cantidades aproximadas (convidados e mesas)', 'Unha foto de referencia ou o estilo que che gusta'], eventIntakeNote: 'Revisamos nomes, data e deseño contigo antes de fabricar a serie.', eventsCompanyHint: 'Evento de empresa? Tamén facemos pezas para eventos corporativos:',
    includesHeading: 'Que inclúe', relatedTitle: 'Servizos relacionados',
    noForm: 'Escríbenos directamente', formReady: 'Solicitude de orzamento', quoteChecklistTitle: 'Que preparar antes de escribirnos', whatNext: 'Recibiremos a túa mensaxe e dirémosche como plantexaríamos a túa peza. Prepara estes datos ao máximo do que saibas:',
    contactFallback: 'Se o prefires, tamén podes contactar directamente por correo electrónico.', formNotice: 'O formulario online aínda non está dispoñible no teu idioma. Envíanos estes datos por email, co asunto xa preparado, e responderémosche.', externalFormNote: 'O formulario abrirase en Google Forms. Alí poderás revisar os datos, aceptar a política de privacidade e enviar a solicitude.',
    newTabNote: '(ábrase nunha lapela nova)', mailSubject: 'DAMEFORMA — Solicitude de orzamento',
    submitExternal: 'Abrir formulario de orzamento', emailFallback: 'Contactar por email', notFoundTitle: 'Esta forma aínda non existe.', notFoundBody: 'A páxina que buscas non está dispoñible. Escolle o teu idioma para volver ao inicio.', backHome: 'Volver ao inicio',
    instagramTitle: 'En Instagram, día a día', instagramLead: 'O obradoiro en marcha: pezas, probas e algún que outro cable rebelde. Síguenos e cóntanos que precisas que fagamos.', instagramFollow: 'Seguir en Instagram', instagramViewPost: 'Ver publicación', instagramPrev: 'Publicacións anteriores', instagramNext: 'Publicacións seguintes'
  },
  en: {
    logoLabel: 'DAMEFORMA, home', homeSuffix: ', home', descriptor: 'Custom design · Vigo', footerTagline: 'We give form to your ideas and custom parts.',
    menu: 'Menu', close: 'Close menu', navigation: 'Main navigation', footerNav: 'Footer', breadcrumbLabel: 'Breadcrumb', skipLink: 'Skip to content', currentLanguage: 'current language',
    langNames: { es: 'Español', gl: 'Galego', en: 'English' } as Record<Lang, string>,
    viewConcept: 'See a related example', examplesAll: 'See all examples', processBlurb: 'You bring the context. We bring the design thinking and the making.',
    atGlanceTitle: 'DAMEFORMA at a glance',
    atGlance: ['Product design, 3D printing and prototyping studio based in Vigo', 'We work remotely for businesses and individuals across Spain and Europe', 'One-off parts and small batches: from prototype to finished piece', 'FDM 3D printing: PLA, PETG, ABS, ASA, TPU, PC and nylon, with carbon fibre when needed', 'Prototypes with electronics: ESP32, Arduino and Raspberry Pi', 'Start with an idea, a photo or measurements — you don’t need a 3D file', 'Languages: Spanish, Galician and English'],
    needCards: [
      { title: 'Weddings, events and home', examples: ['Cake topper with both your names', 'Place cards for your table', 'A keepsake for every guest'], links: ['events', 'modular', 'textile'] as PageKey[] },
      { title: 'For your business or workshop', examples: ['A stand for your menu or QR code', 'Signs and labels for your space', 'Parts for how you work'], links: ['business', 'companies'] as PageKey[] },
      { title: 'That part you can no longer find', examples: ['The replacement part no longer sold', 'An adapter between two parts', 'An enclosure made from scratch'], links: ['engineering', '3d-printing'] as PageKey[] },
      { title: 'A first version to test', examples: ['A prototype to validate your idea', 'Check fit and use', 'Refine before making for real'], links: ['prototyping', 'solutions'] as PageKey[] }
    ],
    steps3: [
      { title: 'Tell us about it', body: 'A photo, some measurements or simply a problem: tell us what you have, including an STL file if you already have one.' },
      { title: 'We design it and you validate it', body: 'We shape the proposal and refine it with you before making.' },
      { title: 'We make it and deliver it', body: 'We turn the validated design into a useful object, ready to use.' }
    ],
    concepts: ['A stand to show your menu', 'An organiser that grows with your workshop', 'An electronic enclosure made from scratch'],
    conceptDescription: 'Problem: a cluttered counter. Object: a custom stand for the menu, lists and QR code.',
    projectNote: 'Problem: tools without a fixed place. Object: a modular system that grows with your workshop.',
    projectPiece: 'Problem: an enclosure that cannot be found. Object: a part designed from scratch for your equipment.',
    exampleAlts: ['Concept visual of custom QR and tablet stands for a business counter.', 'Concept visual of a modular custom desk organiser.', 'Concept visual of a custom electronic enclosure prototype.'],
    weddingConcept: 'Place cards and table numbers for your wedding', weddingBody: 'Problem: a table without personality. Object: matching place cards, table number and favours for your big day.', weddingAlt: 'Concept visual of a wedding table with a place card holder, table number and heart favours.',
    eventIntakeTitle: 'To request a quote, prepare:', eventIntakeItems: ['The event date', 'Names: both of you plus a guest list (approximate to start)', 'Approximate quantities (guests and tables)', 'A reference photo or the style you like'], eventIntakeNote: 'We review names, date and design with you before making the batch.', eventsCompanyHint: 'Company event? We also make pieces for corporate events:',
    includesHeading: 'What this includes', relatedTitle: 'Related services',
    noForm: 'Write to us directly', formReady: 'Quote request', quoteChecklistTitle: 'What to prepare before writing to us', whatNext: 'We will receive your message and tell you how we would approach your part. Prepare these details as far as you know them:',
    contactFallback: 'If you prefer, you can also contact us directly by email.', formNotice: 'The online form is not available in your language yet. Send us these details by email with the subject already prepared, and we will reply.', externalFormNote: 'The form will open in Google Forms. There you can review the details, accept the privacy policy and submit your request.',
    newTabNote: '(opens in a new tab)', mailSubject: 'DAMEFORMA — Quote request',
    submitExternal: 'Open quote form', emailFallback: 'Contact by email', notFoundTitle: 'This form does not exist yet.', notFoundBody: 'The page you are looking for is not available. Choose your language to go home.', backHome: 'Back to home',
    instagramTitle: 'On Instagram, day to day', instagramLead: 'The workshop in motion: parts, tests and the odd rebellious cable. Follow us and tell us what you need made.', instagramFollow: 'Follow on Instagram', instagramViewPost: 'View post', instagramPrev: 'Previous posts', instagramNext: 'Next posts'
  }
} as const;

export type UiCopy = (typeof ui)[Lang];
export const getUi = (lang: Lang): UiCopy => ui[lang] as UiCopy;
