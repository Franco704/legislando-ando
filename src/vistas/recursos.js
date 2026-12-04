// Recursos para el examen: todas las herramientas juntas, los artículos clave y el banco de preguntas a desarrollar.
import { $ } from '../nucleo/dom.js';
import { PARCIALES, MODULOS, LECCIONES, DESARROLLO, modulo, leccionesDe } from '../temario/indice.js';
import { montarLaboratorio } from '../laboratorios/indice.js';
import { montarDesarrollo } from '../estudio/desarrollo.js';
import { ARTICULOS } from '../estudio/articulos.js';

const cabeza = (u) => `<h2>${u.title}<span>${u.name}</span></h2>`;

export function vistaHerramientas(main) {
  document.title = 'Herramientas, Legislando Ando';
  const todas = LECCIONES.flatMap((l) => (l.labs || []).map((c) => ({ c, l, m: modulo(l.module) })));
  main.innerHTML = `
    <article class="lesson graficas-page">
      <h1>Herramientas</h1>
      <p class="tldr">Las ${todas.length} prácticas interactivas de la guía en un solo lugar: <mark>calculadora de liquidación final</mark>, cuadros comparativos para completar, pirámides y líneas de tiempo para ordenar.</p>
      ${PARCIALES.map((u) => `<section class="seccion-parcial" data-u="${u.id}">${cabeza(u)}
        ${todas.filter((x) => x.m.unit === u.id).map((x) => `<div class="graf-item"><p class="graf-de">Unidad ${x.m.tema}, <a href="#/${x.l.id}">${x.l.title}</a></p><div class="lab-mount" data-g="${todas.indexOf(x)}"></div></div>`).join('')}
      </section>`).join('')}
    </article>`;
  main.querySelectorAll('[data-g]').forEach((el) => montarLaboratorio(el, todas[+el.dataset.g].c));
}

export function vistaArticulos(main) {
  document.title = 'Artículos clave, Legislando Ando';
  const conArts = (u) => MODULOS.filter((m) => m.unit === u.id && ARTICULOS.some((a) => a.m === m.id));
  main.innerHTML = `
    <article class="lesson formulas-page">
      <h1>Artículos y leyes clave</h1>
      <p class="tldr">Lo que conviene poder citar en el examen, unidad por unidad: el número de artículo o de ley y qué dice. El nombre de cada unidad lleva a su primera lección.</p>
      ${PARCIALES.map((u) => `<section class="seccion-parcial" data-u="${u.id}">${cabeza(u)}
        ${conArts(u).map((m) => `<h3><a href="#/${leccionesDe(m.id)[0].id}">Unidad ${m.tema}: ${m.title}</a></h3>
          <dl class="fichas">${ARTICULOS.filter((a) => a.m === m.id).map((a) => `<div class="ficha"><dt>${a.n}</dt><dd>${a.d}</dd></div>`).join('')}</dl>`).join('')}
      </section>`).join('')}
    </article>`;
}

// Banco de preguntas a desarrollar, filtrable por unidad: #/desarrollo/<unidad>
export function vistaDesarrollo(main, modId) {
  const m = modulo(modId);
  document.title = 'Preguntas a desarrollar, Legislando Ando';
  if (m) document.body.dataset.unit = m.unit;
  const lista = DESARROLLO.filter((d) => !m || d.module === m.id);
  main.innerHTML = `
    <article class="lesson quiz-page">
      <h1>Preguntas a desarrollar</h1>
      <p class="tldr">${DESARROLLO.length} preguntas como las del parcial escrito, con su respuesta modelo. Respondé por escrito, abrí la modelo y marcá si la sabías: las que marques “Para repasar” van a <a href="#/repaso">Repasar</a>.</p>
      <label class="filtro-sel">Unidad <select data-act="unidad"><option value="">Todas</option>${MODULOS.map((x) => `<option value="${x.id}"${x === m ? ' selected' : ''}>${x.tema}. ${x.title}</option>`).join('')}</select></label>
      <div class="dev-mount"></div>
    </article>`;
  montarDesarrollo($('.dev-mount', main), lista, { from: true });
  $('[data-act="unidad"]', main).addEventListener('change', (e) => { location.hash = `#/desarrollo/${e.target.value}`; });
}
