import type { Lang, PageKey } from './content';

export interface SeoEntry { title: string; description: string }

/** Keyword-led titles (≤~60 chars) and dedicated meta descriptions (~135–160 chars) per page × locale. */
export const seo: Record<Lang, Record<PageKey, SeoEntry>> = {
  es: {
    home: { title: 'Diseño de producto e impresión 3D desde Vigo | DAMEFORMA', description: 'DAMEFORMA diseña y fabrica piezas a medida en Vigo: impresión 3D online, prototipado y pequeñas series para empresas y particulares de España y Europa.' },
    solutions: { title: 'Diseño, impresión 3D y prototipado a medida | DAMEFORMA', description: 'Servicios de diseño de producto, impresión 3D y prototipado a medida desde Vigo, en remoto para España y Europa. Empieza con una foto o unas medidas.' },
    business: { title: 'Piezas y accesorios a medida para negocios | DAMEFORMA', description: 'Soportes, expositores, señalética y adaptadores a medida para negocios: objetos funcionales que mejoran tu espacio y la experiencia de tus clientes.' },
    modular: { title: 'Organizadores y sistemas modulares a medida | DAMEFORMA', description: 'Organizadores, bandejas y sistemas modulares hechos a medida para tu casa, escritorio o taller. Diseñados según tu espacio y tu manera de trabajar.' },
    textile: { title: 'Personalización y diseño textil a medida | DAMEFORMA', description: 'Parches, emblemas y accesorios textiles personalizados con criterio de diseño. Propuestas a validar según el material y la técnica de cada proyecto.' },
    events: { title: 'Bodas y eventos en 3D: toppers y detalles | DAMEFORMA', description: 'Toppers de tarta personalizados, marcasitios, números de mesa y detalles para invitados de bodas y eventos. Desde Vigo para toda España y Europa.' },
    engineering: { title: 'Ingeniería y prototipado: piezas y recambios | DAMEFORMA', description: 'Recambios que ya no se venden, adaptadores, plantillas y prototipos funcionales. Ingeniería práctica desde Vigo para España y Europa, en remoto.' },
    projects: { title: 'Ejemplos y conceptos de piezas a medida | DAMEFORMA', description: 'Ejemplos de piezas que podemos hacer: soportes, organizadores y carcasas. Conceptos identificados como tales, hasta publicar trabajos reales.' },
    companies: { title: 'Fabricación a medida para empresas | DAMEFORMA', description: 'Prototipado y fabricación a medida para empresas: piezas, útiles y pequeñas series desde el planteamiento hasta la entrega, en remoto desde Vigo.' },
    process: { title: 'Cómo empezar un proyecto paso a paso | DAMEFORMA', description: 'Cómo trabajamos en 5 pasos: cuéntanos qué necesitas con una foto o unas medidas, diseñamos y validamos contigo, y fabricamos la pieza final.' },
    quote: { title: 'Pedir presupuesto de impresión 3D | DAMEFORMA', description: 'Pide presupuesto sin archivo 3D: envíanos una idea, una foto o unas medidas. Diseñamos y fabricamos piezas a medida para empresas y particulares.' },
    faq: { title: 'Preguntas frecuentes sobre impresión 3D | DAMEFORMA', description: 'Respuestas sobre diseño 3D, fabricación de una sola pieza, plazos y cómo calculamos un presupuesto. Empieza con una foto o unas medidas.' },
    '3d-printing': { title: 'Impresión 3D a medida desde Vigo | DAMEFORMA', description: 'Impresión 3D a medida desde Vigo para toda España y Europa: piezas funcionales, adaptadores, recambios y series cortas. Pide presupuesto sin STL.' },
    prototyping: { title: 'Prototipado rápido para empresas | DAMEFORMA', description: 'Prototipado rápido para empresas y producto: primeras versiones para probar encaje y uso antes de fabricar. Desde Vigo, en remoto para España y Europa.' },
    legal: { title: 'Aviso legal | DAMEFORMA', description: 'Aviso legal de DAMEFORMA: titular y contacto, finalidad del sitio, propiedad intelectual y responsabilidad del estudio de diseño 3D de Vigo.' },
    privacy: { title: 'Política de privacidad | DAMEFORMA', description: 'Política de privacidad de DAMEFORMA: qué datos tratamos al contactar, con qué base jurídica, cuánto los conservamos y cómo ejercer tus derechos.' },
    cookies: { title: 'Política de cookies | DAMEFORMA', description: 'Política de cookies de DAMEFORMA: la analítica opcional solo se activa con tu consentimiento y puedes cambiar tu elección cuando quieras.' }
  },
  gl: {
    home: { title: 'Deseño de produto e impresión 3D desde Vigo | DAMEFORMA', description: 'DAMEFORMA deseña e fabrica pezas á medida en Vigo: impresión 3D en liña, prototipado e pequenas series para empresas e particulares de España e Europa.' },
    solutions: { title: 'Deseño, impresión 3D e prototipado á medida | DAMEFORMA', description: 'Servizos de deseño de produto, impresión 3D e prototipado á medida desde Vigo, en remoto para España e Europa. Comeza cunha foto ou unhas medidas.' },
    business: { title: 'Pezas e accesorios á medida para negocios | DAMEFORMA', description: 'Soportes, expositores, sinalética e adaptadores á medida para negocios: obxectos funcionais que melloran o teu espazo e a experiencia dos clientes.' },
    modular: { title: 'Organizadores e sistemas modulares á medida | DAMEFORMA', description: 'Organizadores, bandexas e sistemas modulares feitos á medida para a túa casa, escritorio ou obradoiro. Deseñados segundo o teu espazo e traballo.' },
    textile: { title: 'Personalización e deseño téxtil á medida | DAMEFORMA', description: 'Parches, emblemas e accesorios téxtiles personalizados con criterio de deseño. Propostas para validar segundo o material e a técnica de cada proxecto.' },
    events: { title: 'Bodas e eventos en 3D: toppers e detalles | DAMEFORMA', description: 'Toppers de tarta personalizados, marcaprazas, números de mesa e detalles para convidados de vodas e eventos. Desde Vigo para toda España e Europa.' },
    engineering: { title: 'Enxeñaría e prototipado: pezas e recambios | DAMEFORMA', description: 'Recambios que xa non se venden, adaptadores, patróns e prototipos funcionais. Enxeñaría práctica desde Vigo para España e Europa, en remoto.' },
    projects: { title: 'Exemplos e conceptos de pezas á medida | DAMEFORMA', description: 'Exemplos de pezas que podemos facer: soportes, organizadores e carcasas. Conceptos identificados como tales, ata publicar traballos reais.' },
    companies: { title: 'Fabricación á medida para empresas | DAMEFORMA', description: 'Prototipado e fabricación á medida para empresas: pezas, útiles e pequenas series desde o planteamento ata a entrega, en remoto desde Vigo.' },
    process: { title: 'Como comezar un proxecto paso a paso | DAMEFORMA', description: 'Como traballamos en 5 pasos: cóntanos que precisas cunha foto ou unhas medidas, deseñamos e validamos contigo, e fabricamos a peza final.' },
    quote: { title: 'Pedir orzamento de impresión 3D | DAMEFORMA', description: 'Pide orzamento sen arquivo 3D: envíanos unha idea, unha foto ou unhas medidas. Deseñamos e fabricamos pezas á medida para empresas e particulares.' },
    faq: { title: 'Preguntas frecuentes sobre impresión 3D | DAMEFORMA', description: 'Respostas sobre deseño 3D, fabricación dunha soa peza, prazos e como calculamos un orzamento. Comeza cunha foto ou unhas medidas.' },
    '3d-printing': { title: 'Impresión 3D á medida desde Vigo | DAMEFORMA', description: 'Impresión 3D á medida desde Vigo para toda España e Europa: pezas funcionais, adaptadores, recambios e series curtas. Pide orzamento sen STL.' },
    prototyping: { title: 'Prototipado rápido para empresas | DAMEFORMA', description: 'Prototipado rápido para empresas e produto: primeiras versións para probar encaixe e uso antes de fabricar. Desde Vigo, en remoto para España e Europa.' },
    legal: { title: 'Aviso legal | DAMEFORMA', description: 'Aviso legal de DAMEFORMA: titular e contacto, finalidade do sitio, propiedade intelectual e responsabilidade do estudo de deseño 3D de Vigo.' },
    privacy: { title: 'Política de privacidade | DAMEFORMA', description: 'Política de privacidade de DAMEFORMA: que datos tratamos ao contactar, con que base xurídica, canto tempo os conservamos e como exercer os teus dereitos.' },
    cookies: { title: 'Política de cookies | DAMEFORMA', description: 'Política de cookies de DAMEFORMA: a analítica opcional só se activa co teu consentimento e podes cambiar a túa elección cando queiras.' }
  },
  en: {
    home: { title: 'Product design & 3D printing from Vigo | DAMEFORMA', description: 'DAMEFORMA designs and makes custom parts in Vigo: online 3D printing, prototyping and small batches for businesses and individuals across Spain and Europe.' },
    solutions: { title: 'Custom design, 3D printing & prototyping | DAMEFORMA', description: 'Product design, 3D printing and prototyping services made to measure from Vigo, remotely for Spain and Europe. Start with a photo or measurements.' },
    business: { title: 'Custom parts & accessories for businesses | DAMEFORMA', description: 'Custom stands, displays, signage and adapters for businesses: functional objects that improve your space and your customers’ experience.' },
    modular: { title: 'Custom organisers & modular systems | DAMEFORMA', description: 'Organisers, trays and modular systems made to measure for your home, desk or workshop. Designed around your space and your way of working.' },
    textile: { title: 'Custom textile design & personalisation | DAMEFORMA', description: 'Patches, emblems and textile accessories customised with design criteria. Proposals to validate according to the material and technique of each project.' },
    events: { title: 'Weddings & events in 3D: toppers and favours | DAMEFORMA', description: 'Personalised cake toppers, place cards, table numbers and guest favours for weddings and events. From Vigo for all of Spain and Europe.' },
    engineering: { title: 'Engineering & prototyping: parts & replacements | DAMEFORMA', description: 'Replacement parts no longer sold, adapters, templates and functional prototypes. Practical engineering from Vigo for Spain and Europe, remotely.' },
    projects: { title: 'Examples & concepts of custom parts | DAMEFORMA', description: 'Examples of parts we can make: stands, organisers and enclosures. Concepts clearly identified as such, until real work is published.' },
    companies: { title: 'Custom manufacturing for businesses | DAMEFORMA', description: 'Prototyping and custom manufacturing for businesses: parts, tools and small batches from brief to delivery, remotely from Vigo, Spain.' },
    process: { title: 'How to start a project, step by step | DAMEFORMA', description: 'How we work in 5 steps: tell us what you need with a photo or measurements, we design and validate together, and make the finished part.' },
    quote: { title: 'Request a 3D printing quote | DAMEFORMA', description: 'Request a quote without a 3D file: send us an idea, a photo or measurements. We design and make custom parts for businesses and individuals.' },
    faq: { title: '3D printing FAQs | DAMEFORMA', description: 'Answers about 3D design, making a single part, timelines and how we calculate a quote. Start with a photo or a few measurements.' },
    '3d-printing': { title: 'Custom 3D printing from Vigo, Spain | DAMEFORMA', description: 'Custom 3D printing from Vigo for all of Spain and Europe: functional parts, adapters, replacements and short runs. Request a quote without an STL.' },
    prototyping: { title: 'Rapid prototyping for businesses | DAMEFORMA', description: 'Rapid prototyping for businesses and products: early versions to test fit and use before production. From Vigo, remotely across Spain and Europe.' },
    legal: { title: 'Legal notice | DAMEFORMA', description: 'Legal notice of DAMEFORMA: owner and contact, purpose of this site, intellectual property and liability of the Vigo 3D design studio.' },
    privacy: { title: 'Privacy policy | DAMEFORMA', description: 'DAMEFORMA privacy policy: what data we process when you contact us, on what legal basis, how long we keep it and how to exercise your rights.' },
    cookies: { title: 'Cookie policy | DAMEFORMA', description: 'DAMEFORMA cookie policy: optional analytics only activates with your consent, and you can change your choice at any time.' }
  }
};
