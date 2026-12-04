// Registro de laboratorios: cada lección pide uno por su tipo (labs: [{ type, title, ... }]).
import { L as genericos } from './genericos.js';
import { L as legales } from './legales.js';
import { $, esc } from '../nucleo/dom.js';

export const LABORATORIOS = { ...genericos, ...legales };
const TIPO = { liquidacion: 'Calculadora', cuadro: 'Cuadro comparativo', piramide: 'Pirámide', order: 'Línea de tiempo', classify: 'Clasificar' };

export function montarLaboratorio(el, cfg) {
  const fn = LABORATORIOS[cfg.type];
  if (!fn) { el.innerHTML = `<p class="note warn">Herramienta desconocida: ${esc(cfg.type)}</p>`; return; }
  el.innerHTML = `<section class="lab" aria-label="${esc(cfg.title)}">
    <header class="lab-head"><span class="lab-kind">${cfg.kind || TIPO[cfg.type] || 'Práctica'}</span><h3 class="lab-title">${cfg.title}</h3></header>
    ${cfg.intro ? `<p class="lab-intro">${cfg.intro}</p>` : ''}
    <div class="lab-body"></div></section>`;
  try { fn($('.lab-body', el), cfg, { esc }); }
  catch (err) { $('.lab-body', el).innerHTML = `<p class="note warn">No se pudo iniciar la herramienta: ${esc(err.message)}</p>`; console.error(err); }
}
