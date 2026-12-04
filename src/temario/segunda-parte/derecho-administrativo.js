/* Unidad 10: Derecho Administrativo. Apunte de Sergio F. Soria (sobre el Manual de Carlos F. Balbín). */
import { note, def, table, art, flow, lab } from '../redaccion.js';

const FUENTE = { title: 'Unidad 10: Derecho Administrativo', ref: 'Sergio F. Soria, cátedra de Legislación UTN-FRT (sobre el manual de C. F. Balbín)' };

export default [
  {
    id: 'concepto-y-fuentes-del-derecho-administrativo',
    module: 'u10',
    title: 'Concepto y fuentes del Derecho Administrativo',
    keywords: 'génesis limitación del poder estatal división de poderes modelo anglosajón continental francés tribunales administrativos doble derecho presunción de legitimidad ejecutoriedad funciones legislativa ejecutiva judicial función administrativa privilegios restricciones Marienhoff Gordillo Bielsa fuentes principios constitución tratados ley reglamento potestad reglamentaria art 99 inc 2 jefe de gabinete art 100 ministros resoluciones entes autárquicos jurisprudencia doctrina costumbre',
    tldr: 'El Derecho Administrativo nació como <mark>límite al poder del Estado</mark> en resguardo de los derechos de las personas. Es la rama del derecho público que estudia la <strong>función administrativa</strong>: combina <strong>privilegios</strong> del Estado (sus actos se presumen legítimos y son ejecutorios) con <strong>restricciones</strong> (licitar, presupuestar). Su fuente principal es la <strong>Constitución</strong>; la ley fija lo sustancial y el <strong>reglamento</strong>, los detalles.',
    goals: ['Explicar la génesis del Derecho Administrativo y los dos modelos de división de poderes.', 'Definir el Derecho Administrativo y la función administrativa.', 'Enumerar sus fuentes y distinguir ley y reglamento.'],
    body: `
      <h2>Cómo nació</h2>
      <p>En el Estado absoluto casi no había límites al poder. Tras las revoluciones liberales, el Derecho empezó a sistematizar los privilegios del Estado y, sobre todo, sus <strong>límites</strong>: ese nuevo derecho es el Administrativo, un equilibrio entre el poder estatal que persigue el interés de todos y los derechos de cada persona.</p>
      ${table(['Modelo', 'Cómo entiende la división de poderes'], [
        ['<strong>Anglosajón</strong>', 'Los jueces pueden controlar al gobierno y sus decisiones'],
        ['<strong>Continental (francés)</strong>', 'Los jueces no pueden revisar al Ejecutivo: se crean <strong>tribunales administrativos</strong> dentro del propio Ejecutivo'],
      ])}
      <p>De allí el <strong>doble derecho</strong>: uno privado y otro público, exorbitante. El Ejecutivo puede declarar el derecho y ejecutarlo sin intervención judicial: sus decisiones se <strong>presumen legítimas</strong> y son <strong>ejecutorias</strong>.</p>

      <h2>Las funciones del Estado</h2>
      ${flow('Legislativo: legislar', 'Ejecutivo: ejecutar', 'Judicial: juzgar')}
      <p>En la práctica, cada poder ejerce además funciones de los otros: el Ejecutivo dicta reglamentos y DNU (materialmente legislativos) y tiene tribunales administrativos (materialmente judiciales, siempre revisables por un juez); el Congreso y los tribunales contratan y administran su personal. A cada función le corresponde un derecho: <strong>administrativo</strong>, parlamentario y judicial.</p>
      ${def('Derecho Administrativo', 'La rama del derecho público que estudia el ejercicio de la función administrativa y la protección judicial existente contra ésta.', 'Agustín Gordillo')}
      ${def('Derecho Administrativo', 'El conjunto de normas y de principios del Derecho Público interno que tiene por objeto la organización y el funcionamiento de la administración pública, así como la regulación de las relaciones interorgánicas, interadministrativas y las de las entidades administrativas con los administrados.', 'Miguel S. Marienhoff')}
      ${table(['Privilegios del Estado', 'Restricciones al Estado'], [
        ['Régimen del dominio público', 'El trámite de las contrataciones'],
        ['Poder regulatorio sobre el dominio privado', 'El procedimiento para dictar actos y reglamentos'],
        ['Caracteres del acto administrativo (legitimidad, ejecutoriedad)', 'Las previsiones presupuestarias'],
        ['Prerrogativas contractuales y ventajas procesales', 'Técnicas de control'],
      ])}
      ${note('Para el apunte, el Derecho Administrativo resuelve hoy <strong>conflictos entre derechos</strong> con intervención del Ejecutivo, más que entre derechos individuales y privilegios estatales: es “el Derecho Constitucional concretizado”.', 'tip')}

      <h2>Las fuentes</h2>
      ${lab(0)}
      ${table(['Fuente', 'Qué aporta'], [
        ['<strong>Principios generales</strong>', 'Reglas generales y abiertas, que no dicen de antemano a qué supuesto se aplican'],
        ['<strong>Constitución</strong>', 'La principal fuente: división de poderes, legalidad, reserva de ley, organización del Estado'],
        ['<strong>Tratados</strong>', 'Con jerarquía constitucional, sin ella y de integración'],
        ['<strong>Ley</strong>', 'Regla general, abstracta y obligatoria. Las cuestiones <strong>sustanciales</strong> deben regularse por ley'],
        ['<strong>Reglamento</strong>', 'Acto general del Ejecutivo que desarrolla los <strong>detalles</strong> de la ley (' + art('99 inc. 2', 'CN') + '). El Jefe de Gabinete dicta los de sus facultades (' + art('100', 'CN') + ') y los ministros los de organización de su cartera'],
        ['<strong>Normas inferiores</strong>', 'Decisiones, resoluciones y comunicaciones de órganos y entes autárquicos'],
        ['<strong>Jurisprudencia, doctrina y costumbre</strong>', 'Los precedentes judiciales, la opinión de los autores y los usos'],
      ])}`,
    labs: [{ type: 'order', kind: 'Ordenar', title: 'Ordená las fuentes de mayor a menor jerarquía', items: ['Constitución Nacional', 'Tratados internacionales', 'Leyes del Congreso', 'Reglamentos del Poder Ejecutivo', 'Resoluciones de ministerios y entes'], explain: '<p>La ley fija el núcleo sustancial; el reglamento, los detalles, sin alterar su espíritu.</p>' }],
    quiz: [
      { q: 'Históricamente, el Derecho Administrativo nació como…', o: ['un privilegio del Rey', 'un límite al poder del Estado', 'una rama del derecho privado', 'derecho internacional'], a: 1, e: 'En resguardo de los derechos de las personas.' },
      { q: 'En el modelo francés, los actos del Ejecutivo los juzgaban…', o: ['los jueces ordinarios', 'tribunales administrativos dentro del Ejecutivo', 'el Congreso', 'nadie'], a: 1, e: '' },
      { q: 'Que los actos del Estado se presuman legítimos y sean ejecutorios es un…', o: ['límite', 'privilegio', 'derecho del administrado', 'contrato'], a: 1, e: '' },
      { q: 'Para Gordillo, el Derecho Administrativo estudia…', o: ['las leyes del Congreso', 'el ejercicio de la función administrativa y la protección judicial contra ella', 'los contratos privados', 'el proceso penal'], a: 1, e: '' },
      { q: 'Las cuestiones sustanciales deben regularse por…', o: ['reglamento', 'ley', 'resolución', 'costumbre'], a: 1, e: 'El reglamento desarrolla los detalles.' },
      { q: 'La principal fuente del Derecho Administrativo es…', o: ['la costumbre', 'la Constitución', 'la doctrina', 'el reglamento'], a: 1, e: '' },
      { q: 'El Poder Ejecutivo ejerce solo funciones ejecutivas.', o: ['Verdadero', 'Falso'], a: 1, e: 'También materialmente legislativas (reglamentos) y judiciales (tribunales administrativos).' },
    ],
    develop: [
      { q: 'Explicá la génesis del Derecho Administrativo y los modelos de división de poderes.', a: '<p>Nació tras las revoluciones liberales como un límite al poder absoluto del Estado, buscando el equilibrio entre el interés general y los derechos individuales. El <strong>modelo anglosajón</strong> entendió que la división de poderes no impide que los jueces controlen al gobierno; el <strong>continental (francés)</strong> sostuvo que el Judicial no podía revisar al Ejecutivo y creó tribunales administrativos dentro de este. De allí el doble derecho (privado y público exorbitante), en el que el Estado puede declarar y ejecutar el derecho por sí: sus actos se presumen legítimos y son ejecutorios.</p>' },
      { q: 'Enumerá las fuentes del Derecho Administrativo y diferenciá ley y reglamento.', a: '<p>Principios generales, Constitución (la principal), tratados, ley, reglamento, normas inferiores (resoluciones, decisiones), jurisprudencia, doctrina y costumbre. La <strong>ley</strong> es una regla general, abstracta y obligatoria que regula lo sustancial. El <strong>reglamento</strong> es un acto general del Ejecutivo que desarrolla los detalles de la ley sin alterar su espíritu (art. 99 inc. 2 CN); también dictan reglamentos el Jefe de Gabinete (art. 100) y los ministros para la organización de su cartera.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['El concepto de Derecho Administrativo y sus fuentes.'] }],
  },

  {
    id: 'contratos-administrativos',
    module: 'u10',
    title: 'Los contratos administrativos',
    keywords: 'contrato administrativo sujeto objeto fin público cláusulas exorbitantes modificar unilateralmente prorrogar revocar principios interés público sustentabilidad concurrencia igualdad publicidad transparencia participación decreto 1023/01 decreto 1030 ley 13064 obras públicas ley 17520 concesión ley 22460 consultoría procedimiento pliegos llamado ofertas apertura de sobres preadjudicación adjudicación licitación concurso público abreviado privado subasta contratación directa módulos adjudicación simple compulsa abreviada',
    tldr: 'Un contrato es <strong>administrativo</strong> cuando lo celebra el Estado, en ejercicio de funciones públicas, para un fin público, con <mark>cláusulas exorbitantes</mark> (modificar, prorrogar o revocar unilateralmente). La regla para elegir al contratista es la <mark>licitación o el concurso público</mark>: licitación si pesa el precio, concurso si pesa la capacidad técnica. La <strong>contratación directa</strong> es la excepción (Decreto 1023/01).',
    goals: ['Definir el contrato administrativo y las cláusulas exorbitantes.', 'Enumerar los principios de la contratación pública.', 'Describir los pasos del procedimiento.', 'Distinguir licitación, concurso, subasta y contratación directa.'],
    body: `
      <h2>Concepto</h2>
      <p>Según la Corte Suprema, el contrato es administrativo cuando lo celebra el <strong>Estado</strong>, en ejercicio de <strong>funciones públicas</strong> y para satisfacer <strong>necesidades públicas</strong>, y suele contener <strong>cláusulas exorbitantes</strong>. Se rige por el derecho público.</p>
      ${def('Cláusulas exorbitantes', 'Las que serían ilícitas o inusuales en el Derecho Privado y dan al Estado poderes excepcionales que rompen la igualdad entre las partes: interpretar y modificar unilateralmente el contrato, prorrogarlo y revocarlo por su propio interés.')}
      <p>Hoy se tiende a la colaboración público-privada (sociedades de economía mixta de la Ley 17.520), al comercio electrónico y a objetivos ambientales y sociales.</p>

      <h2>Principios (Decreto 1023/01)</h2>
      <ul>
        <li><strong>Interés público</strong>: razonabilidad y eficiencia; obtener lo mejor al menor costo.</li>
        <li><strong>Sustentabilidad</strong> y protección de derechos sociales y ambientales.</li>
        <li><strong>Concurrencia</strong>: la mayor cantidad posible de oferentes.</li>
        <li><strong>Igualdad</strong> de los oferentes y no discriminación.</li>
        <li><strong>Publicidad</strong> y <strong>transparencia</strong>, con uso de tecnologías.</li>
        <li><strong>Participación</strong>, control y responsabilidad de los agentes públicos.</li>
      </ul>
      <p>Normas: Decreto delegado <strong>1023/01</strong> y su reglamentario 1030; Ley <strong>13.064</strong> de obras públicas; Ley 17.520 de concesión de obras públicas; Ley 22.460 de consultoría; Ley 25.164 de empleo público.</p>

      <h2>El procedimiento</h2>
      ${flow('Plan anual y previsión presupuestaria', 'Pliegos y tipo de selección', 'Llamado', 'Ofertas', 'Apertura de sobres', 'Preadjudicación', 'Adjudicación')}

      <h2>Cómo se elige al contratista</h2>
      <p>Se decide según la economía y eficiencia, las características de lo que se compra, el <strong>monto</strong>, el mercado y la urgencia.</p>
      ${lab(0)}
      ${table(['Procedimiento', 'Cuándo'], [
        ['<strong>Licitación pública</strong>', 'El criterio de selección es primordialmente <strong>económico</strong> y el llamado es a un número indeterminado de oferentes (montos altos: más de 800 módulos)'],
        ['<strong>Concurso público</strong>', 'El criterio es primordialmente <strong>no económico</strong>: capacidad técnica, científica o artística'],
        ['<strong>Licitación o concurso abreviado</strong> (privado)', 'El llamado se dirige a los inscriptos en el Sistema de Información de Proveedores, hasta cierto monto; igual se consideran ofertas de no invitados'],
        ['<strong>Subasta pública</strong>', 'Compra y venta de bienes muebles, inmuebles y semovientes al mejor postor; preferible a la contratación directa'],
        ['<strong>Contratación directa</strong>', 'La excepción: casos tasados por la norma'],
      ])}
      <h3>Casos de contratación directa</h3>
      <ul>
        <li>Monto bajo (hasta 200 módulos), si no cabe otro procedimiento.</li>
        <li>Obras científicas, técnicas o artísticas que solo pueden hacer ciertos especialistas.</li>
        <li>Bienes o servicios <strong>exclusivos</strong> sin sustitutos (la marca por sí sola no es exclusividad).</li>
        <li>Licitaciones o concursos <strong>fracasados o desiertos</strong> por segunda vez.</li>
        <li><strong>Urgencia o emergencia</strong> objetiva.</li>
        <li>Contrataciones <strong>secretas</strong> por seguridad o defensa nacional.</li>
        <li>Reparaciones de máquinas cuyo desarme previo sea más caro que el arreglo.</li>
        <li>Contratos entre organismos estatales, con universidades nacionales o con efectores de la economía social.</li>
      </ul>
      ${note('La contratación directa puede ser por <strong>adjudicación simple</strong> (solo se puede contratar con una persona) o por <strong>compulsa abreviada</strong> (hay más de un oferente posible).', 'tip')}`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Qué procedimiento de selección corresponde?', buckets: ['Licitación pública', 'Concurso público', 'Subasta', 'Contratación directa'], items: [
      { t: 'Comprar 5.000 resmas de papel por un monto alto', b: 0, why: 'Pesa el precio.' },
      { t: 'Elegir el estudio que diseñará un sistema informático complejo según su capacidad técnica', b: 1 },
      { t: 'Vender autos oficiales en desuso al mejor postor', b: 2 },
      { t: 'Comprar insumos tras una inundación que exige actuar ya', b: 3, why: 'Urgencia o emergencia.' },
      { t: 'Contratar con una universidad nacional un estudio técnico', b: 3 },
      { t: 'Adquirir un software que solo vende su desarrollador y no tiene sustitutos', b: 3, why: 'Exclusividad.' },
    ] }],
    quiz: [
      { q: 'Las cláusulas exorbitantes permiten al Estado…', o: ['pagar menos impuestos', 'modificar, prorrogar o revocar unilateralmente el contrato', 'no pagar', 'contratar sin presupuesto'], a: 1, e: '' },
      { q: 'La licitación se usa cuando el criterio de selección es…', o: ['la capacidad artística', 'primordialmente económico', 'la amistad', 'la urgencia'], a: 1, e: 'El concurso, cuando es no económico.' },
      { q: 'La regla general para elegir al contratista del Estado es…', o: ['la contratación directa', 'la licitación o el concurso público', 'el sorteo', 'la subasta'], a: 1, e: 'La directa es excepcional.' },
      { q: '¿Cuál NO es un caso de contratación directa?', o: ['Urgencia', 'Exclusividad sin sustitutos', 'Que el funcionario prefiera a un proveedor', 'Licitación desierta por segunda vez'], a: 2, e: '' },
      { q: 'El principio de concurrencia busca…', o: ['un solo oferente', 'la mayor cantidad posible de oferentes', 'contratar rápido', 'evitar la publicidad'], a: 1, e: '' },
      { q: 'El régimen general de contrataciones del Estado nacional es el…', o: ['Decreto 1023/01', 'CCyC', 'Ley 24.240', 'Decreto 6070/58'], a: 0, e: 'Más la Ley 13.064 para obras públicas.' },
      { q: 'El procedimiento contractual termina habitualmente con…', o: ['la apertura de sobres', 'la adjudicación', 'el llamado', 'el plan anual'], a: 1, e: '' },
      { q: 'La marca de un producto basta para justificar una contratación directa por exclusividad.', o: ['Verdadero', 'Falso'], a: 1, e: 'Salvo que se demuestre técnicamente que no hay sustitutos.' },
    ],
    develop: [
      { q: 'Definí contrato administrativo y explicá las cláusulas exorbitantes.', a: '<p>Es el contrato que celebra el Estado en ejercicio de funciones públicas para satisfacer necesidades públicas (sujeto, objeto y fin), regido por el derecho público. Suele incluir <strong>cláusulas exorbitantes</strong>: las que serían ilícitas o inusuales en el Derecho Privado y dan al Estado poderes excepcionales que rompen la igualdad entre las partes, como interpretar y modificar unilateralmente el contrato, prorrogarlo o revocarlo por su propio interés.</p>' },
      { q: 'Explicá los procedimientos de selección del contratista del Estado.', a: '<p>Según el Decreto 1023/01 se elige por economía, características del objeto, monto, mercado y urgencia. <strong>Licitación pública</strong>: criterio económico y llamado a oferentes indeterminados. <strong>Concurso público</strong>: criterio técnico, científico o artístico. <strong>Abreviados o privados</strong>: dirigidos a proveedores inscriptos y hasta cierto monto. <strong>Subasta</strong>: compra o venta de bienes al mejor postor. <strong>Contratación directa</strong>, excepcional: monto bajo, especialidad, exclusividad, licitaciones desiertas o fracasadas, urgencia, secreto por defensa, ciertas reparaciones y contratos con otros entes estatales o universidades. Puede ser por adjudicación simple o compulsa abreviada.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Los contratos administrativos: concepto, cláusulas exorbitantes, principios, procedimiento y selección (Decreto 1023/01).'] }],
  },

  {
    id: 'bienes-del-dominio-estatal',
    module: 'u10',
    title: 'Los bienes del dominio público y privado del Estado',
    keywords: 'bienes del Estado dominio público art 235 utilidad comodidad común mar territorial ríos aguas glaciares islas espacio aéreo calles plazas documentos oficiales ruinas dominio privado art 236 inmuebles sin dueño minas art 237 enajenables embargables servicios públicos afectación desafectación natural artificial expresa implícita presunta',
    tldr: 'Los bienes del <strong>dominio público</strong> están destinados al <mark>uso o utilidad común</mark> (art. 235) y son inenajenables, inembargables e imprescriptibles. Los del <strong>dominio privado</strong> (art. 236) se rigen en principio por el derecho privado, aunque el Estado los compra y vende por licitación o subasta. Un bien pasa al dominio público por <strong>afectación</strong> y sale por <strong>desafectación</strong>.',
    goals: ['Distinguir bienes del dominio público y privado del Estado.', 'Explicar la afectación y la desafectación.'],
    body: `
      <p>El Estado, como toda persona jurídica, necesita un patrimonio (${art('154')}). Lo que separa el dominio público del privado es el <strong>destino de uso, interés o utilidad común</strong>.</p>
      ${table(['', 'Dominio público (' + art('235') + ')', 'Dominio privado (' + art('236') + ')'], [
        ['Ejemplos', 'Mar territorial, aguas interiores y playas; ríos, lagos navegables, glaciares y aguas de interés general; islas; espacio aéreo; calles, plazas, caminos, puentes y obras públicas; documentos oficiales; ruinas y yacimientos', 'Inmuebles sin dueño; minas de oro, plata, cobre y piedras preciosas; lagos no navegables sin dueño; muebles de dueño desconocido no abandonados (salvo tesoros); bienes que el Estado adquiere por cualquier título'],
        ['Régimen', '<strong>Inenajenables, inembargables e imprescriptibles</strong>. Uso y goce de todos según las normas generales y locales', 'En principio, derecho privado. Pero el Estado los compra o vende por licitación o subasta, y no son embargables si están destinados a un servicio público'],
      ])}
      <p>Si un bien es nacional, provincial o municipal lo determinan la Constitución, la legislación federal y el derecho público local (${art('237')}).</p>

      <h2>Afectación y desafectación</h2>
      <p>Los bienes entran al patrimonio estatal (por compra, expropiación, decomiso, prescripción o adjudicación), en principio como bienes privados.</p>
      ${lab(0)}
      ${table(['', 'Afectación (entra al dominio público)', 'Desafectación (sale al dominio privado)'], [
        ['Bienes naturales (ríos, mares)', 'Por <strong>ley</strong>', 'Por ley y, excepcionalmente, por hechos'],
        ['Bienes artificiales (calles, plazas)', 'Ley <strong>más</strong> un acto particular', 'Por leyes, actos o hechos (cambiar la traza de un camino)'],
        ['Formas', 'Expresa o implícita; el apunte <strong>rechaza la presunta</strong> (un simple uso de hecho)', 'Se admite también la presunta, por su razonabilidad'],
      ])}`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Dominio público o privado del Estado?', buckets: ['Dominio público', 'Dominio privado'], items: [
      { t: 'Una plaza municipal', b: 0 },
      { t: 'Un terreno sin dueño', b: 1 },
      { t: 'El río Salí', b: 0 },
      { t: 'Una mina de oro', b: 1 },
      { t: 'Un edificio que el Estado compró para oficinas', b: 1, why: 'Bien adquirido por cualquier título, salvo que se lo afecte al uso común.' },
      { t: 'Los documentos oficiales del Estado', b: 0 },
      { t: 'Un glaciar', b: 0 },
    ] }],
    quiz: [
      { q: 'Lo que distingue al dominio público es…', o: ['su valor económico', 'su destino de uso o utilidad común', 'que sea inmueble', 'su antigüedad'], a: 1, e: '' },
      { q: 'Los bienes del dominio privado del Estado son…', o: ['inenajenables', 'en principio enajenables y embargables', 'de uso común', 'imposibles de vender'], a: 1, e: 'Salvo los afectados a un servicio público, que no son embargables.' },
      { q: 'La afectación es…', o: ['vender un bien del Estado', 'el acto que incorpora un bien al dominio público', 'un embargo', 'una expropiación'], a: 1, e: '' },
      { q: 'Para afectar una calle hace falta…', o: ['solo el uso', 'la ley más un acto particular', 'una sentencia', 'nada'], a: 1, e: 'Es un bien artificial.' },
      { q: 'Los documentos oficiales del Estado son del dominio…', o: ['privado', 'público', 'de los funcionarios', 'municipal siempre'], a: 1, e: 'Art. 235 inc. g.' },
      { q: 'Según el apunte, el simple uso de hecho de un bien privado no basta para afectarlo al dominio público.', o: ['Verdadero', 'Falso'], a: 0, e: 'Se rechazan las afectaciones presuntas.' },
    ],
    develop: [
      { q: 'Diferenciá los bienes del dominio público y privado del Estado, y explicá la afectación.', a: '<p>El <strong>dominio público</strong> (art. 235) comprende los bienes destinados al uso o utilidad común (mares, ríos, glaciares, islas, espacio aéreo, calles, plazas, obras públicas, documentos oficiales, ruinas); son inenajenables, inembargables e imprescriptibles. El <strong>dominio privado</strong> (art. 236) incluye inmuebles sin dueño, minas, lagos no navegables, muebles de dueño desconocido y lo que el Estado adquiere; se rige en principio por el derecho privado, aunque se compra y vende por licitación o subasta. La <strong>afectación</strong> incorpora un bien al dominio público: por ley en los naturales, por ley y acto en los artificiales; la <strong>desafectación</strong> lo devuelve al dominio privado.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Los bienes del dominio estatal, afectación y desafectación (arts. 235 a 237 CCyC).'] }],
  },
];
