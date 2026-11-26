# Supplement store — demo impactante con 3D

Tienda online de suplementos, demo completa con 3D y flujo de compra simulado.
Stack: Next.js 15 (App Router) + React Three Fiber/Drei + Motion + Zustand + Stripe test mode.

## Specs

S1. Verificación previa pedida por el usuario.
> Necesitamos hacer una tienda online de suplementos, primero verifica que tengas las reglas de impeccable, tambien si tenemos instalado globalmente https://developer.chrome.com/docs/modern-web-guidance?hl=es-419 y por último me dices como podemos usar el apartado de gentle para diseño web, por ejemplo que me despleiga la page y yo le voy comentando que me gusta y que no y que debemos de cambiar

S2. Framework y escalabilidad.
> Necesito un framework que sea eficiente y resiliente para poder escalar la tienda en cualquier momento

S3. Demo completa, atractiva y moderna.
> ahora necesitamos hacer una demo bastante completa y hermosa atractiva visualmente y moderna

S4. Diferenciación con 3D impactante.
> que incluya efectos en 3d y animaciones 3d para poder diferenciarnos de las otras tiendas web pero que sean bastante impactantes

S5. Flujo de compra simulado de punta a punta.
> también necesitamos simular muy bien el flujo de la selección de productos y la compra por medio de tarjetas de crédito hasta cuando ya ingresa la dirección de envío y todo eso de los datos personales de envío

S6. Orden de trabajo: el mundo visual se decide antes del código.
> Direcciones de diseño primero

## Tasks

| ID | Spec | Route | Estado |
| --- | --- | --- | --- |
| T1 | S3, S4, S6 | inline | 3 direcciones HTML en `design/supplement-store/` sobre el Design Canvas — hecho |
| T2 | S3, S4, S6 | inline | Dirección A (Laboratorio oscuro) elegida y entregada a implementación — hecho |
| T3 | S2 | inline | Scaffold Next.js 15 + TS + tokens del artboard en `globals.css` — hecho |
| T4 | S3, S4 | inline | Home: hero con envase 3D (React Three Fiber), catálogo, header, drawer de carrito, secciones de trazabilidad y envíos — hecho |
| T5 | S5 | worker | PDP `/producto/[slug]` con 3D del producto y análisis del lote — hecho (`tsc` 0, render verificado) |
| T6 | S5 | worker | Checkout `/checkout` (datos → envío → tarjeta → confirmación) con validación real — hecho (46/46 aserciones, pedido E2E verificado) |
| T7 | S2, S3 | inline | Verificación: `tsc`, `next build`, Playwright desktop y mobile — hecho (detalle en L9) |

## Contract (frozen before delegation)

Los workers consumen estos módulos, ya escritos:

- `src/lib/types.ts` — `Product`, `LabelSpec`, `CartLine`, `Order`.
- `src/lib/products.ts` — `products`, `goals`, `goalLabel`, `getProduct(slug)`.
- `src/lib/cart.ts` — store Zustand: `useCart` con `lines, isOpen, hydrated, add(slug, qty?), remove(slug), setQty(slug, qty), clear(), open(), close()`; helpers `detailLines(lines)`, `totalsFor(lines) -> { items, subtotal, shipping, total }`.
- `src/lib/format.ts` — `money(value)`, `FREE_SHIPPING_FROM`, `SHIPPING_COST`, `shippingFor(subtotal)`.
- `src/components/tub-scene.tsx` — `<TubScene spec={product.label} description="..." className?>`: 3D del envase, reutilizable en la PDP.
- `src/app/globals.css` — tokens (`--bg --surface --ink --muted --dim --acid --cyan --danger --line --radius --ease`) y primitivas (`.wrap .mono .sr .eyebrow .btn .btnPrimary .btnGhost .pill .field .label .input .error`).

Composición y contrato de cada worker en su tarea.


## Log

L1. Pedido original (verbatim):
> Necesitamos hacer una tienda online de suplementos, primero verifica que tengas las reglas de impeccable, tambien si tenemos instalado globalmente https://developer.chrome.com/docs/modern-web-guidance?hl=es-419 y por último me dices como podemos usar el apartado de gentle para diseño web, por ejemplo que me despleiga la page y yo le voy comentando que me gusta y que no y que debemos de cambiar

L2. Respuestas del usuario al cuestionario (verbatim):
> Necesito un framework que sea eficiente y resiliente para poder escalar la tienda en cualquier momento, ahora necesitamos hacer una demo bastante completa y hermosa atractiva visualmente y moderna que incluya efectos en 3d y animaciones 3d para poder diferenciarnos de las otras tiendas web pero que sean bastante impactantes, también necesitamos simular muy bien el flujo de la selección de productos y la compra por medio de tarjetas de crédito hasta cuando ya ingresa la dirección de envío y todo eso de los datos personales de envío

> Direcciones de diseño primero

L3. Verificación (evidencia):
- impeccable v4.0.4 instalado en `~/.agents/skills/impeccable/` (SKILL.md + `reference/` + `scripts/`).
- Modern Web Guidance NO instalado: no existe como paquete npm, MCP ni skill. `npm ls -g` = corepack + npm. Grep sobre `~/.agents/skills`, `~/.config/opencode/skills`, `~/.pi/.../gentle-pi/skills` sin resultados.
- `gentle_design` list: sin `design/`, sin `design/system.md`, sin design sources, canvas detenido.

L4. Decisión de stack (agente): Next.js 15 App Router + React Three Fiber/Drei + Motion + Zustand + Stripe test. Astro descartado (el 3D interactivo y el checkout con estado fuerzan una isla gigante); Shopify descartado (ata el checkout y elimina la diferenciación visual).

L5. Direcciones de diseño creadas: `design/supplement-store/` con artboards `01-lab-void.html`, `02-label-brutalist.html`, `03-molecular-glass.html`. Son alternativas: la elegida se implementa, las otras quedan como referencia.

L6. Verificación de los artboards (Playwright, desktop 1440x900 y mobile 390x844):- 0 errores de consola en los tres (solo 404 de favicon en el server estático, irrelevante).
- 0 desborde horizontal de documento en 390 px en los tres; la tabla de 02 queda en su propio contenedor con scroll (patrón intencional).
- Detector de calidad del canvas: `Calidad 0`, los tres boards en `Accesible ✓`, 0 problemas; quedan 16 consejos de área táctil en links de navegación inline (WCAG 2.2 AA 24x24 con excepción de espaciado).
- Bugs encontrados y corregidos durante la verificación: proyección 3D mal escalada en 01 y 03 (unidades de mundo mezcladas con píxeles), radio de gradiente negativo en 03, mapeo de la etiqueta espejado y con `u > 1` en 01 (franjas descartadas en silencio por `drawImage`), desborde del titular y de la pila de cubos en 02, contraste WCAG AA insuficiente y áreas táctiles chicas en los tres.
- Canvas abierto y verificado: las tres láminas renderizan dentro del canvas.

L7. Pedido de implementación (verbatim):
> Implement the design artboard design/supplement-store/01-lab-void.html
>
> Artboard: design/supplement-store/01-lab-void.html
> Title: A · Laboratorio oscuro
> Tradeoff: Máximo impacto y autoridad técnica: envase renderizado en 3D real por software, etiqueta mapeada sobre el cilindro, datos monospace. Riesgo: puede sentirse frío y poco cercano para compra impulsiva.
>
> Implement it in the project's real stack. Use the artboard as the visual spec: map its parts to the project's existing components and styles, and do not copy the artboard HTML verbatim.
>
> Report progress with the gentle_design tool: action "handoff", target "supplement-store/01-lab-void.html", status "in_progress" when you start; status "implemented" when it is done, with previewUrl set to the running app's loopback URL (localhost, 127.0.0.1 or [::1]) when one is running, so the canvas can compare it with the artboard.
> This design belongs to an ODD feature: track this implementation in odd/tasks/supplement-store-demo.md (add or reopen its task there and log this handoff).
> This handoff itself commits nothing.

Handoff registrado con `gentle_design` (`status: in_progress`) antes de escribir código.

L8. Decisiones de implementación:
- Estilos con CSS Modules + tokens en `src/app/globals.css` (no Tailwind): los tokens del artboard se mapean 1:1 y no agrega toolchain.
- 3D real con React Three Fiber en el cliente: el renderer por software del artboard fue una decisión de artefacto autocontenido, no de producción.
- Pagos simulados detrás de una interfaz (`src/lib/checkout-*.ts`): sin claves de Stripe la demo no correría. El flujo, la validación y la forma del `Order` son los definitivos; cambiar el procesador es una sola pieza.
- Reparto: el padre escribe contratos (`lib/*`), home, 3D, header y carrito; dos workers en paralelo con superficies disjuntas escriben PDP y checkout.

L9. Implementación entregada (T3–T6) y evidencia de verificación:
- `npx tsc --noEmit` → exit 0 en las tres pasadas (padre, worker PDP, worker checkout).
- `npx next build` → verde. Rutas: `/`, `/checkout`, `/checkout/confirmacion`, `/producto/[slug]` con las 6 rutas SSG.
- Worker PDP (`src/app/producto/[slug]/*`, `src/components/product-detail*`): params async, `generateStaticParams`, `generateMetadata`, `notFound`, 3D reutilizando `TubScene`, stepper 1–99, `aria-live`, análisis del lote e ingredientes, 3 productos relacionados.
- Worker checkout (`src/app/checkout/*`, `src/components/checkout/*`, `src/lib/checkout-*`): validación pura (Luhn, marca, vencimiento fin de mes, CVC, email, dirección, CP 4–10), store sin `window` en top-level, 3 pasos con `aria-current="step"`, autorización simulada de 900 ms. Harness temporal del worker: 46/46 aserciones.
- Playwright (producción, `next start`):
  - `/`: 6 tarjetas, canvas WebGL 558x592, agregar al carrito → contador 1, drawer abre con título "Tu carrito", Escape cierra.
  - `/producto/creatina-monohidratada`: h1 correcto, canvas 3D, stepper, "Agregar al carrito", análisis (4 filas), ingredientes, 3 relacionados.
  - `/checkout`: email inválido bloquea el paso; tarjeta `4242…4241` + `13/20` + CVC `12` → 3 errores específicos y el paso no avanza; tarjeta válida → pedido `NC-HUXNXL` → `/checkout/confirmacion` con dirección, últimos 4 dígitos, total y carrito vaciado.
  - Mobile 390x844: 0 desborde horizontal en `/`, PDP y `/checkout`.
- Defectos encontrados en la verificación y corregidos (todos del padre):
  1. React #418 por mismatch de hidratación: el canvas se renderizaba con `typeof window !== "undefined"`; ahora se monta con un flag `mounted`.
  2. Etiqueta 3D cortada: el rótulo ocupaba 58% de la circunferencia y se perdía en el borde; tipografía reducida (marca 104px, líneas 74px, meta 40px) y cámara a 7.1.
  3. Producto girando demasiado rápido para leer la marca: deriva a 0.05 rad/s y pausa al pasar el puntero.
- Pendiente conocido: `first-load JS` de `/` y PDP ≈ 375 kB por three+R3F; aceptado para una demo 3D, se optimiza con carga diferida del canvas si hace falta.

L10. Cambio de paleta pedido en el canvas (comment `c9gn0cew`, resuelto):
> el color verde fosforecente cambialo por un celeste cielo que transmite más confianza

- Artboard `design/supplement-store/01-lab-void.html`: verde fosforescente `#c8ff2e` → celeste cielo `#7ec8ff` en el token `--acid` y en cada lugar donde el acento estaba fijado (botón primario y su glow, titular, focos, filtros activos, barra de carrito, silueta del envase, barras y reflejos de la etiqueta 3D). El cian `#57e6ff` secundario quedó intacto.
- Aprobación del usuario (verbatim):
> perfecto me parece bien el color

- Propagado a la implementación (mismo valor en los tres archivos): `src/app/globals.css` (`--acid` + tres `rgba`), `src/components/catalog-shelf.module.css` y los tres `label.accent` de `src/lib/products.ts`.
- Contraste medido: 11.2:1 del celeste sobre `#060708`, 10.6:1 de texto oscuro sobre el botón celeste. Detector del canvas: `Calidad 0`, `Accesible ✓`, 0 problemas.

L11. Bug de navegación reportado por el usuario (verbatim):
> le doy click a catálogo y se me queda en la misma sección del inicio

- Reproducido antes de tocar código: `document.getElementById('catalogo')` → `null`, aunque `objetivos`, `trazabilidad` y `envios` existían; el click movía el scroll solo 67 px.
- Causa: en `src/app/page.tsx` la sección que envuelve `<CatalogShelf />` se había renderizado sin `id`, y el identificador `catalogo-title` vivía en el `h2` interno. El enlace global `/#catalogo` no tenía destino.
- Fix: `id="catalogo"` en esa sección (una línea).
- Verificación posterior: header "Catálogo" → `location.hash='#catalogo'`, `scrollY=1151`, sección a 84 px del top (respeta `scroll-margin-top` bajo el header sticky) y titular visible; el CTA "Ver el catálogo" del hero queda igual; desde `/checkout` navega a `/` y scrollea al mismo punto. Las 4 anclas del header existen. 0 errores de consola.

L12. Pedido del usuario (verbatim):
> perfecto, me gusta lo que tienes, ahora necesito que busques librerías gratis de efectos 3D que podamos usar y que le de un realce a la app, también necesito que busques imagenes reales de los productos que estamos mostrando en la demo, y que el demo en 3D que estamos mostrando se pueda mover porque lo giro y como que se queda pegado y vuelve a su sitio. Ese de ahí me gustaría que se tome de una creatina real, por ejemplo de una de dragon pharma

- Bug del giro (S4): causa raíz `PresentationControls` con `snap` (devuelve el grupo a su rotación inicial al soltar) peleando con la deriva automática del grupo interno. Fix: se elimina `PresentationControls` y el arrastre escribe directamente sobre la rotación acumulada (yaw + pitch con límites), sin snapping; flechas ← → ↑ ↓ y deriva de 0.05 rad/s que se pausa al pasar el puntero.
- Verificación del giro: arrastre sintético de 168 px sobre el escenario → el envase queda rotado ~86° y **2.4 s después sigue en esa posición** (capturas antes/después). 0 errores de consola.
- Realce 3D sin dependencias nuevas ni assets: `<Environment>` + `<Lightformer>` de drei (MIT, ya instalado) generan un estudio procedural (softbox, ring, kicker azul) que se refleja en el plástico; luces direccionales reajustadas. Sin HDRI descargado, sin request de red.
- Investigación de librerías gratis (versión y licencia verificadas con `npm view`): `@react-three/postprocessing` 3.2.2 MIT; `postprocessing` 6.39.6 Zlib; `@react-three/drei` 10.7.9 MIT; `@react-three/rapier` 2.2.0 MIT; `maath` 0.10.8 MIT; `three` 0.187 MIT. Assets: Poly Haven todo CC0 (HDRIs y texturas, uso comercial sin atribución).
- Investigación de imágenes: Pexels y Unsplash permiten uso comercial sin atribución; Open Food Facts exige CC-BY-SA (atribución + share-alike) y trae marcas de terceros. **Dragon Pharma queda descartado**: sus fotos y modelos son copyright y marca registrada, y mostrarlos como producto propio sería además engañoso. Alternativa verificada: modelo "Protein Supplement Jar" de Iron_bound en Sketchfab es **CC BY 4.0** (60.8k triángulos, requiere crédito).
- Decisión pendiente del usuario: ruta de imágenes de producto y modelo 3D.

L13. Implementación de la decisión del usuario (imágenes Open Food Facts + modelo Sketchfab CC-BY):
- Giro 3D: `PresentationControls`/`snap` eliminado; arrastre acumulativo yaw+pitch sin retorno, flechas en los 4 ejes, deriva 0.05 rad/s con pausa al pasar el puntero. Verificado con arrastre sintético de 168 px: rotación persistente a los 2.4 s.
- Realce sin dependencias nuevas: `<Environment>` + `<Lightformer>` de drei generan un estudio procedural (softbox, ring, kicker del color de acento) con reflejos reales sobre el plástico; luces direccionales reajustadas (1.15 / 0.35).
- Fotografías reales: 6 imágenes descargadas desde la API de Open Food Facts a `public/products/` (8-29 KB, 400 px, `front`), con `src/lib/credits.ts` como fuente única de atribución, `src/app/creditos/` como página de licencias y link en el pie.
- Dos fotos se reemplazaron por calidad (whey de XXL Nutrition → Legion; magnesio de Mercadona → Actilife) usando `search.openfoodfacts.org` y eligiendo el archivo más pesado entre los candidatos.
- Layout de tarjetas corregido tras verlo en el navegador: las fotos se recortaban; ahora hay tile claro, `object-fit: contain` y alturas fijas.
- Slot de modelo 3D: `src/components/tub-model.tsx` (`useGLTF` + `ModelBoundary`) reemplaza al envase procedural cuando existe `public/models/tub.glb`. La disponibilidad se resuelve en build con `src/lib/model-available.ts` (`existsSync`), no con un `fetch` en el cliente que dejaba un 404 en consola.
- **Limitación real**: no pude descargar el GLB de Sketchfab (su descarga exige cuenta autenticada). El slot está probado para no romper la escena, pero el encuadre del modelo real (escala/offset) se ajusta cuando el archivo exista.
- Verificación final: `tsc` 0, build verde con `/creditos`, 0 errores de consola en `/`, PDP y `/creditos`; 6 fotos cargadas en grilla y en ficha; pie de atribución presente; 0 desborde horizontal en 390 px en las tres rutas.
- Obligación a recordar: las fotos son **CC BY-SA 4.0**; si se recortan o editan, la versión modificada debe publicarse bajo la misma licencia y la atribución debe mantenerse.

L14. Pedido del usuario (verbatim):
> me gusta como se ve pero las imagenes no me gustan. Necesito que se vean así sin fondo o con el fondo blanco está bien pero que solo se vea el producto puedes irlos sacando de esta ruta https://dragonpharmalabs.com/?srsltid=...

- Fuente nueva: packshots oficiales de **Dragon Pharma** (tienda Shopify; `robots.txt` permite rastreo y `products.json` es público). Descargados a `public/products/*.png` a 800 px vía `?width=800` del CDN.
- Mapeo: creatina → Creatine Monohydrate; whey → WheyPhorm; pre-entreno → Venom; omega 3 → Omega 3 - 60ct; D3+K2 → Vitamin D3-K2 - 60ct; quinto → **MultiRX**.
- Decisión del usuario sobre el quinto producto (Dragon Pharma no fabrica magnesio), verbatim de la opción elegida:
> Cambiarlo por MultiRX (multivitamínico)

- La ficha de magnesio se reescribió como `multirx-multivitaminico` (nombre, formato, descripción, ingredientes, análisis y etiqueta 3D). El slug cambió, así que líneas viejas de carrito con el slug anterior se descartan solas en `detailLines`.
- `src/lib/credits.ts` ahora distingue `kind: "brand" | "openfoodfacts"`; la página `/creditos` separa los dos grupos, muestra un aviso legal para los packshots de marca (copyright, marca registrada, demo no comercial, sin afiliación, permiso necesario para publicar) y oculta la sección de fotos libres cuando queda vacía. La ficha de producto adapta el pie de foto según el tipo.
- **Condición para producción**: estas imágenes son de Dragon Pharma; publicar la tienda con ellas requiere autorización escrita del titular o condición de distribuidor autorizado. Si no, hay que reemplazarlas por packshots propios.
- Verificación: `tsc` 0, build verde, 6 fotos cargadas (800x800 PNG), 0 errores de consola, `/creditos` con 6 tarjetas y sin sección vacía. Ojo con el caché del navegador al verificar: la primera sonda leyó HTML viejo y hubo que recargar con query de cache-busting.

L15. Pedido del usuario (verbatim):
> me parece perfecto como dejaste el catálogo, pero al inicio no podemo reemplazar ese modelo 3d que tienes por este de aquí

- El hero y la ficha ahora muestran el **packshot real** por defecto, no el cilindro generado: `src/components/packshot-stage.tsx` (tilt con el puntero, flotación suave, sombra y halo; flechas ← → ↑ ↓ con foco; `prefers-reduced-motion` desactiva el movimiento) y `src/components/hero-stage.tsx` como conmutador con pestañas `Foto` / `3D`.
- El 3D no se perdió: sigue a un click y vuelve a ser la vista principal cuando exista un GLB real en `public/models/tub.glb`.
- Se eliminó la figura de referencia duplicada en la ficha (mostraba la misma imagen dos veces) y se borró `reference-photo.tsx` + su módulo.
- Rendimiento: `TubScene` se carga con `next/dynamic({ ssr: false })`, así la vista por defecto no descarga three.js. `/producto/[slug]` pasó de **406 kB a 115 kB** de First Load JS.
- Verificación: por defecto no hay canvas y **0 recursos** de three/fiber/drei en la carga inicial; al pulsar `3D` monta el canvas WebGL y carga los chunks bajo demanda; hero con el packshot cargado en home y ficha; 0 errores de consola en ambas rutas.

L16. Publicación (pedido verbatim):
> este es el link del repositorio de github para que subas el proyecto https://github.com/victorguillen20/tiendasuplementos.git y luego proceder a publicarlo en cloudflare

- Git: repo inicializado en la raíz y `.gitignore` ampliado (`.atl/`, `.playwright-mcp/`, `.open-next/`, `.wrangler/`, `cloudflare-env.d.ts`). Commits: `45a3c23` proyecto completo (67 archivos, 9.949 líneas), `abd0885` configuración de Cloudflare, `7590026` icono. Push a `main` verificado con `git ls-remote`.
- Cloudflare con OpenNext (`@opennextjs/cloudflare` + `wrangler`): `open-next.config.ts`, `wrangler.jsonc` con `nodejs_compat` y `global_fetch_strictly_public`, binding de assets, y scripts `cf:build` / `cf:preview` / `cf:deploy` / `cf:types`.
- Verificación previa al deploy: el bundle real se levantó en `workerd` con `wrangler dev` y respondió `/` (200, 26 KB), `/producto/creatina-monohidratada` (200) y `/api/payments/intent` (200). Que compile no era prueba suficiente.
- Deploy en producción: `https://nucleo-store.vg-victorguillen20.workers.dev`, versión `cc95b416`, 46 assets, 5,2 MB, arranque de 11-23 ms.
- Verificación en producción: home con packshot y 6 tarjetas, 7 de 7 imágenes cargadas, ficha de producto, `/creditos`, `/checkout` y la API de pagos respondiendo `configured: false`. **0 errores de consola** y `/icon.svg` sirviendo 200.
- Nota operativa: el OAuth de wrangler caduca en 2 minutos y el `redirect_uri` está fijado en el puerto 8976, así que `--callback-port` rompe el flujo. Aprobaciones viejas en pestañas anteriores llegan con un `state` distinto y se rechazan.
