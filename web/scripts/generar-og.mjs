// Genera public/og.png: la imagen que aparece al compartir el link (WhatsApp, redes, Slack…).
// Uso:  npm run og
//
// Cómo funciona:
//  1. satori dibuja el diseño (escrito como "elementos" con estilos tipo CSS) y devuelve un SVG,
//     con las letras ya convertidas en formas (por eso necesita los archivos de las tipografías).
//  2. sharp convierte ese SVG en un PNG de 1200×630, el tamaño estándar para estas imágenes.
import { readFile, writeFile } from 'node:fs/promises';
import satori from 'satori';
import sharp from 'sharp';

const fuente = (ruta) => readFile(new URL(`../node_modules/${ruta}`, import.meta.url));
const fonts = [
  { name: 'Mono', data: await fuente('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff'), weight: 700 },
  { name: 'Mono', data: await fuente('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff'), weight: 400 },
  { name: 'Grotesk', data: await fuente('@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff'), weight: 500 },
];

const c = { fondo: '#0E0F13', texto: '#F2F1EC', lima: '#C6F432', gris: '#9A9FA8' };

// h('div', estilos, ...hijos): una forma corta de escribir los elementos que entiende satori
const h = (type, style, ...children) => ({ type, props: { style, children } });

const diseno = h('div', {
    // satori suma el padding al tamaño (como box-sizing: content-box): 1200 − 2×80 y 630 − 2×64
    width: 1040, height: 502, display: 'flex', flexDirection: 'column',
    padding: '64px 80px', backgroundColor: c.fondo, color: c.texto,
  },
  // arriba: el logo
  h('div', { display: 'flex', fontFamily: 'Mono', fontWeight: 700, fontSize: 44, letterSpacing: -2 },
    h('span', { color: c.lima }, ':'), h('span', {}, 'studio'), h('span', { color: c.lima }, '_')),
  // el titular
  // (marginTop: 'auto' lo empuja hacia abajo, contra la fila de servicios)
  h('div', { display: 'flex', marginTop: 'auto', fontFamily: 'Grotesk', fontWeight: 500, fontSize: 86, lineHeight: 1, letterSpacing: -3.5, maxWidth: 940 },
    'Software a medida para negocios de San Juan'),
  // abajo: los servicios y el lugar
  h('div', { display: 'flex', marginTop: 48, justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Mono', fontSize: 24, color: c.gris },
    h('div', { display: 'flex' }, 'webs · sistemas de gestión · automatizaciones'),
    h('div', { display: 'flex', alignItems: 'center', background: c.lima, color: c.fondo, padding: '10px 20px', borderRadius: 999, fontWeight: 700 },
      'San Juan, AR')),
);

const svg = await satori(diseno, { width: 1200, height: 630, fonts });
const png = await sharp(Buffer.from(svg)).png().toBuffer();
await writeFile(new URL('../public/og.png', import.meta.url), png);
console.log(`public/og.png listo (${Math.round(png.length / 1024)} KB)`);
