/* Unidad 10: Derecho Procesal. Presentación de la cátedra. */
import { note, def, table, art, flow, lab } from '../redaccion.js';

const FUENTE = { title: 'Unidad 10: Derecho Procesal', ref: 'Presentación de la cátedra de Legislación UTN-FRT' };
const CPCCT = 'CPCCT';

export default [
  {
    id: 'accion-jurisdiccion-y-competencia',
    module: 'u10p',
    title: 'Acción, jurisdicción, competencia y organización judicial',
    keywords: 'derecho procesal público normas de forma provincias acción jurisdicción conocer decidir hacer cumplir competencia territorial objetiva funcional justicia federal art 116 juzgados federales Tucumán cámara federal Corte Suprema poder judicial de Tucumán fueros centros judiciales Capital Este Monteros Concepción proceso demanda contestación pruebas alegatos sentencia recursos mediación ley 7844',
    tldr: 'El Derecho Procesal es <strong>público</strong>, de normas de <strong>forma</strong> y <strong>provincial</strong>. La <strong>acción</strong> es el derecho a pedir protección judicial; la <strong>jurisdicción</strong>, el poder del juez de <mark>conocer, decidir y hacer cumplir</mark>; la <strong>competencia</strong>, la <mark>medida</mark> de ese poder. Conviven la justicia federal y la provincial; en Tucumán la <strong>mediación</strong> es obligatoria antes del juicio (Ley 7.844).',
    goals: ['Definir Derecho Procesal, acción, jurisdicción y competencia.', 'Clasificar la competencia.', 'Describir la organización judicial federal y de Tucumán.', 'Conocer la estructura de un proceso y la mediación.'],
    body: `
      ${def('Derecho Procesal', 'La rama del derecho público que estudia el procedimiento que debe cumplirse cuando se somete a un órgano judicial o arbitral la solución de un conflicto, o cuando se necesita su intervención para dar eficacia a una situación jurídica.')}
      <p>Son normas de <strong>forma</strong>: las dicta y aplica cada <strong>provincia</strong>.</p>

      <h2>Acción, jurisdicción y competencia</h2>
      ${table(['Concepto', 'Qué es'], [
        ['<strong>Acción</strong>', 'El derecho de los habitantes a pedir al Poder Judicial la protección de los derechos que consideran vulnerados'],
        ['<strong>Jurisdicción</strong>', 'El poder del juez, de oficio o a pedido de parte, para administrar justicia: <strong>conocer</strong> (intervenir), <strong>decidir</strong> (dictar sentencia) y <strong>hacer cumplir</strong> (ejecutar, incluso con la fuerza pública)'],
        ['<strong>Competencia</strong>', 'La aptitud del juez para ejercer su jurisdicción en cierta clase de asuntos o etapa del proceso: <strong>el límite o la medida de la jurisdicción</strong>'],
      ])}
      ${lab(0)}
      <p>La competencia se clasifica por criterio <strong>territorial</strong> (dónde), <strong>objetivo</strong> (la materia del asunto) y <strong>funcional</strong> (la instancia en la que interviene el juez).</p>

      <h2>La organización judicial</h2>
      <p>Conviven un Poder Judicial <strong>federal</strong>, con competencia en todo el país, y uno en cada <strong>provincia</strong>.</p>
      <h3>Justicia federal</h3>
      <p>Interviene cuando la Nación es parte, en causas entre provincias o entre vecinos de distintas provincias, de jurisdicción marítima, de embajadores o cónsules (${art('116', 'CN')}) o por leyes especiales (estupefacientes, contrabando, trata). En Tucumán hay <strong>tres juzgados federales</strong> de primera instancia; se apela ante la <strong>Cámara Federal de Tucumán</strong> (que abarca también Catamarca y Santiago del Estero) y, excepcionalmente, ante la Corte Suprema.</p>
      <h3>Poder Judicial de Tucumán</h3>
      <p>Lo encabeza la <strong>Corte Suprema de Justicia de la Provincia</strong>, con juzgados de primera instancia y cámaras de apelaciones. Se divide en <strong>fueros</strong> por materia: Civil y Comercial Común, Documentos y Locaciones, Familia y Sucesiones, Cobros y Apremios, del Trabajo, Contencioso Administrativo y Penal. Territorialmente, en cuatro <strong>centros judiciales</strong>: Capital, Este (Banda del Río Salí), Monteros y Concepción.</p>

      <h2>El proceso y los medios alternativos</h2>
      ${flow('Demanda', 'Contestación', 'Pruebas', 'Alegatos', 'Sentencia', 'Recursos')}
      <p>Los <strong>medios alternativos</strong> (arbitraje, conciliación, mediación) buscan evitar el costo y la demora de los juicios.</p>
      ${note('En Tucumán la <strong>mediación es obligatoria y prejudicial</strong> (Ley 7.844): las partes, con abogados, dialogan asistidas por un mediador. Si hay acuerdo, equivale a una sentencia; si no, queda habilitado el juicio.', 'exam')}`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Acción, jurisdicción o competencia?', buckets: ['Acción', 'Jurisdicción', 'Competencia'], items: [
      { t: 'Un vecino demanda a la empresa que le dañó la casa', b: 0 },
      { t: 'El juez ordena embargar bienes para cumplir su sentencia', b: 1, why: 'Hacer cumplir es parte de la jurisdicción.' },
      { t: 'Un juez laboral no puede resolver un divorcio', b: 2, why: 'Criterio objetivo: la materia.' },
      { t: 'Un juez de Concepción no interviene en un conflicto ocurrido en la Capital', b: 2, why: 'Criterio territorial.' },
      { t: 'El juez dicta sentencia sobre el fondo del asunto', b: 1 },
    ] }],
    quiz: [
      { q: 'La competencia es…', o: ['el poder de juzgar', 'la medida o el límite de la jurisdicción', 'el derecho a demandar', 'la sentencia'], a: 1, e: 'La jurisdicción es el poder.' },
      { q: 'Las facultades de la jurisdicción son…', o: ['demandar, probar y alegar', 'conocer, decidir y hacer cumplir', 'legislar y ejecutar', 'mediar y arbitrar'], a: 1, e: '' },
      { q: 'Las normas procesales las dicta…', o: ['el Congreso', 'cada provincia', 'la Corte Suprema', 'el Poder Ejecutivo'], a: 1, e: 'Son de forma.' },
      { q: 'Un juicio en que la Nación es parte corresponde a la justicia…', o: ['provincial', 'federal', 'municipal', 'arbitral'], a: 1, e: 'Art. 116 CN.' },
      { q: 'La Cámara Federal de Tucumán abarca también…', o: ['Salta y Jujuy', 'Catamarca y Santiago del Estero', 'solo Tucumán', 'todo el NOA'], a: 1, e: '' },
      { q: 'En Tucumán, la mediación es…', o: ['optativa', 'obligatoria y prejudicial', 'solo penal', 'posterior a la sentencia'], a: 1, e: 'Ley 7.844.' },
      { q: 'El orden básico del proceso es…', o: ['sentencia, pruebas, demanda', 'demanda y contestación, pruebas, alegatos y sentencia', 'alegatos, demanda, sentencia', 'pruebas, demanda, recursos'], a: 1, e: '' },
    ],
    develop: [
      { q: 'Definí acción, jurisdicción y competencia y clasificá la competencia.', a: '<p><strong>Acción</strong>: el derecho de los habitantes a pedir al Poder Judicial la protección de sus derechos. <strong>Jurisdicción</strong>: el poder del juez para administrar justicia, que incluye conocer, decidir y hacer cumplir lo decidido. <strong>Competencia</strong>: la aptitud del juez para ejercer la jurisdicción en cierta clase de asuntos o etapa; es la medida de la jurisdicción. Se clasifica por criterio territorial, objetivo (materia) y funcional (instancia).</p>' },
      { q: 'Describí la organización del Poder Judicial en Tucumán, federal y provincial.', a: '<p><strong>Federal</strong>: tres juzgados federales de primera instancia, apelables ante la Cámara Federal de Tucumán (que abarca Catamarca y Santiago del Estero) y excepcionalmente ante la Corte Suprema; interviene en las causas del art. 116 CN y de leyes especiales. <strong>Provincial</strong>: la Corte Suprema de Justicia de Tucumán, cámaras y juzgados de primera instancia, organizados en fueros (Civil y Comercial Común, Documentos y Locaciones, Familia y Sucesiones, Cobros y Apremios, Trabajo, Contencioso Administrativo y Penal) y en cuatro centros judiciales: Capital, Este, Monteros y Concepción.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Concepto, acción, jurisdicción, competencia, organización judicial, proceso y mediación.'] }],
  },

  {
    id: 'el-ingeniero-perito-y-arbitro',
    module: 'u10p',
    title: 'El ingeniero en juicio: perito y árbitro',
    keywords: 'prueba pericial ley 9531 CPCCT art 382 conocimientos especiales perito auxiliar del juez listas Corte puntos de pericia art 383 sorteo art 386 aceptación 1 día art 388 incomparecencia art 389 anticipo de honorarios tercer día art 390 gastos art 391 consultor técnico de parte art 392 dictamen art 394 audiencia art 395 eficacia probatoria sana crítica art 397 arbitraje art 1649 de derecho de equidad amigables componedores art 1652 cláusula compromisoria número impar tres árbitros art 1659 laudo',
    tldr: 'El ingeniero actúa en juicio como <strong>perito</strong> o como <strong>árbitro</strong>. El perito es un <mark>auxiliar del juez</mark>, se designa por <strong>sorteo</strong> de las listas de la Corte y su dictamen <strong>no obliga al juez</strong>, que puede apartarse fundadamente. En el <strong>arbitraje</strong> las partes someten su conflicto a árbitros (en número impar, tres si nada se dijo) que dictan un <strong>laudo</strong>.',
    goals: ['Describir el trámite de la prueba pericial en el CPCCT.', 'Explicar qué pasa si el perito no cumple.', 'Distinguir perito, consultor técnico de parte y perito arbitrador.', 'Explicar el contrato de arbitraje y sus clases.'],
    body: `
      <h2>La prueba pericial (${art('382', CPCCT)} a 399, Ley 9.531)</h2>
      <p>Procede cuando para apreciar los hechos hacen falta <strong>conocimientos especiales</strong> de una ciencia, arte, técnica, industria o actividad. Para ser perito hace falta título y estar inscripto en las listas de la Corte Suprema de Justicia. El perito es un <strong>auxiliar del juez</strong>.</p>
      ${lab(0)}
      ${table(['Etapa', 'Regla'], [
        ['Ofrecimiento (art. 383)', 'La parte indica la especialidad del perito y los <strong>puntos de pericia</strong>; la otra puede adherir y proponer los suyos'],
        ['Nombramiento (art. 386)', 'Por <strong>sorteo</strong> de las listas de la Corte'],
        ['Aceptación (art. 388)', 'Dentro de <strong>1 día</strong> de notificado, bajo juramento; recibe los antecedentes'],
        ['Anticipo de honorarios (art. 390)', 'El oferente paga o deposita, dentro del <strong>tercer día</strong> de la aceptación, hasta media consulta escrita de abogado. Si no lo hace, la prueba se tiene por desistida'],
        ['Anticipo de gastos (art. 391)', 'El perito presenta un presupuesto; el oferente deposita en <strong>3 días</strong> o se tiene por desistida la prueba'],
        ['Práctica (art. 393)', 'El perito avisa fecha y hora del examen; las partes pueden asistir y observar'],
        ['Dictamen (art. 394)', 'En el plazo fijado: principios científicos o técnicos, operaciones y conclusiones sobre cada punto. Se corre traslado a las partes'],
        ['Audiencia (art. 395)', 'El perito debe comparecer a responder aclaraciones e impugnaciones'],
      ])}
      ${note('Sanciones al perito: si <strong>no acepta</strong>, se sortea otro, se lo elimina de la lista, responde por daños y puede recibir una multa (art. 389). Si <strong>no presenta</strong> el dictamen a tiempo o <strong>no va a la audiencia</strong>, pierde el derecho a honorarios y devuelve lo cobrado (arts. 394 y 395).', 'exam')}
      <ul>
        <li><strong>Consultor técnico de parte</strong> (art. 392): asesor técnico de un litigante; puede asistir a las diligencias. Sus honorarios los paga solo quien lo designó.</li>
        <li><strong>Eficacia probatoria</strong> (art. 397): el juez valora el dictamen según la competencia del perito, sus fundamentos, la sana crítica y las observaciones de las partes, y <strong>puede apartarse</strong> de sus conclusiones explicando por qué.</li>
        <li>Si las partes dieron a los peritos el carácter de <strong>arbitradores</strong>, el juez no puede apartarse del dictamen.</li>
      </ul>

      <h2>El arbitraje</h2>
      ${def('Art. 1649 CCyC. Contrato de arbitraje', 'Hay contrato de arbitraje cuando las partes deciden someter a la decisión de uno o más árbitros todas o algunas de las controversias que hayan surgido o puedan surgir entre ellas respecto de una determinada relación jurídica, contractual o no contractual, de derecho privado en la que no se encuentre comprometido el orden público.')}
      ${table(['', 'Regla'], [
        ['Clases', 'De <strong>derecho</strong> (aplican la ley) o de <strong>equidad</strong> (amigables componedores: según su leal saber y entender). Si nada se dice, es de derecho (' + art('1652') + ')'],
        ['Forma', 'Escrita: una <strong>cláusula compromisoria</strong> en el contrato para conflictos futuros, o un contrato aparte cuando el conflicto ya surgió'],
        ['Árbitros', 'Número <strong>impar</strong>; si nada se pactó, <strong>tres</strong>: cada parte nombra uno y ellos eligen al tercero (' + art('1659') + '). Cualquier persona plenamente capaz (' + art('1660') + ')'],
        ['Laudo', 'Obliga a las partes y excluye a los tribunales. Puede revisarse judicialmente por nulidad; no se puede renunciar a impugnar un laudo contrario al ordenamiento'],
      ])}`,
    labs: [{ type: 'order', kind: 'Ordenar', title: 'Ordená el trámite de la prueba pericial', items: ['La parte ofrece la pericia y los puntos', 'Sorteo del perito de las listas de la Corte', 'Aceptación del cargo dentro de 1 día', 'Anticipo de honorarios dentro del tercer día', 'Examen o reconocimiento con aviso a las partes', 'Presentación del dictamen y traslado a las partes', 'Audiencia para responder impugnaciones', 'El juez valora el dictamen en la sentencia'] }],
    quiz: [
      { q: 'El perito se designa…', o: ['por la parte que ofrece la prueba', 'por sorteo de las listas de la Corte', 'por el colegio profesional', 'por acuerdo de los abogados'], a: 1, e: 'Art. 386 CPCCT.' },
      { q: 'Si el oferente no paga el anticipo de honorarios…', o: ['el perito trabaja igual', 'se tiene por desistida la prueba', 'se suspende el juicio', 'paga el doble'], a: 1, e: 'Art. 390.' },
      { q: 'El perito que no presenta el dictamen a tiempo…', o: ['cobra la mitad', 'pierde el derecho a honorarios', 'recibe una prórroga automática', 'no tiene sanción'], a: 1, e: 'Art. 394.' },
      { q: 'El juez puede apartarse del dictamen pericial…', o: ['nunca', 'expresando los fundamentos de su convicción', 'solo si lo pide el perito', 'solo en penal'], a: 1, e: 'Art. 397. Salvo peritos arbitradores.' },
      { q: 'Los honorarios del consultor técnico de parte los paga…', o: ['el perdedor', 'la parte que lo designó', 'el Estado', 'ambas partes'], a: 1, e: 'Art. 392.' },
      { q: 'Si el convenio arbitral no dice nada, el arbitraje es…', o: ['de equidad', 'de derecho', 'nulo', 'judicial'], a: 1, e: 'Art. 1652 CCyC.' },
      { q: 'Si no se estipuló el número de árbitros, son…', o: ['uno', 'dos', 'tres', 'cinco'], a: 2, e: 'Art. 1659.' },
      { q: 'Se puede renunciar a impugnar judicialmente un laudo contrario al ordenamiento jurídico.', o: ['Verdadero', 'Falso'], a: 1, e: '' },
    ],
    develop: [
      { q: 'Describí el trámite de la prueba pericial en el CPCCT y las obligaciones del perito.', a: '<p>Procede cuando se requieren conocimientos especiales (art. 382). La parte la ofrece indicando especialidad y puntos de pericia; la otra puede adherir (art. 383). El perito se sortea de las listas de la Corte (art. 386) y acepta el cargo en 1 día bajo juramento (art. 388). El oferente adelanta honorarios dentro del tercer día y, si se piden, gastos en 3 días, bajo pena de desistimiento (arts. 390 y 391). El perito avisa la fecha del examen, presenta el dictamen fundado en el plazo fijado y comparece a la audiencia a responder impugnaciones (arts. 393 a 395). Si no acepta, se lo elimina de la lista y responde por daños; si no presenta el dictamen o no va a la audiencia, pierde los honorarios. El juez valora el dictamen con la sana crítica y puede apartarse fundadamente (art. 397).</p>' },
      { q: 'Explicá el contrato de arbitraje: concepto, clases, árbitros y laudo.', a: '<p>Las partes someten a uno o más árbitros controversias de derecho privado sin orden público comprometido (art. 1649). Puede ser de derecho o de equidad (amigables componedores); si nada se dice, es de derecho (art. 1652). Es formal: por escrito, como cláusula compromisoria o contrato independiente. Los árbitros son en número impar, tres si nada se pactó (cada parte elige uno y estos al tercero), y pueden ser cualquier persona plenamente capaz. El laudo obliga a las partes y excluye a los jueces, pero puede revisarse judicialmente por nulidad.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Actuación del ingeniero en juicio: prueba pericial (arts. 382 a 399 CPCCT, Ley 9.531) y arbitraje (arts. 1649 a 1665 CCyC).'] }],
  },
];
