// Todo el temario listo para las vistas.
import { PARCIALES, MODULOS } from './catalogo.js';
import { LESSONS } from './lecciones.js';

export { PARCIALES, MODULOS };
export const LECCIONES = LESSONS;
const porId = Object.fromEntries(LECCIONES.map((l) => [l.id, l]));
export const leccion = (id) => porId[id];

export const PREGUNTAS = LECCIONES.flatMap((l) => (l.quiz || []).map((q, i) => ({ ...q, id: `${l.id}:${i}`, lesson: l, module: l.module })));
export const preguntaPorId = Object.fromEntries(PREGUNTAS.map((q) => [q.id, q]));
// Preguntas a desarrollar, como en el parcial escrito
export const DESARROLLO = LECCIONES.flatMap((l) => (l.develop || []).map((d, i) => ({ ...d, id: `${l.id}:d${i}`, lesson: l, module: l.module })));
export const desarrolloPorId = Object.fromEntries(DESARROLLO.map((d) => [d.id, d]));

export const parcial = (id) => PARCIALES.find((u) => u.id === id);
export const modulo = (id) => MODULOS.find((m) => m.id === id);
export const leccionesDe = (modId) => LECCIONES.filter((l) => l.module === modId);
