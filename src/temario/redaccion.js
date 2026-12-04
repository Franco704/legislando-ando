/* Ayudantes para escribir lecciones.
   Cada lección: { id, module, title, keywords, tldr, goals?, body, labs?, quiz?, develop?, sources? }
   - body puede incluir lab(i) para ubicar el laboratorio i dentro de la teoría.
   - labs: [{ type, title, ...config }] (los tipos se registran en src/laboratorios/)
   - quiz: [{ q, o: [opciones], a: índice correcto, e: explicación }]  (opción múltiple y verdadero/falso)
   - develop: [{ q, a }]  preguntas a desarrollar con su respuesta modelo (a en HTML)
   - sources: [{ title, ref?, url?, points: [] }] */
export const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
export const table = (head, rows) => `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// kind: '' (nota), 'tip', 'warn', 'exam' (lo que suele tomarse)
export const note = (html, kind = '') => `<div class="note ${kind}">${html.trim().startsWith('<') ? html : `<p>${html}</p>`}</div>`;
export const lab = (i) => `<div class="lab-mount" data-lab="${i}"></div>`;
export const flow = (...steps) => `<ol class="flow">${steps.map((s) => `<li>${s}</li>`).join('')}</ol>`;
// Texto de la ley o definición de la bibliografía: «§ Art. 724 CCyC»
export const def = (term, text, source) => `<figure class="def"><figcaption>${term}</figcaption><blockquote><p>${text}</p></blockquote>${source ? `<p class="def-src">${source}</p>` : ''}</figure>`;
// Cita de un artículo dentro del texto: art('245', 'LCT') → Art. 245 LCT
export const art = (n, ley = 'CCyC') => `<span class="art">Art.&nbsp;${n}${ley ? `&nbsp;${ley}` : ''}</span>`;
export const fig = (inner, caption) => `<figure class="fig">${inner}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
// Línea de tiempo: [[fecha, hecho], ...]
export const linea = (hitos) => `<ol class="linea">${hitos.map(([f, t]) => `<li><span class="linea-f">${f}</span><span class="linea-t">${t}</span></li>`).join('')}</ol>`;
// Número con formato argentino: 1.234,5
export const num = (v, d = 2) => (Math.abs(v) < 1e-9 ? 0 : v).toLocaleString('es-AR', { maximumFractionDigits: d });
