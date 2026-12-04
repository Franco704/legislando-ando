// Práctica con preguntas: cuestionario de una unidad, simulacro de cada parte, repaso de lo fallado e integral con reloj.
// Como el examen es mixto, simulacro e integral combinan opción múltiple y preguntas a desarrollar.
import { $, shuffle } from '../nucleo/dom.js';
import { PARCIALES, MODULOS, PREGUNTAS, DESARROLLO, preguntaPorId, desarrolloPorId, parcial, leccionesDe, modulo } from '../temario/indice.js';
import { montarCuestionario } from '../estudio/opcion-multiple.js';
import { montarDesarrollo } from '../estudio/desarrollo.js';
import { respuestas, mejores, guardarMejor, paraRepasar, desarrolloParaRepasar, siguienteLeccion } from '../estudio/progreso.js';

// Primero las que fallaste, después las que nunca respondiste, al final las que acertaste
const peso = (q) => (respuestas[q.id]?.ok === false ? 0 : respuestas[q.id] ? 2 : 1);
// Reparte entre unidades para que ninguna domine
function repartir(pools, n) {
  const listas = pools.map(shuffle).filter((a) => a.length), out = [];
  for (let i = 0; out.length < n && listas.some((a) => a[i]); i++) listas.forEach((a) => a[i] && out.length < n && out.push(a[i]));
  return shuffle(out);
}
const filtro = (actual) => `<nav class="filtro" aria-label="Elegir el simulacro">${PARCIALES.map((x) => `<a class="btn sm" data-u="${x.id}" href="#/simulacro/${x.id}"${x.id === actual ? ' aria-current="page"' : ''}>${x.title}</a>`).join('')}<a class="btn sm" data-u="int" href="#/integral"${actual === 'int' ? ' aria-current="page"' : ''}>Integral</a></nav>`;

export function vistaCuestionarioTema(main, m) {
  document.title = `Cuestionario: ${m.title}, Legislando Ando`;
  document.body.dataset.unit = m.unit;
  const pool = PREGUNTAS.filter((q) => q.module === m.id);
  const qs = shuffle(pool).sort((a, b) => peso(a) - peso(b)).slice(0, 15);
  main.innerHTML = `
    <article class="lesson quiz-page">
      <p class="crumb"><a href="#/${leccionesDe(m.id)[0].id}">Unidad ${m.tema}: ${m.title}</a></p>
      <h1>Cuestionario de la unidad</h1>
      <p class="tldr">${qs.length} preguntas de las ${pool.length} de la unidad. Aparecen primero las que fallaste y las que nunca respondiste.${mejores[m.id] != null ? ` Tu mejor resultado: ${mejores[m.id]} %.` : ''}</p>
      <div class="quiz-mount"></div>
      <p class="acciones"><a class="btn" href="#/desarrollo/${m.id}">Preguntas a desarrollar de la unidad</a></p>
    </article>`;
  montarCuestionario($('.quiz-mount', main), qs, { mode: 'exam', onFinish: (pct) => guardarMejor(m.id, pct) });
}

export function vistaSimulacro(main, uid) {
  const u = parcial(uid);
  if (!u) { location.replace(`#/simulacro/${modulo(siguienteLeccion().module).unit}`); return; }
  document.title = `Simulacro de la ${u.title.toLowerCase()}, Legislando Ando`;
  document.body.dataset.unit = u.id;
  const mods = MODULOS.filter((m) => m.unit === u.id);
  const qs = repartir(mods.map((m) => PREGUNTAS.filter((q) => q.module === m.id)), 20);
  const dev = repartir(mods.map((m) => DESARROLLO.filter((d) => d.module === m.id)), 4);
  main.innerHTML = `
    <article class="lesson quiz-page">
      ${filtro(u.id)}
      <h1>Simulacro de la ${u.title.toLowerCase()}</h1>
      <p class="tldr">${u.name}: unidades ${[...new Set(mods.map((m) => m.tema))].join(', ')}. <mark>${qs.length} preguntas de opción múltiple</mark> que se corrigen al final y <mark>${dev.length} a desarrollar</mark>, como un parcial mixto.</p>
      <section class="check-sec"><h2>Opción múltiple y verdadero o falso</h2><div class="quiz-mount"></div></section>
      <section class="practice"><h2>A desarrollar</h2><p class="sec-lede">Escribí la respuesta completa antes de abrir la modelo.</p><div class="dev-mount"></div></section>
    </article>`;
  montarCuestionario($('.quiz-mount', main), qs, { mode: 'exam' });
  montarDesarrollo($('.dev-mount', main), dev, { from: true });
}

export function vistaRepaso(main) {
  document.title = 'Repasar, Legislando Ando';
  const qs = paraRepasar().map((id) => preguntaPorId[id]);
  const dev = desarrolloParaRepasar().map((id) => desarrolloPorId[id]);
  main.innerHTML = `
    <article class="lesson quiz-page">
      <h1>Repasar</h1>
      ${qs.length || dev.length ? `<p class="tldr">Lo que fallaste la última vez${dev.length ? ' y lo que marcaste para repasar' : ''}. Cuando aciertes una pregunta, o marques una a desarrollar como sabida, sale de la lista.</p>
        ${qs.length ? `<section class="check-sec"><h2>Opción múltiple (${qs.length})</h2><div class="quiz-mount"></div></section>` : ''}
        ${dev.length ? `<section class="practice"><h2>A desarrollar (${dev.length})</h2><div class="dev-mount"></div></section>` : ''}`
        : `<p class="tldr">No tenés nada pendiente. Cada pregunta que falles, y cada pregunta a desarrollar que marques “Para repasar”, aparece acá.</p>
           <p class="acciones"><a class="btn primary" href="#/simulacro/p1">Simulacro de la primera parte</a><a class="btn" href="#/simulacro/p2">Simulacro de la segunda parte</a><a class="btn" href="#/integral">Integral</a></p>`}
    </article>`;
  if (qs.length) montarCuestionario($('.quiz-mount', main), qs, { mode: 'review' });
  if (dev.length) montarDesarrollo($('.dev-mount', main), dev, { from: true });
}

// Integral: 30 preguntas de toda la materia, 6 a desarrollar y 120 minutos. Devuelve la limpieza del reloj.
export function vistaIntegral(main) {
  document.title = 'Integral, Legislando Ando';
  document.body.dataset.unit = 'int';
  const qs = repartir(MODULOS.map((m) => PREGUNTAS.filter((q) => q.module === m.id)), 30);
  const dev = repartir(MODULOS.map((m) => DESARROLLO.filter((d) => d.module === m.id)), 6);
  let reloj = null;
  const parar = () => { clearInterval(reloj); reloj = null; };
  main.innerHTML = `
    <article class="lesson quiz-page">
      ${filtro('int')}
      <h1>Integral</h1>
      <p class="tldr">Toda la materia junta, como un final: <mark>${qs.length} preguntas de opción múltiple</mark> repartidas entre las ${MODULOS.length} unidades y <mark>${dev.length} preguntas a desarrollar</mark>.</p>
      <div class="note warn"><p><strong>Reglas.</strong> Tenés 120 minutos y aprobás con 60 %. En las preguntas a desarrollar, contá como bien solo lo que tenga la definición completa y los artículos o ejemplos que pide la respuesta modelo.</p></div>
      <div class="reloj-fila"><button class="btn primary" type="button" data-act="reloj">Empezar el reloj</button><span class="reloj" role="timer" aria-label="Tiempo restante" hidden>120:00</span></div>
      <section class="check-sec"><h2>Opción múltiple y verdadero o falso</h2><div class="quiz-mount"></div></section>
      <section class="practice"><h2>A desarrollar</h2><div class="dev-mount"></div></section>
    </article>`;
  const mount = $('.quiz-mount', main);
  montarCuestionario(mount, qs, { mode: 'exam', onFinish: parar });
  montarDesarrollo($('.dev-mount', main), dev, { from: true });
  $('[data-act="reloj"]', main).addEventListener('click', (e) => {
    e.currentTarget.remove();
    const t = $('.reloj', main);
    t.hidden = false;
    const fin = Date.now() + 120 * 60 * 1000;
    reloj = setInterval(() => {
      const queda = Math.max(0, fin - Date.now());
      t.textContent = `${String(Math.floor(queda / 60000)).padStart(2, '0')}:${String(Math.floor((queda % 60000) / 1000)).padStart(2, '0')}`;
      t.classList.toggle('poco', queda < 10 * 60 * 1000);
      if (!queda) { parar(); t.textContent = 'Tiempo cumplido'; $('[data-act="grade"]', mount)?.click(); }
    }, 1000);
  });
  return parar;
}
