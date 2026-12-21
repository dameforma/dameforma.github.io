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
    url: 'https://www.instagram.com/dameformasolutions/p/DhNFtu9Ji5I/',
    image: '/images/instagram/boda-checklist.webp',
    width: 895,
    height: 1120,
    title: {
      es: 'Checklist: tu mesa de boda a juego',
      gl: 'Checklist: a túa mesa de voda a xogo',
      en: 'Checklist: your matching wedding table',
    },
    alt: {
      es: 'Imagen conceptual generada con IA: mesa de boda en una casa de piedra gallega con tarta y topper, marcasitios, número de mesa, porta-anillos y detalles para invitados en tonos crema y terracota.',
      gl: 'Imaxe conceptual xerada con IA: mesa de voda nunha casa de pedra galega con torta e topper, marcaprazas, número de mesa, portaaneis e detalles para invitados en tons crema e terracota.',
      en: 'AI-generated concept image: wedding table in a stone Galician house with cake and topper, place cards, table number, ring dish and guest favours in cream and terracotta tones.',
    },
  },
  {
    url: 'https://www.instagram.com/dameformasolutions/p/DhLH7K-plVG/',
    image: '/images/instagram/errores-todos-hacemos.webp',
    width: 900,
    height: 1125,
    title: {
      es: 'Errores que todos hacemos',
      gl: 'Erros que todos facemos',
      en: 'Mistakes we all make',
    },
    alt: {
      es: 'Imagen conceptual generada con IA: un fallo de impresión 3D en espagueti naranja sobre la cama, con una mano sosteniendo la pieza fallida, y las frases «Errores que todos hacemos» y «también nosotros · el espagueti enseña».',
      gl: 'Imaxe conceptual xerada con IA: un fallo de impresión 3D en espagueti laranxa sobre a cama, cunha man sostendo a peza fallida, e as frases «Erros que todos facemos» e «tamén nós · o espagueti ensina».',
      en: 'AI-generated concept image: a failed 3D print as orange spaghetti on the bed, a hand holding the failed part, with the lines “Mistakes we all make” and “us too · spaghetti teaches”.',
    },
  },
  {
    url: 'https://www.instagram.com/dameformasolutions/p/DhFwSXapp07/',
    image: '/images/instagram/boda-todo-a-juego.webp',
    width: 900,
    height: 1125,
    title: {
      es: 'Nombres, fecha… y todo a juego',
      gl: 'Nomes, data… e todo a xogo',
      en: 'Names, date… everything matching',
    },
    alt: {
      es: 'Imagen conceptual generada con IA: detalle de mesa de boda con topper de tarta, marcasitios y número de mesa a juego, con el texto «Vuestros nombres, a juego».',
      gl: 'Imaxe conceptual xerada con IA: detalle de mesa de voda con topper de torta, marcaprazas e número de mesa a xogo, co texto «Os vosos nomes, a xogo».',
      en: 'AI-generated concept image: wedding table detail with cake topper, place cards and matching table number, with the text “Your names, matching”.',
    },
  },
  {
    url: 'https://www.instagram.com/dameformasolutions/p/DhFwCdCJiex/',
    image: '/images/instagram/de-foto-borrosa-a-pieza.webp',
    width: 900,
    height: 1125,
    title: {
      es: 'De foto borrosa a pieza que encaja',
      gl: 'De foto borrosa a peza que encaixa',
      en: 'From blurry photo to fitting part',
    },
    alt: {
      es: 'Imagen conceptual generada con IA: una carcasa electrónica impresa en 3D junto a un calibre y bocetos, con el texto «Se me ha roto» y «foto + medidas = lo rediseñamos».',
      gl: 'Imaxe conceptual xerada con IA: unha carcasa electrónica impresa en 3D xunto a un calibre e bocetos, co texto «Rompeume» e «foto + medidas = rediseñámolo».',
      en: 'AI-generated concept image: a 3D-printed electronics enclosure next to a caliper and sketches, with the text “It broke” and “photo + measurements = we redesign it”.',
    },
  },
  {
    url: 'https://www.instagram.com/dameformasolutions/p/DhFvvo3jQ0K/',
    image: '/images/instagram/prototipo-no-es-pieza-final.webp',
    width: 900,
    height: 1125,
    title: {
      es: 'Prototipo ≠ pieza final',
      gl: 'Prototipo ≠ peza final',
      en: 'Prototype ≠ final part',
    },
    alt: {
      es: 'Imagen conceptual generada con IA: carcasa electrónica impresa en 3D sobre plano con calibre, primera diapositiva del carrusel «Prototipo ≠ pieza final. Y menos mal.»',
      gl: 'Imaxe conceptual xerada con IA: carcasa electrónica impresa en 3D sobre plano con calibre, primeira diapositiva do carrusel «Prototipo ≠ peza final. E menos mal.»',
      en: 'AI-generated concept image: 3D-printed electronics enclosure on a technical drawing with calipers, first slide of the carousel “Prototype ≠ final part. And good thing.”',
    },
  },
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
];
