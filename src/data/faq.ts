import type { Lang } from './content';

/** Single source for the visible FAQ page and its FAQPage schema (must stay in parity). */
export const faq: Record<Lang, [string, string][]> = {
  es: [
    ['¿Necesito tener un diseño 3D?', 'No. Puedes empezar con una idea, una foto, un objeto o unas medidas.'],
    ['¿Podéis diseñar algo desde una fotografía?', 'Podemos estudiar una referencia y valorar la mejor forma de desarrollar la solución.'],
    ['¿Podéis fabricar una sola unidad?', 'Podemos valorar piezas únicas y pequeñas series, según el proyecto.'],
    ['¿Trabajáis con empresas?', 'Sí. Trabajamos con comercios, hostelería, talleres, estudios, marcas y organizaciones.'],
    ['¿Cuánto tarda un proyecto?', 'Depende de la complejidad, validación y cantidad. Hablaremos de un plazo realista al entender la necesidad.'],
    ['¿Cómo se calcula el presupuesto?', 'Valoramos diseño, materiales, fabricación, cantidad y la validación que pueda requerir.']
  ],
  gl: [
    ['Preciso ter un deseño 3D?', 'Non. Podes comezar cunha idea, unha foto, un obxecto ou unhas medidas.'],
    ['Podedes deseñar a partir dunha fotografía?', 'Podemos estudar unha referencia e valorar o mellor xeito de desenvolver a solución.'],
    ['Podedes fabricar unha soa unidade?', 'Podemos considerar pezas únicas e pequenas series, segundo o proxecto.'],
    ['Traballades con empresas?', 'Si. Traballamos con comercios, hostalaría, obradoiros, estudos, marcas e organizacións.'],
    ['Canto tarda un proxecto?', 'Depende da complexidade, validación e cantidade. Falaremos dun prazo realista ao entender a necesidade.'],
    ['Como se calcula un orzamento?', 'Valoramos deseño, materiais, fabricación, cantidade e a validación que poida requirir.']
  ],
  en: [
    ['Do I need a 3D design?', 'No. You can start with an idea, a photo, an object or a few measurements.'],
    ['Can you design from a photograph?', 'We can study a reference and assess the best way to develop the solution.'],
    ['Can you make one single unit?', 'We can consider one-off pieces as well as small batches, depending on the project.'],
    ['Do you work with businesses?', 'Yes. We work with shops, hospitality, workshops, studios, brands and organisations.'],
    ['How long does a project take?', 'Timing depends on complexity, validation and quantity. We will discuss a realistic timeframe after understanding the need.'],
    ['How is a quote calculated?', 'We consider design time, materials, making, quantity and any validation required.']
  ]
};
