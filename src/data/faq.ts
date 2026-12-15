import type { Lang } from './content';

/** Single source for the visible FAQ page and its FAQPage schema (must stay in parity). */
export const faq: Record<Lang, [string, string][]> = {
  es: [
    ['¿Necesito tener un diseño 3D?', 'No. Puedes empezar con una idea, una foto, un objeto o unas medidas.'],
    ['¿Podéis diseñar algo desde una fotografía?', 'Podemos estudiar una referencia y valorar la mejor forma de desarrollar la solución.'],
    ['¿Podéis fabricar una sola unidad?', 'Podemos valorar piezas únicas y pequeñas series, según el proyecto.'],
    ['¿Trabajáis con empresas?', 'Sí. Trabajamos con comercios, hostelería, talleres, estudios, marcas y organizaciones.'],
    ['¿Cuánto tarda un proyecto?', 'Depende de la complejidad, validación y cantidad. Hablaremos de un plazo realista al entender la necesidad.'],
    ['¿Cómo se calcula el presupuesto?', 'Valoramos diseño, materiales, fabricación, cantidad y la validación que pueda requerir.'],
    ['¿Podéis hacer piezas para una boda o un evento?', 'Sí: toppers para tartas, marcasitios, números de mesa, porta-anillos, cartelería y detalles para invitados. Cuéntanos qué necesitas, las cantidades aproximadas y la fecha, y valoramos tu caso.'],
    ['Ya tengo un archivo STL de un modelo que me gusta, ¿lo podéis imprimir?', 'Sí. Si el archivo es tuyo o tienes licencia para imprimirlo, lo imprimimos tal cual. Y si no tienes archivo, lo diseñamos contigo a partir de una idea, una foto o una referencia.'],
    ['¿Hacéis envíos a toda España y Europa?', 'Trabajamos en remoto desde Vigo y coordinamos la entrega en España y Europa. Cuéntanos dónde necesitas la pieza al pedir presupuesto.']
  ],
  gl: [
    ['Preciso ter un deseño 3D?', 'Non. Podes comezar cunha idea, unha foto, un obxecto ou unhas medidas.'],
    ['Podedes deseñar a partir dunha fotografía?', 'Podemos estudar unha referencia e valorar o mellor xeito de desenvolver a solución.'],
    ['Podedes fabricar unha soa unidade?', 'Podemos considerar pezas únicas e pequenas series, segundo o proxecto.'],
    ['Traballades con empresas?', 'Si. Traballamos con comercios, hostalaría, obradoiros, estudos, marcas e organizacións.'],
    ['Canto tarda un proxecto?', 'Depende da complexidade, validación e cantidade. Falaremos dun prazo realista ao entender a necesidade.'],
    ['Como se calcula un orzamento?', 'Valoramos deseño, materiais, fabricación, cantidade e a validación que poida requirir.'],
    ['Podedes facer pezas para unha voda ou un evento?', 'Si: toppers para tartas, marcaprazas, números de mesa, soporte para os aneis, sinalética e detalles para convidados. Cóntanos que precisas, as cantidades aproximadas e a data, e valoramos o teu caso.'],
    ['Xa teño un arquivo STL dun modelo que me gusta, podedes imprimilo?', 'Si. Se o arquivo é teu ou tes licenza para imprimilo, estudámolo e imprimímolo tal cal. E se non tes arquivo, deseñámolo contigo a partir dunha idea, unha foto ou unha referencia.'],
    ['Fagedes envíos a toda España e Europa?', 'Traballamos en remoto desde Vigo e coordinamos a entrega en España e Europa. Cóntanos onde precisas a peza ao pedir orzamento.']
  ],
  en: [
    ['Do I need a 3D design?', 'No. You can start with an idea, a photo, an object or a few measurements.'],
    ['Can you design from a photograph?', 'We can study a reference and assess the best way to develop the solution.'],
    ['Can you make one single unit?', 'We can consider one-off pieces as well as small batches, depending on the project.'],
    ['Do you work with businesses?', 'Yes. We work with shops, hospitality, workshops, studios, brands and organisations.'],
    ['How long does a project take?', 'Timing depends on complexity, validation and quantity. We will discuss a realistic timeframe after understanding the need.'],
    ['How is a quote calculated?', 'We consider design time, materials, making, quantity and any validation required.'],
    ['Can you make pieces for a wedding or event?', 'Yes: cake toppers, place cards, table numbers, ring holders, signage and guest favours. Tell us what you need, approximate quantities and your date, and we will assess your case.'],
    ['I already have an STL file for a design I like — can you print it?', 'Yes. If the file is yours or you have a licence to print it, we will print it as-is. And if you have no file, we will design it with you from an idea, a photo or a reference.'],
    ['Do you ship across Spain and Europe?', 'We work remotely from Vigo and coordinate delivery across Spain and Europe. Tell us where you need the part when you request a quote.']
  ]
};
