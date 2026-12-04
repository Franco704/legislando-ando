/* Unidad 7: Las obligaciones. Apunte de la Abog. Verónica Campos. */
import { note, def, table, art, flow, lab } from '../redaccion.js';

const FUENTE = { title: 'Unidad 7: Las obligaciones', ref: 'Abog. Verónica Campos, cátedra de Legislación UTN-FRT' };

export default [
  {
    id: 'concepto-y-efectos-de-la-obligacion',
    module: 'u7',
    title: 'La obligación: concepto, elementos y efectos',
    keywords: 'obligación art 724 vínculo sujetos prestación acreedor deudor caracteres relativas temporarias elementos sujeto objeto causa art 725 posible lícita determinada valoración económica interés art 726 causa fuente contratos responsabilidad civil efectos acreedor art 730 ejecución forzada por otro indemnización secundarios medidas cautelares deudor art 731 liberación art 732 auxiliares art 733 reconocimiento',
    tldr: 'La obligación es la <mark>relación jurídica por la que el acreedor puede exigir al deudor una prestación</mark> que satisfaga un interés lícito y, si no cumple, obtenerla forzadamente (art. 724). Elementos: <strong>sujetos, objeto (prestación) y causa (fuente)</strong>. El acreedor puede pedir el cumplimiento, que lo cumpla otro a costa del deudor o una indemnización (art. 730).',
    goals: ['Definir la obligación y sus elementos.', 'Enumerar los requisitos de la prestación (art. 725).', 'Explicar los efectos respecto del acreedor y del deudor.'],
    body: `
      ${def('Art. 724 CCyC. Obligación', 'Una relación jurídica en virtud de la cual el acreedor tiene el derecho a exigir del deudor una prestación destinada a satisfacer un interés lícito y, ante el incumplimiento, a obtener forzadamente la satisfacción de dicho interés.')}
      <p>Obligación, derecho personal y derecho creditorio son sinónimos: es uno de los derechos patrimoniales, junto a los reales y los intelectuales. Las obligaciones son <strong>relativas</strong> (solo se oponen al deudor), <strong>temporarias</strong> (si no se ejercen en el plazo legal, prescriben) y los particulares pueden crearlas libremente.</p>
      ${flow('Sujetos: acreedor y deudor', 'Objeto: la prestación', 'Causa: la fuente')}

      <h2>Los elementos</h2>
      <h3>Sujetos</h3>
      <p>El <strong>acreedor</strong> (sujeto activo, titular del crédito) y el <strong>deudor</strong> (sujeto pasivo, responsable de la deuda): personas humanas o jurídicas, capaces. Puede haber varios de cada lado.</p>
      <h3>Objeto: la prestación</h3>
      <p>Lo que el deudor debe hacer: <strong>dar</strong>, <strong>hacer</strong> o <strong>no hacer</strong>. Según el ${art('725')}, debe ser:</p>
      ${lab(0)}
      <ul>
        <li><strong>Posible</strong>, material y jurídicamente (no se puede hipotecar un auto ni prendar un inmueble).</li>
        <li><strong>Lícita</strong>.</li>
        <li><strong>Determinada o determinable</strong>.</li>
        <li><strong>Susceptible de valoración económica</strong>.</li>
        <li>Corresponder a un <strong>interés patrimonial o extrapatrimonial</strong> del acreedor: la prestación vale dinero, pero el interés puede ser altruista, cultural o moral (mil juguetes donados a un hospital).</li>
      </ul>
      <h3>Causa</h3>
      ${def('Art. 726 CCyC. Causa', 'No hay obligación sin causa, es decir, sin que derive de algún hecho idóneo para producirla, de conformidad con el ordenamiento jurídico.')}
      <p>Aquí causa significa <strong>fuente</strong>: contratos, responsabilidad civil, gestión de negocios, empleo útil, enriquecimiento sin causa, declaración unilateral de voluntad y títulos valores.</p>
      ${note('El <strong>contrato</strong> es la fuente más importante, pero no la única: también nace una obligación de un daño, de un enriquecimiento sin causa o de una promesa pública de recompensa.', 'exam')}

      <h2>Efectos</h2>
      <p>Alcanzan al acreedor, al deudor y a sus sucesores universales, nunca a terceros.</p>
      ${table(['Respecto de', 'Efectos'], [
        ['<strong>El acreedor</strong> (' + art('730') + ')', '<strong>Normales</strong>: emplear los medios legales para que el deudor cumpla (ejecución forzada) o hacérselo procurar por otro a costa del deudor. <strong>Anormales</strong> o subsidiarios: obtener la indemnización. <strong>Secundarios</strong>: medidas cautelares (embargo, inhibición) y acciones contra la insolvencia (fraude, subrogatoria)'],
        ['<strong>El deudor</strong> (' + art('731') + ')', 'Exigir la colaboración del acreedor de buena fe; pagar y quedar liberado (si el acreedor no acepta, depósito judicial); rechazar las acciones del acreedor si la obligación se extinguió, por ejemplo por prescripción'],
      ])}
      <ul>
        <li>El deudor responde por el incumplimiento de los <strong>auxiliares</strong> que use como si fuera propio (${art('732')}).</li>
        <li>El <strong>reconocimiento</strong> es la manifestación expresa o tácita del deudor de que está obligado (${art('733')}).</li>
      </ul>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿La prestación es válida? (art. 725)', buckets: ['Válida', 'Inválida'], items: [
      { t: 'Entregar 1.000 juguetes a un hospital de niños', b: 0, why: 'Valor económico con interés altruista.' },
      { t: 'Hipotecar un auto', b: 1, why: 'Jurídicamente imposible: la hipoteca es sobre inmuebles.' },
      { t: 'Tocar el cielo con las manos', b: 1, why: 'Materialmente imposible.' },
      { t: 'Diseñar la estructura de un galpón', b: 0 },
      { t: 'Entregar “algo” sin ningún modo de determinarlo', b: 1, why: 'Debe ser determinada o determinable.' },
      { t: 'No abrir un comercio competidor en la misma cuadra por 2 años', b: 0, why: 'Obligación de no hacer.' },
    ] }],
    quiz: [
      { q: 'Los elementos de la obligación son…', o: ['capacidad, forma y prueba', 'sujetos, objeto y causa', 'oferta y aceptación', 'dar, hacer y no hacer'], a: 1, e: '' },
      { q: 'Las obligaciones son relativas porque…', o: ['prescriben', 'solo se oponen al deudor', 'las crea la ley', 'son patrimoniales'], a: 1, e: 'Los derechos reales, en cambio, son absolutos.' },
      { q: 'Hipotecar un auto es una prestación…', o: ['válida', 'materialmente imposible', 'jurídicamente imposible', 'ilícita'], a: 2, e: '' },
      { q: 'En el art. 726, “causa” significa…', o: ['el motivo psicológico', 'la fuente de la obligación', 'la forma', 'el precio'], a: 1, e: '' },
      { q: 'Que el acreedor contrate a otro para que haga el trabajo a costa del deudor es un efecto…', o: ['anormal', 'normal', 'secundario', 'del deudor'], a: 1, e: 'Art. 730 inc. b.' },
      { q: 'El deudor responde por el incumplimiento de sus auxiliares como si fuera propio.', o: ['Verdadero', 'Falso'], a: 0, e: 'Art. 732.' },
      { q: 'Los embargos y las inhibiciones son efectos…', o: ['principales', 'secundarios', 'del deudor', 'anormales'], a: 1, e: 'Protegen el crédito.' },
    ],
    develop: [
      { q: 'Definí obligación y explicá los requisitos de la prestación.', a: '<p>Art. 724: relación jurídica por la cual el acreedor puede exigir del deudor una prestación destinada a satisfacer un interés lícito y, si no cumple, obtener forzadamente su satisfacción. La prestación (dar, hacer o no hacer) debe ser material y jurídicamente posible, lícita, determinada o determinable, susceptible de valoración económica y corresponder a un interés patrimonial o extrapatrimonial del acreedor (art. 725).</p>' },
      { q: 'Explicá los efectos de las obligaciones respecto del acreedor y del deudor.', a: '<p><strong>Acreedor</strong> (art. 730): efectos normales, emplear los medios legales para que el deudor cumpla o hacer que lo cumpla otro a su costa; anormales, obtener la indemnización; y secundarios, medidas cautelares y acciones para evitar la insolvencia. <strong>Deudor</strong> (art. 731): exigir la colaboración del acreedor, pagar y quedar liberado (incluso por depósito judicial) y rechazar las acciones si la obligación se extinguió. Además responde por sus auxiliares (art. 732).</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Puntos 1 a 4: concepto, caracteres, elementos y efectos (arts. 724 a 733 CCyC).'] }],
  },

  {
    id: 'clasificacion-de-las-obligaciones',
    module: 'u7',
    title: 'Clasificación de las obligaciones',
    keywords: 'dar hacer no hacer art 773 art 777 cosas ciertas género art 762 dinero art 765 moneda extranjera deuda de valor art 772 alternativas art 779 facultativas art 786 divisibles art 805 indivisibles art 813 mancomunadas art 825 solidarias art 827 concurrentes art 850 principales accesorias',
    tldr: 'Se clasifican por la <strong>prestación</strong> (dar, hacer, no hacer), su <strong>determinación</strong> (cosas ciertas, género, dinero, valor), su <strong>complejidad</strong> (alternativas, facultativas), su <strong>divisibilidad</strong> y sus <strong>sujetos</strong>: en la <mark>mancomunada</mark> cada deudor debe su parte; en la <mark>solidaria</mark> se puede exigir el total a cualquiera.',
    goals: ['Clasificar las obligaciones según cada criterio.', 'Diferenciar alternativas y facultativas.', 'Diferenciar mancomunadas, solidarias y concurrentes.'],
    body: `
      ${table(['Criterio', 'Clases'], [
        ['Naturaleza de la prestación', '<strong>Dar</strong> (entregar una cosa), <strong>hacer</strong> (prestar un servicio o realizar un hecho en el tiempo, lugar y modo acordados, ' + art('773') + ') y <strong>no hacer</strong> (abstenerse o tolerar; si se incumple, se puede pedir destruir lo hecho y los daños, ' + art('777') + ')'],
        ['Determinación', '<strong>Cosas ciertas</strong> (individualizadas desde el inicio), <strong>de género</strong> (determinadas por especie y cantidad, ' + art('762') + '), <strong>de dar dinero</strong> (' + art('765') + ') y <strong>de valor</strong> (se cuantifica en dinero al momento de evaluarla, ' + art('772') + ')'],
        ['Complejidad', '<strong>Simples</strong> (una prestación) o <strong>compuestas</strong>: alternativas y facultativas'],
        ['Divisibilidad', '<strong>Divisibles</strong>: admiten cumplimiento parcial y, con varios sujetos, se fraccionan (' + art('805') + '). <strong>Indivisibles</strong>: no lo admiten; cualquier acreedor puede exigir el total (' + art('813') + ')'],
        ['Sujetos', 'Singular o plural: <strong>mancomunadas</strong>, <strong>solidarias</strong> y <strong>concurrentes</strong>'],
        ['Interdependencia', '<strong>Principales</strong> (autónomas) y <strong>accesorias</strong> (dependen de otra)'],
      ])}
      ${note('Si se pactó pagar en moneda extranjera, el deudor puede liberarse dando el equivalente en moneda de curso legal (art. 765).', 'tip')}

      <h2>Alternativas y facultativas</h2>
      ${table(['', 'Alternativa (' + art('779') + ')', 'Facultativa (' + art('786') + ')'], [
        ['Prestaciones', 'Varias, independientes y distintas', 'Una principal y otra accesoria'],
        ['Qué puede exigir el acreedor', 'Cualquiera, una vez elegida', 'Solo la principal'],
        ['Cómo se libera el deudor', 'Cumpliendo <strong>una</strong>; en principio elige el deudor', 'Cumpliendo la principal o, si quiere, la accesoria, hasta el momento del pago'],
      ])}

      <h2>Pluralidad de sujetos</h2>
      ${lab(0)}
      ${table(['Obligación', 'Qué pasa'], [
        ['<strong>Mancomunada</strong> (' + art('825') + ')', 'El crédito o la deuda se divide en tantas relaciones independientes como acreedores o deudores: cada uno debe o cobra su parte'],
        ['<strong>Solidaria</strong> (' + art('827') + ')', 'Con causa única, por el título o la ley, el <strong>total</strong> puede exigirse a cualquier deudor, por cualquier acreedor'],
        ['<strong>Concurrente</strong> (' + art('850') + ')', 'Varios deudores deben el mismo objeto por <strong>causas diferentes</strong> (el que causó un choque y su aseguradora)'],
      ])}
      ${note('La solidaridad no se presume: surge del título o de la ley. Quien paga el total puede reclamar a los demás su parte.', 'exam')}`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Mancomunada, solidaria o concurrente?', buckets: ['Mancomunada', 'Solidaria', 'Concurrente'], items: [
      { t: 'Tres amigos deben $300.000 y cada uno debe solo $100.000', b: 0 },
      { t: 'Un contrato dice que cualquiera de los dos inquilinos responde por todo el alquiler', b: 1 },
      { t: 'El conductor que causó el choque y su compañía de seguros', b: 2, why: 'Deben lo mismo por causas distintas: el hecho y el contrato de seguro.' },
      { t: 'Dos socios de una colectiva frente a un acreedor social, por la ley', b: 1 },
      { t: 'Dos herederos que deben cada uno su porción de una deuda divisible', b: 0 },
    ] }],
    quiz: [
      { q: 'Una obligación de no hacer incumplida permite reclamar…', o: ['solo una multa', 'la destrucción de lo hecho y los daños', 'nada', 'la prisión del deudor'], a: 1, e: 'Art. 777.' },
      { q: 'Si se pactó pagar en dólares, el deudor…', o: ['solo puede pagar en dólares', 'puede liberarse dando el equivalente en moneda de curso legal', 'no queda obligado', 'paga el doble'], a: 1, e: 'Art. 765 según el apunte.' },
      { q: 'En la obligación facultativa, el acreedor puede exigir…', o: ['cualquiera de las prestaciones', 'solo la principal', 'solo la accesoria', 'las dos'], a: 1, e: 'El deudor puede liberarse con la accesoria.' },
      { q: 'En la obligación alternativa, la elección corresponde en principio…', o: ['al acreedor', 'al deudor', 'al juez', 'a un tercero'], a: 1, e: 'Art. 779 y siguientes.' },
      { q: 'En una obligación solidaria pasiva, el acreedor puede reclamar el total…', o: ['solo al primer deudor', 'a cualquiera de los deudores', 'a todos por partes iguales', 'a nadie'], a: 1, e: 'Art. 827.' },
      { q: 'Las obligaciones concurrentes tienen…', o: ['una causa única', 'causas diferentes', 'un solo deudor', 'objeto distinto'], a: 1, e: 'Art. 850.' },
      { q: 'Una obligación de entregar 100 bolsas de cemento de una marca es…', o: ['de dar cosa cierta', 'de género', 'de no hacer', 'de valor'], a: 1, e: 'Determinada por especie y cantidad.' },
    ],
    develop: [
      { q: 'Diferenciá las obligaciones mancomunadas, solidarias y concurrentes.', a: '<p>En la <strong>mancomunada</strong> el crédito o la deuda se fracciona en tantas relaciones independientes como sujetos haya: cada uno debe o cobra su parte (art. 825). En la <strong>solidaria</strong>, con causa única y por el título o la ley, el cumplimiento total puede exigirse a cualquier deudor por cualquier acreedor (art. 827). En la <strong>concurrente</strong>, varios deudores deben el mismo objeto por causas diferentes (art. 850).</p>' },
      { q: 'Diferenciá las obligaciones alternativas y facultativas.', a: '<p>La <strong>alternativa</strong> tiene varias prestaciones independientes; el deudor se libera cumpliendo una sola y en principio elige él (art. 779). La <strong>facultativa</strong> tiene una prestación principal y otra accesoria; el acreedor solo puede exigir la principal, pero el deudor puede liberarse cumpliendo la accesoria, opción que tiene hasta el momento del pago (art. 786).</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Punto 5: clasificación de las obligaciones (arts. 762 a 850 CCyC).'] }],
  },

  {
    id: 'extincion-y-fuentes-no-contractuales',
    module: 'u7',
    title: 'Extinción y fuentes no contractuales',
    keywords: 'extinción pago art 865 art 867 identidad integridad puntualidad localización compensación art 921 confusión art 931 novación art 933 dación en pago art 942 renuncia art 944 remisión art 950 imposibilidad de cumplimiento art 955 caso fortuito fuerza mayor responsabilidad civil art 1716 antijuridicidad factor de atribución causalidad daño art 1737 gestión de negocios art 1781 empleo útil art 1791 enriquecimiento sin causa art 1794 declaración unilateral art 1800 promesa pública de recompensa títulos valores',
    tldr: 'La obligación se extingue principalmente por el <strong>pago</strong> (cumplir la prestación con identidad, integridad, puntualidad y en el lugar debido) y además por <mark>compensación, confusión, novación, dación en pago, renuncia o remisión e imposibilidad</mark>. Fuera del contrato, nacen obligaciones de la <strong>responsabilidad civil</strong>, la gestión de negocios, el empleo útil, el enriquecimiento sin causa, la declaración unilateral y los títulos valores.',
    goals: ['Distinguir los modos de extinción de las obligaciones.', 'Explicar los requisitos de la responsabilidad civil.', 'Definir las demás fuentes no contractuales.'],
    body: `
      <h2>Modos de extinción</h2>
      ${lab(0)}
      ${table(['Modo', 'Qué es'], [
        ['<strong>Pago</strong> (' + art('865') + ')', 'El cumplimiento de la prestación. Requisitos (' + art('867') + '): <strong>identidad</strong> (lo debido), <strong>integridad</strong> (todo), <strong>puntualidad</strong> (en tiempo) y <strong>localización</strong> (en el lugar)'],
        ['<strong>Compensación</strong> (' + art('921') + ')', 'Dos personas son a la vez acreedor y deudor una de otra: las deudas se extinguen hasta el monto de la menor'],
        ['<strong>Confusión</strong> (' + art('931') + ')', 'Las calidades de acreedor y deudor se reúnen en una misma persona y patrimonio (el deudor hereda a su acreedor)'],
        ['<strong>Novación</strong> (' + art('933') + ')', 'Se extingue una obligación creando otra nueva que la reemplaza'],
        ['<strong>Dación en pago</strong> (' + art('942') + ')', 'El acreedor acepta voluntariamente una prestación distinta de la debida'],
        ['<strong>Renuncia y remisión</strong> (' + art('944') + ' y ' + art('950') + ')', 'Renunciar a un derecho, si no está prohibido y solo afecta intereses privados. Hay remisión cuando el acreedor entrega al deudor el documento original de la deuda'],
        ['<strong>Imposibilidad sobrevenida</strong> (' + art('955') + ')', 'Objetiva, absoluta y definitiva, por caso fortuito o fuerza mayor: extingue sin responsabilidad. Si es imputable al deudor, la obligación se convierte en pagar los daños'],
      ])}

      <h2>Fuentes no contractuales</h2>
      <h3>Responsabilidad civil</h3>
      <p>La violación del deber de no dañar a otro, o el incumplimiento de una obligación, da lugar a la reparación (${art('1716')}).</p>
      ${flow('Antijuridicidad', 'Factor de atribución (subjetivo u objetivo)', 'Relación de causalidad', 'Daño')}
      <p>Hay <strong>daño</strong> cuando se lesiona un derecho o un interés no reprobado por el ordenamiento sobre la persona, el patrimonio o un derecho de incidencia colectiva (${art('1737')}).</p>
      ${table(['Fuente', 'Qué es'], [
        ['<strong>Gestión de negocios</strong> (' + art('1781') + ')', 'Alguien asume, por un motivo razonable y sin estar obligado ni querer regalar nada, un negocio ajeno. Si lo hizo útilmente, el dueño le reembolsa los gastos'],
        ['<strong>Empleo útil</strong> (' + art('1791') + ')', 'Quien, sin ser gestor ni mandatario, hace un gasto en interés ajeno, cobra su valor en la medida en que fue útil'],
        ['<strong>Enriquecimiento sin causa</strong> (' + art('1794') + ')', 'Quien se enriquece sin causa lícita a expensas de otro debe resarcirlo en la medida de su beneficio'],
        ['<strong>Declaración unilateral</strong> (' + art('1800') + ')', 'Obliga en los casos previstos por la ley o los usos: la promesa pública de recompensa (' + art('1803') + ')'],
        ['<strong>Títulos valores</strong> (' + art('1815') + ')', 'Incorporan una obligación incondicional e irrevocable y dan a cada portador un derecho autónomo'],
      ])}`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Qué modo de extinción es?', buckets: ['Pago', 'Compensación', 'Confusión', 'Novación', 'Dación en pago'], items: [
      { t: 'Le transfiero el dinero exacto al acreedor en la fecha pactada', b: 0 },
      { t: 'Te debo $50.000 y vos me debés $30.000: quedo debiendo $20.000', b: 1 },
      { t: 'El deudor hereda todos los bienes de su único acreedor', b: 2 },
      { t: 'Reemplazamos la deuda por un nuevo préstamo con otras condiciones', b: 3 },
      { t: 'El acreedor acepta una camioneta en lugar del dinero adeudado', b: 4 },
    ] }],
    quiz: [
      { q: 'Los requisitos del pago son…', o: ['oferta y aceptación', 'identidad, integridad, puntualidad y localización', 'capacidad y forma', 'causa y objeto'], a: 1, e: 'Art. 867.' },
      { q: 'La compensación extingue las deudas…', o: ['por completo siempre', 'hasta el monto de la menor', 'solo si son iguales', 'nunca'], a: 1, e: 'Art. 921.' },
      { q: 'Si el acreedor acepta una cosa distinta de la debida, hay…', o: ['novación', 'dación en pago', 'compensación', 'confusión'], a: 1, e: 'Art. 942.' },
      { q: 'La imposibilidad sobrevenida por caso fortuito…', o: ['obliga a pagar daños', 'extingue la obligación sin responsabilidad', 'no tiene efecto', 'convierte la obligación en solidaria'], a: 1, e: 'Si es imputable al deudor, debe indemnizar.' },
      { q: 'Los requisitos de la responsabilidad civil son…', o: ['culpa y dolo', 'antijuridicidad, factor de atribución, causalidad y daño', 'contrato y pago', 'capacidad y forma'], a: 1, e: '' },
      { q: 'Una promesa pública de recompensa es una obligación que nace de…', o: ['un contrato', 'una declaración unilateral de voluntad', 'la gestión de negocios', 'el enriquecimiento sin causa'], a: 1, e: 'Arts. 1800 y 1803.' },
      { q: 'Quien se enriquece sin causa a expensas de otro debe resarcirlo…', o: ['el doble', 'en la medida de su beneficio', 'nada', 'según el juez libremente'], a: 1, e: 'Art. 1794.' },
      { q: 'Hay remisión cuando el acreedor entrega al deudor el documento original de la deuda.', o: ['Verdadero', 'Falso'], a: 0, e: 'Art. 950.' },
    ],
    develop: [
      { q: 'Enumerá y explicá los modos de extinción de las obligaciones.', a: '<p><strong>Pago</strong>: cumplir la prestación con identidad, integridad, puntualidad y localización (arts. 865 y 867). <strong>Compensación</strong>: deudas recíprocas que se extinguen hasta la menor (art. 921). <strong>Confusión</strong>: acreedor y deudor se reúnen en una persona (art. 931). <strong>Novación</strong>: una obligación nueva reemplaza a la anterior (art. 933). <strong>Dación en pago</strong>: el acreedor acepta una prestación distinta (art. 942). <strong>Renuncia y remisión</strong> (arts. 944 y 950). <strong>Imposibilidad sobrevenida</strong> objetiva, absoluta y definitiva por caso fortuito o fuerza mayor, que extingue sin responsabilidad (art. 955).</p>' },
      { q: 'Enumerá las fuentes no contractuales de las obligaciones y explicá la responsabilidad civil.', a: '<p>Responsabilidad civil, gestión de negocios, empleo útil, enriquecimiento sin causa, declaración unilateral de voluntad y títulos valores. La <strong>responsabilidad civil</strong> nace de violar el deber de no dañar o de incumplir una obligación (art. 1716) y exige antijuridicidad, un factor de atribución subjetivo u objetivo, relación de causalidad y daño, que es la lesión a un derecho o interés no reprobado sobre la persona, el patrimonio o un derecho colectivo (art. 1737).</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Puntos 6 y 7: extinción y fuentes no contractuales (arts. 865 a 1816 CCyC).'] }],
  },
];
