/* Unidad 1: El Derecho. Apunte de Raúl E. M. Tejerizo. */
import { note, def, table, art, flow, lab } from '../redaccion.js';

const FUENTE = { title: 'Unidad 1: El Derecho', ref: 'Raúl E. M. Tejerizo, cátedra de Legislación UTN-FRT' };

export default [
  {
    id: 'normas-y-concepto-de-derecho',
    module: 'u1',
    title: 'Las normas y el concepto de Derecho',
    keywords: 'convivencia social normas deber ser técnicas éticas jurídicas morales bilaterales heterónomas coercibles unilaterales autónomas incoercibles usos convencionalismos sociales concepto derecho Torré directus objetivo subjetivo natural positivo',
    tldr: 'Para convivir hacen falta normas: reglas que expresan un <mark>deber ser</mark>. Las <strong>jurídicas</strong> son <mark>bilaterales, heterónomas y coercibles</mark>; las morales, unilaterales, autónomas e incoercibles. Para Torré, el Derecho es <strong>el sistema de normas coercibles que rigen la convivencia social</strong>.',
    goals: ['Explicar por qué la convivencia necesita normas y qué es el “deber ser”.', 'Distinguir normas técnicas y éticas, jurídicas, morales y usos sociales.', 'Definir el Derecho según Torré.', 'Diferenciar Derecho objetivo y subjetivo, natural y positivo.'],
    body: `
      <h2>Por qué hacen falta normas</h2>
      <p>El hombre es libre y busca satisfacer sus necesidades, pero vive en sociedad: si cada uno hiciera lo que quisiera, chocaría con los demás y la convivencia sería un caos. Por eso la libertad de cada uno encuentra su límite en la libertad de los otros, y parte de la conducta individual queda sujeta a reglas de la comunidad. El Derecho es uno de esos mecanismos reguladores.</p>
      <h3>Las normas expresan un deber ser</h3>
      <p>Las normas son reglas o principios que <strong>dirigen</strong> la conducta humana (no la explican: eso lo hacen las ciencias sociales). Enuncian lo que <strong>debe ser</strong>, aunque en los hechos no se cumpla. El art. 79 del Código Penal manda penar al homicida con 8 a 25 años; que un condenado se fugue no le quita validez a la norma.</p>

      <h2>Clases de normas</h2>
      ${table(['Normas', 'Responden a', 'Si no se cumplen'], [['<strong>Técnicas</strong>', '¿Cómo hacer algo? Se refieren a los medios', 'Se frustra el objetivo'], ['<strong>Éticas</strong>', '¿Para qué? Juzgan el fin de la acción como bueno o malo, justo o injusto', 'Depende de la clase: jurídica, moral o social']])}
      <p>Las normas éticas se dividen en <strong>jurídicas</strong> y <strong>morales</strong>; algunos autores suman los <strong>usos y convencionalismos sociales</strong>.</p>
      ${lab(0)}
      ${table(['Carácter', 'Qué significa'], [
        ['<strong>Bilateral</strong> (jurídica) / unilateral (moral)', 'La jurídica regula la conducta de una persona en interferencia con otra; la moral, la conducta de una persona frente a sí misma'],
        ['<strong>Heterónoma</strong> (jurídica) / autónoma (moral)', 'La jurídica vale aunque el sujeto no la acepte: la impone el legislador. La moral vale porque el sujeto la acepta'],
        ['<strong>Coercible</strong> (jurídica) / incoercible (moral)', 'La jurídica puede cumplirse por la fuerza; la moral no: su incumplimiento genera culpa o remordimiento'],
      ])}
      ${note('La diferencia más notoria entre Derecho y Moral es la <strong>coercibilidad</strong>: la posibilidad de imponer la norma por la fuerza. Es consecuencia de la heteronomía.', 'exam')}
      <p>Los <strong>usos y convencionalismos sociales</strong> (cortesía, buen trato) son unilaterales, heterónomos e incoercibles: su sanción es social, el rechazo del grupo.</p>

      <h2>Qué es el Derecho</h2>
      <p>La palabra viene del latín <em>directus</em>, de <em>dirigere</em>: dirigir, encauzar.</p>
      ${def('Derecho', 'El sistema de normas coercibles que rigen la convivencia social.', 'Abelardo Torré')}
      <ul>
        <li><strong>Sistema</strong>: un conjunto ordenado y jerarquizado de normas, con relaciones de coordinación y subordinación.</li>
        <li><strong>Coercibles</strong>: susceptibles de aplicarse por la fuerza.</li>
        <li><strong>Rigen la convivencia social</strong>: regulan las relaciones de las personas entre sí.</li>
      </ul>
      <h3>Objetivo y subjetivo</h3>
      <p>Son dos caras de la misma moneda. <strong>Derecho objetivo</strong>: el conjunto de normas (“el Derecho argentino”). <strong>Derecho subjetivo</strong>: la facultad de una persona (“el derecho de votar, de testar”). Si alguien tiene una facultad es porque una norma se la da.</p>
      <h3>Natural y positivo</h3>
      <p>El <strong>Derecho natural</strong> es un conjunto de normas universales e inmutables, derivadas de la naturaleza humana y superiores a las leyes. El <strong>Derecho positivo</strong> es el vigente en un lugar y momento determinados. El natural actúa sobre el positivo como <em>barrera</em> (cuando lo contradice sustancialmente) y como <em>guía</em>. La materia estudia el Derecho positivo argentino.</p>`,
    labs: [{ type: 'cuadro', title: 'Completá el cuadro de las normas éticas', intro: 'Para cada clase de norma, elegí sus tres caracteres.', head: ['Norma', 'Alcance', 'Origen de su validez', 'Cumplimiento'], rows: [
      ['Jurídica', '?Bilateral', '?Heterónoma', '?Coercible'],
      ['Moral', '?Unilateral', '?Autónoma', '?Incoercible'],
      ['Uso social', 'Unilateral', 'Heterónoma', 'Incoercible'],
    ] }],
    quiz: [
      { q: 'Que una norma exprese un “deber ser” significa que…', o: ['describe lo que siempre ocurre', 'indica una conducta que debe darse aunque no se cumpla', 'explica las causas de la conducta', 'solo vale si se cumple'], a: 1, e: 'Su validez no depende de que se cumpla en los hechos.' },
      { q: 'Las normas técnicas responden a la pregunta…', o: ['¿para qué?', '¿cómo hacer algo?', '¿quién lo manda?', '¿es justo?'], a: 1, e: 'Las éticas responden al para qué.' },
      { q: 'La diferencia más notoria entre Derecho y Moral es…', o: ['la bilateralidad', 'la coercibilidad', 'la escritura', 'la antigüedad'], a: 1, e: 'El Derecho puede imponerse por la fuerza.' },
      { q: 'La norma moral es heterónoma.', o: ['Verdadero', 'Falso'], a: 1, e: 'Es autónoma: vale porque el sujeto la acepta.' },
      { q: 'Los usos sociales son…', o: ['bilaterales, heterónomos y coercibles', 'unilaterales, heterónomos e incoercibles', 'unilaterales, autónomos e incoercibles', 'bilaterales, autónomos y coercibles'], a: 1, e: 'Su sanción es el rechazo social.' },
      { q: 'Para Torré, el Derecho es…', o: ['el conjunto de leyes del Congreso', 'el sistema de normas coercibles que rigen la convivencia social', 'la voluntad del Estado', 'lo justo por naturaleza'], a: 1, e: 'Sistema, coercibles y convivencia social.' },
      { q: '“Tengo derecho a votar” usa la palabra derecho en sentido…', o: ['objetivo', 'subjetivo', 'natural', 'internacional'], a: 1, e: 'Facultad de una persona.' },
      { q: 'El Derecho positivo es…', o: ['universal e inmutable', 'el vigente en un lugar y momento determinados', 'el que surge de la naturaleza humana', 'el que no se escribe'], a: 1, e: 'El natural es el universal e inmutable.' },
    ],
    develop: [
      { q: 'Diferenciá las normas jurídicas de las morales según sus tres caracteres.', a: '<p>Las <strong>jurídicas</strong> son bilaterales (regulan la conducta de una persona en interferencia con otras), heterónomas (valen sin importar la voluntad del sujeto: las impone el legislador) y coercibles (pueden cumplirse por la fuerza). Las <strong>morales</strong> son unilaterales (la conducta del sujeto frente a sí mismo), autónomas (valen porque el sujeto las acepta) e incoercibles (su incumplimiento genera culpa, pero nadie obliga a cumplirlas). La diferencia más notoria es la coercibilidad.</p>' },
      { q: 'Definí el Derecho según Torré y explicá cada elemento de la definición.', a: '<p>“El sistema de normas coercibles que rigen la convivencia social”. Es un <strong>sistema</strong> porque es un conjunto ordenado y jerarquizado de normas con relaciones de coordinación y subordinación; las normas son <strong>coercibles</strong> porque pueden aplicarse por la fuerza; y <strong>rigen la convivencia social</strong> porque regulan las relaciones de las personas entre sí.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Primera parte: normas que regulan la convivencia social. Segunda parte: concepto de Derecho.'] }],
  },

  {
    id: 'ramas-del-derecho',
    module: 'u1',
    title: 'Las ramas del Derecho',
    keywords: 'clasificación derecho interno internacional público privado constitucional administrativo penal procesal civil comercial trabajo minería aeronáutico internacional privado',
    tldr: 'El Derecho es una unidad, pero se lo divide en ramas para estudiarlo. Primero, <strong>interno</strong> o <strong>internacional</strong>; después, <mark>público</mark> (el Estado actúa como poder soberano) o <mark>privado</mark> (relaciones entre particulares, o con el Estado actuando como una persona más).',
    goals: ['Distinguir Derecho interno e internacional, público y privado.', 'Ubicar cada rama del Derecho y saber de qué trata.'],
    body: `
      <h2>La gran división</h2>
      <ul>
        <li><strong>Derecho interno</strong>: rige las relaciones de las personas de un Estado entre sí o con el Estado.</li>
        <li><strong>Derecho internacional</strong>: rige las relaciones entre Estados o entre personas de distintos Estados.</li>
      </ul>
      <p>En los dos se distingue el <strong>Derecho público</strong>, donde el Estado interviene como <strong>poder público</strong>, en ejercicio de la soberanía, del <strong>Derecho privado</strong>, que regula las relaciones entre particulares o entre ellos y el Estado actuando como una persona jurídica común.</p>
      ${table(['', 'Público', 'Privado'], [
        ['<strong>Internacional</strong>', 'Internacional público', 'Internacional privado'],
        ['<strong>Interno</strong>', 'Constitucional, Administrativo, Penal, Procesal', 'Civil, Comercial, del Trabajo, de Minería, Aeronáutico…'],
      ])}
      ${lab(0)}
      <h2>Cada rama</h2>
      ${table(['Rama', 'De qué trata'], [
        ['Internacional público', 'Las relaciones entre Estados soberanos; su fuente son los tratados. Es el más imperfecto: no hay un órgano que aplique sanciones'],
        ['Internacional privado', 'Qué ley se aplica cuando una relación jurídica toca varias soberanías'],
        ['Constitucional', 'La organización fundamental del Estado, el sistema de gobierno y los principios de la vida del país'],
        ['Administrativo', 'La organización y el funcionamiento de la Administración Pública; el Estado actúa en un plano de superioridad'],
        ['Penal', 'Los delitos y las penas: la potestad represiva del Estado'],
        ['Procesal', 'La actividad jurisdiccional: organización judicial, competencia y procedimiento'],
        ['Civil', 'Las reglas generales de las relaciones entre las personas (personas, familia, obligaciones, contratos, sucesiones). Es <strong>residual</strong>: rige lo que no regula otra rama'],
        ['Comercial', 'La actividad comercial y las relaciones entre comerciantes'],
        ['Del Trabajo', 'Las relaciones entre trabajadores y empleadores en el trabajo dependiente. Es privado, pero con fuertes normas de orden público'],
        ['De Minería', 'Propiedad, exploración y explotación de minas'],
        ['Aeronáutico', 'La actividad aérea (Código Aeronáutico)'],
      ])}
      ${note('Pueden surgir ramas nuevas cuando una materia tiene normas especiales que justifican estudiarla aparte.', 'tip')}`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Derecho público o privado?', buckets: ['Público', 'Privado'], items: [
      { t: 'Derecho Constitucional', b: 0 }, { t: 'Derecho Civil', b: 1 }, { t: 'Derecho Penal', b: 0 }, { t: 'Derecho del Trabajo', b: 1, why: 'Privado, aunque con normas de orden público.' },
      { t: 'Derecho Administrativo', b: 0 }, { t: 'Derecho Comercial', b: 1 }, { t: 'Derecho Procesal', b: 0 }, { t: 'Derecho de Minería', b: 1 },
    ] }],
    quiz: [
      { q: 'En el Derecho público, el Estado actúa…', o: ['como un particular', 'como poder público, en ejercicio de la soberanía', 'solo en contratos', 'como empleador'], a: 1, e: 'En el privado actúa como una persona jurídica común.' },
      { q: '¿Cuál es una rama del Derecho privado?', o: ['Penal', 'Procesal', 'Comercial', 'Administrativo'], a: 2, e: 'Civil, Comercial, Trabajo, Minería, Aeronáutico.' },
      { q: 'El Derecho Civil tiene carácter residual porque…', o: ['es el más antiguo', 'rige las relaciones que no están comprendidas por otras ramas', 'se aplica solo en subsidio del Penal', 'lo dictan las provincias'], a: 1, e: 'Es el derecho común.' },
      { q: 'El Derecho Internacional Público es considerado el más imperfecto porque…', o: ['no tiene normas escritas', 'no hay un órgano que aplique sanciones por incumplimiento', 'lo dictan los particulares', 'no tiene fuentes'], a: 1, e: 'Sus fuentes son los tratados.' },
      { q: 'Qué ley se aplica a un contrato entre un argentino y un chileno lo resuelve el Derecho…', o: ['Internacional Público', 'Internacional Privado', 'Constitucional', 'Administrativo'], a: 1, e: 'Conflictos entre legislaciones nacionales.' },
      { q: 'El Derecho Procesal estudia la organización del Poder Judicial y el procedimiento.', o: ['Verdadero', 'Falso'], a: 0, e: 'Y la competencia de sus funcionarios.' },
    ],
    develop: [
      { q: 'Explicá la clasificación del Derecho positivo y ubicá en ella cinco ramas.', a: '<p>Se divide primero en <strong>interno</strong> (relaciones dentro de un Estado) e <strong>internacional</strong> (entre Estados o personas de distintos Estados). En ambos se distingue lo <strong>público</strong> (el Estado actúa como poder soberano) de lo <strong>privado</strong> (relaciones entre particulares o con el Estado actuando como persona común). Interno público: Constitucional, Administrativo, Penal, Procesal. Interno privado: Civil, Comercial, del Trabajo, de Minería, Aeronáutico. Internacional: público (entre Estados) y privado (qué ley se aplica a relaciones con varias soberanías).</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Clasificación del Derecho positivo y sus ramas.'] }],
  },

  {
    id: 'fuentes-del-derecho',
    module: 'u1',
    title: 'Las fuentes del Derecho',
    keywords: 'fuentes materiales formales ley costumbre jurisprudencia doctrina art 1 CCyC usos prácticas elemento material espiritual desuetudo remisión vacío legal art 3 deber de resolver instancias fallo plenario art 303 ley 27500',
    tldr: 'Las fuentes son los hechos que hacen nacer las normas. Las <strong>formales</strong> tienen aptitud para crear normas (<mark>ley, costumbre, jurisprudencia</mark>); las <strong>materiales</strong> influyen en su contenido (la <mark>doctrina</mark>). Hoy la fuente principal es la ley; la costumbre vale solo si la ley remite a ella o hay un vacío legal (art. 1 CCyC).',
    goals: ['Distinguir fuentes formales y materiales.', 'Explicar el art. 1 del CCyC y cuándo es vinculante la costumbre.', 'Definir jurisprudencia y explicar los fallos plenarios.', 'Explicar por qué la doctrina es fuente material.'],
    body: `
      <h2>Formales y materiales</h2>
      ${table(['Fuentes', 'Qué son', 'Cuáles'], [['<strong>Formales</strong>', 'Actos o hechos con aptitud específica para crear normas jurídicas', 'Ley, costumbre, jurisprudencia'], ['<strong>Materiales</strong>', 'Factores de la convivencia que influyen en el contenido de las normas, sin crearlas', 'Doctrina']])}
      <p>Históricamente la primera fuente fue la <strong>costumbre</strong>; hoy predomina la <strong>ley</strong>.</p>
      ${def('Art. 1 CCyC. Fuentes y aplicación', 'Los casos que este Código rige deben ser resueltos según las leyes que resulten aplicables, conforme con la Constitución Nacional y los tratados de derechos humanos en los que la República sea parte. A tal efecto, se tendrá en cuenta la finalidad de la norma. Los usos, prácticas y costumbres son vinculantes cuando las leyes o los interesados se refieren a ellos o en situaciones no regladas legalmente, siempre que no sean contrarios a derecho.')}

      <h2>La costumbre</h2>
      ${def('Costumbre', 'La repetición de una serie de actos en el mismo sentido por parte de la comunidad con la convicción de su obligatoriedad.')}
      <p>Tiene dos elementos: el <strong>material</strong> (la conducta repetida y habitual) y el <strong>espiritual</strong> (la convicción de que es obligatoria).</p>
      <p>Según el art. 1 CCyC, es vinculante, siempre que no sea contraria a derecho, en dos casos:</p>
      <ol>
        <li><strong>Remisión</strong> legal o contractual: la ley o las partes se refieren a ella. Ej.: en la compraventa de cosas muebles sin precio fijado, se toma el precio usual de plaza (${art('1143')}); la cosa se entrega en 24 horas salvo que los usos digan otra cosa (${art('1147')}).</li>
        <li><strong>Vacío legal</strong>: situaciones no regladas. Ej. clásico: el apellido de la mujer casada antes de la Ley 18.248 de 1968.</li>
      </ol>
      ${note('En nuestro sistema una costumbre <strong>nunca</strong> deja sin efecto una ley (no se admite el <em>desuetudo</em>), y no vale una costumbre contraria a derecho, por arraigada que esté.', 'exam')}

      <h2>La jurisprudencia</h2>
      ${def('Jurisprudencia', 'El conjunto de fallos o sentencias judiciales dictadas en casos similares en un idéntico sentido.')}
      <p>El juez debe resolver siempre, con una decisión razonablemente fundada (${art('3')}). Cuando la ley no prevé el caso o admite varias interpretaciones, pesa lo que resolvieron otros jueces en casos parecidos.</p>
      ${flow('Primera instancia (juez unipersonal)', 'Cámara de Apelaciones (colegiada)', 'Corte Suprema (instancia excepcional)')}
      <p>La sentencia es una norma <strong>individual</strong>: obliga solo a las partes. Por eso, en principio, la jurisprudencia <strong>no es vinculante</strong>, aunque los tribunales inferiores suelen seguir a los superiores.</p>
      <p>La excepción son los <strong>fallos plenarios</strong>: cuando las Salas de una misma Cámara resuelven distinto, la Cámara en pleno unifica el criterio, que pasa a ser obligatorio para todas sus Salas y los jueces de primera instancia del fuero (art. 303 del Código Procesal Civil y Comercial de la Nación, Ley 27.500). Solo otro plenario puede cambiarlo. En Tucumán no hay fallos plenarios.</p>

      <h2>La doctrina</h2>
      <p>Es la opinión de los científicos del Derecho (juristas, tratadistas). No es fuente formal porque no obliga a nadie, pero sí <strong>material</strong>: los jueces y legisladores la tienen muy en cuenta, y ayuda a los ciudadanos a conocer sus derechos.</p>`,
    quiz: [
      { q: '¿Cuál es una fuente material?', o: ['La ley', 'La costumbre', 'La jurisprudencia', 'La doctrina'], a: 3, e: 'No crea normas, pero influye en ellas.' },
      { q: 'Según el art. 1 CCyC, la costumbre es vinculante cuando…', o: ['es muy antigua', 'la ley o los interesados se refieren a ella o en situaciones no regladas, si no es contraria a derecho', 'la aprueba un juez', 'contradice una ley vieja'], a: 1, e: 'Remisión o vacío legal.' },
      { q: 'Una costumbre arraigada puede derogar una ley que nadie cumple.', o: ['Verdadero', 'Falso'], a: 1, e: 'No se admite el desuetudo: una ley solo se deroga por otra ley.' },
      { q: 'Los dos elementos de la costumbre son…', o: ['escrito y publicado', 'material (repetición) y espiritual (convicción de obligatoriedad)', 'legal y judicial', 'formal y material'], a: 1, e: '' },
      { q: 'En principio, la jurisprudencia de la Corte Suprema obliga a los jueces inferiores.', o: ['Verdadero', 'Falso'], a: 1, e: 'No es vinculante, aunque en la práctica suele seguirse. La excepción son los plenarios.' },
      { q: 'Un fallo plenario es…', o: ['una sentencia de la Corte', 'la decisión de todos los integrantes de una Cámara para unificar criterio, obligatoria en el fuero', 'un fallo de primera instancia', 'una opinión de juristas'], a: 1, e: 'Art. 303 CPCCN (Ley 27.500).' },
      { q: 'El juez puede negarse a resolver un caso porque la ley es oscura.', o: ['Verdadero', 'Falso'], a: 1, e: 'Art. 3 CCyC: debe resolver con una decisión razonablemente fundada.' },
    ],
    develop: [
      { q: 'Explicá qué es la costumbre, sus elementos y cuándo es vinculante según el CCyC, con ejemplos.', a: '<p>Es la repetición de actos en el mismo sentido por la comunidad con la convicción de su obligatoriedad. Elementos: material (conducta repetida y habitual) y espiritual (convicción de obligatoriedad). Según el art. 1 CCyC es vinculante, si no es contraria a derecho: cuando la ley o los interesados se remiten a ella (por ejemplo, el precio de plaza en la compraventa de muebles, art. 1143) o en situaciones no regladas (el apellido de la mujer casada antes de 1968). Nunca puede derogar una ley.</p>' },
      { q: '¿Qué es la jurisprudencia? ¿Es obligatoria?', a: '<p>Es el conjunto de sentencias dictadas en casos similares en idéntico sentido. La sentencia es una norma individual que obliga solo a las partes, por lo que en principio la jurisprudencia no es vinculante, ni siquiera la de la Corte, aunque los inferiores suelen seguirla. La excepción son los fallos plenarios de las Cámaras nacionales, que unifican criterio y obligan a las Salas y jueces de primera instancia del fuero hasta otro plenario (art. 303 CPCCN). En Tucumán no existen.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Tercera parte: fuentes del Derecho, arts. 1 y 3 CCyC.'] }],
  },

  {
    id: 'la-ley',
    module: 'u1',
    title: 'La ley: formación, vigencia y aplicación',
    keywords: 'ley definición norma general palabra legislador sentido amplio estricto nacionales provinciales imperativas supletorias orden público fraude a la ley art 12 art 962 fondo forma art 75 inc 12 formación iniciativa discusión sanción promulgación publicación vigencia art 77 39 iniciativa popular cámara de origen art 78 81 veto art 83 diez días útiles boletín oficial art 5 octavo día derogación expresa tácita art 4 art 7 irretroactividad art 8 inexcusabilidad art 13 renuncia',
    tldr: 'La ley es una <mark>norma general establecida mediante la palabra por el legislador</mark>. Se forma en seis etapas: iniciativa, discusión, sanción, <strong>promulgación</strong> (expresa o tácita en 10 días útiles), publicación y vigencia, que es <mark>después del octavo día de la publicación</mark> salvo que la ley diga otra cosa (art. 5 CCyC). No es retroactiva (art. 7) y su ignorancia no excusa (art. 8).',
    goals: ['Definir la ley y sus dos acepciones.', 'Clasificar las leyes: nacionales y provinciales, imperativas y supletorias, de fondo y de forma.', 'Describir las seis etapas de formación de una ley nacional.', 'Aplicar los arts. 4, 5, 7, 8 y 13 del CCyC.'],
    body: `
      <h2>Concepto</h2>
      ${def('Ley', 'Norma general establecida mediante la palabra por el legislador.')}
      <ul>
        <li><strong>Norma general</strong>: se aplica a un número indeterminado de casos.</li>
        <li><strong>Establecida</strong>: siguiendo el procedimiento previsto, en general, por la Constitución.</li>
        <li><strong>Mediante la palabra</strong>: normalmente escrita. Sin palabra, sería una norma consuetudinaria.</li>
        <li><strong>Por el legislador</strong>: el órgano facultado para dictarla.</li>
      </ul>
      <p>En <strong>sentido amplio</strong>, ley es toda norma general del órgano competente (Constitución, leyes, decretos, ordenanzas, resoluciones); en <strong>sentido estricto</strong>, solo la que dicta el Poder Legislativo.</p>

      <h2>Clasificaciones</h2>
      ${table(['Criterio', 'Clases'], [
        ['Alcance territorial', '<strong>Nacionales</strong> (Congreso, todo el país) y <strong>provinciales</strong> (legislatura de cada provincia)'],
        ['Obligatoriedad', '<strong>Imperativas</strong>: se imponen aun contra la voluntad de las partes; en ellas está interesado el orden público (familia, adquisición del dominio). <strong>Supletorias</strong>: suplen el silencio de las partes, que pueden pactar otra cosa (la mayoría de las normas de contratos, ' + art('962') + ')'],
        ['Naturaleza', '<strong>De fondo</strong>: establecen derechos; las dicta el Congreso (' + art('75 inc. 12', 'CN') + '). <strong>De forma</strong> o procesales: regulan cómo reclamarlos ante la justicia; las dictan las provincias'],
      ])}
      ${def('Art. 12 CCyC. Orden público. Fraude a la ley', 'Las convenciones particulares no pueden dejar sin efecto las leyes en cuya observancia está interesado el orden público. El acto respecto del cual se invoque el amparo de un texto legal, que persiga un resultado sustancialmente análogo al prohibido por una norma imperativa, se considera otorgado en fraude a la ley. En ese caso, el acto debe someterse a la norma imperativa que se trata de eludir.')}
      ${note('Ejemplo de fondo y forma: los derechos del comprador y el vendedor están en el Código Civil y Comercial (fondo, nacional); cómo redactar la demanda en Tucumán, en el Código Procesal Civil y Comercial de la provincia (forma, provincial).', 'tip')}

      <h2>Cómo se forma una ley nacional</h2>
      ${lab(0)}
      ${table(['Etapa', 'Qué pasa'], [
        ['<strong>Iniciativa</strong>', 'Proponer un proyecto. Pueden hacerlo los legisladores, el Poder Ejecutivo (' + art('77', 'CN') + ') y los ciudadanos por <strong>iniciativa popular</strong> en Diputados (' + art('39', 'CN') + '): hasta el 3 % del padrón; el Congreso debe tratarla en 12 meses; no cabe en reforma constitucional, tratados, tributos, presupuesto ni materia penal. El Poder Judicial no tiene iniciativa. Algunas materias tienen cámara de origen fija: contribuciones y reclutamiento de tropas en Diputados; coparticipación en el Senado'],
        ['<strong>Discusión</strong>', 'Debate en comisiones y en el plenario (o “sobre tablas”), en general y en particular'],
        ['<strong>Sanción</strong>', 'Aprobación por ambas Cámaras (en Tucumán, por la Legislatura unicameral de 49 miembros)'],
        ['<strong>Promulgación</strong>', 'El Ejecutivo la aprueba: en forma expresa (decreto) o tácita si no la observa en <strong>10 días útiles</strong> (' + art('80', 'CN') + '). Puede vetarla total o parcialmente; si ambas Cámaras insisten con <strong>2/3</strong>, es ley (' + art('83', 'CN') + ')'],
        ['<strong>Publicación</strong>', 'En el Boletín Oficial. Desde ahí la ley se presume conocida (' + art('19', 'CN') + ': nadie está obligado a hacer lo que la ley no manda)'],
        ['<strong>Vigencia</strong>', 'Desde el día que la ley determine o, si no, después del <strong>octavo día</strong> de su publicación (' + art('5') + ')'],
      ])}
      <h3>Si las Cámaras no coinciden</h3>
      ${table(['Origen', 'Revisora', 'Resultado'], [
        ['Aprueba', 'Aprueba', 'Pasa al Ejecutivo (art. 78)'],
        ['Rechaza', '—', 'No puede repetirse en las sesiones de ese año'],
        ['Aprueba', 'Rechaza', 'No puede repetirse en las sesiones de ese año (art. 81)'],
        ['Aprueba', 'Modifica', 'Vuelve a origen: si acepta, pasa el modificado. Si insiste, pasa el modificado solo si la revisora lo votó con 2/3 y la de origen no logró insistir con la misma mayoría; en otro caso, el original'],
      ])}

      <h2>Derogación</h2>
      <p>Una ley solo puede ser derogada por <strong>otra ley</strong>. Es <strong>expresa</strong> cuando la nueva ley dice qué deroga, y <strong>tácita</strong> cuando es incompatible con la anterior: la ley posterior deroga a la anterior.</p>

      <h2>Aplicación de la ley (Título Preliminar del CCyC)</h2>
      ${table(['Artículo', 'Regla'], [
        [art('4'), '<strong>Ámbito subjetivo</strong>: las leyes obligan a todos los que habitan el territorio, ciudadanos o extranjeros, residentes, domiciliados o transeúntes'],
        [art('5'), '<strong>Vigencia</strong>: después del octavo día de su publicación oficial, o desde el día que ellas determinen'],
        [art('7'), '<strong>Eficacia temporal</strong>: se aplican a las consecuencias de las relaciones existentes; <strong>no son retroactivas</strong>, sean o no de orden público, salvo disposición en contrario, y la retroactividad no puede afectar derechos constitucionales. Las nuevas leyes supletorias no se aplican a contratos en curso, salvo las más favorables al consumidor'],
        [art('8'), '<strong>Inexcusabilidad</strong>: la ignorancia de las leyes no sirve de excusa, salvo que el ordenamiento lo autorice'],
        [art('13'), '<strong>Renuncia</strong>: prohibida la renuncia general de las leyes; los efectos pueden renunciarse en el caso particular salvo prohibición (no se puede renunciar a reclamar alimentos)'],
      ])}`,
    labs: [{ type: 'order', kind: 'Ordenar', title: 'Ordená las etapas de formación de una ley', items: ['Iniciativa', 'Discusión', 'Sanción', 'Promulgación', 'Publicación', 'Vigencia'], explain: '<p>Las tres primeras ocurren en el Congreso; la promulgación, en el Ejecutivo; la publicación, en el Boletín Oficial.</p>' }],
    quiz: [
      { q: 'Si una ley no dice desde cuándo rige, entra en vigencia…', o: ['el día de su publicación', 'después del octavo día de su publicación oficial', 'a los 30 días', 'cuando el juez la aplica'], a: 1, e: 'Art. 5 CCyC.' },
      { q: 'El Poder Ejecutivo promulga tácitamente una ley si no la observa en…', o: ['5 días hábiles', '10 días útiles', '30 días corridos', '1 año'], a: 1, e: 'Art. 80 CN.' },
      { q: 'Si el Ejecutivo veta una ley, el Congreso puede insistir con…', o: ['mayoría simple', 'mayoría absoluta', 'dos tercios de ambas Cámaras', 'unanimidad'], a: 2, e: 'Art. 83 CN.' },
      { q: 'Las leyes procesales (de forma) las dictan…', o: ['el Congreso', 'las provincias', 'la Corte Suprema', 'los municipios'], a: 1, e: 'Las de fondo las dicta el Congreso (art. 75 inc. 12).' },
      { q: 'Las leyes son retroactivas si son de orden público.', o: ['Verdadero', 'Falso'], a: 1, e: 'Art. 7: no son retroactivas, sean o no de orden público, salvo disposición en contrario.' },
      { q: 'Las normas legales de los contratos son en general…', o: ['imperativas', 'supletorias de la voluntad de las partes', 'penales', 'procesales'], a: 1, e: 'Art. 962 CCyC.' },
      { q: '¿Cuál de estas materias NO puede ser objeto de iniciativa popular?', o: ['Educación', 'Tributos', 'Transporte', 'Salud'], a: 1, e: 'Tampoco reforma constitucional, tratados, presupuesto ni materia penal.' },
      { q: 'Un extranjero de paso por el país está obligado por las leyes argentinas.', o: ['Verdadero', 'Falso'], a: 0, e: 'Art. 4: también los transeúntes.' },
      { q: 'La derogación tácita se produce cuando…', o: ['la ley deja de cumplirse', 'una ley posterior es incompatible con la anterior', 'el juez la declara inconstitucional', 'pasa un año'], a: 1, e: 'La posterior deroga a la anterior.' },
      { q: 'Se puede renunciar en general a todas las leyes en un contrato.', o: ['Verdadero', 'Falso'], a: 1, e: 'Art. 13: está prohibida la renuncia general.' },
    ],
    develop: [
      { q: 'Describí las etapas de formación de una ley nacional.', a: '<p><strong>Iniciativa</strong>: proponen los legisladores, el Poder Ejecutivo o los ciudadanos (iniciativa popular, art. 39). <strong>Discusión</strong>: en comisiones y en el plenario de cada Cámara. <strong>Sanción</strong>: aprobación por ambas Cámaras (arts. 78 y 81). <strong>Promulgación</strong>: el Ejecutivo la aprueba en forma expresa o tácita (10 días útiles, art. 80) o la veta; con 2/3 de ambas Cámaras se insiste (art. 83). <strong>Publicación</strong>: en el Boletín Oficial. <strong>Vigencia</strong>: desde la fecha que fije o después del octavo día de publicada (art. 5 CCyC).</p>' },
      { q: 'Explicá la diferencia entre leyes imperativas y supletorias y qué es el fraude a la ley.', a: '<p>Las <strong>imperativas</strong> se imponen aun contra la voluntad de las partes porque en ellas está interesado el orden público (art. 12 CCyC). Las <strong>supletorias</strong> solo suplen el silencio de las partes, que pueden pactar otra cosa, como la mayoría de las normas de contratos (art. 962). Hay <strong>fraude a la ley</strong> cuando se usa una norma para obtener un resultado análogo al que prohíbe una norma imperativa; el acto queda sometido a la norma que se quiso eludir.</p>' },
      { q: '¿Qué dice el CCyC sobre la eficacia temporal de las leyes?', a: '<p>Art. 7: desde su vigencia se aplican a las consecuencias de las relaciones y situaciones jurídicas existentes. No tienen efecto retroactivo, sean o no de orden público, salvo disposición en contrario, y esa retroactividad no puede afectar derechos constitucionales. Las nuevas leyes supletorias no se aplican a los contratos en curso, salvo las más favorables al consumidor.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Cuarta parte: la ley, clasificaciones, formación, derogación y arts. 4, 5, 7, 8, 12, 13 y 962 CCyC.'] }],
  },

  {
    id: 'decretos-codigo-y-plazos',
    module: 'u1',
    title: 'Decretos, resoluciones, el Código Civil y Comercial y los plazos',
    keywords: 'decretos autónomos reglamentarios delegados art 76 necesidad y urgencia DNU art 99 inc 3 comisión bicameral ley 26122 decreto ley de facto ordenanzas concejo deliberante resoluciones codificación código napoleón Vélez Sarsfield 1869 código civil y comercial ley 26994 vigencia 1 agosto 2015 2671 artículos libros principios plazos art 6 medianoche fecha a fecha inhábiles',
    tldr: 'Los <strong>decretos</strong> los dicta el Ejecutivo: autónomos, reglamentarios, delegados y <mark>de necesidad y urgencia</mark> (prohibidos en materia penal, tributaria, electoral y de partidos). El <strong>Código Civil y Comercial</strong> (Ley 26.994) rige desde el <mark>1 de agosto de 2015</mark>. Los plazos en días se cuentan <strong>desde el día siguiente</strong> y corren también los inhábiles (art. 6).',
    goals: ['Clasificar los decretos y explicar el régimen de los DNU.', 'Diferenciar DNU y decreto ley; ordenanzas y resoluciones.', 'Conocer la historia y estructura del Código Civil y Comercial.', 'Contar plazos según el art. 6 del CCyC.'],
    body: `
      <h2>Decretos</h2>
      <p>Son las normas que dicta el Poder Ejecutivo según sus atribuciones del ${art('99', 'CN')}.</p>
      ${lab(0)}
      ${table(['Decreto', 'Qué es'], [
        ['<strong>Autónomo</strong>', 'Ejercicio de una función propia del Ejecutivo (nombrar empleados de la administración, art. 99 inc. 7)'],
        ['<strong>Reglamentario</strong>', 'Instrucciones y reglamentos para ejecutar las leyes, sin alterar su espíritu (art. 99 inc. 2)'],
        ['<strong>Delegado</strong>', 'Función legislativa delegada por el Congreso, solo en materias de administración o emergencia, con plazo y bases (art. 76)'],
        ['<strong>De necesidad y urgencia</strong>', 'El Ejecutivo legisla cuando circunstancias excepcionales impiden seguir el trámite ordinario (art. 99 inc. 3)'],
      ])}
      <h3>Régimen de los DNU</h3>
      <ul>
        <li>La regla es que el Ejecutivo <strong>no puede</strong> dictar disposiciones legislativas, bajo pena de nulidad absoluta.</li>
        <li>Excepción: circunstancias excepcionales que impidan el trámite de las leyes.</li>
        <li>Nunca en materia <strong>penal, tributaria, electoral o de partidos políticos</strong>.</li>
        <li>Se decide en acuerdo general de ministros, que lo refrendan con el Jefe de Gabinete; este lo eleva en <strong>10 días</strong> a la <strong>Comisión Bicameral Permanente</strong> (8 diputados y 8 senadores), que dictamina y lo eleva a cada Cámara.</li>
        <li>Las Cámaras lo aceptan o rechazan sin poder modificarlo; según la Ley 26.122, <strong>solo el rechazo de ambas</strong> lo deroga.</li>
      </ul>
      ${note('<strong>DNU ≠ decreto ley</strong>. El DNU lo dicta un Ejecutivo elegido democráticamente, dentro de la Constitución y con control del Congreso. El decreto ley lo dicta un gobierno <em>de facto</em> cuando el Congreso no funciona.', 'exam')}
      <h3>Ordenanzas y resoluciones</h3>
      <p>La <strong>ordenanza</strong> es la norma general de los municipios, dictada por su Concejo Deliberante (en Tucumán, Ley Orgánica de Municipalidades 5.529). Las <strong>resoluciones</strong> las dicta una autoridad administrativa dentro de su competencia: están por debajo de leyes y decretos, pero por su flexibilidad tienen gran impacto práctico.</p>

      <h2>La codificación y el Código Civil y Comercial</h2>
      <p>Codificar es reunir las leyes de una materia en un cuerpo orgánico y sistemático. El movimiento tomó fuerza con el <strong>Código Napoleón</strong> (1804). En la Argentina, el Congreso dicta los códigos de fondo (${art('75 inc. 12', 'CN')}) y las provincias los aplican y dictan los procesales.</p>
      ${table(['Año', 'Hecho'], [
        ['1859 / 1862', 'Código de Comercio (Acevedo y Vélez Sarsfield), adoptado para toda la Nación en 1862'],
        ['1869', 'Código Civil de Dalmacio Vélez Sarsfield'],
        ['2011', 'Decreto 191/11: Comisión de Reforma (Lorenzetti, Highton de Nolasco, Kemelmajer de Carlucci)'],
        ['2014', 'Ley 26.994: aprueba el Código Civil y Comercial unificado y deroga los dos códigos'],
        ['1 de agosto de 2015', 'Entra en vigencia (la Ley 27.077 adelantó la fecha prevista del 1/1/2016)'],
      ])}
      <p>Tiene <strong>2.671 artículos</strong>: un Título Preliminar y seis libros (Parte general; Relaciones de familia; Derechos personales; Derechos reales; Transmisión de derechos por causa de muerte; Disposiciones comunes). Mantuvo leyes especiales como la de Sociedades (19.550, reformada), Concursos y Quiebras (24.522) y Seguros (17.418).</p>
      <p>Sus principios: identidad cultural latinoamericana, <strong>constitucionalización del derecho privado</strong>, igualdad y no discriminación, derechos individuales y colectivos, sociedad multicultural (matrimonio igualitario, uniones convivenciales) y seguridad jurídica en las transacciones.</p>

      <h2>Cómo se cuentan los plazos (art. 6 CCyC)</h2>
      ${table(['Plazo', 'Regla'], [
        ['Día', 'De medianoche a medianoche'],
        ['En días', 'El día inicial se excluye: se empieza a contar al siguiente, sin importar la hora de la notificación'],
        ['En meses o años', 'De fecha a fecha; si en el mes del vencimiento no existe ese día, vence el último día del mes'],
        ['Vencimiento', 'A las 24 horas del último día'],
        ['Días inhábiles', '<strong>Se cuentan</strong>: el cómputo civil es de días completos y continuos'],
        ['En horas', 'La hora inicial se excluye'],
      ])}
      ${note('Ejemplo: un plazo de 1 mes que empieza el 31 de enero vence el 28 (o 29) de febrero. Las leyes procesales y administrativas suelen contar solo días hábiles y prever un plazo de gracia de dos horas el día siguiente; el CCyC no lo hace como regla general.', 'tip')}`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Qué clase de decreto es?', buckets: ['Autónomo', 'Reglamentario', 'Delegado', 'De necesidad y urgencia'], items: [
      { t: 'El Presidente nombra a un empleado de la administración pública', b: 0 },
      { t: 'El Ejecutivo fija cómo se aplica una ley recién sancionada', b: 1 },
      { t: 'El Congreso autoriza al Ejecutivo a legislar sobre una emergencia por un año', b: 2 },
      { t: 'Ante una crisis, el Ejecutivo modifica una ley sin pasar por el Congreso', b: 3, why: 'Lo controla después la Comisión Bicameral.' },
      { t: 'El Ejecutivo dicta el reglamento de la Ley de Contrato de Trabajo', b: 1 },
    ] }],
    quiz: [
      { q: 'Un DNU NO puede dictarse en materia…', o: ['económica', 'tributaria', 'laboral', 'de transporte'], a: 1, e: 'Tampoco penal, electoral ni de partidos políticos.' },
      { q: 'El Jefe de Gabinete eleva el DNU a la Comisión Bicameral Permanente dentro de…', o: ['24 horas', '10 días', '30 días', '1 año'], a: 1, e: 'Art. 99 inc. 3.' },
      { q: 'Según la Ley 26.122, un DNU queda derogado cuando…', o: ['lo rechaza una Cámara', 'lo rechazan ambas Cámaras', 'pasan 60 días', 'lo observa la Comisión'], a: 1, e: 'Las Cámaras no pueden modificarlo.' },
      { q: 'El decreto ley es…', o: ['un DNU con acuerdo de ministros', 'una norma legislativa de un gobierno de facto', 'un decreto reglamentario', 'una ley provincial'], a: 1, e: 'Se dicta cuando el Congreso no funciona.' },
      { q: 'El Código Civil y Comercial entró en vigencia el…', o: ['1/1/2016', '1/8/2015', '7/10/2014', '1/1/2015'], a: 1, e: 'La Ley 27.077 adelantó la fecha.' },
      { q: 'Un plazo de 10 días notificado el lunes a las 9 empieza a contarse…', o: ['el lunes a las 9', 'el martes a la medianoche (desde el inicio del martes)', 'el próximo día hábil a las 9', 'cuando lo decida el juez'], a: 1, e: 'Art. 6: se excluye el día inicial.' },
      { q: 'En el cómputo civil de los plazos, los domingos y feriados…', o: ['no se cuentan', 'se cuentan', 'cuentan doble', 'solo si son el último día'], a: 1, e: 'Días completos y continuos.' },
      { q: 'Las ordenanzas las dicta…', o: ['el Concejo Deliberante municipal', 'el Congreso', 'el Gobernador', 'un ministerio'], a: 0, e: 'Norma general de rango inferior a la ley.' },
    ],
    develop: [
      { q: 'Clasificá los decretos del Poder Ejecutivo y explicá el régimen de los DNU.', a: '<p><strong>Autónomos</strong> (función propia, art. 99 inc. 7), <strong>reglamentarios</strong> (ejecutar las leyes sin alterar su espíritu, art. 99 inc. 2), <strong>delegados</strong> (por delegación del Congreso en materias de administración o emergencia, con plazo y bases, art. 76) y <strong>de necesidad y urgencia</strong> (art. 99 inc. 3). El Ejecutivo no puede legislar salvo circunstancias excepcionales que impidan el trámite ordinario, nunca en materia penal, tributaria, electoral o de partidos. Se dicta en acuerdo de ministros con el Jefe de Gabinete, que lo eleva en 10 días a la Comisión Bicameral Permanente; esta dictamina y cada Cámara lo acepta o rechaza sin modificarlo. Solo el rechazo de ambas lo deroga (Ley 26.122).</p>' },
      { q: 'Explicá cómo se cuentan los plazos según el art. 6 del CCyC.', a: '<p>El día va de medianoche a medianoche. En los plazos en días se excluye el día inicial y se cuenta desde el siguiente. Los de meses o años se cuentan de fecha a fecha; si no existe el día equivalente, vence el último día del mes. Los plazos vencen a las 24 horas del último día. El cómputo es de días completos y continuos: se cuentan los inhábiles. En los plazos en horas se excluye la hora inicial. Las leyes o las partes pueden disponer otro cómputo.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Decretos, DNU, ordenanzas, resoluciones, codificación, Código Civil y Comercial y art. 6 CCyC.'] }],
  },
];
