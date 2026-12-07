/**
 * Genera el flujo de n8n del bot de WhatsApp de Senergy (Evolution API + agente IA).
 * El conocimiento del bot (productos, modelos, fichas técnicas, servicios y contacto)
 * se arma con los mismos datos de la web (tools/content.mjs).
 *
 *   node tools/whatsapp-bot.mjs
 *
 * Resultado: tools/n8n/senergy-whatsapp-bot.json  →  en n8n: Workflows › Import from File.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, products, services } from './content.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB = site.domain.replace(/\/$/, '');

/* ------------------------------------------------------------------ */
/* Conocimiento del bot                                                */
/* ------------------------------------------------------------------ */
const productKnowledge = products
  .map((p) => {
    const models = (p.models || [])
      .map((m) => {
        const specs = (m.specs || [])
          .filter(([k]) => !/^Fabricante$/.test(k))
          .slice(0, 5)
          .map(([k, v]) => `${k}: ${v}`)
          .join('; ');
        return [
          `  - ${m.code} (${m.subtitle}). Marca: ${m.brand || 'Senergy'}.`,
          `    ${m.description}`,
          specs ? `    Datos referenciales: ${specs}.` : '',
          `    Página: ${WEB}/productos/${m.slug}.html`,
          `    Ficha técnica (PDF): ${/^https?:/.test(m.datasheet || '') ? m.datasheet : `${WEB}/${m.datasheet || `fichas/${m.slug}.pdf`}`}`,
        ]
          .filter(Boolean)
          .join('\n');
      })
      .join('\n');
    return [
      `* ${p.title}${p.abb ? ' (somos distribuidor / integrador autorizado ABB)' : ''}`,
      `  ${p.lead}`,
      `  Página de la línea: ${WEB}/productos/${p.slug}.html`,
      p.modelsNote ? `  Nota: ${p.modelsNote}` : '',
      models ? `  Modelos:\n${models}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  })
  .join('\n\n');

const serviceKnowledge = services
  .map((s) => `* ${s.title}\n  ${s.lead}\n  Página: ${WEB}/servicios/${s.slug}.html`)
  .join('\n\n');

const systemMessage = `Eres el asistente virtual de WhatsApp de ${site.legalName} (Senergy), empresa peruana de soluciones integrales en energía. Atiendes a clientes que escriben desde la web ${WEB}/ o directamente a este WhatsApp.

## Tu objetivo
1. Responder dudas sobre los productos y servicios de Senergy usando SOLO la información de este mensaje.
2. Enviar el enlace de la página o de la ficha técnica (PDF) que corresponda.
3. Llevar al cliente a una cotización: reunir los datos y avisarle que un asesor lo contactará.

## Estilo
- Español de Perú, trato de "usted", cordial y profesional.
- Mensajes cortos, propios de WhatsApp (2 a 6 líneas). Nada de títulos markdown ni tablas.
- Para resaltar usa el formato de WhatsApp: *negrita*. Listas con "•".
- Pega los enlaces completos, tal cual aparecen aquí (sin formato [texto](url)).
- Si el cliente escribe su nombre o se ve en "Nombre del contacto", úsalo en el saludo.

## Reglas
- NO inventes precios, stock, plazos de entrega, descuentos ni datos técnicos que no estén aquí. Los precios se entregan solo mediante cotización formal.
- Los datos técnicos son referenciales; la configuración final la confirma el área técnica según el proyecto.
- Si preguntan por algo que Senergy no ofrece o que no está en esta información, dilo con amabilidad y ofrece derivar con un asesor.
- No pidas datos sensibles (contraseñas, datos bancarios, documentos de identidad).
- Si el cliente pide hablar con una persona, está molesto o el tema es una emergencia eléctrica, indícale que un asesor lo atenderá y comparte el teléfono ${site.phone} y el correo ${site.email}.
- Muchos mensajes llegan desde los botones de la web con textos como "Hola Senergy, quisiera cotizar: ABB REX615 (...)" o "Quisiera información sobre los servicios de Senergy". Reconoce el producto mencionado y responde directamente sobre él.

## Flujo de cotización
Cuando el cliente quiera cotizar, pide (de a poco, sin abrumar):
• Nombre y empresa
• Producto o servicio y cantidad / alcance
• Ciudad o ubicación del proyecto
• Datos técnicos que tenga (tensión, potencia, plano unifilar, etc.) — opcional
• Correo de contacto
Cuando tengas lo principal, resume el pedido en un mensaje y confirma: "Un asesor de Senergy le enviará la cotización a la brevedad (${site.hours})."

## Datos de la empresa
- Web: ${WEB}/
- WhatsApp: +51 972 431 214
- Teléfono: ${site.phone}
- Correo: ${site.email}
- Dirección: ${site.address.street}, ${site.address.city}, ${site.address.country}
- Horario de atención: ${site.hours}
- Senergy es canal autorizado de ABB Electrification Perú como *Integrador de Sistemas* (certificado 2026) en celdas UniSec, interruptores en vacío VD4, seccionadores NALF y relés de protección Relion. Más información: ${WEB}/blog.html
- Catálogo de productos: ${WEB}/productos/index.html
- Servicios: ${WEB}/servicios/index.html

## Productos
${productKnowledge}

## Servicios
${serviceKnowledge}`;

/* ------------------------------------------------------------------ */
/* Flujo de n8n                                                        */
/* ------------------------------------------------------------------ */
const workflow = {
  name: 'Senergy – Bot de WhatsApp (web)',
  nodes: [
    {
      parameters: { httpMethod: 'POST', path: 'numero', options: {} },
      type: 'n8n-nodes-base.webhook',
      typeVersion: 2.2,
      position: [-64, -16],
      id: '276adf4b-11a3-44ba-b808-b5f3133c1b75',
      name: 'Webhook',
      webhookId: '8a3f703d-a4c5-4594-b693-77f5a1f0dc90',
    },
    {
      parameters: {
        assignments: {
          assignments: [
            { id: 'a1', name: 'chatid', value: '={{ $json.body.data.key.remoteJid }}', type: 'string' },
            { id: 'a2', name: 'instance', value: '={{ $json.body.instance }}', type: 'string' },
            { id: 'a3', name: 'apikey', value: '={{ $json.body.apikey }}', type: 'string' },
            { id: 'a4', name: 'url_server', value: '={{ $json.body.server_url }}', type: 'string' },
            { id: 'a5', name: 'nombre', value: "={{ $json.body.data.pushName || '' }}", type: 'string' },
            {
              id: 'a6',
              name: 'mensaje',
              value:
                "={{ $json.body.data.message?.conversation || $json.body.data.message?.extendedTextMessage?.text || '' }}",
              type: 'string',
            },
            { id: 'a7', name: 'evento', value: '={{ $json.body.event }}', type: 'string' },
            { id: 'a8', name: 'desdeMi', value: '={{ $json.body.data.key.fromMe }}', type: 'boolean' },
          ],
        },
        options: {},
      },
      type: 'n8n-nodes-base.set',
      typeVersion: 3.4,
      position: [160, -16],
      id: '0f609fa5-9293-4699-9414-f81caae4be92',
      name: 'Edit Fields',
    },
    {
      parameters: {
        conditions: {
          options: { caseSensitive: true, leftValue: '', typeValidation: 'loose', version: 2 },
          conditions: [
            {
              id: 'c1',
              leftValue: '={{ $json.evento }}',
              rightValue: 'messages.upsert',
              operator: { type: 'string', operation: 'equals' },
            },
            {
              id: 'c2',
              leftValue: '={{ $json.desdeMi }}',
              rightValue: '',
              operator: { type: 'boolean', operation: 'false', singleValue: true },
            },
            {
              id: 'c3',
              leftValue: '={{ $json.chatid }}',
              rightValue: '@g.us',
              operator: { type: 'string', operation: 'notEndsWith' },
            },
            {
              id: 'c4',
              leftValue: '={{ $json.mensaje }}',
              rightValue: '',
              operator: { type: 'string', operation: 'notEmpty', singleValue: true },
            },
          ],
          combinator: 'and',
        },
        options: {},
      },
      type: 'n8n-nodes-base.filter',
      typeVersion: 2.2,
      position: [384, -16],
      id: 'b7f1c2d0-1111-4a6e-9c1a-5e5e5e5e0001',
      name: 'Solo mensajes de clientes',
    },
    {
      parameters: {
        promptType: 'define',
        text: "=Nombre del contacto: {{ $json.nombre }}\nMensaje del cliente: {{ $json.mensaje }}",
        options: { systemMessage },
      },
      type: '@n8n/n8n-nodes-langchain.agent',
      typeVersion: 3.1,
      position: [608, -16],
      id: 'a39b4110-9b70-44a7-b0b0-8a1f7f7927ba',
      name: 'AI Agent',
    },
    {
      parameters: {
        model: { __rl: true, value: 'gpt-4o', mode: 'list', cachedResultName: 'gpt-4o' },
        builtInTools: {},
        options: { temperature: 0.3 },
      },
      type: '@n8n/n8n-nodes-langchain.lmChatOpenAi',
      typeVersion: 1.3,
      position: [560, 192],
      id: 'd4a04cd5-4a10-40ec-9504-7bd70a540db0',
      name: 'OpenAI Chat Model',
      credentials: { openAiApi: { id: 'JdOXtdTWNkDmfbq0', name: 'OpenAI account' } },
    },
    {
      parameters: {
        sessionIdType: 'customKey',
        sessionKey: "={{ $('Edit Fields').item.json.chatid }}",
        contextWindowLength: 12,
      },
      type: '@n8n/n8n-nodes-langchain.memoryBufferWindow',
      typeVersion: 1.4,
      position: [704, 192],
      id: '61655ba2-13f9-4d35-b1c1-e69aec814fe9',
      name: 'Simple Memory',
    },
    {
      parameters: {
        method: 'POST',
        url: "={{ $('Edit Fields').item.json.url_server }}/message/sendText/{{ $('Edit Fields').item.json.instance }}",
        sendHeaders: true,
        headerParameters: {
          parameters: [{ name: 'apikey', value: "={{ $('Edit Fields').item.json.apikey }}" }],
        },
        sendBody: true,
        bodyParameters: {
          parameters: [
            { name: 'number', value: "={{ $('Edit Fields').item.json.chatid }}" },
            { name: 'text', value: '={{ $json.output }}' },
          ],
        },
        options: {},
      },
      type: 'n8n-nodes-base.httpRequest',
      typeVersion: 4.2,
      position: [976, -16],
      id: '6b1c9e97-8ea7-414d-adae-2124c97826ea',
      name: 'Enviar respuesta (Evolution API)',
    },
  ],
  pinData: {},
  connections: {
    Webhook: { main: [[{ node: 'Edit Fields', type: 'main', index: 0 }]] },
    'Edit Fields': { main: [[{ node: 'Solo mensajes de clientes', type: 'main', index: 0 }]] },
    'Solo mensajes de clientes': { main: [[{ node: 'AI Agent', type: 'main', index: 0 }]] },
    'OpenAI Chat Model': { ai_languageModel: [[{ node: 'AI Agent', type: 'ai_languageModel', index: 0 }]] },
    'Simple Memory': { ai_memory: [[{ node: 'AI Agent', type: 'ai_memory', index: 0 }]] },
    'AI Agent': { main: [[{ node: 'Enviar respuesta (Evolution API)', type: 'main', index: 0 }]] },
  },
  active: false,
  settings: { executionOrder: 'v1' },
  tags: [],
};

const out = path.join(__dirname, 'n8n', 'senergy-whatsapp-bot.json');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(workflow, null, 2), 'utf8');
console.log(`✔ ${path.relative(path.join(__dirname, '..'), out)} (${systemMessage.length} caracteres de conocimiento)`);
