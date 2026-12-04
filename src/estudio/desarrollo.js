// Preguntas a desarrollar: se piensa (o se escribe) la respuesta, se compara con la modelo y uno mismo se corrige.
// Las que se marcan "Para repasar" aparecen en Repasar hasta que se marquen como sabidas.
import { desarrolloPorId } from '../temario/indice.js';
import { autoevaluadas, autoevaluar } from './progreso.js';

const estado = (id) => (autoevaluadas[id] === true ? 'La sabía' : autoevaluadas[id] === false ? 'Para repasar' : '');

export function montarDesarrollo(el, items, { from } = {}) {
  el.innerHTML = `<ol class="dev">${items.map((d, n) => `
    <li class="dev-q" data-id="${d.id}" data-estado="${autoevaluadas[d.id] ?? ''}">
      <p class="dev-p"><span class="q-n">${n + 1}.</span> ${d.q}${from ? `<span class="q-from">${d.lesson.title}</span>` : ''}</p>
      <label class="dev-borrador"><span class="sr-only">Tu respuesta (opcional, no se guarda)</span>
        <textarea rows="3" placeholder="Escribí tu respuesta antes de mirar la modelo (opcional)"></textarea></label>
      <details class="dev-modelo"><summary>Ver la respuesta modelo</summary>
        <div class="dev-a">${d.a}</div>
        <div class="dev-auto" role="group" aria-label="¿Cómo te fue?">
          <button class="btn sm" type="button" data-ok="1">La sabía</button>
          <button class="btn sm" type="button" data-ok="0">Para repasar</button>
          <span class="dev-estado" aria-live="polite">${estado(d.id)}</span>
        </div>
      </details>
    </li>`).join('')}</ol>`;
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ok]');
    if (!b) return;
    const li = b.closest('.dev-q');
    const id = li.dataset.id;
    if (!desarrolloPorId[id]) return;
    autoevaluar(id, b.dataset.ok === '1');
    li.dataset.estado = autoevaluadas[id];
    li.querySelector('.dev-estado').textContent = estado(id);
  });
}
