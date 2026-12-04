// Portada: la pirámide jurídica para tocar; después, las dos partes con el avance de cada unidad.
import { $ } from '../nucleo/dom.js';
import { PARCIALES, MODULOS, LECCIONES, PREGUNTAS, DESARROLLO, leccionesDe } from '../temario/indice.js';
import { hechas, hechasDe, aciertos, pendientes, siguienteLeccion } from '../estudio/progreso.js';
import { montarLaboratorio } from '../laboratorios/indice.js';
import { ARTICULOS } from '../estudio/articulos.js';
import { OTRAS_GUIAS } from '../estudio/otras-guias.js';
import { PIRAMIDE } from '../temario/primera-parte/piramide.js';
import { barras } from '../ui/barras.js';
import { icono } from '../ui/iconos.js';

const REPO = 'https://github.com/Franco704/legislando-ando';

function filaTema(m) {
  const total = leccionesDe(m.id).length, h = hechasDe(m.id), a = aciertos(m.id);
  if (!total) return '';
  return `<li><a class="mod" href="#/${leccionesDe(m.id)[0].id}">
    <span class="mod-tag">Unidad ${m.tema}</span>
    <span class="mod-tit">${m.title}</span>
    <span class="mod-blurb">${m.blurb[0].toUpperCase()}${m.blurb.slice(1)}.</span>
    <span class="mod-estado">${barras(h, total)}<small>${h === total ? 'Completa' : h ? `${h} de ${total} lecciones` : `${total} lecciones`}${a != null ? `, ${a} % de aciertos` : ''}</small></span>
  </a></li>`;
}

export function vistaInicio(main) {
  document.title = 'Legislando Ando, guía de Legislación';
  const sigue = siguienteLeccion();
  const nLabs = LECCIONES.reduce((n, l) => n + (l.labs?.length || 0), 0);
  const repasar = pendientes();
  const flojo = MODULOS.map((m) => ({ m, s: aciertos(m.id) })).filter((x) => x.s != null && x.s < 70).sort((a, b) => a.s - b.s)[0];

  main.innerHTML = `
    <article class="inicio">
      <section class="hero">
        <div class="hero-texto">
          <p class="hero-materia">Legislación, 4.º año, UTN-FRT</p>
          <h1>La ley, escalón por escalón</h1>
          <p class="lede">Toda la materia, de qué es el Derecho al ejercicio de la ingeniería: ${LECCIONES.length} lecciones con los artículos que hay que citar, ${PREGUNTAS.length} preguntas de opción múltiple, ${DESARROLLO.length} a desarrollar con respuesta modelo y ${nLabs} herramientas, entre ellas una calculadora de liquidación final con la reforma laboral 2026.</p>
          <div class="hero-acciones">
            <a class="btn primary" href="#/${sigue.id}">${hechas.size ? 'Seguir con' : 'Empezar con'} “${sigue.title}”</a>
            ${repasar ? `<a class="btn" href="#/repaso">Repasar ${repasar} ${repasar === 1 ? 'pendiente' : 'pendientes'}</a>` : '<a class="btn" href="#/herramientas">Ver las herramientas</a>'}
          </div>
          ${flojo ? `<p class="flojo">Tu punto más flojo por ahora es <a href="#/quiz/${flojo.m.id}">${flojo.m.title}</a>, con ${flojo.s} % de aciertos.</p>` : ''}
        </div>
        <div class="hero-piramide"></div>
      </section>

      ${PARCIALES.map((u) => `
        <section class="parcial" data-u="${u.id}" aria-labelledby="t-${u.id}">
          <header class="parcial-cabeza">
            <h2 id="t-${u.id}">${u.title}<span>${u.name}</span></h2>
            <a class="btn sm" href="#/simulacro/${u.id}">Simulacro de la ${u.title.toLowerCase()}</a>
          </header>
          <ul class="mods">${MODULOS.filter((m) => m.unit === u.id).map(filaTema).join('')}</ul>
        </section>`).join('')}

      <section class="practica" aria-labelledby="t-practica">
        <h2 id="t-practica">Para el examen</h2>
        <ul>
          ${[
            ['#/herramientas', 'herramienta', 'Herramientas', 'La calculadora de liquidación final, cuadros comparativos para completar, pirámides y líneas de tiempo.'],
            ['#/articulos', 'articulo', 'Artículos clave', `Los ${ARTICULOS.length} artículos y leyes que conviene poder citar, unidad por unidad.`],
            ['#/desarrollo', 'desarrollo', 'Preguntas a desarrollar', `${DESARROLLO.length} preguntas de parcial escrito con su respuesta modelo, para corregirte solo.`],
            ['#/simulacro/p1', 'simulacro', 'Simulacros', 'Por parte: 20 de opción múltiple y 4 a desarrollar.'],
            ['#/integral', 'integral', 'Integral', 'Toda la materia, con reloj de 120 minutos.'],
            ['#/repaso', 'repasar', 'Repasar', 'Lo que fallaste y lo que marcaste para repasar, hasta que lo sepas.'],
          ].map(([h, i, t, d]) => `<li><a href="${h}">${icono(i, 22)}<span><b>${t}</b>${d}</span></a></li>`).join('')}
        </ul>
      </section>

      <section class="como" aria-labelledby="t-como">
        <h2 id="t-como">Cómo estudiar con esta guía</h2>
        <ol>
          <li>Leé las lecciones en orden: las primeras unidades (Derecho, personas, bienes, actos) son la base de todas las demás.</li>
          <li>Cada vez que aparece un artículo, intentá recordar qué dice antes de seguir leyendo. Al final están todos en <a href="#/articulos">Artículos clave</a>.</li>
          <li>Respondé las preguntas de cada lección. Las que falles van a <a href="#/repaso">Repasar</a>.</li>
          <li>Escribí las preguntas a desarrollar con tus palabras antes de abrir la respuesta modelo: así se toma el parcial.</li>
          <li>Antes del examen, el simulacro de cada parte; para el final, el <a href="#/integral">integral</a>.</li>
        </ol>
        <p class="atajos">Atajos de teclado: <kbd>←</kbd> y <kbd>→</kbd> para moverte entre lecciones, <kbd>/</kbd> para buscar.</p>
      </section>

      <section class="otras" aria-labelledby="t-otras">
        <div class="repo">
          <div><h2>El código está abierto</h2><p>Si encontrás un error o querés proponer una pregunta, abrí un issue en el repositorio.</p></div>
          <a class="btn" href="${REPO}" target="_blank" rel="noopener">Ver el repositorio en GitHub</a>
        </div>
        <h2 id="t-otras">Otras guías de la UTN</h2>
        ${OTRAS_GUIAS.map((g) => `<h3>${g.anio}</h3><ul class="guias">${g.guias.map(([n, d, slug]) => `<li><a href="https://franco704.github.io/${slug}/" target="_blank" rel="noopener"><b>${n}</b><span>${d}</span></a><a class="guia-repo" href="https://github.com/Franco704/${slug}" target="_blank" rel="noopener" aria-label="Repositorio de ${n}">Repositorio</a></li>`).join('')}</ul>`).join('')}
      </section>
    </article>`;

  montarLaboratorio($('.hero-piramide', main), { type: 'piramide', kind: 'Tocá un escalón', title: 'La pirámide jurídica argentina', niveles: PIRAMIDE });
}
