import type { Lang } from './content';

/**
 * Latest Instagram posts for the homepage carousel.
 * Static/manual sync from community/instagram/06-published-log.md:
 * add new posts newest-first, drop the oldest card (keep ~6), and copy the
 * post image (optimised WebP) into public/images/instagram/.
 */
export interface InstagramPost {
  url: string;
  image: string;
  width: number;
  height: number;
  title: Record<Lang, string>;
  alt: Record<Lang, string>;
}

export const INSTAGRAM_HANDLE = '@dameformasolutions';
export const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/dameformasolutions/';

export const instagramPosts: InstagramPost[] = [
  {
    url: 'https://www.instagram.com/dameformasolutions/p/DhFmaIvp-pS/',
    image: '/images/instagram/mostrador-en-orden.webp',
    width: 900,
    height: 1125,
    title: {
      es: 'Tu mostrador, en orden',
      gl: 'O teu mostrador, en orde',
      en: 'Your counter, in order',
    },
    alt: {
      es: 'Imagen conceptual generada con IA: mostrador de cafetería con soportes impresos en 3D para el código QR, la carta y una tablet, con el texto «El mostrador, en orden».',
      gl: 'Imaxe conceptual xerada con IA: mostrador de cafetería con soportes impresos en 3D para o código QR, a carta e unha tablet, co texto «O mostrador, en orde».',
      en: 'AI-generated concept image: café counter with 3D-printed stands for the QR code, menu and a tablet, with the text “Your counter, in order”.',
    },
  },
  {
    url: 'https://www.instagram.com/dameformasolutions/p/DhDZaMMplj2/',
    image: '/images/instagram/de-una-foto-a-la-pieza.webp',
    width: 895,
    height: 1120,
    title: {
      es: 'De una foto a la pieza',
      gl: 'Dunha foto á peza',
      en: 'From a photo to the part',
    },
    alt: {
      es: 'Imagen conceptual generada con IA: una mano fotografía con el móvil una pieza rota blanca junto a una regla metálica, con una impresora 3D trabajando al fondo.',
      gl: 'Imaxe conceptual xerada con IA: unha man fotografía co móbil unha peza rota branca xunto a unha regra metálica, cunha impresora 3D traballando ao fondo.',
      en: 'AI-generated concept image: a hand photographs a broken white part with a phone next to a metal ruler, with a 3D printer working in the background.',
    },
  },
  {
    url: 'https://www.instagram.com/dameformasolutions/p/DhAOgYUpLRH/',
    image: '/images/instagram/materiales-pla-petg.webp',
    width: 900,
    height: 672,
    title: {
      es: '¿PLA o PETG? Materiales sin humo',
      gl: '¿PLA ou PETG? Materiais sen fume',
      en: 'PLA or PETG? Materials without the waffle',
    },
    alt: {
      es: 'Imagen conceptual generada con IA: una carcasa electrónica impresa en 3D sobre una mesa de taller, junto a un calibre y bocetos técnicos.',
      gl: 'Imaxe conceptual xerada con IA: unha carcasa electrónica impresa en 3D sobre unha mesa de obradoiro, xunto a un calibre e bocetos técnicos.',
      en: 'AI-generated concept image: a 3D-printed electronics enclosure on a workshop bench, next to a caliper and technical sketches.',
    },
  },
  {
    url: 'https://www.instagram.com/dameformasolutions/p/DhAOWfMDZS8/',
    image: '/images/instagram/cajon-de-los-cables.webp',
    width: 900,
    height: 1125,
    title: {
      es: 'El cajón de los cables',
      gl: 'O caixón dos cables',
      en: 'The cable drawer',
    },
    alt: {
      es: 'Imagen conceptual generada con IA: un cajón desordenado lleno de cables y cargadores, con el texto «El cajón de los cables».',
      gl: 'Imaxe conceptual xerada con IA: un caixón desordenado cheo de cables e cargadores, co texto «O caixón dos cables».',
      en: 'AI-generated concept image: a messy drawer full of cables and chargers, with the text “The cable drawer”.',
    },
  },
  {
    url: 'https://www.instagram.com/p/Dg98VC9p5Vb/',
    image: '/images/instagram/dia-1-dandole-forma.webp',
    width: 900,
    height: 1125,
    title: {
      es: 'Día 1 dándole forma',
      gl: 'Día 1 dándolle forma',
      en: 'Day 1 — giving form',
    },
    alt: {
      es: 'Imagen conceptual generada con IA: una mano sostiene una pieza rota y la pieza nueva naranja, con una impresora 3D trabajando al fondo.',
      gl: 'Imaxe conceptual xerada con IA: unha man sostén unha peza rota e a peza nova laranxa, cunha impresora 3D traballando ao fondo.',
      en: 'AI-generated concept image: a hand holds a broken part and the new orange part, with a 3D printer working in the background.',
    },
  },
  {
    url: 'https://www.instagram.com/p/Dg9zz5JDdWl/',
    image: '/images/instagram/asi-empieza-dameforma.webp',
    width: 896,
    height: 896,
    title: {
      es: 'Así empieza DAMEFORMA',
      gl: 'Así comeza DAMEFORMA',
      en: 'This is how DAMEFORMA starts',
    },
    alt: {
      es: 'Imagen conceptual generada con IA de un taller de diseño e impresión 3D con piezas, una impresora y herramientas sobre una mesa.',
      gl: 'Imaxe conceptual xerada con IA dun obradoiro de deseño e impresión 3D con pezas, unha impresora e ferramentas sobre unha mesa.',
      en: 'AI-generated concept image of a design and 3D printing workshop with parts, a printer and tools on a table.',
    },
  },
];
