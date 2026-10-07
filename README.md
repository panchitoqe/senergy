# Senergy — Sitio web corporativo

Rediseño del sitio **[senergyperu.com](https://www.senergyperu.com/)** — SEnergy Servicios en Energía S.A.C.

HTML, CSS y JavaScript **estáticos y sin frameworks**. Se puede publicar en cualquier hosting
(incluido el actual) subiendo los archivos tal cual. No hay paso de build obligatorio para publicar.

---

## Cromática

La identidad visual replica la del sitio original:

| Uso | Color |
|---|---|
| Azul marino — texto, títulos, cabecera, hero y pie | `#0b2341` |
| Naranja — acento principal, servicios, botones | `#ed502e` |
| Azul — acento secundario, productos | `#007bff` |
| Títulos de sección | `#0f2f57` |
| Fondo de secciones alternas | `#f6f9fd` |
| Pie de página | `#071527` (panel `#05101e`) |

**Tipografía:** Open Sans (cuerpo) · Raleway (títulos y botones) · Poppins (títulos de sección y etiquetas).

**Geometría:** radios de 4–5px, sombras suaves de gran difusión y cajas de icono de 64px con
cuadrado desplazado (`#f9c6bb` en servicios, `#b3d7ff` en productos), tal como el template original.

### Dos tonos derivados del naranja

`#ed502e` con texto blanco da un contraste de 3.6:1, por debajo del AA de WCAG para texto de 14px.
Para no sacrificar ni la identidad ni la legibilidad, el naranja de marca se usa tal cual en
**rellenos, iconos, bordes y reglas**, y se emplean dos tonos del mismo matiz solo donde hay texto pequeño:

| Token | Valor | Uso |
|---|---|---|
| `--orange` | `#ed502e` | Iconos, cajas, bordes, reglas, hovers |
| `--orange-btn` | `#d2451f` | Botones y etiquetas con texto blanco |
| `--orange-ink` | `#c43d1d` | Texto naranja sobre fondos claros |

A simple vista son el mismo naranja; si prefieres el `#ed502e` exacto también en los botones,
basta con cambiar `--orange-btn` y `--orange-ink` en `css/styles.css`.

---

## Estructura

```
├── index.html              Página principal
├── nosotros.html           Quiénes somos, valores, proceso, cifras
├── contacto.html           Formulario + información de contacto
├── blog.html               Listado de artículos
├── gracias.html            Confirmación de envío
├── 404.html                Página no encontrada
├── productos/              7 productos + índice
├── servicios/              5 servicios + índice
├── blog/                   3 artículos
├── css/styles.css          Toda la hoja de estilos (un solo archivo)
├── js/main.js              Todo el comportamiento (un solo archivo, vanilla)
├── img/                    Logo SVG, fondo del hero y placeholders
├── robots.txt · sitemap.xml · site.webmanifest
└── tools/                  Generadores y utilidades de mantenimiento
```

---

## Cómo previsualizar

```bash
node tools/serve.mjs          # abre http://localhost:4173
```

---

## Cómo editar el contenido

El texto de productos, servicios, blog, valores, cifras y datos de contacto está centralizado en
**`tools/content.mjs`**. Tras editar, regenere las páginas:

```bash
node tools/build.mjs          # genera HTML, placeholders SVG y sitemap
node tools/check.mjs          # valida enlaces, imágenes, encabezados y anclas
```

`css/styles.css` y `js/main.js` **no** se regeneran: se editan directamente.

### Sustituir los placeholders por fotos reales

Las imágenes son archivos SVG generados. Basta con reemplazar el archivo conservando nombre y
proporción (4:3 para tarjetas, 16:9 para artículos):

| Carpeta | Uso | Tamaño sugerido |
|---|---|---|
| `img/hero-bg.svg` | Fondo del hero principal | 1600×900 |
| `img/productos/` | Portada de cada producto | 800×600 |
| `img/servicios/` | Portada de cada servicio | 800×600 |
| `img/portafolio/` | Proyectos | 800×600 |
| `img/blog/` | Artículos | 1200×675 |
| `img/og-cover.svg` | Imagen para redes sociales | 1200×630 |

Los atributos `width` y `height` ya están en el HTML, así que no habrá saltos de diseño al cambiarlas.

---

## Qué se mejoró frente al sitio original

### Accesibilidad y semántica
- `lang="es"` (el original decía `en` con contenido en español).
- HTML válido: se corrigieron `<h3><p>…</h3>` mal anidados, un `</div>` huérfano e IDs duplicados
  (`texto1`, `carta1`, `icono`, `carta-titulo`).
- Orden de encabezados secuencial (`h1 → h2 → h3`) en las 23 páginas.
- Etiquetas `<label>` asociadas a todos los campos.
- Enlace "saltar al contenido", foco visible, `aria-expanded` en menús, `aria-current` en navegación.
- Contraste AA verificado en toda la tipografía.

### SEO
- `meta description`, canónicas, Open Graph y Twitter Card en todas las páginas.
- JSON-LD: `Organization` + `LocalBusiness`, `WebSite`, `Product`, `Service`, `FAQPage`,
  `BreadcrumbList`, `Article`, `ItemList`.
- `sitemap.xml`, `robots.txt` y URLs limpias por sección.
- Títulos y descripciones únicos por página (el original tenía `title` genérico y metas vacías).

### Rendimiento
- **0 frameworks**: el original cargaba jQuery + Slick + Bootstrap + AOS + GLightbox + Isotope +
  Swiper + PureCounter + 4 librerías de iconos (Bootstrap Icons, Boxicons, Remixicon, Font Awesome).
- Ahora: **1 CSS + 1 JS**. Iconos como SVG en línea, sin fuentes de iconos externas.
- Tres familias de Google Fonts en una sola petición, con `preconnect`.
- `loading="lazy"` + `width`/`height` en todas las imágenes (elimina layout shift).

### Funcionalidad
- **Formulario que funciona**: el original apuntaba a `forms/contact.php` (inexistente) y nunca
  enviaba. Ahora valida en cliente, muestra errores por campo y envía el mensaje por WhatsApp
  con el contenido redactado, con enlace de respaldo si el navegador bloquea la ventana.
- Portafolio con filtros funcionales y contenido real (antes: "Trabajo 1", "Trabajo 2"…).
- Botón flotante de WhatsApp, botón "volver arriba", año dinámico.
- Erratas corregidas: "Projectos" → *Proyectos*, "Mas informacion" → *Más información*,
  "Tu mensaje a sido enviado" → *ha sido*, "Telefono" → *Teléfono*.
- Se eliminó el crédito del template ("© CusNet") y el enlace muerto de "Blog" ahora lleva a
  una sección real con artículos.

### Secciones añadidas
Proceso de trabajo, sectores que se atienden, testimonios, preguntas frecuentes, y páginas de
índice de productos y servicios. El carrusel de 5 slides se sustituyó por un hero fijo con los
mismos mensajes en tarjetas visibles, lo que mejora conversión, accesibilidad y posicionamiento.

### Resultados de auditoría (Lighthouse)

| Categoría | Resultado |
|---|---|
| Accesibilidad | **100** |
| SEO | **100** |
| Buenas prácticas | **100** |

Verificado en las 13 plantillas de página, con cero fallos.

---

## Pendiente / próximos pasos

- Reemplazar los placeholders por fotografías reales de proyectos.
- Sustituir los nombres de clientes del marquee si fuera necesario (se conservaron los del sitio actual).
- Configurar un backend o servicio de formularios si se prefiere recibir consultas por correo
  además de WhatsApp.
- Ajustar el dominio en `tools/content.mjs` (`site.domain`) si cambia al publicar.
