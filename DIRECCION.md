# : Studio — dirección de la landing (Taste Skill)

## 1. Qué es

- **Tipo de negocio:** servicio (a ustedes se los contrata). Tipo de página `service`, site-kind `other`.
- **Qué venden:** software a medida (webs, sistemas, apps) para negocios.
- **Quién compra:** dueños de pymes y emprendedores, sobre todo de San Juan.
- **Acción principal:** **Contanos tu proyecto**. Es el mismo texto en la nav, el hero y el cierre.
- **Dato concreto en el hero:** "dos personas en San Juan, Argentina".

## 2. Lo que salió del reparto (no se elige a gusto)

| Pieza | Resultado | Nota |
|---|---|---|
| Hero | `split`: texto en 5 columnas a la izquierda y la pieza visual en 6 a la derecha | La pieza visual es una ventana de terminal donde se tipea un proyecto, con el lenguaje de la marca ("los dos puntos presentan lo importante") |
| Nav | `nav-centre`: logo a la izquierda, palabras al centro y botón a la derecha | |
| Cierre | `close-type`: titular, una línea y un botón grande | Es la sección de contacto |
| Footer | `footer-dark` | |
| Ritmo | `space`: un solo fondo y secciones separadas por aire | Encaja con la regla de marca "mucho aire, pocos elementos" |
| Botones | `solid` | Lima sólido con texto `#0E0F13` |
| Marca | El logo propio `:studio_` con el cursor titilando | Reemplaza la marca que repartió el sistema (`arc`) |
| Momento animado | `pinned-chapters` en **Cómo trabajamos** | Mientras scrolleás, la sección queda fija y se abren los pasos uno por uno |

## 3. Look (la identidad de ustedes manda sobre el reparto)

- **Colores:** fondo `#0E0F13`, texto `#F2F1EC`, superficie `#1B1D24`, gris secundario `#9A9FA8`, acento lima `#C6F432`. El lima es el único acento y cubre menos del 3% de cada pantalla, salvo en la cinta.
- **Tipografías:** JetBrains Mono para el logo, las etiquetas, los números de paso y los detalles. Space Grotesk para títulos y textos.
  - *Excepción a Taste:* la skill desaconseja Space Grotesk como elección por defecto. Acá es la tipografía de la marca, así que se queda.
  - Títulos en peso 400–500 con tracking cerrado. No se usa negrita grande.
- **Fondo oscuro en toda la página.** Taste reserva los fondos oscuros para marcas tech. Lo justifica que la paleta "terminal" es la de ustedes y que venden software.
- **Radio `soft`:** 8 / 12 / 20 px. Es el mismo criterio de esquinas redondeadas del manual de marca (24 px en las tarjetas grandes).
- **Movimiento:**
  - El cursor `_` titila con `steps(1)` a 1 s.
  - El hero entra una sola vez al cargar.
  - Los botones suben un paso con el hover y se hunden al click.
  - Las tarjetas se levantan 2 px.
  - El único efecto ligado al scroll es el momento de "Cómo trabajamos".
  - Con "reducir movimiento" activado, todo queda quieto.

## 4. Voz

```
Voz: directa y cercana, de vos. Técnica sin tecnicismos.
Persona: "vos" para el cliente, "nosotros" para el trabajo.
Oraciones: 8 a 16 palabras; una larga por sección, donde hay que explicar.
Recurso de marca: los dos puntos presentan lo importante (": así trabajamos").
Nunca: "soluciones innovadoras", "llevamos tu negocio al siguiente nivel", cifras inventadas, clientes inventados.
Humor: ninguno en el hero ni en el contacto.
```

## 5. Plan por pantallas (a 1440×900)

| # | Sección | Idea | Pieza visual | Pantallas |
|---|---|---|---|---|
| 1 | Hero | "Software a medida para negocios de San Juan" con una línea que explica y el botón | Terminal con `:studio_` tipeando un proyecto | 1 |
| — | Cinta de servicios | Franja lima con los servicios en JetBrains Mono, en movimiento lento | La propia cinta | va al pie del hero (*) |
| 2 | Servicios | Lo que hacen, cada servicio con una línea | Lista numerada en mono, con íconos reales de las herramientas que usan | 1 |
| 3 | Cómo trabajamos | 4 pasos: charla, propuesta, desarrollo, entrega y soporte | Momento `pinned-chapters` | 2 |
| 4 | Somos dos | Quiénes son, con nombre y rol | Fotos de ustedes (o el avatar `:` hasta que las tengan) | 1 |
| 5 | Contacto + footer | "Contanos tu proyecto" con formulario corto | `close-type` + `footer-dark` | 1 |

(*) Taste no permite secciones-franja. La cinta la pidieron ustedes, así que va dentro de la pantalla del hero, al pie. Tiene botón de pausa (por moverse más de 5 s) y queda quieta con "reducir movimiento".

## 6. Lo que no vamos a hacer

- Degradados violeta, Inter, tarjetitas genéricas ni brillos.
- Testimonios, números o logos de clientes inventados.
- Fotos de stock de "gente en la compu" que se hagan pasar por ustedes.
- Captions bajo las imágenes, carruseles, fade-in en cada sección o parallax.
