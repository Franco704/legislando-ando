/* Laboratorios de la materia: liquidación final del contrato de trabajo, cuadro comparativo para completar y pirámide jurídica. */
import { shuffle } from '../nucleo/dom.js';

export const L = {};
const pesos = (v) => `$ ${Math.round(v).toLocaleString('es-AR')}`;
const DIA = 864e5;

/* ---------- Liquidación final (LCT con las reformas de las leyes 27.742 y 27.802, como en el apunte de la cátedra) ----------
   Devuelve los rubros que corresponden según la causa de extinción. Fechas en 'AAAA-MM-DD'. */
export const CAUSAS = {
  sinCausa: 'Despido sin justa causa',
  discriminatorio: 'Despido discriminatorio (art. 245 bis)',
  reducida: 'Fuerza mayor, muerte del trabajador o del empleador (reducida)',
  conCausa: 'Despido con justa causa',
  renuncia: 'Renuncia',
  mutuo: 'Mutuo acuerdo',
};
const PERIODO_PRUEBA_MESES = 6; // art. 92 bis según Ley 27.742 (ampliable por convenio, no se modela)

export function liquidar({ sueldo, ingreso, egreso, causa = 'sinCausa', preaviso = false, promedioConvenio = 0 }) {
  const ini = new Date(`${ingreso}T00:00:00Z`), fin = new Date(`${egreso}T00:00:00Z`);
  if (!(sueldo > 0)) throw new Error('Ingresá la mejor remuneración mensual.');
  if (!(fin > ini)) throw new Error('La fecha de egreso tiene que ser posterior a la de ingreso.');
  // Meses completos de antigüedad
  let meses = (fin.getUTCFullYear() - ini.getUTCFullYear()) * 12 + fin.getUTCMonth() - ini.getUTCMonth();
  if (fin.getUTCDate() < ini.getUTCDate()) meses--;
  const anios = Math.floor(meses / 12) + (meses % 12 > 3 ? 1 : 0); // año o fracción mayor a tres meses
  const prueba = meses < PERIODO_PRUEBA_MESES;
  const rubros = [];
  const sumar = (n, monto, detalle) => rubros.push({ n, monto, detalle });

  // Siempre: haberes del mes, vacaciones y SAC proporcionales
  const diasMes = new Date(Date.UTC(fin.getUTCFullYear(), fin.getUTCMonth() + 1, 0)).getUTCDate();
  const dia = fin.getUTCDate();
  sumar('Haberes del mes trabajados', (sueldo / diasMes) * dia, `${dia} de ${diasMes} días del mes`);

  const inicioAnio = new Date(Date.UTC(fin.getUTCFullYear(), 0, 1));
  const diasAnio = Math.round((fin - Math.max(ini, inicioAnio)) / DIA) + 1;
  const antigAnios = meses / 12;
  const tabla = antigAnios < 5 ? 14 : antigAnios < 10 ? 21 : antigAnios < 20 ? 28 : 35;
  const diasVac = meses < 6 ? Math.floor(diasAnio / 20) : (tabla * diasAnio) / 365;
  sumar('Vacaciones proporcionales', diasVac * (sueldo / 25),
    meses < 6 ? `menos de 6 meses: 1 día cada 20 trabajados = ${diasVac} días × sueldo/25` : `${tabla} días × ${diasAnio}/365 = ${diasVac.toFixed(1).replace('.', ',')} días × sueldo/25`);

  const semestre = new Date(Date.UTC(fin.getUTCFullYear(), fin.getUTCMonth() < 6 ? 0 : 6, 1));
  const diasSem = Math.round((fin - Math.max(ini, semestre)) / DIA) + 1;
  sumar('SAC proporcional', (sueldo / 2) * (diasSem / (fin.getUTCMonth() < 6 ? 181 : 184)), `medio sueldo × ${diasSem} días del semestre`);

  const indemniza = ['sinCausa', 'discriminatorio', 'reducida'].includes(causa) && !prueba;
  if (indemniza) {
    // Tope: 3 veces el promedio del convenio, pero nunca menos del 67 % de la remuneración
    const base = promedioConvenio > 0 ? Math.min(sueldo, Math.max(3 * promedioConvenio, 0.67 * sueldo)) : sueldo;
    const ant = Math.max(base * anios, sueldo); // piso: un mes de sueldo sin tope
    const factor = causa === 'reducida' ? 0.5 : 1;
    sumar('Indemnización por antigüedad (art. 245)', ant * factor,
      `${anios} ${anios === 1 ? 'año' : 'años'} × ${pesos(base)}${base < sueldo ? ' (con tope)' : ''}${factor < 1 ? ', reducida al 50 %' : ''}`);
    if (causa === 'discriminatorio') sumar('Agravamiento por discriminación (art. 245 bis)', ant * 0.5, '50 % de la del art. 245 (el juez puede llevarlo al 100 %)');
    if (causa !== 'reducida' && !preaviso) {
      const mesesPre = antigAnios > 5 ? 2 : 1;
      sumar('Indemnización sustitutiva del preaviso', sueldo * mesesPre, `${mesesPre} ${mesesPre === 1 ? 'mes' : 'meses'}: antigüedad ${antigAnios > 5 ? 'mayor' : 'de hasta'} a 5 años`);
      if (dia < diasMes) sumar('Integración del mes de despido', (sueldo / diasMes) * (diasMes - dia), `${diasMes - dia} días hasta fin de mes`);
    }
  }
  const total = rubros.reduce((s, r) => s + r.monto, 0);
  return { meses, anios, prueba, rubros, total };
}

// cfg: { sueldo?, ingreso?, egreso? } valores iniciales
L.liquidacion = (el, cfg) => {
  const hoy = new Date().toISOString().slice(0, 10);
  el.innerHTML = `
    <div class="calc-grid">
      <label>Mejor remuneración mensual, normal y habitual ($)<input type="number" min="0" step="1000" data-id="sueldo" value="${cfg.sueldo || 1200000}"></label>
      <label>Fecha de ingreso<input type="date" data-id="ingreso" value="${cfg.ingreso || '2021-03-01'}"></label>
      <label>Fecha de egreso<input type="date" data-id="egreso" value="${cfg.egreso || hoy}"></label>
      <label>Causa de la extinción<select data-id="causa">${Object.entries(CAUSAS).map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select></label>
      <label>Promedio del convenio ($, opcional)<input type="number" min="0" step="1000" data-id="promedioConvenio" value="" placeholder="sin tope"></label>
      <label class="calc-check"><input type="checkbox" data-id="preaviso"> Se dio el preaviso</label>
    </div>
    <div class="liq" aria-live="polite"></div>`;
  const out = el.querySelector('.liq');
  const run = () => {
    const v = {};
    el.querySelectorAll('[data-id]').forEach((i) => (v[i.dataset.id] = i.type === 'checkbox' ? i.checked : i.type === 'number' ? parseFloat(i.value) || 0 : i.value));
    try {
      const r = liquidar(v);
      out.innerHTML = `
        <p class="liq-ant">Antigüedad: <b>${Math.floor(r.meses / 12)} años y ${r.meses % 12} meses</b>, que para el art. 245 cuentan como <b>${r.anios} ${r.anios === 1 ? 'año' : 'años'}</b>.${r.prueba ? ' Está en el <b>período de prueba</b> (6 meses): el despido no genera indemnización ni preaviso.' : ''}</p>
        <table class="liq-tabla"><tbody>${r.rubros.map((x) => `<tr><th scope="row">${x.n}<small>${x.detalle}</small></th><td>${pesos(x.monto)}</td></tr>`).join('')}</tbody>
        <tfoot><tr><th scope="row">Total bruto</th><td>${pesos(r.total)}</td></tr></tfoot></table>
        <p class="lab-note">Valores brutos y redondeados, solo para estudiar. No incluye multas, SAC sobre preaviso ni el período de prueba ampliado por convenio.</p>`;
    } catch (e) { out.innerHTML = `<p class="note warn">${e.message}</p>`; }
  };
  el.addEventListener('input', run);
  el.addEventListener('change', run);
  run();
};

/* ---------- Cuadro comparativo para completar ----------
   cfg: { head: [columnas], rows: [[celdas]] }. Una celda que empieza con '?' se oculta y se completa eligiendo
   entre las ocultas de la misma columna. */
L.cuadro = (el, cfg) => {
  const opciones = cfg.head.map((_, c) => shuffle([...new Set(cfg.rows.map((r) => r[c]).filter((x) => String(x).startsWith('?')).map((x) => x.slice(1)))]));
  let n = 0;
  el.innerHTML = `<div class="table-wrap cuadro"><table><thead><tr>${cfg.head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${cfg.rows.map((r) => `<tr>${r.map((c, j) => (String(c).startsWith('?')
    ? `<td data-col="${cfg.head[j]}"><select data-ok="${c.slice(1).replace(/"/g, '&quot;')}" aria-label="${cfg.head[j]} de ${String(r[0]).replace(/<[^>]*>|\?/g, '')}"><option value="">Elegí…</option>${opciones[j].map((o) => `<option>${o}</option>`).join('')}</select></td>`
    : j === 0 ? `<th scope="row">${c}</th>` : `<td data-col="${cfg.head[j]}">${c}</td>`)).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="lab-row"><button class="btn sm primary" type="button" data-act="check">Comprobar</button><button class="btn sm" type="button" data-act="show">Ver el cuadro completo</button><span class="lab-score" aria-live="polite"></span></div>`;
  const sels = [...el.querySelectorAll('select')];
  n = sels.length;
  el.querySelector('[data-act="check"]').addEventListener('click', () => {
    let ok = 0;
    sels.forEach((s) => { const bien = s.value === s.dataset.ok; ok += bien; s.parentElement.className = s.value ? (bien ? 'is-ok' : 'is-bad') : ''; });
    el.querySelector('.lab-score').innerHTML = `<span class="chip ${ok === n ? 'ok' : 'warn'}">${ok} de ${n} correctas</span>`;
  });
  el.querySelector('[data-act="show"]').addEventListener('click', () => {
    sels.forEach((s) => { s.value = s.dataset.ok; s.parentElement.className = 'is-ok'; });
    el.querySelector('.lab-score').innerHTML = '';
  });
};

/* ---------- Pirámide jurídica ----------
   cfg: { niveles: [{ t, c?, d }] } de la cúspide a la base (c = rótulo corto del escalón). Tocar un escalón muestra qué es. */
L.piramide = (el, cfg) => {
  const N = cfg.niveles.length;
  el.innerHTML = `<div class="piramide">
    <ol class="pir-escalones">${cfg.niveles.map((x, i) => `<li style="--i:${i};--n:${N}"><button type="button" aria-pressed="${i === 0}" data-i="${i}">${x.c || x.t}</button></li>`).join('')}</ol>
    <div class="pir-detalle" aria-live="polite"></div></div>`;
  const det = el.querySelector('.pir-detalle');
  const ver = (i) => {
    el.querySelectorAll('.pir-escalones button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
    det.innerHTML = `<p class="pir-n">Escalón ${i + 1} de ${N}</p><h4>${cfg.niveles[i].t}</h4><p>${cfg.niveles[i].d}</p>`;
  };
  el.querySelector('.pir-escalones').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) ver(+b.dataset.i); });
  ver(0);
};
