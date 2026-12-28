// Efectos que valen para todas las páginas (lo carga Layout.astro):
//  1. la barra de progreso de lectura
//  2. los títulos (h2) que se revelan palabra por palabra al entrar en pantalla
//  3. el título de la pestaña  ·  4. el scroll suave (Lenis)
// Con "reducir movimiento" solo queda la barra de progreso (no es una animación, es información).

import Lenis from 'lenis';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- 1. barra de progreso ----------
const barra = document.querySelector<HTMLElement>('[data-progreso]');
if (barra) {
  let tick = false;
  const actualizar = () => {
    tick = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    barra.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  // requestAnimationFrame: como mucho una cuenta por cuadro, aunque el evento scroll llegue más seguido
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(actualizar); } }, { passive: true });
  addEventListener('resize', actualizar);
  actualizar();
}

// ---------- 2. títulos que se revelan ----------
// Cada palabra queda dentro de una "ventana" (.rv-w, con overflow hidden) y sube desde abajo.
// Los elementos que ya están dentro del título (como el <span> de los dos puntos) cuentan como una palabra.
function partir(h: HTMLElement) {
  let n = 0;
  const envolver = (contenido: Node) => {
    const w = document.createElement('span');
    const i = document.createElement('span');
    w.className = 'rv-w';
    i.className = 'rv-i';
    i.style.setProperty('--n', String(n++));
    i.append(contenido);
    w.append(i);
    return w;
  };
  [...h.childNodes].forEach((nodo) => {
    if (nodo.nodeType === Node.ELEMENT_NODE) { nodo.replaceWith(envolver(nodo.cloneNode(true))); return; }
    if (nodo.nodeType !== Node.TEXT_NODE) return;
    const frag = document.createDocumentFragment();
    nodo.textContent!.split(/(\s+)/).forEach((parte) => {
      if (!parte) return;
      frag.append(/^\s+$/.test(parte) ? document.createTextNode(parte) : envolver(document.createTextNode(parte)));
    });
    nodo.replaceWith(frag);
  });
  // (ojo con los nombres de clase: son globales. Un ".rv" de otro componente le cambió la opacidad a este título)
  h.classList.add('titulo-revelable');
}

if (!reduce) {
  const titulos = [...document.querySelectorAll<HTMLElement>('main h2, footer h2')];
  titulos.forEach(partir);
  const io = new IntersectionObserver((entradas) => entradas.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); }
  }), { threshold: 0.4, rootMargin: '0px 0px -8% 0px' });
  titulos.forEach((t) => io.observe(t));
}

// ---------- 3. el título de la pestaña te llama cuando te vas ----------
// visibilitychange se dispara al cambiar de pestaña o minimizar; al volver, el título original.
const tituloOriginal = document.title;
document.addEventListener('visibilitychange', () => {
  document.title = document.hidden ? '¡Volvé! :_' : tituloOriginal;
});

// ---------- 4. scroll suave (Lenis) ----------
// Lenis intercepta la rueda del mouse y anima el scroll con inercia. anchors: true hace que los links
// a "#seccion" también se deslicen. Con "reducir movimiento" no se activa.
if (!reduce) {
  const lenis = new Lenis({ autoRaf: true, anchors: { offset: -72 }, lerp: 0.1 });
  // el kit pone scroll-behavior: smooth en html; con Lenis eso estorba
  document.documentElement.style.scrollBehavior = 'auto';
  (window as unknown as { lenis: Lenis }).lenis = lenis;
}
