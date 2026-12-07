/**
 * Generador mínimo de fichas técnicas en PDF (sin dependencias).
 * Usa Helvetica con codificación WinAnsi (soporta tildes y ñ) e incrusta
 * fotografías JPEG tal cual (DCTDecode).
 */
import fs from 'node:fs';

/* ------------------------------------------------------------------ */
/* Texto                                                               */
/* ------------------------------------------------------------------ */
// Anchos de Helvetica (1/1000 em) para ASCII 32–126.
const HELV = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556,
  556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833,
  722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556,
  556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334,
  260, 334, 584,
];
const WIN_ANSI_EXTRA = { '—': 0x97, '–': 0x96, '“': 0x93, '”': 0x94, '‘': 0x91, '’': 0x92, '•': 0x95, '…': 0x85, '€': 0x80 };

const charWidth = (ch, bold) => {
  const base = ch.normalize('NFD')[0];
  const code = base.charCodeAt(0);
  let w = code >= 32 && code <= 126 ? HELV[code - 32] : ch === '—' ? 1000 : ch === '·' ? 278 : 556;
  return bold ? w * 1.06 : w;
};
export const textWidth = (str, size, bold = false) =>
  [...str].reduce((acc, ch) => acc + charWidth(ch, bold), 0) * (size / 1000);

const encode = (str) => {
  let out = '';
  for (const ch of str) {
    const c = ch.charCodeAt(0);
    let b;
    if (WIN_ANSI_EXTRA[ch] !== undefined) b = WIN_ANSI_EXTRA[ch];
    else if (c >= 32 && c <= 255) b = c;
    else b = 63; // ?
    if (b === 40 || b === 41 || b === 92) out += '\\' + String.fromCharCode(b);
    else if (b < 32 || b > 126) out += '\\' + b.toString(8).padStart(3, '0');
    else out += String.fromCharCode(b);
  }
  return out;
};

export const wrap = (str, size, maxWidth, bold = false) => {
  const lines = [];
  let line = '';
  for (const word of String(str).split(/\s+/)) {
    const test = line ? `${line} ${word}` : word;
    if (textWidth(test, size, bold) <= maxWidth || !line) line = test;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
};

/* ------------------------------------------------------------------ */
/* JPEG                                                                */
/* ------------------------------------------------------------------ */
const jpegInfo = (buf) => {
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) return null;
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if ((marker >= 0xc0 && marker <= 0xc3) || (marker >= 0xc5 && marker <= 0xcb && marker !== 0xc8)) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7), components: buf[i + 9] };
    }
    i += 2 + len;
  }
  return null;
};

/* ------------------------------------------------------------------ */
/* Documento                                                           */
/* ------------------------------------------------------------------ */
const hex = (h) => {
  const n = parseInt(h.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => (v / 255).toFixed(3)).join(' ');
};

export class PdfDoc {
  constructor() {
    this.W = 595.28;
    this.H = 841.89;
    this.pages = [];
    this.images = [];
    this.newPage();
  }

  newPage() {
    this.ops = [];
    this.pages.push(this.ops);
  }

  image(path) {
    const data = fs.readFileSync(path);
    const info = jpegInfo(data);
    if (!info) throw new Error(`JPEG no válido: ${path}`);
    const name = `Im${this.images.length + 1}`;
    this.images.push({ name, data, ...info });
    return { name, ...info };
  }

  drawImage(img, x, y, w, h) {
    this.ops.push(`q ${w.toFixed(2)} 0 0 ${h.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm /${img.name} Do Q`);
  }

  rect(x, y, w, h, { fill, stroke, lineWidth = 0.6 } = {}) {
    const parts = ['q'];
    if (fill) parts.push(`${hex(fill)} rg`);
    if (stroke) parts.push(`${hex(stroke)} RG ${lineWidth} w`);
    parts.push(`${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re`);
    parts.push(fill && stroke ? 'B' : fill ? 'f' : 'S', 'Q');
    this.ops.push(parts.join(' '));
  }

  text(str, x, y, { size = 10, bold = false, color = '#333333' } = {}) {
    this.ops.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${hex(color)} rg ${x.toFixed(2)} ${y.toFixed(2)} Td (${encode(str)}) Tj ET`);
  }

  build() {
    const objs = [];
    const add = (body) => {
      objs.push(body);
      return objs.length;
    };
    const catalogId = add(null);
    const pagesId = add(null);
    const f1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    const f2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    const imgIds = this.images.map((im) => {
      const cs = im.components === 1 ? '/DeviceGray' : im.components === 4 ? '/DeviceCMYK /Decode [1 0 1 0 1 0 1 0]' : '/DeviceRGB';
      return add({
        dict: `<< /Type /XObject /Subtype /Image /Width ${im.width} /Height ${im.height} /ColorSpace ${cs} /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.data.length} >>`,
        stream: im.data,
      });
    });
    const xobj = this.images.map((im, i) => `/${im.name} ${imgIds[i]} 0 R`).join(' ');
    const pageIds = this.pages.map((ops) => {
      const content = Buffer.from(ops.join('\n'), 'latin1');
      const cid = add({ dict: `<< /Length ${content.length} >>`, stream: content });
      return add(
        `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${this.W} ${this.H}] /Contents ${cid} 0 R /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> /XObject << ${xobj} >> >> >>`
      );
    });
    objs[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
    objs[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

    const chunks = [Buffer.from('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n', 'latin1')];
    let offset = chunks[0].length;
    const offsets = [];
    objs.forEach((o, i) => {
      offsets.push(offset);
      let buf;
      if (typeof o === 'string') buf = Buffer.from(`${i + 1} 0 obj\n${o}\nendobj\n`, 'latin1');
      else
        buf = Buffer.concat([
          Buffer.from(`${i + 1} 0 obj\n${o.dict}\nstream\n`, 'latin1'),
          o.stream,
          Buffer.from('\nendstream\nendobj\n', 'latin1'),
        ]);
      chunks.push(buf);
      offset += buf.length;
    });
    const xref = [`xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`, ...offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`)].join('');
    chunks.push(Buffer.from(`${xref}trailer\n<< /Size ${objs.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${offset}\n%%EOF\n`, 'latin1'));
    return Buffer.concat(chunks);
  }
}

/* ------------------------------------------------------------------ */
/* Ficha técnica de un modelo                                          */
/* ------------------------------------------------------------------ */
const NAVY = '#0b2341';
const BLUE = '#1a5298';
const ORANGE = '#ed502e';
const GREY = '#5f6b7a';
const LIGHT = '#eef3f9';

export function datasheetPdf({ model, category, site, rootDir, logoPath }) {
  const doc = new PdfDoc();
  const M = 42;
  const contentW = doc.W - M * 2;
  let y;

  const footer = () => {
    doc.rect(M, 52, contentW, 0.8, { fill: ORANGE });
    doc.text(`${site.legalName} · Tel. / WhatsApp ${site.phone} · ${site.email}`, M, 40, { size: 7.5, color: GREY });
    doc.text(
      'Imagen referencial. Valores referenciales sujetos a confirmación técnica según su proyecto.',
      M,
      29,
      { size: 7.5, color: GREY }
    );
    doc.text(site.domain.replace(/^https?:\/\//, '').replace(/\/$/, ''), doc.W - M - textWidth('www.senergyperu.com', 7.5, true), 40, {
      size: 7.5,
      bold: true,
      color: BLUE,
    });
  };

  const header = () => {
    const logo = doc.image(logoPath);
    const lh = 34;
    doc.drawImage(logo, M, doc.H - 30 - lh, (logo.width / logo.height) * lh, lh);
    const t = 'FICHA TÉCNICA';
    doc.text(t, doc.W - M - textWidth(t, 15, true), doc.H - 52, { size: 15, bold: true, color: NAVY });
    const c = category.toUpperCase();
    doc.text(c, doc.W - M - textWidth(c, 7.5, true), doc.H - 64, { size: 7.5, bold: true, color: ORANGE });
    doc.rect(M, doc.H - 80, contentW, 1.4, { fill: NAVY });
    footer();
  };

  const ensure = (needed) => {
    if (y - needed < 70) {
      doc.newPage();
      header();
      y = doc.H - 100;
    }
  };

  const heading = (label) => {
    ensure(40);
    doc.rect(M, y - 2, 3, 13, { fill: ORANGE });
    doc.text(label.toUpperCase(), M + 10, y, { size: 10.5, bold: true, color: NAVY });
    y -= 20;
  };

  // --- Cabecera y título ---
  header();
  y = doc.H - 112;
  const brand = (model.brand || 'Senergy').toUpperCase();
  doc.text(brand, M, y, { size: 8, bold: true, color: GREY });
  y -= 22;
  for (const line of wrap(model.code, 21, contentW, true)) {
    doc.text(line, M, y, { size: 21, bold: true, color: NAVY });
    y -= 25;
  }
  for (const line of wrap(model.subtitle, 11.5, contentW)) {
    doc.text(line, M, y + 4, { size: 11.5, color: BLUE });
    y -= 15;
  }
  y -= 10;

  // --- Foto + descripción ---
  const imgPath = model.image && /\.jpe?g$/i.test(model.image) ? `${rootDir}/${model.image}` : null;
  const boxW = 230;
  const boxH = 172;
  const textX = imgPath ? M + boxW + 22 : M;
  const textW = imgPath ? contentW - boxW - 22 : contentW;
  const top = y;
  if (imgPath) {
    const img = doc.image(imgPath);
    doc.rect(M, top - boxH, boxW, boxH, { fill: '#ffffff', stroke: '#d5dfeb' });
    const scale = Math.min((boxW - 12) / img.width, (boxH - 22) / img.height);
    const iw = img.width * scale;
    const ih = img.height * scale;
    doc.drawImage(img, M + (boxW - iw) / 2, top - 8 - ih - (boxH - 22 - ih) / 2, iw, ih);
    doc.text('Imagen referencial', M + 8, top - boxH + 6, { size: 7, color: GREY });
  }
  let ty = top - 4;
  doc.text('DESCRIPCIÓN', textX, ty, { size: 9.5, bold: true, color: NAVY });
  ty -= 16;
  const paras = [model.description, ...(model.details || [])];
  for (const p of paras) {
    for (const line of wrap(p, 9.2, textW)) {
      doc.text(line, textX, ty, { size: 9.2, color: '#333333' });
      ty -= 12.6;
    }
    ty -= 5;
  }
  y = Math.min(ty, imgPath ? top - boxH : ty) - 20;

  // --- Especificaciones ---
  if (model.specs && model.specs.length) {
    heading('Especificaciones técnicas');
    const kW = 165;
    const vW = contentW - kW;
    model.specs.forEach(([k, v], i) => {
      const kl = wrap(k, 8.8, kW - 16, true);
      const vl = wrap(v, 8.8, vW - 16);
      const rows = Math.max(kl.length, vl.length);
      const h = rows * 11.5 + 9;
      ensure(h);
      doc.rect(M, y - h + 12, kW, h, { fill: LIGHT });
      doc.rect(M + kW, y - h + 12, vW, h, { fill: i % 2 ? '#f8fafd' : '#ffffff' });
      kl.forEach((l, j) => doc.text(l, M + 8, y + 1 - j * 11.5, { size: 8.8, bold: true, color: NAVY }));
      vl.forEach((l, j) => doc.text(l, M + kW + 8, y + 1 - j * 11.5, { size: 8.8, color: '#333333' }));
      y -= h;
    });
    doc.rect(M, y + 12, contentW, 0.6, { fill: '#d5dfeb' });
    y -= 14;
  }

  // --- Tablas (dimensiones / valores eléctricos) ---
  const table = (title, t) => {
    if (!t) return;
    heading(title);
    const cols = t.headers.length;
    const cw = contentW / cols;
    const rowH = (cells, bold) => Math.max(...cells.map((c) => wrap(c, 8.4, cw - 12, bold).length)) * 11 + 9;
    const drawRow = (cells, { bold = false, fill } = {}) => {
      const h = rowH(cells, bold);
      ensure(h);
      if (fill) doc.rect(M, y - h + 12, contentW, h, { fill });
      cells.forEach((c, ci) =>
        wrap(c, 8.4, cw - 12, bold).forEach((l, j) =>
          doc.text(l, M + ci * cw + 6, y + 1 - j * 11, { size: 8.4, bold, color: bold ? '#ffffff' : '#333333' })
        )
      );
      y -= h;
    };
    drawRow(t.headers, { bold: true, fill: NAVY });
    t.rows.forEach((r, i) => drawRow(r, { fill: i % 2 ? LIGHT : '#ffffff' }));
    y -= 12;
  };
  table('Dimensiones y peso', model.dimensions);
  table('Valores eléctricos', model.electrical);
  if (model.notes && model.notes.length) {
    for (const n of model.notes) {
      for (const line of wrap(n, 7.8, contentW)) {
        ensure(12);
        doc.text(line, M, y, { size: 7.8, color: GREY });
        y -= 10.5;
      }
    }
    y -= 10;
  }

  // --- Características ---
  if (model.features && model.features.length) {
    heading('Características');
    for (const f of model.features) {
      const lines = wrap(f, 9.2, contentW - 16);
      ensure(lines.length * 12.6 + 4);
      doc.rect(M + 1, y + 2, 4, 4, { fill: ORANGE });
      lines.forEach((l, j) => doc.text(l, M + 14, y - j * 12.6, { size: 9.2, color: '#333333' }));
      y -= lines.length * 12.6 + 3;
    }
    y -= 10;
  }

  if (model.note) {
    for (const line of wrap(model.note, 7.8, contentW)) {
      ensure(12);
      doc.text(line, M, y, { size: 7.8, color: GREY });
      y -= 10.5;
    }
  }

  return doc.build();
}
