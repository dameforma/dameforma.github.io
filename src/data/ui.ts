import type { Lang } from './content';

export const ui = {
  es: {
    logoLabel: 'DAMEFORMA, inicio', menu: 'Menú', close: 'Cerrar menú', navigation: 'Navegación principal',
    viewConcept: 'Ver concepto', processBlurb: 'Tú traes el contexto. Nosotros aportamos el criterio de diseño y la fabricación.',
    concepts: ['Un soporte que ordena una barra y también la experiencia.', 'Un sistema modular para trabajar mejor.', 'Una pieza difícil de encontrar, diseñada desde cero.'],
    conceptDescription: 'Concepto de diseño para un espacio de atención. Forma, uso y fabricación en una sola pieza.',
    projectNote: 'Un lenguaje de módulos que crece con el espacio.', projectPiece: 'Una solución desarrollada desde la necesidad, no desde un catálogo.',
    choose: 'Elige una opción', projectTypes: ['Solución para negocio', 'Organización modular', 'Evento o regalo personalizado', 'Pieza o recambio', 'Componente técnico', 'Prototipo', 'Personalización textil', 'Otro'],
    consent: 'Acepto que DAMEFORMA use estos datos para responder a mi solicitud.', required: 'Campo obligatorio', invalidEmail: 'Introduce un email válido.',
    noForm: 'El formulario online todavía no está configurado.', contactFallback: 'Puedes preparar tu solicitud y enviarla cuando configuremos el canal de contacto.', formNotice: 'El formulario online aún no está configurado. No se envían datos desde esta página.', externalFormNote: 'El formulario se abrirá en Google Forms. Antes de enviarlo, podrás revisar allí los datos solicitados.',
    submitExternal: 'Abrir formulario de presupuesto', emailFallback: 'Contactar por email', notFoundTitle: 'Esta forma todavía no existe.', notFoundBody: 'La página que buscas no está disponible. Podemos diseñar otra cosa.', backHome: 'Volver al inicio', b2cTitle: 'Para personas y creadores', b2cBody: 'Objetos personalizados, organización, regalos y soluciones para tu espacio.', b2bTitle: 'Para negocios y profesionales', b2bBody: 'Accesorios, componentes, útiles, prototipos y pequeñas series para necesidades reales.'
  },
  gl: {
    logoLabel: 'DAMEFORMA, inicio', menu: 'Menú', close: 'Pechar menú', navigation: 'Navegación principal',
    viewConcept: 'Ver concepto', processBlurb: 'Ti achegas o contexto. Nós achegamos o criterio de deseño e a fabricación.',
    concepts: ['Un soporte que ordena unha barra e tamén a experiencia.', 'Un sistema modular para traballar mellor.', 'Unha peza difícil de atopar, deseñada desde cero.'],
    conceptDescription: 'Concepto de deseño para un espazo de atención. Forma, uso e fabricación nunha soa peza.',
    projectNote: 'Unha linguaxe de módulos que medra co espazo.', projectPiece: 'Unha solución desenvolvida desde a necesidade, non desde un catálogo.',
    choose: 'Escolle unha opción', projectTypes: ['Solución para negocio', 'Organización modular', 'Evento ou agasallo personalizado', 'Peza ou recambio', 'Compoñente técnico', 'Prototipo', 'Personalización téxtil', 'Outro'],
    consent: 'Acepto que DAMEFORMA use estes datos para responder á miña solicitude.', required: 'Campo obrigatorio', invalidEmail: 'Introduce un email válido.',
    noForm: 'O formulario online aínda non está configurado.', contactFallback: 'Podes preparar a túa solicitude e enviala cando configuremos a canle de contacto.', formNotice: 'O formulario online aínda non está configurado. Non se envían datos desde esta páxina.', externalFormNote: 'O formulario abrirase en Google Forms. Antes de envialo, poderás revisar alí os datos solicitados.',
    submitExternal: 'Abrir formulario de orzamento', emailFallback: 'Contactar por email', notFoundTitle: 'Esta forma aínda non existe.', notFoundBody: 'A páxina que buscas non está dispoñible. Podemos deseñar outra cousa.', backHome: 'Volver ao inicio', b2cTitle: 'Para persoas e creadoras', b2cBody: 'Obxectos personalizados, organización, agasallos e solucións para o teu espazo.', b2bTitle: 'Para negocios e profesionais', b2bBody: 'Accesorios, compoñentes, útiles, prototipos e pequenas series para necesidades reais.'
  },
  en: {
    logoLabel: 'DAMEFORMA, home', menu: 'Menu', close: 'Close menu', navigation: 'Main navigation',
    viewConcept: 'View concept', processBlurb: 'You bring the context. We bring the design thinking and the making.',
    concepts: ['A stand that organises a counter and the experience around it.', 'A modular system for better work.', 'A difficult-to-find part, designed from scratch.'],
    conceptDescription: 'A design concept for a customer-facing space. Form, use and making in one piece.',
    projectNote: 'A modular language that grows with the space.', projectPiece: 'A solution developed from a need, not from a catalogue.',
    choose: 'Choose an option', projectTypes: ['Business solution', 'Modular organisation', 'Event or personalised gift', 'Part or replacement', 'Technical component', 'Prototype', 'Textile customisation', 'Other'],
    consent: 'I agree that DAMEFORMA may use these details to respond to my request.', required: 'Required field', invalidEmail: 'Enter a valid email address.',
    noForm: 'The online form is not configured yet.', contactFallback: 'You can prepare your request and send it once a contact channel is configured.', formNotice: 'The online form is not configured yet. No information is sent from this page.', externalFormNote: 'The form will open in Google Forms. You can review the requested information there before submitting it.',
    submitExternal: 'Open quote form', emailFallback: 'Contact by email', notFoundTitle: 'This form does not exist yet.', notFoundBody: 'The page you are looking for is not available. We can design something else.', backHome: 'Back to home', b2cTitle: 'For people and makers', b2cBody: 'Custom objects, organisation, gifts and solutions for your space.', b2bTitle: 'For businesses and professionals', b2bBody: 'Accessories, components, jigs, prototypes and small batches for real needs.'
  }
} as const;

export type UiCopy = typeof ui[Lang];
export const getUi = (lang: Lang): UiCopy => ui[lang];
