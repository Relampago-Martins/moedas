import { Inter, Poppins } from 'next/font/google';
import localFont from 'next/font/local';

export const poppins = Poppins({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
});

export const inter = Inter({ subsets: ['latin'] });

/** Fonte dos títulos no Manual de Marca (Froyo Tam, GPL-3.0; licença ao lado do arquivo). */
export const fantasma = localFont({
    src: '../fonts/fantasma/Fantasma-Regular.ttf',
    variable: '--font-fantasma',
    display: 'swap',
});
