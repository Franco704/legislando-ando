// Autocomprobación del contenido y de la calculadora laboral. Uso: npm test
import assert from 'node:assert';
import { LECCIONES, MODULOS, PREGUNTAS, DESARROLLO, leccion } from '../src/temario/indice.js';
import { LABORATORIOS } from '../src/laboratorios/indice.js';
import { ARTICULOS } from '../src/estudio/articulos.js';
import { liquidar } from '../src/laboratorios/legales.js';

const ids = new Set();
for (const l of LECCIONES) {
  assert(!ids.has(l.id), `id repetido ${l.id}`); ids.add(l.id);
  assert(MODULOS.some((m) => m.id === l.module), `unidad inexistente en ${l.id}`);
  assert(l.title && l.tldr && l.body, `lección incompleta ${l.id}`);
  for (const c of l.labs || []) assert(LABORATORIOS[c.type], `herramienta ${c.type} en ${l.id}`);
  [...l.body.matchAll(/data-lab="(\d+)"/g)].forEach((m) => assert(l.labs?.[+m[1]], `lab(${m[1]}) sin definir en ${l.id}`));
  for (const c of (l.labs || []).filter((c) => c.type === 'classify')) c.items.forEach((it) => assert(it.b >= 0 && it.b < c.buckets.length, `clasificar fuera de rango en ${l.id}`));
  for (const c of (l.labs || []).filter((c) => c.type === 'cuadro')) c.rows.forEach((r) => assert(r.length === c.head.length, `fila de cuadro incompleta en ${l.id}`));
}
for (const q of PREGUNTAS) assert(q.a >= 0 && q.a < q.o.length, `respuesta fuera de rango: ${q.q}`);
for (const d of DESARROLLO) assert(d.q && d.a, `pregunta a desarrollar incompleta en ${d.lesson.id}`);
ARTICULOS.forEach((a) => assert(MODULOS.some((m) => m.id === a.m), `artículo con unidad inexistente: ${a.n}`));
for (const m of MODULOS) if (LECCIONES.some((l) => l.module === m.id)) assert(PREGUNTAS.some((q) => q.module === m.id), `unidad sin preguntas: ${m.id}`);

// Liquidación: sueldo 1.000.000, del 10/03/2020 al 15/07/2026 = 6 años y 4 meses → 7 años, preaviso 2 meses
const r = liquidar({ sueldo: 1e6, ingreso: '2020-03-10', egreso: '2026-07-15', causa: 'sinCausa' });
const rubro = (x, n) => x.rubros.find((y) => y.n.startsWith(n))?.monto;
assert.equal(r.anios, 7);
assert.equal(rubro(r, 'Indemnización por antigüedad'), 7e6);
assert.equal(rubro(r, 'Indemnización sustitutiva'), 2e6);
assert(Math.abs(rubro(r, 'Integración') - 1e6 * 16 / 31) < 1);
// 4 años y 2 meses → 4 años; con preaviso no hay sustitutiva ni integración
const r2 = liquidar({ sueldo: 1e6, ingreso: '2022-01-01', egreso: '2026-03-15', causa: 'sinCausa', preaviso: true });
assert.equal(r2.anios, 4);
assert(!rubro(r2, 'Indemnización sustitutiva') && !rubro(r2, 'Integración'));
// Tope: promedio de convenio 200.000 → 3 × = 600.000, pero nunca menos del 67 % de 1.000.000
const r3 = liquidar({ sueldo: 1e6, ingreso: '2016-01-01', egreso: '2026-01-31', causa: 'sinCausa', promedioConvenio: 2e5 });
assert.equal(rubro(r3, 'Indemnización por antigüedad'), 10 * 670000);
// Período de prueba: sin indemnización; renuncia: sin indemnización; reducida: 50 %
assert(!rubro(liquidar({ sueldo: 1e6, ingreso: '2026-01-01', egreso: '2026-04-10' }), 'Indemnización'));
assert(!rubro(liquidar({ sueldo: 1e6, ingreso: '2020-01-01', egreso: '2026-04-10', causa: 'renuncia' }), 'Indemnización'));
assert.equal(rubro(liquidar({ sueldo: 1e6, ingreso: '2020-01-01', egreso: '2026-04-10', causa: 'reducida' }), 'Indemnización por antigüedad'), 3e6);
assert.throws(() => liquidar({ sueldo: 1e6, ingreso: '2026-01-01', egreso: '2025-01-01' }));

console.log(`contenido OK: ${LECCIONES.length} lecciones, ${PREGUNTAS.length} preguntas, ${DESARROLLO.length} a desarrollar, ${ARTICULOS.length} artículos`);
