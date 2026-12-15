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
