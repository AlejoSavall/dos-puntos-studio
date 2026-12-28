# : Studio (Dos Puntos Studio)

Estudio de software a medida de dos personas en San Juan, Argentina: **Alejo y Balta** (Baltazar Vivares), estudiantes de la
Licenciatura en Ciencias de la Computación (FCEFyN). Servicios: webs y landings, sistemas de gestión,
automatizaciones. Contacto: dospuntostudio.dev@gmail.com y WhatsApp 264 557-9898 (datos en `web/src/data/contacto.ts`).

Hablales en español rioplatense, de vos.

## Identidad de marca
- Colores: fondo `#0E0F13`, texto `#F2F1EC`, acento lima `#C6F432`, superficie `#1B1D24`, gris `#9A9FA8`.
- Tipografías: JetBrains Mono (logo, etiquetas, detalles) y Space Grotesk (títulos y textos).
- Logo: `:studio_` con el `_` titilando; ícono `:_` sobre lima.
- Tono: directo, cercano (de vos), mucho aire, un solo acento, "los dos puntos presentan lo importante".
- Referencia original: `Identidad de marca-html.zip`.

## Qué hay en el repo
- `web/`: primera versión de la landing que armó Claude (Astro + Tailwind con el kit de Taste Skill).
  Hero con terminal y cinta, servicios con scroll fijo, proceso en 4 pasos (pinned-chapters), proyectos y
  reseñas desde colecciones (`web/src/content/`), nosotros, contacto. Sirve como **referencia**.
- `web-v2/`: copia de `web/` para probar mejoras sin tocar la página final (transiciones entre páginas,
  grano, terminal interactiva, índice lateral, título de pestaña, botón flotante, radar en Contacto,
  imagen OG generada con `npm run og`). Corre en el puerto 4322. **`web/` es la página final: no tocarla
  al trabajar en la v2.**
- `DIRECCION.md`: la dirección de diseño definida con Taste Skill.
- `.claude/skills/`: las skills de diseño (Taste, Impeccable, las de Emil Kowalski) para que estén en
  cualquier máquina o sesión en la nube.

## Hacia dónde vamos (decisión de Alejo)
Alejo quiere **hacer su propia web desde cero, aprender en el camino y que tenga identidad propia**.
Sabe HTML, CSS y algo de JavaScript; está dispuesto a aprender Astro, Tailwind y React.

Forma de trabajo: **ellos escriben el código; Claude explica el concepto, revisa y sugiere**. No escribir la
página por ellos salvo que lo pidan. Usar las skills como críticos (`/impeccable critique`,
`review-animations`) sobre lo que ellos hacen.

Ruta propuesta (Astro + Tailwind):
0. Diseñar antes de programar: referencias, boceto, sistema (tipos, colores, escala de espacios).
1. Proyecto Astro desde cero, layout, nav y hero (componentes, props, Tailwind, responsive).
2. Secciones (Grid/Flex, `clamp()`, jerarquía).
3. Interacción y movimiento (transiciones, sticky, IntersectionObserver, reduced motion).
4. Contenido dinámico (colecciones, páginas dinámicas, imágenes).
5. Calidad y publicación (accesibilidad, Lighthouse, OG, formulario real, Netlify/Vercel, dominio).
Después: React para algo interactivo (calculadora de presupuesto, etc.).

Preguntas abiertas que Alejo todavía no respondió:
- ¿La identidad (colores, tipografías, `:studio_`) se mantiene o se repiensa en la etapa 0?
- ¿Balta trabaja en paralelo (una sección cada uno) o se suma después?

## Comandos de la web de referencia
```
cd web
npm install
npm run dev      # http://localhost:4321
npm run build
```
