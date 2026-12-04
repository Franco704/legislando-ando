/* Pantalla de entrada al cambiar de unidad y glifo en la cabecera de cada lección.
   Adaptadas del "Laboratorio Frontend DSW" de Mateo Rusconi, como en las otras guías. */
import { LECCIONES as LESSONS, MODULOS as MODULES, PARCIALES as UNITS } from '../temario/indice.js';
const RM = matchMedia('(prefers-reduced-motion: reduce)');

// Cadena que se enciende etapa por etapa en la pantalla de entrada
const PIPES = {
  u1: ['Norma', 'Ramas', 'Fuentes', 'Ley'],
  u2: ['Persona', 'Atributos', 'Capacidad', 'Restricciones'],
  u3: ['Bienes', 'Cosas', 'Patrimonio', 'Derechos'],
  u4: ['Hecho', 'Voluntad', 'Acto jurídico', 'Vicios'],
  u5: ['Constitución', 'Derechos', 'Poderes', 'Supremacía'],
  u6: ['Socios', 'Aportes', 'Tipo social', 'Responsabilidad'],
  u7: ['Fuente', 'Obligación', 'Efectos', 'Extinción'],
  u8: ['Contrato', 'Remuneración', 'Extinción', 'Indemnización'],
  u9: ['Título', 'Matrícula', 'Ética', 'Responsabilidad'],
  u10: ['Estado', 'Fuentes', 'Licitación', 'Contrato'],
  u10p: ['Acción', 'Jurisdicción', 'Proceso', 'Sentencia'],
  u11: ['Creación', 'Registro', 'Exclusividad', 'Dominio público'],
};

// La confusión típica de cada unidad
const TRAPS = {
  u1: 'La <b>costumbre</b> solo es fuente cuando la ley se remite a ella o en situaciones no regladas: nunca vale la costumbre contra la ley.',
  u2: 'La <b>capacidad de derecho</b> la tiene toda persona; lo que puede faltar es la <b>capacidad de ejercicio</b>.',
  u3: '<b>Bienes</b> es el género; <b>cosas</b> son los bienes materiales susceptibles de valor económico.',
  u4: 'Todo acto jurídico es un hecho, pero no todo hecho es un acto jurídico: el acto jurídico busca <b>a propósito</b> un efecto jurídico.',
  u5: 'El Congreso <b>no reforma</b> la Constitución: declara la necesidad con 2/3 y la reforma la hace una Convención Constituyente.',
  u6: 'En la <b>SRL</b> y la <b>SA</b> los socios responden solo por su aporte; en la colectiva, en forma subsidiaria, ilimitada y solidaria.',
  u7: 'El <b>contrato</b> es una de las fuentes de las obligaciones, no la única.',
  u8: 'Para el art. 245 cuenta el año o la <b>fracción mayor de 3 meses</b>: 4 años y 2 meses son 4 años; 4 años y 4 meses, 5.',
  u9: 'Locación de <b>obra</b> promete un resultado; de <b>servicios</b>, una actividad diligente.',
  u10: 'La regla para contratar con el Estado es la <b>licitación pública</b>; la contratación directa es la excepción.',
  u10p: '<b>Jurisdicción</b> es el poder de juzgar; <b>competencia</b> es la medida de ese poder.',
  u11: 'El software se protege por <b>derecho de autor</b> (Ley 11.723), no por patente.',
};

// Un SVG de 150×120 por unidad. Sin animación (reduced-motion) cada uno queda en un estado final legible.
const d = (s) => `style="animation-delay:${s}s"`;
const pagina = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="gx-box"/>`;
const renglones = (x, y, n, w) => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * 10}h${w - (i % 3) * 14}" class="gx-line gx-draw" ${d(i * 0.15)} pathLength="1"/>`).join('');
const GLYPHS = {
  u1: `${pagina(30, 6, 90, 108)}<text x="75" y="34" class="gx-t gx-tc gx-big">§</text>${renglones(44, 52, 5, 62)}`,
  u2: `<circle cx="52" cy="40" r="16" class="gx-soft"/><path d="M24 104c0-18 12-32 28-32s28 14 28 32" class="gx-soft"/><rect x="86" y="30" width="50" height="70" rx="4" class="gx-box gx-pop" ${d(0.4)}/><path d="M96 46h30M96 58h30M96 70h20" class="gx-line"/>`,
  u3: `<rect x="20" y="60" width="44" height="44" rx="4" class="gx-box gx-pop"/><path d="M84 104V64l24-20 24 20v40z" class="gx-soft gx-pop" ${d(0.3)}/><circle cx="42" cy="36" r="14" class="gx-node gx-pop" ${d(0.6)}/><text x="42" y="40" class="gx-t gx-tc">$</text>`,
  u4: `<circle cx="38" cy="60" r="22" class="gx-box"/><circle cx="112" cy="60" r="22" class="gx-soft"/><path d="M62 60h26" class="gx-acc-s gx-draw" pathLength="1"/><text x="38" y="64" class="gx-t gx-ink">hecho</text><text x="112" y="64" class="gx-t gx-tc">acto</text>`,
  u5: `<path d="M75 8L140 112H10z" class="gx-box"/>${[0, 1, 2, 3].map((i) => `<path d="M${55 - i * 13} ${40 + i * 18}h${40 + i * 26}" class="gx-line"/>`).join('')}<path d="M75 8L88 30H62z" class="gx-soft gx-pop"/>`,
  u6: `${[0, 1, 2].map((i) => `<circle cx="${40 + i * 35}" cy="40" r="13" class="gx-node gx-pop" ${d(i * 0.25)}/><path d="M${40 + i * 35} 53L75 92" class="gx-line gx-draw" ${d(0.8)} pathLength="1"/>`).join('')}<rect x="50" y="88" width="50" height="22" rx="4" class="gx-soft"/>`,
  u7: `<circle cx="30" cy="60" r="16" class="gx-node"/><circle cx="120" cy="60" r="16" class="gx-node"/><path d="M46 60h58" class="gx-acc-s gx-draw" pathLength="1"/><text x="30" y="64" class="gx-t gx-ink">A</text><text x="120" y="64" class="gx-t gx-ink">D</text><text x="75" y="50" class="gx-t gx-tc">prestación</text>`,
  u8: `<rect x="22" y="40" width="106" height="68" rx="6" class="gx-box"/><path d="M58 40V28h34v12" class="gx-line"/><path d="M22 66h106" class="gx-line"/><rect x="66" y="58" width="18" height="16" rx="3" class="gx-soft gx-pop" ${d(0.4)}/>`,
  u9: `<path d="M20 100L75 20l55 80z" class="gx-line"/><circle cx="75" cy="62" r="18" class="gx-soft gx-pop"/><path d="M66 62l6 6 12-12" class="gx-acc-s gx-draw" ${d(0.5)} pathLength="1"/>`,
  u10: `<path d="M20 44L75 14l55 30z" class="gx-soft"/>${[32, 58, 84, 110].map((x) => `<rect x="${x}" y="50" width="10" height="44" rx="2" class="gx-box"/>`).join('')}<rect x="16" y="96" width="118" height="10" rx="2" class="gx-soft"/>`,
  u10p: `<path d="M75 16v80M40 34h70" class="gx-strong"/><path d="M40 34l-16 34h32z" class="gx-soft gx-swapA"/><path d="M110 34l-16 34h32z" class="gx-soft gx-swapB"/><rect x="55" y="96" width="40" height="10" rx="2" class="gx-box"/>`,
  u11: `<circle cx="75" cy="60" r="40" class="gx-box"/><text x="75" y="74" class="gx-t gx-tc gx-big">©</text>`,
};
const glyph = (modId) => (GLYPHS[modId] ? `<svg viewBox="0 0 150 120" focusable="false">${GLYPHS[modId]}</svg>` : '');

// Pantalla de entrada: se cierra sola, con un clic o con cualquier tecla
function interstitial(n, title, mod) {
  return new Promise((res) => {
    const unit = UNITS.find((u) => u.id === mod.unit);
    const tag = `Unidad ${mod.tema}, ${unit.title.toLowerCase()}`;
    const stages = PIPES[mod.id];
    const el = document.createElement('div');
    el.className = 'inter';
    el.dataset.u = mod.unit;
    el.tabIndex = -1;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', `Lección ${n}: ${title.replace(/<[^>]*>/g, '')}`);
    el.innerHTML = `<div class="inter-box">
      <p class="inter-typed" style="--steps:${tag.length}" aria-hidden="true">${tag}</p>
      <h2>${mod.title}</h2>
      <p class="inter-pipe" aria-hidden="true">${stages.map((s, i) => `${i ? '<span class="ar" aria-hidden="true"></span>' : ''}<span class="s" ${d((0.35 + i * 0.16).toFixed(2))}>${s}</span>`).join('')}</p>
      <p class="inter-trap"><span class="lbl">La confusión típica</span>${TRAPS[mod.id]}</p>
      <p class="inter-hint">Tocá o presioná una tecla para entrar</p>
    </div>`;
    let closed = false;
    const end = (e) => {
      if (closed) return;
      closed = true;
      // La tecla que cierra no llega a los atajos de la guía (flechas, /, Escape)
      if (e?.type === 'keydown') { e.preventDefault(); e.stopPropagation(); }
      window.removeEventListener('keydown', end, true);
      el.classList.add('out');
      setTimeout(() => el.remove(), 330);
      res();
    };
    el.addEventListener('click', end);
    window.addEventListener('keydown', end, true);
    document.body.append(el);
    el.focus();
    setTimeout(end, 3200);
  });
}

// Al entrar a una lección de otra unidad. skip = true solo registra la unidad (primera carga).
let lastModule = null;
function intro(lessonId, skip) {
  const i = LESSONS.findIndex((l) => l.id === lessonId);
  const mod = MODULES.find((m) => m.id === LESSONS[i]?.module);
  if (!mod || mod.id === lastModule) return Promise.resolve();
  lastModule = mod.id;
  if (skip || RM.matches || !PIPES[mod.id]) return Promise.resolve();
  return interstitial(i + 1, LESSONS[i].title, mod);
}

export { intro as entrada, glyph as glifo };
