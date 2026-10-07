/**
 * Generador de assets estáticos y páginas interiores del sitio Senergy.
 * Uso:  node tools/build.mjs
 * La salida es HTML/CSS/SVG estático: no requiere build para publicar.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  site,
  icons,
  products,
  services,
  values,
  stats,
  sectors,
  process,
  faqs,
  testimonials,
  blogPosts,
  clients,
  portfolio,
  portfolioFilters,
} from './content.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const write = (rel, content) => {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, 'utf8');
  return rel;
};

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/* ================================================================== */
/* ICONOS SVG                                                          */
/* ================================================================== */
const EXTRA_ICONS = {
  award:
    'M12 2 9.6 7.2 4 8l4.2 4-1 5.8L12 15l4.8 2.8-1-5.8L20 8l-5.6-.8L12 2z',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  plus: 'M12 5v14M5 12h14',
  quote:
    'M9 7H5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3v2a5 5 0 0 0 5-5V9a2 2 0 0 0-2-2zm11 0h-4a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3v2a5 5 0 0 0 5-5V9a2 2 0 0 0-2-2z',
};
const ALL_ICONS = { ...icons, ...EXTRA_ICONS };

const icon = (name, cls = '') => {
  const d = ALL_ICONS[name] || ALL_ICONS.bolt;
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
};

const iconFilled = (name, cls = '') => {
  const d = ALL_ICONS[name] || ALL_ICONS.bolt;
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
};

/* ================================================================== */
/* LOGO                                                                */
/* ================================================================== */
const LOGO_BOLT = 'M27.6 3 10.2 28h10.4l-2.6 17L37.8 20H27.2L27.6 3z';

const logoImage = (root = '') => `<img class="brand__logo" src="${root}img/logo.png" alt="Senergy — Servicio en Energía" width="720" height="190" loading="eager">`;

// Logo horizontal basado en la identidad proporcionada por el cliente.
// Transparente para integrarse correctamente sobre el encabezado blanco.
const logoFile = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="190" viewBox="0 0 720 190" role="img" aria-labelledby="title desc">
  <title id="title">Senergy Servicio en Energía</title>
  <desc id="desc">Símbolo triangular azul con rayo naranja y texto Senergy Servicio en Energía</desc>
  <defs>
    <linearGradient id="tri" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#a8d9ec"/>
      <stop offset="0.46" stop-color="#397daa"/>
      <stop offset="1" stop-color="#0b2341"/>
    </linearGradient>
    <linearGradient id="word" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8db9cf"/>
      <stop offset="0.38" stop-color="#0b2341"/>
      <stop offset="1" stop-color="#007bff"/>
    </linearGradient>
    <linearGradient id="fire" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#ed502e"/>
      <stop offset="0.55" stop-color="#ffb51b"/>
      <stop offset="1" stop-color="#ed502e"/>
    </linearGradient>
  </defs>
  <g transform="translate(8 10)">
    <path d="M80 0 8 166 152 178 222 112 155 35z" fill="url(#tri)" stroke="#1d5f8e" stroke-width="3"/>
    <path d="M80 0 96 167 152 178 222 112 155 35z" fill="#0b2341" opacity=".55"/>
    <path d="M80 0 8 166 96 167z" fill="#75b7d1" opacity=".45"/>
    <path d="M64 57 39 109 78 112 91 82z" fill="#ed502e" stroke="#1d5f8e" stroke-width="5"/>
    <path d="M51 122 36 151 70 154 79 132z" fill="#007bff" stroke="#1d5f8e" stroke-width="5"/>
    <path d="M45 150 35 169 65 171 71 157z" fill="#20a94b" stroke="#1d5f8e" stroke-width="4"/>
    <path d="M143 26 91 86 119 79 87 139 174 67 139 76z" fill="url(#fire)" stroke="#ffca38" stroke-width="2"/>
  </g>
  <text x="250" y="112" fill="url(#word)" font-family="Arial Black, Arial, sans-serif" font-size="78" font-weight="900" letter-spacing="-3">SENERGY</text>
  <text x="355" y="153" fill="#006b9d" font-family="Arial, sans-serif" font-size="23" font-weight="700" letter-spacing="5">SERVICIO EN ENERGIA</text>
</svg>`;

/* Fondo del hero: sin texto, para que pase por encima la capa de overlay */
const heroBgSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" role="img" aria-label="">
  <defs>
    <linearGradient id="hb" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#071527"/>
      <stop offset="0.5" stop-color="#0b2341"/>
      <stop offset="1" stop-color="#123a6d"/>
    </linearGradient>
    <pattern id="hg" width="56" height="56" patternUnits="userSpaceOnUse">
      <path d="M56 0H0v56" fill="none" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
    <radialGradient id="hr" cx="0.78" cy="0.22" r="0.62">
      <stop offset="0" stop-color="#ed502e" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#ed502e" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="hb2" cx="0.14" cy="0.82" r="0.55">
      <stop offset="0" stop-color="#007bff" stop-opacity="0.3"/>
      <stop offset="1" stop-color="#007bff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#hb)"/>
  <rect width="1600" height="900" fill="url(#hg)"/>
  <rect width="1600" height="900" fill="url(#hr)"/>
  <rect width="1600" height="900" fill="url(#hb2)"/>
  <g opacity="0.13" fill="#ffffff" transform="translate(1120 340) scale(30)">
    <path d="${ALL_ICONS.bolt}"/>
  </g>
</svg>`;

/* ================================================================== */
/* PLACEHOLDERS SVG                                                    */
/* ================================================================== */
const PALETTES = [
  ['#0b2341', '#123a6d', '#007bff'],
  ['#071527', '#0b2341', '#ed502e'],
  ['#0f2f57', '#007bff', '#1a5298'],
  ['#0b2341', '#ed502e', '#f38b74'],
  ['#071527', '#1a5298', '#007bff'],
  ['#0b2341', '#123a6d', '#ed502e'],
];

const placeholder = ({ label, icon: ico = 'bolt', w = 800, h = 600, seed = 0 }) => {
  const [c1, c2, c3] = PALETTES[seed % PALETTES.length];
  const id = `p${seed}`;
  const chipW = Math.max(140, label.length * 11.2 + 56);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">
  <defs>
    <linearGradient id="bg${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/><stop offset="0.55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/>
    </linearGradient>
    <linearGradient id="gl${id}" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/>
    </linearGradient>
    <pattern id="gr${id}" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M44 0H0v44" fill="none" stroke="#ffffff" stroke-opacity=".09" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg${id})"/>
  <rect width="${w}" height="${h}" fill="url(#gr${id})"/>
  <circle cx="${w * 0.82}" cy="${h * 0.18}" r="${h * 0.42}" fill="url(#gl${id})" opacity=".7"/>
  <g opacity=".16" fill="#ffffff" transform="translate(${w * 0.5 - 130} ${h * 0.5 - 130}) scale(11)">
    <path d="${ALL_ICONS[ico] || ALL_ICONS.bolt}"/>
  </g>
  <rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="#ffffff" stroke-opacity=".12" stroke-width="2"/>
  <g transform="translate(40 ${h - 108})">
    <rect width="${chipW}" height="52" rx="26" fill="#ffffff" fill-opacity=".16"/>
    <text x="28" y="34" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="21" font-weight="600" letter-spacing="1.6" fill="#ffffff">${esc(label.toUpperCase())}</text>
  </g>
  <text x="40" y="66" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="3" fill="#ffffff" fill-opacity=".62">SENERGY</text>
</svg>`;
};

/* ================================================================== */
/* LAYOUT / PLANTILLA DE PÁGINA                                        */
/* ================================================================== */
const navLink = (href, label, active) =>
  `<li class="nav__item"><a class="nav__link${active ? ' is-active' : ''}" href="${href}"${active ? ' aria-current="page"' : ''}>${label}</a></li>`;

const subMenu = (items, activeSlug) =>
  items
    .map(
      (p) =>
        `<li><a href="${p.href}"${p.slug === activeSlug ? ' aria-current="page"' : ''}>${esc(p.title)}</a></li>`
    )
    .join('');

function header({ root: r, active, activeSlug = '' }) {
  const prodItems = products.map((p) => ({ ...p, href: `${r}productos/${p.slug}.html` }));
  const servItems = services.map((s) => ({ ...s, href: `${r}servicios/${s.slug}.html` }));

  return `<header class="site-header" id="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="${r}index.html">
        ${logoImage(r)}
      </a>

      <nav class="nav" id="primary-nav" aria-label="Navegación principal">
        <ul class="nav__list">
          ${navLink(`${r}index.html`, 'Inicio', active === 'inicio')}
          ${navLink(`${r}nosotros.html`, 'Nosotros', active === 'nosotros')}
          <li class="nav__item nav__item--sub${active === 'productos' ? ' is-active' : ''}">
            <button type="button" class="nav__link nav__sub-toggle" aria-expanded="false" aria-controls="sub-productos">
              Productos ${icon('plus', 'nav__chevron')}
            </button>
            <ul class="nav__sub" id="sub-productos">${subMenu(prodItems, activeSlug)}</ul>
          </li>
          <li class="nav__item nav__item--sub${active === 'servicios' ? ' is-active' : ''}">
            <button type="button" class="nav__link nav__sub-toggle" aria-expanded="false" aria-controls="sub-servicios">
              Servicios ${icon('plus', 'nav__chevron')}
            </button>
            <ul class="nav__sub" id="sub-servicios">${subMenu(servItems, activeSlug)}</ul>
          </li>
          ${navLink(`${r}blog.html`, 'Blog', active === 'blog')}
          ${navLink(`${r}contacto.html`, 'Contacto', active === 'contacto')}
        </ul>
      </nav>

      <div class="site-header__actions">
        <a class="btn btn--accent btn--sm header-cta" href="${r}contacto.html">Solicitar cotización</a>
        <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="primary-nav" aria-label="Abrir menú de navegación">
          ${icon('menu', 'nav-toggle__open')}${icon('close', 'nav-toggle__close')}
        </button>
      </div>
    </div>
    <div class="nav-scrim" data-nav-scrim hidden></div>
  </header>`;
}

function footer({ root: r }) {
  return `<footer class="site-footer" id="footer">
    <div class="site-footer__top">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col footer-col--brand">
            <div class="footer-info">
              <a class="brand brand--footer" href="${r}index.html">
                ${logoImage(r)}
              </a>
              <p class="footer-lead">Contamos con un grupo multidisciplinario que garantiza el éxito de nuestros servicios mediante su experiencia profesional.</p>
              <ul class="footer-contact">
                <li>${icon('pin')}<span>${esc(site.address.street)}<br>${esc(site.address.city)}, ${esc(site.address.country)}</span></li>
                <li>${icon('phone')}<a href="tel:${site.phoneHref}">${site.phone}</a></li>
                <li>${icon('mail')}<a href="mailto:${site.email}">${site.email}</a></li>
              </ul>
              <div class="social-links">
                <a href="${site.social.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Senergy">${icon('users')}</a>
                <a href="${site.social.youtube}" target="_blank" rel="noopener noreferrer" aria-label="Canal de YouTube de Senergy">${icon('chart')}</a>
                <a href="${site.whatsapp}" target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp">${icon('whatsapp')}</a>
              </div>
            </div>
          </div>

          <div class="footer-col">
            <h2 class="footer-title">Productos</h2>
            <ul class="footer-links">
              ${products
                .slice(0, 5)
                .map((p) => `<li><a href="${r}productos/${p.slug}.html">${esc(p.title)}</a></li>`)
                .join('\n              ')}
              <li><a href="${r}productos/index.html">Ver todos los productos</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h2 class="footer-title">Servicios</h2>
            <ul class="footer-links">
              ${services
                .map((s) => `<li><a href="${r}servicios/${s.slug}.html">${esc(s.title)}</a></li>`)
                .join('\n              ')}
            </ul>
          </div>

          <div class="footer-col">
            <h2 class="footer-title">Enlaces rápidos</h2>
            <ul class="footer-links">
              <li><a href="${r}index.html">Inicio</a></li>
              <li><a href="${r}nosotros.html">Nosotros</a></li>
              <li><a href="${r}nosotros.html#valores">Nuestros valores</a></li>
              <li><a href="${r}index.html#portafolio">Portafolio</a></li>
              <li><a href="${r}blog.html">Blog</a></li>
              <li><a href="${r}contacto.html">Contacto</a></li>
            </ul>
            <div class="footer-meta">
              <p><strong>Horario:</strong> ${esc(site.hours)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="site-footer__bottom">
      <div class="container site-footer__bottom-inner">
        <p>© <span data-year>${new Date().getFullYear()}</span> ${esc(site.legalName)}. Todos los derechos reservados.</p>
        <p class="footer-legal">
          <a href="${r}contacto.html">Contáctanos</a>
          <span aria-hidden="true">·</span>
          <a href="${r}index.html#faq">Preguntas frecuentes</a>
        </p>
      </div>
    </div>
  </footer>`;
}

const floating = ({ root: r }) => `<a class="whatsapp-fab" href="${site.whatsapp}" target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp">
  ${icon('whatsapp')}
  <span class="whatsapp-fab__label" aria-hidden="true">Escríbenos por WhatsApp</span>
</a>
<button class="back-to-top" type="button" data-back-to-top aria-label="Volver arriba">${icon('arrow')}</button>
<a class="skip-link" href="#main">Saltar al contenido principal</a>`;

function layout({ root: r = '', title, description, canonical, active, activeSlug = '', jsonLd = [], breadcrumbs = [], body, bodyClass = '' }) {
  const fullTitle = title ? `${title} | ${site.name} — ${site.tagline}` : `${site.name} — ${site.tagline}`;
  const desc = description || site.description;
  const canonicalUrl = canonical ? `${site.domain}${canonical}` : site.domain;

  const breadcrumbSchema =
    breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((b, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: b.name,
            item: `${site.domain}${b.href}`,
          })),
        }
      : null;

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="author" content="${esc(site.legalName)}">
  <meta name="theme-color" content="#0b2341">
  <link rel="canonical" href="${canonicalUrl}">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:locale" content="es_PE">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${site.domain}img/og-cover.svg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(fullTitle)}">
  <meta name="twitter:description" content="${esc(desc)}">
  <meta name="twitter:image" content="${site.domain}img/og-cover.svg">

  <link rel="icon" href="${r}img/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${r}img/logo.png">
  <link rel="manifest" href="${r}site.webmanifest">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="${r}css/styles.css">
  <script type="application/ld+json">
${JSON.stringify(
  [
    {
      '@context': 'https://schema.org',
      '@type': ['Organization', 'LocalBusiness'],
      '@id': `${site.domain}#organization`,
      name: site.legalName,
      alternateName: site.name,
      url: site.domain,
      logo: `${site.domain}img/logo.png`,
      image: `${site.domain}img/og-cover.svg`,
      description: site.description,
      telephone: site.phone,
      email: site.email,
      foundingDate: site.founded,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.region,
        postalCode: site.address.postal,
        addressCountry: site.address.countryCode,
      },
      geo: { '@type': 'GeoCoordinates', latitude: -12.2136, longitude: -76.9426 },
      areaServed: { '@type': 'Country', name: 'Perú' },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      sameAs: [site.social.facebook, site.social.youtube],
    },
    ...(breadcrumbSchema ? [breadcrumbSchema] : []),
    ...jsonLd,
  ],
  null,
  2
)}
  </script>
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${floating({ root: r })}
${header({ root: r, active, activeSlug })}
<main id="main">
${body}
</main>
${footer({ root: r })}
<script src="${r}js/main.js" defer></script>
</body>
</html>
`;
}

/* ================================================================== */
/* BLOQUES REUTILIZABLES                                               */
/* ================================================================== */
const sectionTitle = (label, title, lead, align = '') => `<div class="section-title${align ? ` ${align}` : ''}">
  ${label ? `<p class="section-title__label">${esc(label)}</p>` : ''}
  <h2 class="section-title__text">${esc(title)}</h2>
  ${lead ? `<p class="section-title__lead">${esc(lead)}</p>` : ''}
</div>`;

const firstSentence = (text) => {
  const m = String(text).match(/^.*?[.!?](\s|$)/);
  return (m ? m[0] : String(text)).trim();
};

const shortText = (text, max = 155) => {
  const s = firstSentence(text);
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '…';
};

const iconBoxGrid = (items, r, kind, variant = '') =>
  items
    .map(
      (p, i) => `<article class="icon-box ${variant} reveal" style="--d:${i * 60}ms">
        <div class="icon-box__icon">${icon(p.icon)}</div>
        <h3 class="icon-box__title"><a href="${r}${kind}/${p.slug}.html">${esc(p.title)}</a></h3>
        <p class="icon-box__text">${esc(shortText(p.lead))}</p>
      </article>`
    )
    .join('\n      ');

const highlightGrid = (items) =>
  items
    .map(
      (h, i) => `<li class="highlight reveal" style="--d:${i * 70}ms">
        <span class="highlight__icon">${icon(h.icon)}</span>
        <div>
          <h3 class="highlight__title">${esc(h.title)}</h3>
          <p class="highlight__text">${esc(h.text)}</p>
        </div>
      </li>`
    )
    .join('\n        ');

const faqList = (items) =>
  items
    .map(
      (f, i) => `<details class="faq-item reveal" style="--d:${i * 60}ms"${i === 0 ? ' open' : ''}>
        <summary class="faq-item__q">${esc(f.q)}${icon('plus', 'faq-item__icon')}</summary>
        <div class="faq-item__a"><p>${esc(f.a)}</p></div>
      </details>`
    )
    .join('\n        ');

const specTable = (rows) => `<dl class="specs reveal">
  ${rows
    .map(([k, v]) => `<div class="specs__row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
    .join('\n  ')}
</dl>`;

const ctaBand = (r) => `<section class="cta-band">
  <div class="container cta-band__inner reveal">
    <div>
      <p class="eyebrow eyebrow--light">Hablemos de su proyecto</p>
      <h2 class="cta-band__title">¿Necesita una solución en energía? Conversemos.</h2>
      <p class="cta-band__text">Cuéntenos su necesidad y le responderemos con una propuesta técnica clara, sin compromiso.</p>
    </div>
    <div class="cta-band__actions">
      <a class="btn btn--accent" href="${r}contacto.html">Solicitar cotización ${icon('arrow')}</a>
      <a class="btn btn--ghost-light" href="${site.whatsapp}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} WhatsApp directo</a>
    </div>
  </div>
</section>`;

const breadcrumbNav = (items) => `<nav class="breadcrumb container" aria-label="Ruta de navegación">
  <ol>
    ${items
      .map(
        (b, i) =>
          `<li>${
            i === items.length - 1
              ? `<span aria-current="page">${esc(b.name)}</span>`
              : `<a href="${b.href}">${esc(b.name)}</a>`
          }</li>`
      )
      .join('\n    ')}
  </ol>
</nav>`;

const relatedGrid = (slugs, r) => {
  const all = [...products.map((p) => ({ ...p, href: `${r}productos/${p.slug}.html` })), ...services.map((s) => ({ ...s, href: `${r}servicios/${s.slug}.html` }))];
  const pick = slugs
    .map((s) => all.find((x) => x.slug === s.split('/').pop()))
    .filter(Boolean)
    .slice(0, 3);
  return `<section class="section section--alt">
  <div class="container">
    ${sectionTitle('También le puede interesar', 'Soluciones relacionadas', '')}
    <div class="icon-box-grid">
      ${pick
        .map(
          (p, i) => `<article class="icon-box icon-box--sm icon-box--blue reveal" style="--d:${i * 60}ms">
        <div class="icon-box__icon">${icon(p.icon)}</div>
        <h3 class="icon-box__title"><a href="${p.href}">${esc(p.title)}</a></h3>
        <p class="icon-box__text">${esc(p.tagline)}</p>
      </article>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>`;
};

/* ================================================================== */
/* PÁGINA DE DETALLE (producto / servicio)                             */
/* ================================================================== */
function detailPage(item, kind) {
  const r = '../';
  const isProduct = kind === 'productos';
  const parentHref = isProduct ? 'productos/index.html' : 'servicios/index.html';
  const parentName = isProduct ? 'Productos' : 'Servicios';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': isProduct ? 'Product' : 'Service',
      name: item.title,
      description: item.metaDescription,
      image: `${site.domain}${item.image}`,
      url: `${site.domain}${kind}/${item.slug}.html`,
      brand: { '@type': 'Brand', name: isProduct ? 'Senergy / ABB' : site.name },
      provider: { '@id': `${site.domain}#organization` },
      areaServed: { '@type': 'Country', name: 'Perú' },
      ...(isProduct
        ? {}
        : { serviceType: item.title, offers: { '@type': 'Offer', priceCurrency: 'PEN', price: '0', description: 'A convenir' } }),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: item.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  const body = `${breadcrumbNav([
    { name: 'Inicio', href: `${r}index.html` },
    { name: parentName, href: `${r}${parentHref}` },
    { name: item.title, href: `${r}${kind}/${item.slug}.html` },
  ])}

  <section class="page-hero">
    <div class="container page-hero__inner">
      <div class="page-hero__content">
        <p class="eyebrow">${isProduct ? 'Producto' : 'Servicio'} · Senergy</p>
        <h1 class="page-hero__title">${esc(item.title)}</h1>
        <p class="page-hero__lead">${esc(item.lead)}</p>
        <div class="page-hero__actions">
          <a class="btn btn--accent" href="${r}contacto.html">Solicitar cotización ${icon('arrow')}</a>
          <a class="btn btn--ghost" href="${site.whatsapp}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} Consultar por WhatsApp</a>
        </div>
        <ul class="page-hero__badges">
          <li>${icon('check')} Atención en todo el Perú</li>
          <li>${icon('check')} Personal certificado</li>
          <li>${icon('check')} Garantía de servicio</li>
        </ul>
      </div>
      <figure class="page-hero__media">
        <img src="${r}${item.image}" alt="${esc(item.title)}" width="800" height="600" decoding="async">
      </figure>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionTitle('Puntos clave', 'Lo que hace la diferencia', '')}
      <ul class="highlight-grid">
        ${highlightGrid(item.highlights)}
      </ul>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container split">
      <div class="split__main">
        ${item.sections
          .map(
            (s, idx) => `<article class="prose reveal" style="--d:${idx * 60}ms">
          <h2>${esc(s.title)}</h2>
          ${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n          ')}
          ${
            s.list
              ? `<ul class="check-list">
            ${s.list.map((l) => `<li>${icon('check')}<span>${esc(l)}</span></li>`).join('\n            ')}
          </ul>`
              : ''
          }
        </article>`
          )
          .join('\n        ')}
      </div>
      <aside class="split__aside">
        <div class="panel reveal">
          <h2 class="panel__title">Especificaciones</h2>
          ${specTable(item.specs)}
        </div>
        <div class="panel panel--accent reveal">
          <h2 class="panel__title">¿Necesita este ${isProduct ? 'producto' : 'servicio'}?</h2>
          <p class="panel__text">Nuestro equipo técnico le orienta sobre la mejor configuración para su instalación.</p>
          <a class="btn btn--accent btn--block" href="${r}contacto.html">Hablar con un especialista ${icon('arrow')}</a>
          <a class="btn btn--outline btn--block" href="tel:${site.phoneHref}">${icon('phone')} ${site.phone}</a>
        </div>
      </aside>
    </div>
  </section>

  <section class="section" id="faq">
    <div class="container container--narrow">
      ${sectionTitle('Preguntas frecuentes', 'Resolvemos sus dudas', '')}
      <div class="faq-list">
        ${faqList(item.faqs)}
      </div>
    </div>
  </section>

  ${relatedGrid(item.related, r)}
  ${ctaBand(r)}`;

  return layout({
    root: r,
    title: item.title,
    description: item.metaDescription,
    canonical: `${kind}/${item.slug}.html`,
    active: isProduct ? 'productos' : 'servicios',
    activeSlug: item.slug,
    breadcrumbs: [
      { name: 'Inicio', href: 'index.html' },
      { name: parentName, href: parentHref },
      { name: item.title, href: `${kind}/${item.slug}.html` },
    ],
    jsonLd,
    body,
    bodyClass: 'page-detail',
  });
}

/* ================================================================== */
/* ÍNDICES DE PRODUCTOS / SERVICIOS                                    */
/* ================================================================== */
function indexListPage(kind) {
  const r = '../';
  const isProduct = kind === 'productos';
  const items = isProduct ? products : services;
  const name = isProduct ? 'Productos' : 'Servicios';
  const title = isProduct
    ? 'Productos de media tensión, protección y factor de potencia'
    : 'Servicios de ingeniería, pruebas y mantenimiento eléctrico';
  const lead = isProduct
    ? 'Celdas de media tensión, relés de protección ABB, transformadores, tableros y bancos de condensadores. Suministro con ingeniería, instalación y puesta en servicio.'
    : 'Desde la ingeniería de proyectos hasta el cumplimiento normativo OSINERGMIN. Un equipo multidisciplinario al servicio de su continuidad operativa.';
  const desc = isProduct
    ? 'Catálogo de productos Senergy: celdas UniSec ABB, celdas VOLTSEC 24 kV, relés de protección, bancos de condensadores, transformadores y tableros eléctricos.'
    : 'Catálogo de servicios Senergy: proyectos en media y baja tensión, mantenimiento de subestaciones, pruebas eléctricas, normativas OSINERGMIN y asesoría en mercados eléctricos.';

  const body = `${breadcrumbNav([
    { name: 'Inicio', href: `${r}index.html` },
    { name: name, href: `${r}${kind}/index.html` },
  ])}

  <section class="page-hero page-hero--slim">
    <div class="container">
      <p class="eyebrow">${name}</p>
      <h1 class="page-hero__title">${title}</h1>
      <p class="page-hero__lead">${lead}</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionTitle(
        isProduct ? 'Catálogo' : 'Portafolio de servicios',
        isProduct ? 'Todo lo que necesita para su instalación eléctrica' : 'Cómo podemos ayudarle',
        ''
      )}
      <div class="icon-box-grid">
        ${iconBoxGrid(items, r, kind, isProduct ? 'icon-box--blue' : '')}
      </div>
    </div>
  </section>

  ${ctaBand(r)}`;

  return layout({
    root: r,
    title: name,
    description: desc,
    canonical: `${kind}/index.html`,
    active: kind,
    breadcrumbs: [
      { name: 'Inicio', href: 'index.html' },
      { name: name, href: `${kind}/index.html` },
    ],
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name,
        itemListElement: items.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: p.title,
          url: `${site.domain}${kind}/${p.slug}.html`,
        })),
      },
    ],
    body,
  });
}

/* ================================================================== */
/* NOSOTROS                                                            */
/* ================================================================== */
function nosotrosPage() {
  const r = '';
  const body = `${breadcrumbNav([
    { name: 'Inicio', href: 'index.html' },
    { name: 'Nosotros', href: 'nosotros.html' },
  ])}

  <section class="page-hero page-hero--slim">
    <div class="container">
      <p class="eyebrow">Sobre Senergy</p>
      <h1 class="page-hero__title">Soluciones integrales en energía, con respaldo técnico real</h1>
      <p class="page-hero__lead">Somos una empresa peruana dedicada a la gestión energética, con el único objetivo de dar continuidad al suministro de electricidad y generar ahorro en la facturación de nuestros clientes.</p>
    </div>
  </section>

  <section class="section">
    <div class="container split split--media">
      <div class="split__main">
        <article class="prose reveal">
          <p class="eyebrow">Quiénes somos</p>
          <h2>SENERGY SERVICIOS EN ENERGÍA S.A.C.</h2>
          <p>Somos una empresa dedicada a la gestión energética, que brinda soluciones en energía a pequeños, medianos y grandes consumidores de energía eléctrica, con el único objetivo de dar continuidad en el suministro de electricidad y generar ahorro en las facturaciones de electricidad a las empresas y/o Usuarios Libres.</p>
          <p>Contamos con un grupo multidisciplinario que garantiza el éxito de nuestros servicios mediante su experiencia profesional, y trabajamos en todo el territorio nacional con equipos desplazados y protocolos de trabajo seguro.</p>
        </article>

        <article class="prose reveal">
          <p class="eyebrow">Qué nos diferencia</p>
          <h2>Experiencia de campo, no solo de oficina</h2>
          <p>Nuestro equipo cuenta con personal especializado en baja, media y alta tensión, así como en temas comerciales en generación y consumo de energía (Usuarios Libres). Muchos de nuestros colaboradores han laborado en importantes empresas del sector como el COES, OSINERGMIN, empresas privadas de generación de energía e industrias privadas.</p>
          <ul class="check-list">
            <li>${icon('check')}<span>Personal certificado en media y alta tensión.</span></li>
            <li>${icon('check')}<span>Conocimiento normativo OSINERGMIN y COES.</span></li>
            <li>${icon('check')}<span>Equipos de medición calibrados y trazables.</span></li>
            <li>${icon('check')}<span>Procedimientos de trabajo seguro en cada intervención.</span></li>
          </ul>
        </article>
      </div>

      <aside class="split__aside">
        <figure class="panel panel--media reveal">
          <img src="img/nosotros.svg" alt="Equipo técnico de Senergy en una subestación eléctrica" width="900" height="700" loading="lazy" decoding="async">
        </figure>
        <div class="panel panel--accent reveal">
          <h2 class="panel__title">Nuestra meta</h2>
          <p class="panel__text">Proporcionar un servicio de calidad en proyectos de gestión, comercial y técnico, enfocado a las necesidades de clientes comerciales e industriales.</p>
          <a class="btn btn--accent btn--block" href="contacto.html">Trabajar con nosotros ${icon('arrow')}</a>
        </div>
      </aside>
    </div>
  </section>

  <section class="section section--alt" id="valores">
    <div class="container">
      ${sectionTitle('Nuestros valores', 'Lo que guía cada decisión', 'Estos principios no son decoración: definen cómo ejecutamos cada proyecto y cómo nos relacionamos con nuestros clientes.')}
      <div class="value-grid">
        ${values
          .map(
            (v, i) => `<article class="value-card reveal" style="--d:${i * 70}ms">
          <span class="value-card__icon">${icon(v.icon)}</span>
          <h3 class="value-card__title">${esc(v.title)}</h3>
          <p class="value-card__text">${esc(v.text)}</p>
        </article>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionTitle('Cómo trabajamos', 'Un proceso probado', 'Cuatro etapas que garantizan que el resultado coincida con lo comprometido.')}
      <ol class="process-grid">
        ${process
          .map(
            (p, i) => `<li class="process-step reveal" style="--d:${i * 70}ms">
          <span class="process-step__num">${p.step}</span>
          <h3 class="process-step__title">${esc(p.title)}</h3>
          <p class="process-step__text">${esc(p.text)}</p>
        </li>`
          )
          .join('\n        ')}
      </ol>
    </div>
  </section>

  <section class="section section--dark">
    <div class="container">
      ${sectionTitle('En números', 'Resultados que respaldan nuestro trabajo', '')}
      <div class="stats-grid">
        ${stats
          .map(
            (s, i) => `<div class="stat reveal" style="--d:${i * 80}ms">
          <p class="stat__value"><span data-counter="${s.value}">0</span>${s.suffix}</p>
          <p class="stat__label">${esc(s.label)}</p>
          <p class="stat__note">${esc(s.note)}</p>
        </div>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>

  ${ctaBand(r)}`;

  return layout({
    root: r,
    title: 'Nosotros',
    description:
      'Conozca Senergy Servicios en Energía S.A.C.: equipo multidisciplinario especializado en baja, media y alta tensión, con experiencia en COES, OSINERGMIN y la industria privada en Perú.',
    canonical: 'nosotros.html',
    active: 'nosotros',
    breadcrumbs: [
      { name: 'Inicio', href: 'index.html' },
      { name: 'Nosotros', href: 'nosotros.html' },
    ],
    body,
  });
}

/* ================================================================== */
/* FORMULARIO DE CONTACTO (reutilizable)                               */
/* ================================================================== */
function contactFormHtml() {
  return `<form class="contact-form reveal" data-contact-form data-whatsapp="${site.whatsapp}" novalidate>
          <h2 class="form-title">Envíenos un mensaje</h2>
          <p class="form-lead">Los campos marcados con <span aria-hidden="true">*</span> son obligatorios.</p>

          <div class="form-row">
            <div class="field">
              <label for="nombre">Nombre completo <span aria-hidden="true">*</span></label>
              <input type="text" id="nombre" name="nombre" autocomplete="name" required aria-required="true" placeholder="Ej. María Pérez">
              <small class="field__error" data-error-for="nombre"></small>
            </div>
            <div class="field">
              <label for="empresa">Empresa</label>
              <input type="text" id="empresa" name="empresa" autocomplete="organization" placeholder="Ej. Agroindustria S.A.C.">
            </div>
          </div>

          <div class="form-row">
            <div class="field">
              <label for="email">Correo electrónico <span aria-hidden="true">*</span></label>
              <input type="email" id="email" name="email" autocomplete="email" required aria-required="true" placeholder="nombre@empresa.com">
              <small class="field__error" data-error-for="email"></small>
            </div>
            <div class="field">
              <label for="telefono">Teléfono</label>
              <input type="tel" id="telefono" name="telefono" autocomplete="tel" placeholder="+51 999 999 999">
            </div>
          </div>

          <div class="field">
            <label for="servicio">¿Qué necesita? <span aria-hidden="true">*</span></label>
            <select id="servicio" name="servicio" required aria-required="true">
              <option value="">Seleccione una opción</option>
              ${products.map((p) => `<option value="Producto: ${esc(p.title)}">Producto: ${esc(p.title)}</option>`).join('\n              ')}
              ${services.map((s) => `<option value="Servicio: ${esc(s.title)}">Servicio: ${esc(s.title)}</option>`).join('\n              ')}
              <option value="Otro">Otro / No estoy seguro</option>
            </select>
            <small class="field__error" data-error-for="servicio"></small>
          </div>

          <div class="field">
            <label for="mensaje">Mensaje <span aria-hidden="true">*</span></label>
            <textarea id="mensaje" name="mensaje" rows="5" required aria-required="true" placeholder="Cuéntenos brevemente su necesidad, el tipo de instalación y la ubicación."></textarea>
            <small class="field__error" data-error-for="mensaje"></small>
          </div>

          <div class="field field--check">
            <input type="checkbox" id="acepta" name="acepta" required aria-required="true">
            <label for="acepta">Acepto que Senergy use mis datos para responder esta consulta. <span aria-hidden="true">*</span></label>
            <small class="field__error" data-error-for="acepta"></small>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn--accent btn--lg">Enviar mensaje ${icon('arrow')}</button>
            <a class="btn btn--outline" href="${site.whatsapp}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} Prefiero WhatsApp</a>
          </div>

          <p class="form-status" data-form-status role="status" aria-live="polite"></p>
        </form>`;
}

function contactInfoPanel() {
  return `<div class="panel reveal">
          <h2 class="panel__title">Información de contacto</h2>
          <ul class="info-list">
            <li>
              <span class="info-list__icon">${icon('pin')}</span>
              <div><h3>Dirección</h3><p>${esc(site.address.street)}<br>${esc(site.address.city)}, ${esc(site.address.country)}</p></div>
            </li>
            <li>
              <span class="info-list__icon">${icon('phone')}</span>
              <div><h3>Teléfono</h3><p><a href="tel:${site.phoneHref}">${site.phone}</a><br>Fijo: ${esc(site.landline)}</p></div>
            </li>
            <li>
              <span class="info-list__icon">${icon('mail')}</span>
              <div><h3>Correo</h3><p><a href="mailto:${site.email}">${site.email}</a><br><a href="mailto:${site.email2}">${site.email2}</a></p></div>
            </li>
            <li>
              <span class="info-list__icon">${icon('clock')}</span>
              <div><h3>Horario de atención</h3><p>${esc(site.hours)}</p></div>
            </li>
          </ul>
        </div>`;
}

/* ================================================================== */
/* CONTACTO                                                            */
/* ================================================================== */
function contactoPage() {
  const r = '';
  const body = `${breadcrumbNav([
    { name: 'Inicio', href: 'index.html' },
    { name: 'Contacto', href: 'contacto.html' },
  ])}

  <section class="page-hero page-hero--slim">
    <div class="container">
      <p class="eyebrow">Contacto</p>
      <h1 class="page-hero__title">Conversemos sobre su proyecto</h1>
      <p class="page-hero__lead">Cuéntenos qué necesita. Le responderemos con una propuesta técnica clara, sin compromiso. Atendemos en todo el Perú.</p>
    </div>
  </section>

  <section class="section">
    <div class="container split">
      <div class="split__main">
        ${contactFormHtml()}
      </div>

      <aside class="split__aside">
        ${contactInfoPanel()}
        <div class="panel panel--accent reveal">
          <h2 class="panel__title">¿Prefiere hablar ahora?</h2>
          <p class="panel__text">Escríbanos por WhatsApp y un especialista le atenderá directamente.</p>
          <a class="btn btn--accent btn--block" href="${site.whatsapp}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} Abrir WhatsApp</a>
        </div>
      </aside>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      ${sectionTitle('Preguntas frecuentes', 'Antes de escribirnos', '')}
      <div class="faq-list">
        ${faqList(faqs)}
      </div>
    </div>
  </section>`;

  return layout({
    root: r,
    title: 'Contacto',
    description:
      'Contacte a Senergy Servicios en Energía: cotizaciones, asesoría técnica y soporte en todo el Perú. Teléfono +51 915-213-302, ventas@senergyperu.com.',
    canonical: 'contacto.html',
    active: 'contacto',
    breadcrumbs: [
      { name: 'Inicio', href: 'index.html' },
      { name: 'Contacto', href: 'contacto.html' },
    ],
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contacto — Senergy',
        url: `${site.domain}contacto.html`,
      },
    ],
    body,
  });
}

/* ================================================================== */
/* BLOG                                                                */
/* ================================================================== */
const fmtDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('es-PE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

function blogPage() {
  const r = '';
  const body = `${breadcrumbNav([
    { name: 'Inicio', href: 'index.html' },
    { name: 'Blog', href: 'blog.html' },
  ])}

  <section class="page-hero page-hero--slim">
    <div class="container">
      <p class="eyebrow">Blog</p>
      <h1 class="page-hero__title">Conocimiento que se aplica en campo</h1>
      <p class="page-hero__lead">Artículos sobre gestión energética, mantenimiento, normativa y mercado eléctrico, escritos por nuestro equipo técnico.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="post-grid">
        ${blogPosts
          .map(
            (b, i) => `<article class="post-card reveal" style="--d:${i * 60}ms">
          <a class="post-card__media" href="blog/${b.slug}.html" tabindex="-1" aria-label="Leer el artículo: ${esc(b.title)}">
            <img src="${b.image}" alt="${esc(b.title)}" width="800" height="600" loading="lazy" decoding="async">
          </a>
          <div class="post-card__body">
            <p class="post-card__meta"><span class="badge">${esc(b.category)}</span><span>${fmtDate(b.date)}</span><span>·</span><span>${esc(b.readTime)} de lectura</span></p>
            <h2 class="post-card__title"><a href="blog/${b.slug}.html">${esc(b.title)}</a></h2>
            <p class="post-card__text">${esc(b.excerpt)}</p>
            <span class="link-arrow">Leer artículo ${icon('arrow')}</span>
          </div>
        </article>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>

  ${ctaBand(r)}`;

  return layout({
    root: r,
    title: 'Blog',
    description:
      'Artículos de Senergy sobre gestión energética, mantenimiento de subestaciones, pruebas eléctricas, normativa OSINERGMIN y mercados eléctricos en Perú.',
    canonical: 'blog.html',
    active: 'blog',
    breadcrumbs: [
      { name: 'Inicio', href: 'index.html' },
      { name: 'Blog', href: 'blog.html' },
    ],
    body,
  });
}

function blogPostPage(post) {
  const r = '../';
  const body = `${breadcrumbNav([
    { name: 'Inicio', href: `${r}index.html` },
    { name: 'Blog', href: `${r}blog.html` },
    { name: post.title, href: `${r}blog/${post.slug}.html` },
  ])}

  <article class="article">
    <header class="article__hero">
      <div class="container container--narrow">
        <p class="article__meta"><span class="badge">${esc(post.category)}</span><span>${fmtDate(post.date)}</span><span>·</span><span>${esc(post.readTime)} de lectura</span></p>
        <h1 class="article__title">${esc(post.title)}</h1>
        <p class="article__lead">${esc(post.excerpt)}</p>
      </div>
      <figure class="container">
        <img src="${r}${post.image}" alt="${esc(post.title)}" width="800" height="600" decoding="async">
      </figure>
    </header>

    <div class="container container--narrow article__body">
      ${post.body
        .map(
          (sec, i) => `<section class="prose reveal" style="--d:${i * 60}ms">
        <h2>${esc(sec.h)}</h2>
        ${sec.p.map((p) => `<p>${esc(p)}</p>`).join('\n        ')}
        ${
          sec.list
            ? `<ul class="check-list">
          ${sec.list.map((l) => `<li>${icon('check')}<span>${esc(l)}</span></li>`).join('\n          ')}
        </ul>`
            : ''
        }
      </section>`
        )
        .join('\n      ')}

      <div class="article__cta reveal">
        <h2>¿Quiere aplicar esto en su empresa?</h2>
        <p>Nuestro equipo puede evaluar su instalación y proponerle un plan concreto.</p>
        <a class="btn btn--accent" href="${r}contacto.html">Solicitar asesoría ${icon('arrow')}</a>
      </div>
    </div>
  </article>

  ${relatedGrid(['servicios/mantenimiento', 'servicios/pruebas-electricas', 'servicios/asesoramiento'], r)}
  ${ctaBand(r)}`;

  return layout({
    root: r,
    title: post.title,
    description: post.excerpt,
    canonical: `blog/${post.slug}.html`,
    active: 'blog',
    breadcrumbs: [
      { name: 'Inicio', href: 'index.html' },
      { name: 'Blog', href: 'blog.html' },
      { name: post.title, href: `blog/${post.slug}.html` },
    ],
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.excerpt,
        image: `${site.domain}${post.image}`,
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: 'es-PE',
        author: { '@type': 'Organization', name: site.legalName, url: site.domain },
        publisher: { '@id': `${site.domain}#organization` },
        mainEntityOfPage: `${site.domain}blog/${post.slug}.html`,
      },
    ],
    body,
  });
}

/* ================================================================== */
/* GRACIAS / 404                                                       */
/* ================================================================== */
function simplePage({ title, description, canonical, heading, lead, active }) {
  const r = '';
  const body = `<section class="page-hero page-hero--plain">
    <div class="container container--narrow center">
      <p class="eyebrow">${esc(title)}</p>
      <h1 class="page-hero__title">${heading}</h1>
      <p class="page-hero__lead">${lead}</p>
      <div class="page-hero__actions center-actions">
        <a class="btn btn--accent" href="${r}index.html">Volver al inicio ${icon('arrow')}</a>
        <a class="btn btn--outline" href="${site.whatsapp}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} WhatsApp</a>
      </div>
    </div>
  </section>`;

  return layout({ root: r, title, description, canonical, active, body });
}

/* ================================================================== */
/* SITEMAP / ROBOTS / MANIFEST                                         */
/* ================================================================== */
function sitemapXml() {
  const urls = [
    { loc: '', prio: '1.0', freq: 'weekly' },
    { loc: 'nosotros.html', prio: '0.8', freq: 'monthly' },
    { loc: 'contacto.html', prio: '0.9', freq: 'monthly' },
    { loc: 'blog.html', prio: '0.8', freq: 'weekly' },
    { loc: 'productos/index.html', prio: '0.9', freq: 'monthly' },
    { loc: 'servicios/index.html', prio: '0.9', freq: 'monthly' },
    ...products.map((p) => ({ loc: `productos/${p.slug}.html`, prio: '0.8', freq: 'monthly' })),
    ...services.map((s) => ({ loc: `servicios/${s.slug}.html`, prio: '0.8', freq: 'monthly' })),
    ...blogPosts.map((b) => ({ loc: `blog/${b.slug}.html`, prio: '0.6', freq: 'yearly' })),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${site.domain}${u.loc}</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.prio}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
}

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${site.domain}sitemap.xml
`;

const manifestJson = JSON.stringify(
  {
    name: `${site.name} — ${site.tagline}`,
    short_name: site.name,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0b2341',
    theme_color: '#0b2341',
    lang: 'es-PE',
    icons: [
      { src: 'img/logo.png', sizes: 'any', type: 'image/png', purpose: 'any' },
    ],
  },
  null,
  2
);

/* ================================================================== */
/* PÁGINA PRINCIPAL                                                    */
/* ================================================================== */
function indexPage() {
  const r = '';

  const stripItems = [
    {
      icon: 'bolt',
      title: 'Soluciones integrales en energía',
      text: 'De la ingeniería al mantenimiento: un solo responsable para todo su sistema eléctrico.',
    },
    {
      icon: 'battery',
      title: 'Pruebas eléctricas en media tensión',
      text: 'Transformadores, cables, relés y reclosers, con protocolos que respaldan cada resultado.',
    },
    {
      icon: 'shield',
      title: 'Distribuidores autorizados ABB',
      text: 'Equipos originales con garantía de fábrica, parametrización y soporte técnico local.',
    },
    {
      icon: 'panel',
      title: 'Celdas UniSec ABB y VOLTSEC 24 kV',
      text: 'Distribución primaria compacta, segura y lista para crecer con su operación.',
    },
  ];

  const body = `<section class="hero">
    <img class="hero__bg" src="img/hero-bg.svg" alt="" width="1600" height="900" fetchpriority="high" decoding="async">
    <div class="hero__overlay"></div>
    <div class="container hero__inner">
      <div class="hero__content">
        <h1 class="hero__title">Soluciones integrales en energía para su empresa</h1>
        <p class="hero__lead">Damos continuidad al suministro eléctrico y reducimos sus costos de energía con ingeniería, pruebas, mantenimiento y cumplimiento normativo para Usuarios Libres.</p>
        <div class="hero__actions">
          <a class="btn btn--accent btn--lg" href="contacto.html">Más información<span class="sr-only"> sobre soluciones de energía de Senergy</span></a>
          <a class="btn btn--outline-navy btn--lg" href="servicios/index.html">Nuestros servicios</a>
        </div>
        <ul class="hero__badges">
          <li>${icon('check')} Más de 240 proyectos ejecutados</li>
          <li>${icon('check')} Personal especializado en media y alta tensión</li>
          <li>${icon('check')} Experiencia en COES y OSINERGMIN</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="strip" aria-label="Nuestros destacados">
    <div class="container">
      <h2 class="sr-only">Por qué elegir Senergy</h2>
      <div class="strip__grid">
        ${stripItems
          .map(
            (s, i) => `<a class="strip__item reveal" style="--d:${i * 70}ms" href="productos/index.html">
          <span class="strip__icon">${icon(s.icon)}</span>
          <div>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.text)}</p>
          </div>
        </a>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>

  <section class="clients" aria-label="Empresas que confían en nosotros">
    <div class="container">
      ${sectionTitle('Nuestros clientes', 'Empresas que confían en Senergy', 'Acompañamos a empresas líderes de la agroindustria, la industria y el sector comercial del Perú.', 'center')}
    </div>
    <div class="marquee">
      <div class="marquee__track">
        ${[...clients, ...clients]
          .map(
            (c) =>
              `<a class="marquee__item" href="${c.url}" target="_blank" rel="noopener noreferrer">${icon('check')}${esc(c.name)}</a>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section" id="nosotros">
    <div class="container split split--media">
      <div class="split__main">
        <article class="prose reveal">
          <p class="eyebrow">Quiénes somos</p>
          <h2>Continuidad en el suministro y ahorro en su facturación</h2>
          <p>SENERGY SERVICIOS EN ENERGÍA S.A.C. es una empresa dedicada a la gestión energética, que brinda soluciones en energía a pequeños, medianos y grandes consumidores de energía eléctrica, con el único objetivo de dar continuidad en el suministro de electricidad y generar ahorro en las facturaciones de electricidad a las empresas y/o Usuarios Libres.</p>
          <ul class="check-list">
            <li>${icon('check')}<span>Personal especializado en baja, media y alta tensión.</span></li>
            <li>${icon('check')}<span>Experiencia previa en COES, OSINERGMIN y generación privada.</span></li>
            <li>${icon('check')}<span>Cobertura nacional con equipos desplazados.</span></li>
            <li>${icon('check')}<span>Procedimientos de trabajo seguro en cada intervención.</span></li>
          </ul>
          <p><a class="link-arrow" href="nosotros.html">Conocer más sobre nosotros ${icon('arrow')}</a></p>
        </article>
      </div>

      <aside class="split__aside">
        <figure class="panel panel--media reveal">
          <img src="img/nosotros.svg" alt="Equipo técnico de Senergy trabajando en una subestación eléctrica" width="900" height="700" loading="lazy" decoding="async">
        </figure>
        <div class="panel panel--accent reveal">
          <h2 class="panel__title">¿No sabe por dónde empezar?</h2>
          <p class="panel__text">Hacemos un diagnóstico inicial de su instalación y le decimos exactamente qué necesita priorizar.</p>
          <a class="btn btn--accent btn--block" href="contacto.html">Solicitar diagnóstico ${icon('arrow')}</a>
        </div>
      </aside>
    </div>
  </section>

  <section class="section section--dark" id="cifras">
    <div class="container">
      ${sectionTitle('En números', 'Resultados que respaldan nuestro trabajo', '', 'center')}
      <div class="stats-grid">
        ${stats
          .map(
            (s, i) => `<div class="stat reveal" style="--d:${i * 80}ms">
          <p class="stat__value"><span data-counter="${s.value}">0</span>${s.suffix}</p>
          <p class="stat__label">${esc(s.label)}</p>
          <p class="stat__note">${esc(s.note)}</p>
        </div>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section" id="valores">
    <div class="container">
      ${sectionTitle('Nuestros valores', 'Lo que guía cada decisión', 'Principios que definen cómo ejecutamos cada proyecto y cómo nos relacionamos con nuestros clientes.')}
      <div class="value-grid">
        ${values
          .map(
            (v, i) => `<article class="value-card reveal" style="--d:${i * 70}ms">
          <span class="value-card__icon">${icon(v.icon)}</span>
          <h3 class="value-card__title">${esc(v.title)}</h3>
          <p class="value-card__text">${esc(v.text)}</p>
        </article>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section section--alt" id="productos">
    <div class="container">
      ${sectionTitle('Productos', 'Equipos que protegen y optimizan su instalación', 'Suministramos e instalamos equipos de media tensión, protección y factor de potencia, con respaldo técnico local.')}
      <div class="icon-box-grid">
        ${iconBoxGrid(products, r, 'productos', 'icon-box--blue')}
      </div>
    </div>
  </section>

  <section class="section" id="servicios">
    <div class="container">
      ${sectionTitle('Servicios', 'Ingeniería, ejecución y cumplimiento', 'Un abanico de servicios pensado para la continuidad operativa y la reducción de costos energéticos.')}
      <div class="icon-box-grid">
        ${iconBoxGrid(services, r, 'servicios')}
      </div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      ${sectionTitle('Cómo trabajamos', 'Un proceso probado', 'Cuatro etapas que garantizan que el resultado coincida con lo comprometido.')}
      <ol class="process-grid">
        ${process
          .map(
            (p, i) => `<li class="process-step reveal" style="--d:${i * 70}ms">
          <span class="process-step__num">${p.step}</span>
          <h3 class="process-step__title">${esc(p.title)}</h3>
          <p class="process-step__text">${esc(p.text)}</p>
        </li>`
          )
          .join('\n        ')}
      </ol>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionTitle('Sectores que atendemos', 'Experiencia en la industria real', 'Conocemos las particularidades de cada sector y adaptamos la solución a su operación.')}
      <div class="sector-grid">
        ${sectors
          .map(
            (s, i) => `<article class="sector-card reveal" style="--d:${i * 70}ms">
          <span class="sector-card__icon">${icon(s.icon)}</span>
          <div>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.text)}</p>
          </div>
        </article>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section section--alt" id="portafolio">
    <div class="container">
      ${sectionTitle('Portafolio', 'Proyectos que hablan por nosotros', 'Una selección de trabajos ejecutados en distintos sectores del país.', 'center')}
      <div class="filter-bar" data-filter-bar role="group" aria-label="Filtrar proyectos por categoría">
        ${portfolioFilters
          .map(
            (f, i) =>
              `<button type="button" class="filter-btn${i === 0 ? ' is-active' : ''}" data-filter="${f.key}" aria-pressed="${i === 0}">${esc(f.label)}</button>`
          )
          .join('\n        ')}
      </div>
      <div class="portfolio-grid">
        ${portfolio
          .map(
            (p, i) => `<figure class="portfolio-item reveal" data-category="${p.category}" style="--d:${(i % 3) * 80}ms">
          <img src="${p.image}" alt="${esc(p.title)}" width="800" height="600" loading="lazy" decoding="async">
          <span class="portfolio-item__tag">${esc(p.categoryLabel)}</span>
          <figcaption class="portfolio-item__overlay">
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.description)}</p>
          </figcaption>
        </figure>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionTitle('Testimonios', 'Lo que dicen nuestros clientes', '', 'center')}
      <div class="testimonial-grid">
        ${testimonials
          .map(
            (t, i) => `<figure class="testimonial reveal" style="--d:${i * 80}ms">
          ${iconFilled('quote', 'testimonial__quote-icon')}
          <blockquote>${esc(t.quote)}</blockquote>
          <figcaption>
            <cite>${esc(t.author)}</cite>
            <p class="company">${esc(t.company)}</p>
          </figcaption>
        </figure>`
          )
          .join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section section--alt" id="faq">
    <div class="container container--narrow">
      ${sectionTitle('Preguntas frecuentes', 'Resolvemos sus dudas', '', 'center')}
      <div class="faq-list">
        ${faqList(faqs)}
      </div>
    </div>
  </section>

  ${ctaBand(r)}

  <section class="section" id="contacto">
    <div class="container">
      ${sectionTitle('Contacto', 'Escríbanos y conversemos', 'Le responderemos en un plazo máximo de 24 horas hábiles con una propuesta clara y sin compromiso.')}
      <div class="split">
        <div class="split__main">
          ${contactFormHtml()}
        </div>
        <aside class="split__aside">
          ${contactInfoPanel()}
          <div class="panel panel--accent reveal">
            <h2 class="panel__title">¿Prefiere hablar ahora?</h2>
            <p class="panel__text">Escríbanos por WhatsApp y un especialista le atenderá directamente.</p>
            <a class="btn btn--accent btn--block" href="${site.whatsapp}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} Abrir WhatsApp</a>
          </div>
        </aside>
      </div>
    </div>
  </section>`;

  return layout({
    root: r,
    title: '',
    description: site.description,
    canonical: '',
    active: 'inicio',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: site.name,
        url: site.domain,
        inLanguage: 'es-PE',
        publisher: { '@id': `${site.domain}#organization` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
    body,
  });
}

/* ================================================================== */
/* GENERACIÓN DE ARCHIVOS                                              */
/* ================================================================== */
const generated = [];

generated.push(write('index.html', indexPage()));

// --- Assets ---
products.forEach((p, i) =>
  generated.push(
    write(p.image, placeholder({ label: p.title, icon: p.icon, seed: i }))
  )
);
services.forEach((s, i) =>
  generated.push(
    write(s.image, placeholder({ label: s.title, icon: s.icon, seed: i + 2 }))
  )
);
blogPosts.forEach((b, i) =>
  generated.push(write(b.image, placeholder({ label: b.category, icon: 'chat', seed: i + 1 })))
);
for (let i = 1; i <= 8; i++) {
  generated.push(
    write(
      `img/portafolio/proyecto-${i}.svg`,
      placeholder({ label: `Proyecto ${i}`, icon: ['bolt', 'panel', 'tower', 'wrench', 'meter', 'grid', 'plug', 'shield'][i - 1], seed: i })
    )
  );
}
generated.push(write('img/equipo.svg', placeholder({ label: 'Nuestro equipo', icon: 'users', w: 1200, h: 700, seed: 3 })));
generated.push(write('img/nosotros.svg', placeholder({ label: 'Sobre Senergy', icon: 'bolt', w: 900, h: 700, seed: 0 })));
generated.push(write('img/contacto.svg', placeholder({ label: 'Contáctanos', icon: 'chat', w: 900, h: 700, seed: 4 })));
generated.push(write('img/logo.svg', logoFile));
generated.push(write('img/favicon.svg', logoFile));
generated.push(write('img/hero-bg.svg', heroBgSvg));
generated.push(
  write(
    'img/og-cover.svg',
    placeholder({ label: 'Soluciones integrales en energía', icon: 'bolt', w: 1200, h: 630, seed: 0 })
  )
);

// --- Páginas de detalle ---
products.forEach((p) => generated.push(write(`productos/${p.slug}.html`, detailPage(p, 'productos'))));
services.forEach((s) => generated.push(write(`servicios/${s.slug}.html`, detailPage(s, 'servicios'))));
generated.push(write('productos/index.html', indexListPage('productos')));
generated.push(write('servicios/index.html', indexListPage('servicios')));

// --- Páginas institucionales ---
generated.push(write('nosotros.html', nosotrosPage()));
generated.push(write('contacto.html', contactoPage()));
generated.push(write('blog.html', blogPage()));
blogPosts.forEach((b) => generated.push(write(`blog/${b.slug}.html`, blogPostPage(b))));

generated.push(
  write(
    'gracias.html',
    simplePage({
      title: 'Mensaje enviado',
      description: 'Gracias por contactar a Senergy. Le responderemos a la brevedad.',
      canonical: 'gracias.html',
      heading: '¡Gracias por escribirnos!',
      lead: 'Hemos recibido su mensaje. Un especialista le responderá en un plazo máximo de 24 horas hábiles.',
      active: 'contacto',
    })
  )
);

generated.push(
  write(
    '404.html',
    simplePage({
      title: 'Página no encontrada',
      description: 'La página que busca no existe o fue movida. Vuelva al inicio de Senergy o contáctenos y le ayudamos a encontrar la información que necesita.',
      canonical: '404.html',
      heading: 'Página no encontrada',
      lead: 'La página que busca no existe o fue movida. Vuelva al inicio o escríbanos y le ayudamos a encontrar lo que necesita.',
      active: '',
    })
  )
);

// --- SEO / PWA ---
generated.push(write('sitemap.xml', sitemapXml()));
generated.push(write('robots.txt', robotsTxt));
generated.push(write('site.webmanifest', manifestJson));

console.log(`✔ ${generated.length} archivos generados`);
