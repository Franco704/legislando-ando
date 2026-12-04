/* Unidad 4: Hechos y actos jurídicos. Apunte de Sergio F. Soria. */
import { note, def, table, art, flow, lab } from '../redaccion.js';

const FUENTE = { title: 'Unidad 4: Hechos y actos jurídicos', ref: 'Sergio F. Soria, cátedra de Legislación UTN-FRT' };

export default [
  {
    id: 'hecho-acto-y-voluntad',
    module: 'u4',
    title: 'Hecho jurídico, acto jurídico y voluntad',
    keywords: 'hecho jurídico art 257 hechos de la naturaleza humanos simple acto lícito art 258 acto jurídico art 259 fin inmediato autonomía privada requisitos capacidad voluntad forma objeto causa acto voluntario art 260 discernimiento intención libertad involuntario art 261 diez trece años manifestación art 262 oral escrita signos inequívocos silencio art 263 tácita art 264',
    tldr: 'El <strong>hecho jurídico</strong> es el acontecimiento que, según el ordenamiento, hace nacer, modificar o extinguir relaciones jurídicas (art. 257). El <strong>acto jurídico</strong> es el acto <mark>voluntario, lícito y con el fin inmediato</mark> de producir esos efectos (art. 259). Un acto es voluntario si se hace con <mark>discernimiento, intención y libertad</mark> y se manifiesta por un hecho exterior (art. 260).',
    goals: ['Ubicar hecho jurídico, simple acto lícito y acto jurídico en la teoría.', 'Enumerar los requisitos de validez del acto jurídico.', 'Explicar los elementos del acto voluntario y cuándo falta el discernimiento.', 'Explicar el valor del silencio y la manifestación tácita.'],
    body: `
      <h2>Del hecho al acto jurídico</h2>
      <p>El Derecho no se ocupa de todo lo que pasa: solo de los hechos a los que una norma les asigna consecuencias. Un rayo en el medio del campo es un simple hecho; si incendia un granero asegurado, extingue un dominio y hace nacer el derecho a cobrar el seguro.</p>
      ${def('Art. 257 CCyC. Hecho jurídico', 'El acontecimiento que, conforme al ordenamiento jurídico, produce el nacimiento, modificación o extinción de relaciones o situaciones jurídicas.')}
      ${flow('Hechos jurídicos', 'Humanos (actos)', 'Voluntarios', 'Lícitos', 'Acto jurídico (con fin jurídico) o simple acto lícito (sin él)')}
      <p>Los <strong>hechos de la naturaleza</strong> incluyen aquellos en que la persona participa como un ente sometido a leyes físicas o biológicas: nacer, enfermar, morir, el paso del tiempo. Los <strong>humanos</strong> son conducta: emanan de la persona.</p>
      ${table(['', 'Simple acto lícito (' + art('258') + ')', 'Acto jurídico (' + art('259') + ')'], [
        ['Qué es', 'Acción voluntaria no prohibida de la que resulta alguna adquisición, modificación o extinción de relaciones jurídicas', 'Acto voluntario lícito que tiene <strong>por fin inmediato</strong> la adquisición, modificación o extinción de relaciones jurídicas'],
        ['De dónde vienen los efectos', 'De la ley (<em>ex lege</em>), quiera o no el sujeto', 'De la voluntad del sujeto (<em>ex voluntate</em>), dentro de lo que la ley permite'],
        ['Ejemplos', 'Pescar, pintar un cuadro, alambrar un campo, construir una pared medianera', 'Una compraventa, un testamento, un contrato de trabajo'],
      ])}
      <h3>Requisitos de validez del acto jurídico</h3>
      <p>El acto jurídico es la herramienta de la <strong>autonomía privada</strong>: la regla es la libertad (${art('19', 'CN')}), pero quien quiere obligar a otros debe cumplir requisitos:</p>
      <ol>
        <li><strong>Capacidad</strong> de las partes.</li>
        <li><strong>Voluntad no viciada</strong> (${art('260')}).</li>
        <li><strong>Forma</strong>, cuando la ley la exige (la regla es la libertad de formas, ${art('284')}).</li>
        <li><strong>Objeto</strong> idóneo (${art('279')}).</li>
        <li><strong>Causa</strong> lícita (${art('281')}).</li>
      </ol>

      <h2>El acto voluntario</h2>
      ${def('Art. 260 CCyC. Acto voluntario', 'El ejecutado con discernimiento, intención y libertad, que se manifiesta por un hecho exterior.')}
      ${table(['Elemento', 'Qué es', 'Lo afecta'], [
        ['<strong>Discernimiento</strong>', 'La madurez intelectual para comprender y valorar el acto y sus consecuencias', 'La minoridad o la privación de razón'],
        ['<strong>Intención</strong>', 'El uso de ese discernimiento en el acto concreto: saber qué se hace', 'El <strong>error</strong> y el <strong>dolo</strong>'],
        ['<strong>Libertad</strong>', 'Poder elegir sin coacción exterior', 'La <strong>violencia</strong> (fuerza o amenazas)'],
      ])}
      ${lab(0)}
      <h3>Falta de discernimiento (${art('261')})</h3>
      <ul>
        <li>El acto de quien, al realizarlo, está <strong>privado de la razón</strong>.</li>
        <li>El acto <strong>ilícito</strong> del menor de <strong>10 años</strong>.</li>
        <li>El acto <strong>lícito</strong> del menor de <strong>13 años</strong>, salvo disposiciones especiales.</li>
      </ul>
      ${note('Se discierne antes lo malo que lo bueno complejo: desde los 10 años el menor responde por sus ilícitos con su patrimonio. Aun el acto involuntario puede generar una indemnización por equidad (art. 1750).', 'tip')}

      <h2>Cómo se manifiesta la voluntad</h2>
      <p>Los actos pueden exteriorizarse <strong>oralmente</strong>, <strong>por escrito</strong>, por <strong>signos inequívocos</strong> (subir al colectivo y pagar, levantar la mano en una asamblea) o por la <strong>ejecución de un hecho material</strong> (${art('262')}).</p>
      ${table(['', 'Regla'], [
        ['<strong>Silencio</strong> (' + art('263') + ')', 'No es manifestación de voluntad, <strong>salvo</strong> que haya un deber de expedirse por la ley, la voluntad de las partes, los usos y prácticas, o una relación entre el silencio actual y declaraciones anteriores'],
        ['<strong>Manifestación tácita</strong> (' + art('264') + ')', 'Resulta de actos que permiten conocer la voluntad con certidumbre. No vale cuando la ley o el contrato exigen una manifestación expresa'],
      ])}`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Qué elemento de la voluntad falta?', buckets: ['Discernimiento', 'Intención', 'Libertad'], items: [
      { t: 'Un chico de 9 años rompe una vidriera', b: 0 },
      { t: 'Compro un cuadro creyendo que es un original y es una copia', b: 1, why: 'Error: conocimiento inexacto de la realidad.' },
      { t: 'Firmo un contrato porque me apuntan con un arma', b: 2 },
      { t: 'Una persona en pleno delirio firma un pagaré', b: 0 },
      { t: 'El vendedor me engaña sobre el kilometraje del auto', b: 1, why: 'Dolo: el engaño vicia la intención.' },
      { t: 'Me encierran para que no vaya a votar en la asamblea', b: 2 },
    ] }],
    quiz: [
      { q: 'El acto jurídico se distingue del simple acto lícito porque…', o: ['es involuntario', 'tiene por fin inmediato producir efectos jurídicos', 'siempre es escrito', 'lo realiza el Estado'], a: 1, e: 'Art. 259. En el simple acto lícito los efectos los pone la ley.' },
      { q: 'Pescar un pez y adquirir su dominio es un ejemplo de…', o: ['acto jurídico', 'simple acto lícito', 'hecho de la naturaleza', 'acto ilícito'], a: 1, e: 'El efecto lo atribuye la ley, no la intención.' },
      { q: 'Los elementos internos del acto voluntario son…', o: ['capacidad, objeto y causa', 'discernimiento, intención y libertad', 'forma, prueba y fecha', 'consentimiento, objeto y forma'], a: 1, e: 'Más la manifestación exterior (art. 260).' },
      { q: 'El acto ilícito de un menor es involuntario si no cumplió…', o: ['10 años', '13 años', '16 años', '18 años'], a: 0, e: 'Para los lícitos, 13.' },
      { q: 'Como regla, el silencio…', o: ['equivale a aceptar', 'equivale a rechazar', 'no es manifestación de voluntad, salvo que haya deber de expedirse', 'anula el acto'], a: 2, e: 'Art. 263.' },
      { q: 'Levantar la mano para votar en una asamblea es una manifestación por…', o: ['silencio', 'signos inequívocos', 'escrito', 'presunción'], a: 1, e: 'Art. 262.' },
      { q: 'El error y el dolo afectan…', o: ['el discernimiento', 'la intención', 'la libertad', 'la forma'], a: 1, e: 'La violencia afecta la libertad.' },
      { q: 'La manifestación tácita vale aunque la ley exija una manifestación expresa.', o: ['Verdadero', 'Falso'], a: 1, e: 'Art. 264.' },
    ],
    develop: [
      { q: 'Definí hecho jurídico, simple acto lícito y acto jurídico, y explicá la diferencia entre los dos últimos.', a: '<p><strong>Hecho jurídico</strong>: el acontecimiento que, según el ordenamiento, produce el nacimiento, modificación o extinción de relaciones o situaciones jurídicas (art. 257). <strong>Simple acto lícito</strong>: acción voluntaria no prohibida de la que resultan esos efectos (art. 258). <strong>Acto jurídico</strong>: acto voluntario lícito que tiene por fin inmediato producirlos (art. 259). La diferencia está en el fin: en el acto jurídico los efectos se producen porque el sujeto los busca; en el simple acto lícito los atribuye la ley aunque el sujeto no los busque (pescar, pintar un cuadro, alambrar un campo).</p>' },
      { q: 'Explicá los elementos del acto voluntario y qué circunstancias afectan a cada uno.', a: '<p>Art. 260: es voluntario el acto ejecutado con <strong>discernimiento</strong> (madurez para comprender el acto y sus consecuencias; falta en el privado de razón, en el menor de 10 años para ilícitos y en el menor de 13 para lícitos, art. 261), <strong>intención</strong> (saber qué se hace en el caso concreto; la afectan el error y el dolo) y <strong>libertad</strong> (elegir sin coacción; la afecta la violencia), y que se manifiesta por un hecho exterior: oral, escrito, signos inequívocos o un hecho material (art. 262).</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Puntos I a IX: hecho jurídico, simple acto lícito, acto jurídico, acto voluntario e involuntario, manifestación, silencio y manifestación tácita (arts. 257 a 264 CCyC).'] }],
  },

  {
    id: 'vicios-de-la-voluntad',
    module: 'u4',
    title: 'Vicios de la voluntad: error, dolo y violencia',
    keywords: 'error de hecho esencial art 265 reconocible art 266 supuestos art 267 naturaleza del acto objeto cualidad sustancial persona error de cálculo dolo art 271 acción omisión dolosa dolo esencial art 272 grave determinante daño importante ambas partes dolo incidental art 273 tercero art 274 violencia fuerza irresistible amenazas art 276 mal grave inminente nulidad',
    tldr: 'Los <strong>vicios de la voluntad</strong> dan lugar a la nulidad del acto. El <strong>error</strong> debe ser <mark>de hecho y esencial</mark> y, en los actos bilaterales, <strong>reconocible</strong> por el otro. El <strong>dolo</strong> anula si es <mark>grave, determinante, causa un daño importante y no hubo dolo de ambas partes</mark>. La <strong>violencia</strong> es fuerza irresistible o amenazas de un mal grave e inminente.',
    goals: ['Explicar el error esencial y reconocible.', 'Enumerar los requisitos del dolo esencial y distinguirlo del incidental.', 'Distinguir fuerza irresistible y amenazas.'],
    body: `
      ${table(['Vicio', 'Afecta', 'Artículos'], [
        ['Error', 'La intención', art('265') + ' a 270'],
        ['Dolo', 'La intención', art('271') + ' a 275'],
        ['Violencia', 'La libertad', art('276') + ' a 278'],
      ])}

      <h2>El error</h2>
      <p>Es el conocimiento inexacto de la realidad: creer verdadero lo falso, o al revés. Puede ser de hecho o de derecho, espontáneo o provocado, esencial o accidental, excusable o inexcusable.</p>
      ${def('Art. 265 CCyC', 'El error de hecho esencial vicia la voluntad y causa la nulidad del acto. Si el acto es bilateral o unilateral recepticio, el error debe, además, ser reconocible por el destinatario para causar la nulidad.')}
      <p>Es <strong>reconocible</strong> cuando el destinatario pudo conocerlo según la naturaleza del acto y las circunstancias de persona, tiempo y lugar (${art('266')}). Así se protege la confianza de quien recibió la declaración sin culpa.</p>
      <h3>Cuándo es esencial (${art('267')})</h3>
      <ul>
        <li>Sobre la <strong>naturaleza del acto</strong> (creo que me prestan y me están donando).</li>
        <li>Sobre un <strong>bien o hecho</strong> distinto del que se quiso, o una calidad, extensión o suma diversa.</li>
        <li>Sobre la <strong>cualidad sustancial</strong> del bien que fue determinante (comprar una copia creyendo que es el original).</li>
        <li>Sobre los <strong>motivos personales</strong> relevantes incorporados al acto.</li>
        <li>Sobre la <strong>persona</strong>, si fue determinante.</li>
      </ul>
      ${note('El simple <strong>error de cálculo</strong> no anula el acto: solo da derecho a rectificarlo, salvo que sea determinante del consentimiento.', 'tip')}

      <h2>El dolo</h2>
      ${def('Art. 271 CCyC. Acción y omisión dolosa', 'Acción dolosa es toda aserción de lo falso o disimulación de lo verdadero, cualquier artificio, astucia o maquinación que se emplee para la celebración del acto. La omisión dolosa causa los mismos efectos que la acción dolosa, cuando el acto no se habría realizado sin la reticencia u ocultación.')}
      <p>El dolo es <strong>esencial</strong> y anula el acto si reúne cuatro requisitos (${art('272')}):</p>
      ${lab(0)}
      <ol>
        <li><strong>Grave</strong>: capaz de engañar a una persona prevenida.</li>
        <li><strong>Determinante</strong>: sin él, la víctima no habría celebrado el acto.</li>
        <li><strong>Daño importante</strong>.</li>
        <li><strong>No hubo dolo de ambas partes</strong>: quien juega sucio no puede exigir juego limpio.</li>
      </ol>
      <p>El <strong>dolo incidental</strong> no es determinante: no anula el acto, pero quien lo cometió debe reparar el daño (${art('273')}). El autor del dolo puede ser una de las partes o un tercero (${art('274')}).</p>

      <h2>La violencia</h2>
      ${def('Art. 276 CCyC. Fuerza e intimidación', 'La fuerza irresistible y las amenazas que generan el temor de sufrir un mal grave e inminente que no se puedan contrarrestar o evitar en la persona o bienes de la parte o de un tercero, causan la nulidad del acto. La relevancia de las amenazas debe ser juzgada teniendo en cuenta la situación del amenazado y las demás circunstancias del caso.')}
      ${table(['', 'Fuerza irresistible (violencia física)', 'Amenazas (violencia moral)'], [
        ['Qué es', 'Coacción material directa: la víctima es un instrumento (le llevan la mano para firmar, la encierran)', 'Inspirar temor de un mal: la víctima decide, pero sin libertad'],
        ['Cómo se juzga', 'Objetivamente', 'Según la situación del amenazado: el mal debe ser grave e inminente'],
      ])}`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿El dolo anula el acto?', buckets: ['Sí: es esencial', 'No: falta un requisito'], items: [
      { t: 'El vendedor adultera el odómetro y sin eso no habría comprado; pagué el doble', b: 0 },
      { t: 'Me mintieron sobre un detalle menor que no me hizo decidir la compra', b: 1, why: 'Dolo incidental: no anula, pero se indemniza.' },
      { t: 'Ambas partes se engañaron mutuamente en el negocio', b: 1, why: 'Hubo dolo de ambas partes.' },
      { t: 'Un tercero me engañó sobre el valor del campo y vendí a un precio vil', b: 0, why: 'El autor puede ser un tercero (art. 274).' },
      { t: 'Una exageración publicitaria evidente que nadie prevenido creería', b: 1, why: 'Falta gravedad.' },
    ] }],
    quiz: [
      { q: 'Para anular un contrato por error, el error debe ser…', o: ['de derecho y accidental', 'de hecho, esencial y reconocible por la otra parte', 'inexcusable', 'cualquier error'], a: 1, e: 'Arts. 265 y 266.' },
      { q: 'Comprar una copia creyendo que es el original es un error sobre…', o: ['la naturaleza del acto', 'la cualidad sustancial del bien', 'la persona', 'el cálculo'], a: 1, e: 'Art. 267 inc. c.' },
      { q: '¿Cuál NO es requisito del dolo esencial?', o: ['Que sea grave', 'Que sea determinante', 'Que lo cometa la otra parte', 'Que cause un daño importante'], a: 2, e: 'Puede cometerlo un tercero (art. 274).' },
      { q: 'El dolo incidental…', o: ['anula el acto', 'no anula el acto, pero obliga a reparar', 'no tiene ninguna consecuencia', 'convierte el acto en otro'], a: 1, e: 'Art. 273 y 275.' },
      { q: 'Callar un defecto que, de conocerse, habría impedido el acto es…', o: ['lícito', 'omisión dolosa', 'error de cálculo', 'violencia'], a: 1, e: 'Art. 271.' },
      { q: 'Las amenazas anulan el acto si generan el temor de un mal…', o: ['cualquiera', 'grave e inminente', 'lejano', 'solo contra la persona'], a: 1, e: 'Puede ser sobre la persona o los bienes, de la parte o de un tercero.' },
      { q: 'Si ambas partes actuaron con dolo, cualquiera puede pedir la nulidad.', o: ['Verdadero', 'Falso'], a: 1, e: 'Ninguna puede invocarlo.' },
    ],
    develop: [
      { q: 'Explicá el error como vicio de la voluntad: requisitos y supuestos de error esencial.', a: '<p>El error es un conocimiento inexacto de la realidad que vicia la intención. Para anular el acto debe ser <strong>de hecho y esencial</strong> y, si el acto es bilateral o unilateral recepticio, <strong>reconocible</strong> por el destinatario según la naturaleza del acto y las circunstancias (arts. 265 y 266). Es esencial si recae sobre la naturaleza del acto, sobre un bien o hecho distinto o una calidad, extensión o suma diversa, sobre la cualidad sustancial del bien, sobre los motivos personales incorporados al acto o sobre la persona si fue determinante (art. 267). El error de cálculo solo da derecho a rectificar.</p>' },
      { q: 'Definí el dolo y enumerá los requisitos para que anule el acto.', a: '<p>Es toda aserción de lo falso o disimulación de lo verdadero, artificio, astucia o maquinación para celebrar un acto; la omisión dolosa produce el mismo efecto si sin ella el acto no se habría celebrado (art. 271). Anula el acto si es esencial: grave, determinante de la voluntad, que cause un daño importante y que no haya dolo de ambas partes (art. 272). El dolo incidental no anula, pero obliga a reparar. Su autor puede ser una parte o un tercero.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Puntos X a XII: error, dolo y violencia (arts. 265 a 278 CCyC).'] }],
  },

  {
    id: 'objeto-causa-forma-y-prueba',
    module: 'u4',
    title: 'Objeto, causa, forma y prueba',
    keywords: 'objeto art 279 imposible prohibido moral buenas costumbres orden público dignidad humana causa art 281 fin inmediato motivos presunción de causa falsa causa causa ilícita forma art 284 libertad de formas instrumentos art 286 públicos art 289 escritura pública plena fe art 296 redargución de falsedad particulares privados firmados no firmados art 287 contabilidad art 320 obligados registros diario inventario y balances art 322 art 325 estados contables art 326 conservación diez años art 328',
    tldr: 'El <strong>objeto</strong> no puede ser imposible, prohibido, inmoral ni lesivo de la dignidad (art. 279). La <strong>causa</strong> es el fin inmediato determinante de la voluntad (art. 281). Rige la <mark>libertad de formas</mark> (art. 284). El <strong>instrumento público</strong> hace <mark>plena fe hasta que se lo declare falso</mark>; el privado es el instrumento particular firmado.',
    goals: ['Enumerar los requisitos del objeto y de la causa.', 'Explicar la libertad de formas.', 'Clasificar los instrumentos y explicar el valor probatorio del público.', 'Conocer quiénes deben llevar contabilidad y qué registros.'],
    body: `
      <h2>Objeto</h2>
      ${def('Art. 279 CCyC. Objeto', 'El objeto del acto jurídico no debe ser un hecho imposible o prohibido por la ley, contrario a la moral, a las buenas costumbres, al orden público o lesivo de los derechos ajenos o de la dignidad humana. Tampoco puede ser un bien que por un motivo especial se haya prohibido que lo sea.')}
      <p>El objeto son los <strong>hechos y bienes</strong> sobre los que recae el acto. La regla es la libertad de elegirlo, con esos límites. Pueden ser objeto los <strong>bienes futuros</strong>. El acto con objeto prohibido es nulo.</p>

      <h2>Causa</h2>
      ${def('Art. 281 CCyC. Causa', 'La causa es el fin inmediato autorizado por el ordenamiento jurídico que ha sido determinante de la voluntad. También integran la causa los motivos exteriorizados cuando sean lícitos y hayan sido incorporados al acto en forma expresa, o tácitamente si son esenciales para ambas partes.')}
      <ul>
        <li>Se <strong>presume</strong> que existe, aunque no se exprese, mientras no se pruebe lo contrario.</li>
        <li>La <strong>falta de causa</strong> o su desaparición produce la nulidad o la adecuación o extinción del contrato.</li>
        <li>La <strong>falsa causa</strong> no invalida el acto si se funda en otra causa verdadera.</li>
        <li>La <strong>causa ilícita</strong> anula el acto.</li>
      </ul>

      <h2>Forma</h2>
      ${def('Art. 284 CCyC. Libertad de formas', 'Si la ley no designa una forma determinada para la exteriorización de la voluntad, las partes pueden utilizar la que estimen conveniente. Las partes pueden convenir una forma más exigente que la impuesta por la ley.')}
      <p>La expresión escrita puede hacerse por instrumentos públicos o particulares, firmados o no, en <strong>cualquier soporte</strong> siempre que el texto sea inteligible, aunque haga falta un medio técnico para leerlo (${art('286')}).</p>
      ${lab(0)}
      ${table(['Instrumento', 'Qué es', 'Valor probatorio'], [
        ['<strong>Público</strong> (' + art('289') + ')', 'Escrituras públicas y sus copias; los que extienden escribanos o funcionarios con los requisitos legales; títulos emitidos por el Estado', '<strong>Plena fe</strong> sobre la realización del acto, la fecha, el lugar y lo que el oficial dice que pasó ante él, <strong>hasta que se lo declare falso</strong> en juicio (redargución de falsedad). Sobre las declaraciones de las partes, hasta prueba en contrario (' + art('296') + ')'],
        ['<strong>Privado</strong> (' + art('287') + ')', 'Instrumento particular <strong>firmado</strong>', 'Vale una vez reconocida la firma'],
        ['<strong>Particular no firmado</strong>', 'Impresos, registros visuales o auditivos, registros de la palabra y de información, cualquiera sea el medio', 'Lo aprecia el juez'],
      ])}

      <h2>Contabilidad y estados contables</h2>
      <p>Deben llevar contabilidad (${art('320')}) todas las <strong>personas jurídicas privadas</strong> y quienes realizan una <strong>actividad económica organizada</strong> o son titulares de una empresa o establecimiento comercial, industrial, agropecuario o de servicios. Cualquier otra persona puede llevarla voluntariamente. Quedan excluidos, salvo leyes especiales, quienes ejercen <strong>profesiones liberales</strong> (como la ingeniería), entre otros.</p>
      <ul>
        <li>Registros indispensables (${art('322')}): <strong>Diario</strong>, <strong>Inventario y Balances</strong> y los que exija la actividad o la ley.</li>
        <li>Se llevan en forma cronológica, actualizada, sin alteraciones no salvadas, en <strong>idioma y moneda nacional</strong>, y quedan en el domicilio del titular (${art('325')}).</li>
        <li>Al cierre del ejercicio se confeccionan los <strong>estados contables</strong>: como mínimo, estado de situación patrimonial y estado de resultados (${art('326')}).</li>
        <li>Se conservan <strong>10 años</strong> (${art('328')}).</li>
      </ul>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Qué clase de instrumento es?', buckets: ['Público', 'Privado', 'Particular no firmado'], items: [
      { t: 'La escritura de compra de una casa ante escribano', b: 0 },
      { t: 'Un contrato de alquiler firmado por las partes', b: 1 },
      { t: 'Un audio de WhatsApp donde alguien reconoce una deuda', b: 2 },
      { t: 'Un bono emitido por el Estado nacional', b: 0 },
      { t: 'Un ticket impreso de una compra', b: 2 },
      { t: 'Un pagaré firmado por el deudor', b: 1 },
    ] }],
    quiz: [
      { q: 'Un contrato cuyo objeto es un hecho imposible es…', o: ['válido', 'nulo', 'anulable solo por el Estado', 'válido si hay firma'], a: 1, e: 'Art. 279.' },
      { q: 'Si la ley no exige una forma determinada…', o: ['el acto debe ser escrito', 'las partes usan la que prefieran', 'debe hacerse ante escribano', 'el acto es nulo'], a: 1, e: 'Libertad de formas, art. 284.' },
      { q: 'Lo que el escribano afirma que pasó ante él en una escritura hace fe…', o: ['hasta prueba en contrario', 'hasta que se lo declare falso en juicio', 'por 10 años', 'solo entre las partes'], a: 1, e: 'Art. 296 inc. a.' },
      { q: 'Un instrumento privado es…', o: ['un instrumento particular firmado', 'cualquier escrito', 'una escritura pública', 'un registro de audio'], a: 0, e: 'Art. 287.' },
      { q: 'La causa del acto…', o: ['debe expresarse siempre', 'se presume aunque no se exprese', 'es irrelevante', 'es la forma'], a: 1, e: '' },
      { q: 'Los libros contables deben conservarse…', o: ['5 años', '10 años', '20 años', 'para siempre'], a: 1, e: 'Art. 328.' },
      { q: 'Un ingeniero que ejerce en forma liberal está obligado a llevar contabilidad por el CCyC.', o: ['Verdadero', 'Falso'], a: 1, e: 'Las profesiones liberales están excluidas, salvo leyes especiales.' },
      { q: 'Son registros contables indispensables…', o: ['Diario e Inventario y Balances', 'solo el Diario', 'Caja y Bancos', 'Mayor y Subdiario'], a: 0, e: 'Art. 322.' },
    ],
    develop: [
      { q: 'Explicá qué son los instrumentos públicos, enumeralos y explicá su valor probatorio.', a: '<p>Son los otorgados con las formalidades legales ante un oficial público facultado para autorizarlos. Art. 289: escrituras públicas y sus copias, los instrumentos que extienden escribanos o funcionarios públicos con los requisitos legales y los títulos emitidos por el Estado. Art. 296: hacen plena fe de que el acto se realizó, de la fecha, el lugar y los hechos que el oficial enuncia como cumplidos por él o ante él, hasta que se los declare falsos en juicio civil o penal; y del contenido de las declaraciones de las partes, hasta prueba en contrario.</p>' },
      { q: '¿Quiénes deben llevar contabilidad según el CCyC y qué registros?', a: '<p>Art. 320: las personas jurídicas privadas y quienes realizan una actividad económica organizada o son titulares de una empresa o establecimiento comercial, industrial, agropecuario o de servicios; cualquier otra persona puede hacerlo voluntariamente. Se excluye a quienes ejercen profesiones liberales, salvo leyes especiales. Registros indispensables: Diario e Inventario y Balances, más los que exijan la actividad o la ley (art. 322). Se llevan en forma cronológica, en idioma y moneda nacional, y se conservan 10 años. Al cierre del ejercicio se confeccionan los estados contables.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Puntos XIII a XVI: objeto, causa, forma, instrumentos y contabilidad (arts. 279 a 328 CCyC).'] }],
  },

  {
    id: 'lesion-simulacion-fraude-y-modalidades',
    module: 'u4',
    title: 'Lesión, simulación, fraude y modalidades',
    keywords: 'vicios de los actos jurídicos lesión art 332 necesidad debilidad psíquica inexperiencia ventaja desproporcionada reajuste simulación art 333 absoluta relativa lícita ilícita art 334 fraude a los acreedores art 338 inoponibilidad art 339 requisitos insolvencia modalidades condición art 343 suspensiva resolutoria hecho futuro incierto plazo art 350 cargo art 354',
    tldr: 'Los <strong>vicios del acto</strong> son la <mark>lesión</mark> (explotar la necesidad o inexperiencia ajena para obtener una ventaja desproporcionada), la <mark>simulación</mark> (aparentar un acto que no es real) y el <mark>fraude</mark> (perjudicar a los acreedores). Las <strong>modalidades</strong> son la condición (hecho futuro e <em>incierto</em>), el plazo (hecho futuro y <em>cierto</em>) y el cargo (una obligación accesoria).',
    goals: ['Explicar los elementos y efectos de la lesión.', 'Distinguir simulación absoluta y relativa, lícita e ilícita.', 'Enumerar los requisitos de la acción de fraude.', 'Diferenciar condición, plazo y cargo.'],
    body: `
      <h2>Los vicios de los actos jurídicos</h2>
      <p>A diferencia del error, el dolo y la violencia, que afectan la voluntad, estos vicios afectan la <strong>buena fe</strong> o el equilibrio del acto.</p>
      ${lab(0)}
      <h3>Lesión (${art('332')})</h3>
      <p>Una parte, <strong>explotando la necesidad, debilidad psíquica o inexperiencia</strong> de la otra, obtiene una <strong>ventaja patrimonial evidentemente desproporcionada</strong> y sin justificación.</p>
      <ul>
        <li>Dos elementos subjetivos (la inferioridad de la víctima y su explotación) y uno objetivo (la desproporción).</li>
        <li>Si la desproporción es <strong>notable</strong>, se presume la explotación.</li>
        <li>Se calcula al tiempo del acto y debe subsistir al demandar.</li>
        <li>La víctima puede pedir la <strong>nulidad o un reajuste</strong> equitativo; si el demandado ofrece el reajuste, la acción de nulidad se transforma en reajuste. Solo pueden demandar el lesionado o sus herederos.</li>
      </ul>
      <h3>Simulación (${art('333')} y ${art('334')})</h3>
      <p>Las partes, de común acuerdo y para engañar, declaran algo distinto de lo que realmente quieren. Elementos: contradicción entre voluntad real y declarada, <strong>acuerdo</strong> entre las partes y ánimo de engañar.</p>
      ${table(['Clase', 'Qué es', 'Ejemplo'], [
        ['<strong>Absoluta</strong>', 'El acto aparente no oculta nada: es pura apariencia', 'Vender ficticiamente la casa para que no la embarguen'],
        ['<strong>Relativa</strong>', 'El acto aparente oculta otro real', 'Una donación disfrazada de compraventa'],
        ['<strong>Lícita</strong>', 'No perjudica a nadie ni viola la ley', ''],
        ['<strong>Ilícita</strong>', 'Perjudica a terceros o viola la ley: el acto aparente es <strong>nulo</strong>; el oculto vale si cumple sus requisitos y no es ilícito', ''],
      ])}
      <h3>Fraude a los acreedores (${art('338')} y ${art('339')})</h3>
      <p>Todo acreedor puede pedir que se declaren <strong>inoponibles</strong> (sin efecto frente a él, aunque válidos entre las partes) los actos de su deudor en fraude de sus derechos. Requisitos:</p>
      <ol>
        <li>Que el crédito sea de <strong>causa anterior</strong> al acto, salvo que el deudor haya querido defraudar a futuros acreedores.</li>
        <li>Que el acto haya <strong>causado o agravado la insolvencia</strong> del deudor.</li>
        <li>Si el acto es a título oneroso, que quien contrató con el deudor <strong>conociera o debiera conocer</strong> esa insolvencia.</li>
      </ol>
      ${note('No confundir con el <strong>fraude a la ley</strong> del art. 12 (usar una norma para eludir otra imperativa). La sanción del fraude a los acreedores es la <strong>inoponibilidad</strong>, no la nulidad.', 'exam')}

      <h2>Modalidades de los actos jurídicos</h2>
      ${table(['Modalidad', 'Qué es', 'Clases'], [
        ['<strong>Condición</strong> (' + art('343') + ')', 'Cláusula que subordina la eficacia o la resolución del acto a un hecho <strong>futuro e incierto</strong>', '<strong>Suspensiva</strong>: los efectos empiezan si ocurre el hecho. <strong>Resolutoria</strong>: los efectos se extinguen si ocurre'],
        ['<strong>Plazo</strong> (' + art('350') + ')', 'La exigibilidad o la extinción del acto quedan diferidas a un hecho <strong>futuro y cierto</strong>', 'Suspensivo o resolutorio'],
        ['<strong>Cargo</strong> (' + art('354') + ')', 'Obligación <strong>accesoria</strong> impuesta al adquirente de un derecho, sin ser contraprestación', 'Simple. No impide ni resuelve los efectos del acto, salvo que se pacte como condición'],
      ])}
      ${note('Ejemplos: “te regalo el auto si te recibís” es condición suspensiva (quizás nunca se reciba); “te pago el 31 de marzo” es plazo; “te dono el terreno con el cargo de construir una escuela” es cargo.', 'tip')}`,
    labs: [{ type: 'cuadro', title: 'Completá el cuadro de los vicios de los actos', intro: 'Elegí qué caracteriza a cada vicio y qué consecuencia tiene.', head: ['Vicio', 'Qué lo caracteriza', 'Consecuencia'], rows: [
      ['Lesión', '?Explotar la necesidad o inexperiencia ajena con una ventaja desproporcionada', '?Nulidad o reajuste equitativo'],
      ['Simulación ilícita', '?Acuerdo de las partes para aparentar un acto que no es real', '?Nulidad del acto aparente'],
      ['Fraude a los acreedores', '?Un acto del deudor que causa o agrava su insolvencia', '?Inoponibilidad frente al acreedor'],
    ] }],
    quiz: [
      { q: 'En la lesión, si la desproporción entre prestaciones es notable…', o: ['el acto es nulo de pleno derecho', 'se presume la explotación', 'no hay acción', 'decide el escribano'], a: 1, e: 'Art. 332.' },
      { q: 'Si el demandado por lesión ofrece reajustar el contrato…', o: ['igual se anula', 'la acción de nulidad se transforma en reajuste', 'se archiva el juicio', 'paga una multa'], a: 1, e: '' },
      { q: 'Una donación disfrazada de compraventa es una simulación…', o: ['absoluta', 'relativa', 'de la ley', 'imposible'], a: 1, e: 'El acto aparente oculta otro real.' },
      { q: 'La sanción del fraude a los acreedores es…', o: ['la nulidad absoluta', 'la inoponibilidad frente al acreedor', 'una multa', 'la prisión'], a: 1, e: 'Art. 338.' },
      { q: 'Para la acción de fraude, en principio el crédito debe ser…', o: ['posterior al acto', 'de causa anterior al acto', 'en dólares', 'mayor a un monto'], a: 1, e: 'Art. 339 inc. a.' },
      { q: '“Te pago el 31 de marzo” es una…', o: ['condición', 'plazo', 'cargo', 'simulación'], a: 1, e: 'Hecho futuro y cierto.' },
      { q: 'La condición se diferencia del plazo en que el hecho es…', o: ['pasado', 'incierto', 'cierto', 'imposible'], a: 1, e: '' },
      { q: 'El incumplimiento del cargo, en principio, deja sin efecto la donación.', o: ['Verdadero', 'Falso'], a: 1, e: 'No impide ni resuelve los efectos, salvo que se pacte como condición (art. 354).' },
    ],
    develop: [
      { q: 'Explicá la lesión: concepto, elementos y efectos.', a: '<p>Art. 332: hay lesión cuando una parte, explotando la necesidad, debilidad psíquica o inexperiencia de la otra, obtiene una ventaja patrimonial evidentemente desproporcionada y sin justificación. Elementos: la inferioridad de la víctima y su explotación (subjetivos) y la desproporción (objetivo). Si la desproporción es notable, la explotación se presume. Se calcula al tiempo del acto y debe subsistir al demandar. El lesionado o sus herederos pueden pedir la nulidad o un reajuste; si el demandado ofrece reajustar, la nulidad se transforma en reajuste.</p>' },
      { q: 'Diferenciá condición, plazo y cargo, con un ejemplo de cada uno.', a: '<p>La <strong>condición</strong> subordina la eficacia (suspensiva) o la resolución (resolutoria) del acto a un hecho futuro e incierto: “te regalo el auto si te recibís”. El <strong>plazo</strong> difiere la exigibilidad o la extinción a un hecho futuro y cierto: “te pago el 31 de marzo”. El <strong>cargo</strong> es una obligación accesoria impuesta al adquirente de un derecho, que no impide ni resuelve los efectos salvo pacto: “te dono el terreno con el cargo de construir una escuela”.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Puntos XVII y XVIII: lesión, simulación, fraude y modalidades (arts. 332 a 357 CCyC).'] }],
  },
];
