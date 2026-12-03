import type { Lang, PageKey } from './content';

type Section = { heading: string; paragraphs: string[]; bullets?: string[] };
type Policy = { notice?: string; sections: Section[] };

const policies: Record<Lang, Partial<Record<'legal' | 'privacy' | 'cookies', Policy>>> = {
  es: {
    legal: {
      notice: 'La identidad legal y el domicilio profesional de la persona titular están pendientes de incorporación. Este aviso es provisional y se completará cuando se faciliten esos datos.',
      sections: [
        { heading: 'Titular y contacto', paragraphs: ['DAMEFORMA es la marca bajo la que se ofrecen servicios remotos de diseño de producto, impresión 3D y prototipado desde Vigo, Galicia, para España y Europa.', 'Correo de contacto: dameformasolutions@gmail.com. El nombre legal y el domicilio profesional de la persona titular se publicarán aquí cuando estén disponibles.'] },
        { heading: 'Finalidad del sitio', paragraphs: ['Este sitio informa sobre los servicios de DAMEFORMA y permite contactar para plantear consultas o solicitar presupuestos. Los ejemplos señalados como conceptos son imágenes ilustrativas y no encargos reales.'] },
        { heading: 'Propiedad intelectual y uso', paragraphs: ['Los contenidos del sitio no se pueden reproducir, distribuir o reutilizar con fines comerciales sin autorización de sus titulares. Las imágenes identificadas como conceptos no representan trabajos reales.'] },
        { heading: 'Responsabilidad', paragraphs: ['La información del sitio es general y puede actualizarse. La viabilidad, materiales, precio y plazo de cada encargo se valoran individualmente antes de aceptar el trabajo.'] }
      ]
    },
    privacy: {
      notice: 'Pendiente de completar la identidad y el domicilio profesional de la persona responsable. Las consultas recibidas por correo se usan únicamente para atender y gestionar la solicitud; la newsletter no está activa.',
      sections: [
        { heading: 'Responsable del tratamiento', paragraphs: ['La actividad se ofrece bajo la marca DAMEFORMA por una persona física. Su nombre legal y domicilio profesional están pendientes de publicación. Contacto: dameformasolutions@gmail.com.'] },
        { heading: 'Datos y finalidades', paragraphs: ['Si escribes al correo de contacto, trataremos los datos que incluyas para responder a tu consulta, preparar un presupuesto y, si aceptas un encargo, gestionar la relación profesional.', 'No hay newsletter activa. Si se ofrece en el futuro, la suscripción será voluntaria, separada de las solicitudes de presupuesto y revocable en cualquier momento.'] },
        { heading: 'Base jurídica', paragraphs: ['Atender una consulta y preparar un presupuesto se basa en las medidas precontractuales solicitadas por la persona interesada. La gestión de un encargo se basa en la ejecución de la relación contractual y el cumplimiento de obligaciones legales. La analítica se activa únicamente si aceptas expresamente.'] },
        { heading: 'Conservación', paragraphs: ['Las consultas que no se conviertan en encargo se conservarán hasta 12 meses desde el último contacto y después se eliminarán, salvo que deban mantenerse para atender una reclamación o cumplir una obligación legal. Los documentos relativos a encargos se conservarán durante los plazos legales aplicables.'] },
        { heading: 'Destinatarios y servicios', paragraphs: ['El proveedor de correo electrónico procesa los mensajes enviados a la dirección de contacto. Si aceptas analítica, Google Tag Manager y Google Analytics 4 se cargan para medir el uso del sitio. La configuración concreta de etiquetas y las condiciones aplicables de los proveedores deben revisarse antes de habilitar nuevos tratamientos.'] },
        { heading: 'Tus derechos', paragraphs: ['Puedes solicitar acceso, rectificación, supresión, limitación u oposición al tratamiento, y ejercer los demás derechos reconocidos por la normativa, escribiendo a dameformasolutions@gmail.com. Puedes retirar el consentimiento de analítica en cualquier momento desde “Configurar analítica” en el pie del sitio. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos.'] }
      ]
    },
    cookies: {
      sections: [
        { heading: 'Analítica opcional', paragraphs: ['Google Tag Manager y Google Analytics 4 solo se cargan después de que aceptes la analítica en el aviso de consentimiento. Si la rechazas, esas etiquetas no se cargan. La elección se guarda en el almacenamiento local del navegador para recordar tu preferencia; este almacenamiento es necesario para conservar la elección y no se usa para publicidad.'] },
        { heading: 'Cambiar tu elección', paragraphs: ['Puedes cambiar o retirar tu elección en cualquier momento con el control “Configurar analítica” del pie de página. Al retirar el consentimiento, se registra el estado de rechazo y las etiquetas de analítica deben respetarlo.'] },
        { heading: 'Etiquetas de terceros', paragraphs: ['La medición utiliza Google Tag Manager y Google Analytics 4. Las cookies y demás tecnologías que se establezcan tras aceptar dependen de la configuración activa de esas etiquetas. No se usa analítica antes de aceptar. La lista detallada de nombres y duración debe revisarse si cambia la configuración del contenedor.'] }
      ]
    }
  },
  gl: {
    legal: {
      notice: 'A identidade legal e o domicilio profesional da persoa titular están pendentes de incorporación. Este aviso é provisional e completarase cando se faciliten eses datos.',
      sections: [
        { heading: 'Titular e contacto', paragraphs: ['DAMEFORMA é a marca baixo a que se ofrecen servizos remotos de deseño de produto, impresión 3D e prototipado desde Vigo, Galicia, para España e Europa.', 'Correo de contacto: dameformasolutions@gmail.com. O nome legal e o domicilio profesional da persoa titular publicaranse aquí cando estean dispoñibles.'] },
        { heading: 'Finalidade do sitio', paragraphs: ['Este sitio informa sobre os servizos de DAMEFORMA e permite contactar para formular consultas ou solicitar orzamentos. Os exemplos identificados como conceptos son ilustrativos e non son encargos reais.'] },
        { heading: 'Propiedade intelectual e uso', paragraphs: ['Os contidos do sitio non se poden reproducir, distribuír nin reutilizar con fins comerciais sen autorización das persoas titulares. As imaxes identificadas como conceptos non representan traballos reais.'] },
        { heading: 'Responsabilidade', paragraphs: ['A información do sitio é xeral e pode actualizarse. A viabilidade, os materiais, o prezo e o prazo de cada encargo valóranse individualmente antes de aceptar o traballo.'] }
      ]
    },
    privacy: {
      notice: 'Queda pendente completar a identidade e o domicilio profesional da persoa responsable. As consultas recibidas por correo úsanse só para atender e xestionar a solicitude; a newsletter non está activa.',
      sections: [
        { heading: 'Responsable do tratamento', paragraphs: ['A actividade ofrécese baixo a marca DAMEFORMA por unha persoa física. O seu nome legal e domicilio profesional están pendentes de publicación. Contacto: dameformasolutions@gmail.com.'] },
        { heading: 'Datos e finalidades', paragraphs: ['Se escribes ao correo de contacto, trataremos os datos que inclúas para responder á consulta, preparar un orzamento e, se aceptas un encargo, xestionar a relación profesional.', 'Non hai newsletter activa. Se se ofrece no futuro, a subscrición será voluntaria, separada das solicitudes de orzamento e poderase retirar en calquera momento.'] },
        { heading: 'Base xurídica', paragraphs: ['Atender unha consulta e preparar un orzamento baséase nas medidas precontractuais solicitadas pola persoa interesada. A xestión dun encargo baséase na relación contractual e no cumprimento das obrigas legais. A analítica actívase só se a aceptas expresamente.'] },
        { heading: 'Conservación', paragraphs: ['As consultas que non se convertan en encargo conservaranse ata 12 meses desde o último contacto e despois eliminaranse, salvo que deban gardarse para atender unha reclamación ou cumprir unha obriga legal. Os documentos relativos a encargos conservaranse durante os prazos legais aplicables.'] },
        { heading: 'Destinatarios e servizos', paragraphs: ['O provedor do correo electrónico procesa as mensaxes enviadas ao enderezo de contacto. Se aceptas a analítica, Google Tag Manager e Google Analytics 4 cárganse para medir o uso do sitio. A configuración concreta das etiquetas e as condicións dos provedores deben revisarse antes de habilitar novos tratamentos.'] },
        { heading: 'Os teus dereitos', paragraphs: ['Podes solicitar acceso, rectificación, supresión, limitación ou oposición ao tratamento, e exercer os demais dereitos recoñecidos pola normativa, escribindo a dameformasolutions@gmail.com. Podes retirar o consentimento da analítica desde “Configurar analítica” no pé do sitio. Tamén podes reclamar ante a Axencia Española de Protección de Datos.'] }
      ]
    },
    cookies: {
      sections: [
        { heading: 'Analítica opcional', paragraphs: ['Google Tag Manager e Google Analytics 4 só se cargan despois de aceptar a analítica no aviso de consentimento. Se a rexeitas, esas etiquetas non se cargan. A elección gárdase no almacenamento local do navegador para lembrar a preferencia; este almacenamento é necesario para conservar a elección e non se usa para publicidade.'] },
        { heading: 'Cambiar a túa elección', paragraphs: ['Podes cambiar ou retirar a túa elección en calquera momento co control “Configurar analítica” do pé da páxina. Ao retirar o consentimento, rexístrase o rexeitamento e as etiquetas de analítica deben respectalo.'] },
        { heading: 'Etiquetas de terceiros', paragraphs: ['A medición utiliza Google Tag Manager e Google Analytics 4. As cookies e outras tecnoloxías que se establezan despois de aceptar dependen da configuración activa desas etiquetas. Non se usa analítica antes de aceptar. A lista detallada de nomes e duración debe revisarse se cambia a configuración do contedor.'] }
      ]
    }
  },
  en: {
    legal: {
      notice: 'The legal identity and business address of the person responsible are pending. This notice is provisional and will be completed when those details are provided.',
      sections: [
        { heading: 'Owner and contact', paragraphs: ['DAMEFORMA is the brand under which remote product design, 3D printing and prototyping services are offered from Vigo, Galicia, for Spain and Europe.', 'Contact email: dameformasolutions@gmail.com. The owner’s legal name and business address will be published here when available.'] },
        { heading: 'Purpose of this website', paragraphs: ['This website describes DAMEFORMA services and provides a way to ask questions or request a quote. Examples identified as concepts are illustrative and are not real client commissions.'] },
        { heading: 'Intellectual property and use', paragraphs: ['Website content may not be reproduced, distributed or reused commercially without the rights holder’s permission. Images identified as concepts do not represent real client work.'] },
        { heading: 'Liability', paragraphs: ['Website information is general and may be updated. Feasibility, materials, price and timing for each commission are assessed individually before work is accepted.'] }
      ]
    },
    privacy: {
      notice: 'The identity and business address of the data controller are pending. Enquiries sent by email are used only to answer and manage the request; no newsletter is currently active.',
      sections: [
        { heading: 'Data controller', paragraphs: ['The activity is provided by an individual under the DAMEFORMA brand. Their legal name and business address are pending publication. Contact: dameformasolutions@gmail.com.'] },
        { heading: 'Data and purposes', paragraphs: ['If you email us, we process the information you include to reply, prepare a quote and, if you accept a commission, manage the professional relationship.', 'There is no active newsletter. If introduced in future, subscription will be optional, separate from quote enquiries and withdrawable at any time.'] },
        { heading: 'Legal basis', paragraphs: ['Answering an enquiry and preparing a quote relies on pre-contractual steps requested by the person. Managing an accepted commission relies on the contractual relationship and compliance with legal obligations. Analytics is activated only after your explicit consent.'] },
        { heading: 'Retention', paragraphs: ['Enquiries that do not become commissions will be retained for up to 12 months after the last contact and then deleted, unless needed to handle a claim or meet a legal obligation. Records relating to commissions will be kept for the applicable statutory periods.'] },
        { heading: 'Recipients and services', paragraphs: ['The email provider processes messages sent to the contact address. If you accept analytics, Google Tag Manager and Google Analytics 4 load to measure site use. The exact tag configuration and providers’ applicable terms should be reviewed before enabling additional processing.'] },
        { heading: 'Your rights', paragraphs: ['You may request access, rectification, erasure, restriction or objection, and exercise other rights under applicable law by emailing dameformasolutions@gmail.com. You can withdraw analytics consent at any time using “Analytics settings” in the site footer. You may also lodge a complaint with the Spanish Data Protection Agency.'] }
      ]
    },
    cookies: {
      sections: [
        { heading: 'Optional analytics', paragraphs: ['Google Tag Manager and Google Analytics 4 load only after you accept analytics in the consent notice. If you decline, those tags are not loaded. Your choice is saved in browser local storage so the site can remember it; this storage is needed to retain your choice and is not used for advertising.'] },
        { heading: 'Change your choice', paragraphs: ['You can change or withdraw your choice at any time using “Analytics settings” in the footer. When consent is withdrawn, a declined state is saved and analytics tags must respect it.'] },
        { heading: 'Third-party tags', paragraphs: ['Measurement uses Google Tag Manager and Google Analytics 4. Cookies and other technologies set after acceptance depend on the active tag configuration. Analytics is not used before consent. The detailed cookie names and durations should be reviewed if the container configuration changes.'] }
      ]
    }
  }
};

export function getPolicy(lang: Lang, page: PageKey): Policy | undefined {
  if (page !== 'legal' && page !== 'privacy' && page !== 'cookies') return undefined;
  return policies[lang][page];
}
