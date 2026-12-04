/* Unidad 5: La Constitución Nacional. Sistema normativo. Apunte de la Dra. Fabiana Valera. */
import { note, def, table, art, linea, lab } from '../redaccion.js';
import { PIRAMIDE } from './piramide.js';

const FUENTE = { title: 'La Constitución Nacional. Sistema normativo', ref: 'Dra. Fabiana Valera, cátedra de Legislación UTN-FRT' };

export default [
  {
    id: 'constitucion-concepto-e-historia',
    module: 'u5',
    title: 'Qué es una Constitución y cómo se hizo la nuestra',
    keywords: 'constitución concepto carta magna ley de leyes antecedentes asamblea año XIII estatuto 1815 congreso tucumán 1816 reglamento 1817 constitución 1819 1826 pactos preexistentes pacto federal acuerdo san nicolás santa fe 1853 urquiza pacto san josé de flores 1860 reformas 1866 1898 1949 1957 1994 artículo 30 convención constituyente estructura preámbulo',
    tldr: 'La Constitución es la <mark>ley fundamental</mark> a la que se someten gobernantes y gobernados: organiza el país y protege los derechos. La nuestra se sancionó en <strong>1853</strong> en Santa Fe, tras los fracasos unitarios de 1819 y 1826, y se reformó en 1860, 1866, 1898, 1949 (derogada), 1957 y <mark>1994</mark>. Se reforma por el <strong>art. 30</strong>: el Congreso declara la necesidad con 2/3 y una Convención Constituyente la hace.',
    goals: ['Definir Constitución.', 'Ordenar los antecedentes hasta 1853 y las reformas posteriores.', 'Explicar el procedimiento de reforma del art. 30.', 'Describir la estructura de la Constitución y el Preámbulo.'],
    body: `
      <h2>Concepto</h2>
      ${def('Constitución', 'La ley fundamental a la que deben someterse gobernantes y gobernados, cuyo objetivo principal es organizar un país y consagrar y proteger los derechos de sus habitantes.', 'Apunte de la cátedra')}
      <p>Es la <strong>ley suprema</strong>: las demás normas deben adecuarse a ella y ninguna puede contradecirla. También se la llama <em>Carta Magna</em> o <em>Ley de leyes</em>; su estudio es la base del Derecho Constitucional.</p>

      <h2>Antecedentes</h2>
      <p>Desde 1810 se buscó organizar el país, pero la guerra de independencia y los desacuerdos entre provincias demoraron la Constitución hasta 1853.</p>
      ${linea([
        ['1813', 'Asamblea del Año XIII: quería declarar la independencia y dictar una constitución; tomó medidas trascendentes pero no cumplió ese objetivo'],
        ['1815', 'Estatuto Provisional: declaraba derechos y dividía los poderes'],
        ['1816', 'Congreso de Tucumán: declara la independencia el 9 de julio'],
        ['1817', 'Reglamento Provisorio'],
        ['1819', 'Constitución de las Provincias Unidas en Sud América: fracasa por unitaria'],
        ['1826', 'Nueva Constitución: también fracasa por unitaria'],
        ['1820-1852', 'Pactos preexistentes entre provincias: del Pilar, del Cuadrilátero, Pacto Federal, Acuerdo de San Nicolás'],
        ['1 de mayo de 1853', 'El Congreso Constituyente de Santa Fe sanciona la Constitución (Urquiza la promulga el 25 de mayo). Buenos Aires no la jura'],
        ['1859-1860', 'Tras Cepeda, Pacto de San José de Flores: Buenos Aires revisa el texto y jura la Constitución reformada (primera reforma)'],
      ])}
      ${lab(0)}

      <h2>Las reformas</h2>
      ${table(['Año', 'Qué cambió'], [
        ['1860', 'Incorporación de Buenos Aires (primera reforma)'],
        ['1866', 'Arts. 4 y 67 inc. 1: la Nación conserva los derechos de exportación para afrontar la Guerra del Paraguay'],
        ['1898', 'Aumenta la base de representación de los diputados y el número de ministerios'],
        ['1949', 'Derechos del trabajador, la familia, la ancianidad y la educación; función social de la propiedad; reelección indefinida. <strong>Dejada sin efecto en 1955</strong>'],
        ['1957', 'Art. <strong>14 bis</strong>: derechos del trabajador, de los gremios y de la seguridad social'],
        ['1994', 'Mandato presidencial de 4 años con una reelección; Jefe de Gabinete; autonomía de la Ciudad de Buenos Aires; iniciativa popular; Defensor del Pueblo, Auditoría General, Consejo de la Magistratura y Ministerio Público; ambiente, consumidor, hábeas data, hábeas corpus y amparo'],
      ])}
      <h3>Cómo se reforma (art. 30)</h3>
      <p>La Constitución puede reformarse en el todo o en cualquiera de sus partes. Hacen falta dos pasos:</p>
      <ol><li>El <strong>Congreso declara la necesidad</strong> de la reforma con el voto de las <strong>dos terceras partes</strong> de los miembros de cada Cámara.</li><li>Una <strong>Convención Constituyente</strong>, convocada a ese efecto, la realiza.</li></ol>
      ${note('El Congreso no reforma la Constitución: solo declara que hace falta. La reforma la hace la Convención. Por eso se dice que es una Constitución <strong>rígida</strong>.', 'exam')}

      <h2>Estructura</h2>
      <p>Un <strong>Preámbulo</strong> y <strong>129 artículos</strong> en dos partes:</p>
      ${table(['Parte', 'Contenido'], [['Primera parte', 'Capítulo I: Declaraciones, derechos y garantías. Capítulo II (desde 1994): Nuevos derechos y garantías'], ['Segunda parte', 'Autoridades de la Nación: gobierno federal (Poderes Legislativo, Ejecutivo y Judicial) y gobiernos de provincia']])}
      <h3>El Preámbulo</h3>
      ${table(['Pregunta', 'Respuesta'], [['¿Quiénes?', 'Los representantes del pueblo'], ['¿Cómo?', 'Reunidos en Congreso General Constituyente'], ['¿Por qué?', 'Por voluntad y elección de las provincias y en cumplimiento de pactos preexistentes'], ['¿Para qué?', 'Constituir la unión nacional, afianzar la justicia, consolidar la paz interior, proveer a la defensa común, promover el bienestar general y asegurar los beneficios de la libertad'], ['¿Para quiénes?', 'Para nosotros, para nuestra posteridad y para todos los hombres del mundo que quieran habitar el suelo argentino']])}`,
    labs: [{ type: 'order', kind: 'Línea de tiempo', title: 'Ordená el camino hasta la Constitución', items: ['Asamblea del Año XIII', 'Declaración de la independencia en Tucumán', 'Constitución unitaria de 1819', 'Constitución unitaria de 1826', 'Acuerdo de San Nicolás', 'Sanción de la Constitución en Santa Fe', 'Buenos Aires jura la Constitución reformada'], explain: '<p>1813, 1816, 1819, 1826, 1852, 1853 y 1860.</p>' }],
    quiz: [
      { q: 'La Constitución Nacional fue sancionada en…', o: ['1810, en Buenos Aires', '1816, en Tucumán', '1853, en Santa Fe', '1860, en Buenos Aires'], a: 2, e: 'El 1 de mayo de 1853; Urquiza la promulgó el 25 de mayo.' },
      { q: 'Las constituciones de 1819 y 1826 fracasaron por…', o: ['ser federales', 'ser unitarias', 'no tener Preámbulo', 'ser demasiado largas'], a: 1, e: 'No se ajustaban a una realidad que exigía menos centralismo.' },
      { q: 'Para reformar la Constitución, el Congreso…', o: ['la reforma con mayoría simple', 'declara la necesidad con 2/3 de cada Cámara y la hace una Convención Constituyente', 'la reforma con 2/3', 'llama a un plebiscito obligatorio'], a: 1, e: 'Art. 30.' },
      { q: 'El art. 14 bis se incorporó en la reforma de…', o: ['1949', '1957', '1994', '1860'], a: 1, e: 'La de 1949, que tenía derechos sociales, fue dejada sin efecto.' },
      { q: 'La reforma de 1994 creó la figura del Jefe de Gabinete de Ministros.', o: ['Verdadero', 'Falso'], a: 0, e: 'Junto con el Consejo de la Magistratura, el Defensor del Pueblo y otros.' },
      { q: 'Los “pactos preexistentes” que menciona el Preámbulo son…', o: ['tratados con España', 'acuerdos entre provincias de 1820 a 1852', 'convenios de la OIT', 'leyes del Congreso'], a: 1, e: 'Pacto Federal, Acuerdo de San Nicolás, etc.' },
      { q: 'La primera parte de la Constitución trata de…', o: ['las autoridades de la Nación', 'declaraciones, derechos y garantías', 'los gobiernos de provincia', 'el Poder Judicial'], a: 1, e: 'La segunda trata de las autoridades.' },
      { q: 'La reforma de 1866 tuvo que ver con…', o: ['la Guerra del Paraguay y los derechos de exportación', 'el voto femenino', 'la autonomía de la Ciudad', 'los derechos del trabajador'], a: 0, e: 'Arts. 4 y 67 inc. 1.' },
    ],
    develop: [
      { q: 'Definí Constitución y explicá el procedimiento de reforma de la Constitución Nacional.', a: '<p>Es la ley fundamental a la que deben someterse gobernantes y gobernados, que organiza el país y consagra y protege los derechos de sus habitantes; es ley suprema y ninguna norma puede contradecirla. Según el art. 30 puede reformarse en el todo o en cualquiera de sus partes: el Congreso declara la necesidad de la reforma con el voto de 2/3 de los miembros de cada Cámara, y la reforma la realiza una Convención Constituyente convocada a ese efecto.</p>' },
      { q: 'Nombrá las reformas constitucionales y qué incorporó cada una.', a: '<p>1860: incorporación de Buenos Aires. 1866: derechos de exportación (Guerra del Paraguay). 1898: más diputados y ministerios. 1949: derechos sociales y reelección indefinida, dejada sin efecto en 1955. 1957: art. 14 bis. 1994: mandato de 4 años con una reelección, Jefe de Gabinete, autonomía de la CABA, iniciativa popular, Defensor del Pueblo, Auditoría General, Consejo de la Magistratura, Ministerio Público, ambiente, consumidor, hábeas data, hábeas corpus y amparo.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Concepto, antecedentes, reformas, art. 30, estructura y Preámbulo.'] }],
  },

  {
    id: 'derechos-garantias-y-forma-de-gobierno',
    module: 'u5',
    title: 'Derechos, garantías y forma de gobierno',
    keywords: 'declaraciones derechos garantías explícitos 14 20 implícitos 33 nuevos derechos 37 39 41 42 civiles patrimoniales políticos sociales artículo 18 43 juez natural debido proceso irretroactividad domicilio correspondencia amparo hábeas corpus hábeas data artículo 1 representativa republicana federal soberanía popular división de poderes periodicidad responsabilidad publicidad igualdad art 16 art 5 121 126',
    tldr: 'La primera parte de la Constitución tiene <strong>declaraciones</strong> (principios), <strong>derechos</strong> (facultades exigibles, explícitos en los arts. 14 a 20 e implícitos en el 33) y <mark>garantías</mark> (medios para protegerlos, sobre todo en los arts. 18 y 43). El art. 1 adopta la forma <mark>representativa, republicana y federal</mark>.',
    goals: ['Distinguir declaraciones, derechos y garantías.', 'Clasificar los derechos en civiles, patrimoniales, políticos y sociales.', 'Enumerar las garantías del art. 18.', 'Explicar qué significa que el gobierno sea representativo, republicano y federal.'],
    body: `
      <h2>Declaraciones, derechos y garantías</h2>
      ${table(['Qué son', 'Ejemplo'], [
        ['<strong>Declaraciones</strong>: enuncian los principios generales de la organización política y los rasgos que distinguen al Estado', 'Art. 1: forma representativa, republicana y federal'],
        ['<strong>Derechos</strong>: facultades de las personas que, reconocidas por la Constitución, se pueden exigir', 'Explícitos (arts. 14 a 20), implícitos (art. 33) y nuevos derechos de 1994 (arts. 37, 39, 41, 42)'],
        ['<strong>Garantías</strong>: medios institucionales para proteger el ejercicio de los derechos', 'Arts. 18 y 43: debido proceso, amparo, hábeas corpus, hábeas data'],
      ])}
      ${note('Los derechos <strong>implícitos</strong> (art. 33) no están enumerados pero nacen de la soberanía del pueblo y la forma republicana: la lista de los arts. 14 a 20 no es cerrada.', 'tip')}
      <h3>Clasificación de los derechos</h3>
      ${lab(0)}
      ${table(['Derechos', 'Qué comprenden', 'Ejemplos'], [
        ['Civiles', 'Los inherentes a la persona como tal', 'Vida, integridad física, honor, nombre, intimidad, tránsito, expresión, reunión, asociación, petición'],
        ['Patrimoniales', 'La relación de las personas con los bienes de valor económico', 'Propiedad, contratar, comerciar, ejercer industria lícita'],
        ['Políticos', 'Intervenir en el poder, por sí o por representantes', 'Elegir y ser elegido, afiliarse a un partido, iniciativa y consulta popular'],
        ['Sociales', 'Los de la persona como parte de un grupo (por su actividad o porque necesita protección especial)', 'Derechos laborales, sindicales y de la seguridad social'],
      ])}
      <h3>Las garantías del art. 18</h3>
      <ul>
        <li><strong>Irretroactividad de la ley penal</strong>: nadie puede ser penado sin ley anterior al hecho.</li>
        <li><strong>Juez natural</strong>: el designado legalmente antes de que ocurrieran los hechos.</li>
        <li><strong>Debido proceso</strong>: acceso a la justicia y a una decisión justa y oportuna.</li>
        <li><strong>Inviolabilidad del domicilio</strong>: solo se entra con orden de allanamiento de autoridad competente.</li>
        <li><strong>Inviolabilidad de la correspondencia</strong>.</li>
      </ul>
      <p>El ${art('43', 'CN')} (1994) agrega el <strong>amparo</strong>, el <strong>hábeas corpus</strong> (protege la libertad física) y el <strong>hábeas data</strong> (permite conocer y corregir los datos propios en registros).</p>

      <h2>La forma de gobierno (art. 1)</h2>
      <p>La Nación adopta la forma <strong>representativa, republicana y federal</strong>.</p>
      <h3>Representativa</h3>
      <p>El pueblo no gobierna directamente sino por medio de sus representantes, elegidos por sufragio (${art('22', 'CN')}: el pueblo no delibera ni gobierna sino por medio de sus representantes).</p>
      <h3>Republicana</h3>
      ${table(['Rasgo', 'Significa'], [
        ['Soberanía popular', 'El poder reside en el pueblo, que delega su ejercicio'],
        ['División de poderes', 'Ejecutivo, Legislativo y Judicial, para que el poder no se concentre'],
        ['Periodicidad', 'Cada función se ejerce por un tiempo fijado de antemano'],
        ['Responsabilidad', 'Los funcionarios rinden cuentas y responden ante la justicia'],
        ['Publicidad de los actos', 'Los actos de gobierno son públicos, para que el pueblo los controle'],
        ['Igualdad ante la ley', 'Sin privilegios especiales (art. 16)'],
      ])}
      <h3>Federal</h3>
      <p>Coexisten un gobierno nacional y gobiernos provinciales con atribuciones distintas. Las provincias <strong>conservan todo el poder no delegado</strong> a la Nación (${art('121', 'CN')}), dictan su propia constitución e instituciones (${art('5', 'CN')}), y no ejercen los poderes delegados a la Nación (${art('126', 'CN')}).</p>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Qué clase de derecho es?', buckets: ['Civil', 'Patrimonial', 'Político', 'Social'], items: [
      { t: 'Derecho a la intimidad', b: 0 },
      { t: 'Derecho de propiedad', b: 1 },
      { t: 'Derecho a elegir y ser elegido', b: 2 },
      { t: 'Derecho a una jubilación', b: 3 },
      { t: 'Libertad de comerciar', b: 1 },
      { t: 'Libertad de expresión', b: 0 },
      { t: 'Derecho de huelga', b: 3 },
      { t: 'Afiliarse a un partido político', b: 2 },
    ] }],
    quiz: [
      { q: 'Los derechos implícitos están en el art. …', o: ['14', '18', '33', '43'], a: 2, e: 'No se enumeran, pero se desprenden del orden constitucional.' },
      { q: 'Las garantías son…', o: ['principios generales de la organización política', 'medios para proteger el ejercicio de los derechos', 'los poderes del Estado', 'los tratados internacionales'], a: 1, e: 'Sobre todo en los arts. 18 y 43.' },
      { q: 'El derecho de propiedad es un derecho…', o: ['civil', 'patrimonial', 'político', 'social'], a: 1, e: 'Relación de las personas con bienes de valor económico.' },
      { q: '¿Cuál NO es una garantía del art. 18?', o: ['Juez natural', 'Inviolabilidad del domicilio', 'Irretroactividad de la ley penal', 'Derecho al voto'], a: 3, e: 'El voto es un derecho político.' },
      { q: 'El hábeas data protege…', o: ['la libertad física', 'el acceso y corrección de los datos propios en registros', 'la propiedad', 'el derecho de huelga'], a: 1, e: 'El hábeas corpus protege la libertad física.' },
      { q: 'Que el pueblo no gobierne sino por medio de sus representantes corresponde a la forma…', o: ['representativa', 'republicana', 'federal', 'unitaria'], a: 0, e: 'Art. 22.' },
      { q: 'Las provincias conservan todo el poder no delegado a la Nación.', o: ['Verdadero', 'Falso'], a: 0, e: 'Art. 121.' },
      { q: 'La periodicidad de las funciones es un rasgo de la forma…', o: ['representativa', 'republicana', 'federal', 'monárquica'], a: 1, e: 'Junto con división de poderes, responsabilidad, publicidad, igualdad y soberanía popular.' },
    ],
    develop: [
      { q: 'Diferenciá declaraciones, derechos y garantías, con un ejemplo de cada uno.', a: '<p>Las <strong>declaraciones</strong> enuncian los principios de la organización política (art. 1: forma representativa, republicana y federal). Los <strong>derechos</strong> son facultades de las personas que, reconocidas por la Constitución, son exigibles: explícitos (arts. 14 a 20, como la libertad de expresión), implícitos (art. 33) y nuevos (arts. 37 a 42). Las <strong>garantías</strong> son medios para proteger esos derechos: el debido proceso del art. 18 o el amparo del art. 43.</p>' },
      { q: 'Explicá qué significa que la Argentina adopte la forma de gobierno representativa, republicana y federal.', a: '<p><strong>Representativa</strong>: el pueblo gobierna por medio de representantes elegidos (art. 22). <strong>Republicana</strong>: soberanía popular, división de poderes, periodicidad de las funciones, responsabilidad de los funcionarios, publicidad de los actos e igualdad ante la ley. <strong>Federal</strong>: coexisten el gobierno nacional y los provinciales; las provincias conservan todo el poder no delegado (art. 121) y dictan su propia constitución (art. 5).</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Declaraciones, derechos y garantías; clasificación de los derechos; art. 18; sistema de gobierno.'] }],
  },

  {
    id: 'los-tres-poderes',
    module: 'u5',
    title: 'Los tres poderes del gobierno nacional',
    keywords: 'poder ejecutivo presidente vicepresidente requisitos argentino nativo 4 años reelección art 90 segunda vuelta 45% 40% 10 puntos art 99 jefe de gabinete ministros poder legislativo congreso bicameral art 44 diputados 25 años 4 años mitades senado 3 por provincia 30 años 6 años tercios art 75 atribuciones juicio político poder judicial corte suprema 8 años abogado buena conducta consejo de la magistratura terna senado 2/3 jurado de enjuiciamiento',
    tldr: 'El <strong>Ejecutivo</strong> es unipersonal: el Presidente, elegido con el Vice por <mark>4 años con una reelección</mark>. El <strong>Legislativo</strong> es un Congreso bicameral: Diputados (pueblo, 4 años) y Senado (provincias, 3 por distrito, 6 años). El <strong>Judicial</strong> lo encabeza la Corte Suprema; los jueces duran <mark>mientras dure su buena conducta</mark>.',
    goals: ['Describir cómo se elige el Presidente y sus principales atribuciones.', 'Comparar la Cámara de Diputados y el Senado.', 'Explicar cómo se nombra y remueve a los jueces.'],
    body: `
      <h2>Poder Ejecutivo</h2>
      <p>Es <strong>unipersonal</strong>: lo desempeña el Presidente de la Nación, que administra el país y hace cumplir las leyes.</p>
      <ul>
        <li><strong>Requisitos</strong>: argentino nativo o hijo de argentino nativo, y las demás condiciones para ser senador.</li>
        <li><strong>Vicepresidente</strong>: reemplaza al Presidente (enfermedad, ausencia, muerte, renuncia o destitución) y preside el Senado, donde solo vota en caso de empate (${art('57', 'CN')}).</li>
        <li><strong>Duración</strong>: 4 años, con reelección o sucesión recíproca por un solo período consecutivo (${art('90', 'CN')}).</li>
        <li><strong>Elección</strong>: fórmula conjunta, voto directo, el país como distrito único. Gana en primera vuelta con el <strong>45 %</strong>, o con el <strong>40 % y 10 puntos</strong> de diferencia sobre el segundo; si no, hay segunda vuelta.</li>
        <li><strong>Atribuciones</strong> (${art('99', 'CN')}): jefe supremo de la Nación y responsable político de la administración, participa en la sanción de las leyes, nombra magistrados, indulta o conmuta penas, comandante en jefe de las Fuerzas Armadas.</li>
      </ul>
      <p>El <strong>Jefe de Gabinete</strong>, nombrado por el Presidente, es responsable de la administración del país y puede ser removido por la mayoría absoluta de cada Cámara. Los <strong>ministros</strong> despachan los negocios de la Nación en su área.</p>

      <h2>Poder Legislativo</h2>
      <p>Lo ejerce el <strong>Congreso</strong>, bicameral (${art('44', 'CN')}): discute y sanciona las leyes.</p>
      ${lab(0)}
      <p>Atribuciones del Congreso (${art('75', 'CN')}), entre muchas: legislar en materia aduanera, establecer impuestos, dictar los códigos Civil, Comercial, Penal, de Minería y del Trabajo y la Seguridad Social, contraer empréstitos, sellar moneda, fijar los límites de la Nación, crear tribunales, aprobar tratados, declarar el estado de sitio y la intervención federal.</p>

      <h2>Poder Judicial</h2>
      <p>Lo ejercen la <strong>Corte Suprema de Justicia de la Nación</strong> y los demás tribunales que establezca la ley. La Corte conoce las causas sobre puntos regidos por la Constitución y las leyes de la Nación.</p>
      ${table(['', 'Corte Suprema', 'Jueces inferiores'], [
        ['Requisitos', 'Abogado con 8 años de ejercicio y las condiciones para ser senador', 'Según la ley'],
        ['Nombramiento', 'El Presidente, con acuerdo de los <strong>2/3 de los senadores presentes</strong>', 'El Presidente, con acuerdo del Senado, de una <strong>terna vinculante</strong> del Consejo de la Magistratura'],
        ['Duración', 'Mientras dure su buena conducta', 'Mientras dure su buena conducta'],
        ['Remoción', '<strong>Juicio político</strong>', '<strong>Jurado de Enjuiciamiento</strong>'],
      ])}
      ${note('En el juicio político, <strong>Diputados acusa</strong> y el <strong>Senado juzga</strong>.', 'exam')}`,
    labs: [{ type: 'cuadro', title: 'Completá el cuadro de los cargos', intro: 'Elegí el dato que corresponde a cada cargo.', head: ['Cargo', 'Duración', 'Edad mínima', 'Representa a'], rows: [
      ['Diputado', '?4 años, se renuevan por mitades cada 2', '?25 años', '?El pueblo de la Nación'],
      ['Senador', '?6 años, se renuevan por tercios cada 2', '?30 años', '?Las provincias y la Ciudad de Buenos Aires'],
      ['Presidente', '?4 años, una reelección consecutiva', '?La de senador (30 años)', '?Es el jefe supremo de la Nación'],
    ] }],
    quiz: [
      { q: 'El Presidente dura en su cargo…', o: ['6 años sin reelección', '4 años con una reelección consecutiva', '4 años con reelección indefinida', '5 años'], a: 1, e: 'Art. 90, desde 1994.' },
      { q: 'Una fórmula gana en primera vuelta con…', o: ['50 % + 1', '45 %, o 40 % con 10 puntos de diferencia', '40 % siempre', '35 %'], a: 1, e: 'Si no, hay segunda vuelta entre las dos más votadas.' },
      { q: 'Cada provincia tiene … senadores.', o: ['2', '3', '5', 'según su población'], a: 1, e: 'Dos por la mayoría y uno por la minoría.' },
      { q: 'Los diputados duran…', o: ['2 años', '4 años, renovándose por mitades', '6 años', 'mientras dure su buena conducta'], a: 1, e: 'Los senadores duran 6 y se renuevan por tercios.' },
      { q: 'En el juicio político, ¿quién acusa?', o: ['El Senado', 'La Cámara de Diputados', 'La Corte Suprema', 'El Consejo de la Magistratura'], a: 1, e: 'El Senado juzga.' },
      { q: 'Los jueces de la Corte Suprema se nombran…', o: ['por elección popular', 'por el Presidente con acuerdo de 2/3 de los senadores presentes', 'por el Consejo de la Magistratura', 'por concurso'], a: 1, e: 'Los inferiores, con terna del Consejo de la Magistratura.' },
      { q: 'El vicepresidente vota en el Senado…', o: ['siempre', 'nunca', 'solo en caso de empate', 'solo en juicio político'], a: 2, e: 'Art. 57.' },
      { q: 'Dictar el Código Civil y Comercial es atribución del…', o: ['Poder Ejecutivo', 'Congreso', 'Corte Suprema', 'las provincias'], a: 1, e: 'Art. 75.' },
    ],
    develop: [
      { q: 'Explicá cómo se compone el Poder Legislativo y compará las dos Cámaras.', a: '<p>El Congreso es bicameral (art. 44). <strong>Diputados</strong>: elegidos en proporción a la población, representan al pueblo, duran 4 años y se renuevan por mitades cada 2; requisitos: 25 años y 4 de ciudadanía; acusan en el juicio político. <strong>Senado</strong>: 3 por provincia y por la CABA (2 por la mayoría, 1 por la minoría), representan a las provincias, duran 6 años y se renuevan por tercios cada 2; requisitos: 30 años y 6 de ciudadanía; juzgan en el juicio político. Ambos son reelegibles indefinidamente.</p>' },
      { q: '¿Cómo se nombra y remueve a los jueces de la Nación?', a: '<p>Los de la Corte Suprema los nombra el Presidente con acuerdo de 2/3 de los senadores presentes; se los remueve por juicio político. Los inferiores los nombra el Presidente con acuerdo del Senado sobre una terna vinculante del Consejo de la Magistratura; se los remueve por un Jurado de Enjuiciamiento. Todos duran mientras dure su buena conducta.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Poder Ejecutivo, Legislativo y Judicial.'] }],
  },

  {
    id: 'ambiente-y-consumidor',
    module: 'u5',
    title: 'Nuevos derechos: ambiente y consumidor',
    keywords: 'derechos tercera generación art 41 ambiente sano desarrollo sustentable recomponer presupuestos mínimos residuos ley general del ambiente 25675 principios congruencia prevención precautorio equidad intergeneracional progresividad responsabilidad subsidiariedad sustentabilidad solidaridad cooperación evaluación impacto ambiental art 11 daño ambiental art 27 legitimación art 30 art 42 consumidor ley 24240 proveedor relación de consumo deber de información oferta publicidad trato digno sanciones',
    tldr: 'La reforma de 1994 agregó derechos de tercera generación. El <strong>art. 41</strong> garantiza un <mark>ambiente sano</mark> y obliga a recomponer el daño; lo reglamenta la <strong>Ley General del Ambiente 25.675</strong>, que exige <mark>evaluación de impacto ambiental</mark> previa. El <strong>art. 42</strong> protege a consumidores y usuarios; lo reglamenta la <strong>Ley 24.240</strong>.',
    goals: ['Explicar el art. 41 y los principios de la Ley 25.675.', 'Saber cuándo es obligatoria la evaluación de impacto ambiental.', 'Definir consumidor, proveedor y relación de consumo según la Ley 24.240.', 'Enumerar las obligaciones del proveedor y las sanciones.'],
    body: `
      <h2>El ambiente (art. 41)</h2>
      ${def('Art. 41 CN', 'Todos los habitantes gozan del derecho a un ambiente sano, equilibrado, apto para el desarrollo humano y para que las actividades productivas satisfagan las necesidades presentes sin comprometer las de las generaciones futuras; y tienen el deber de preservarlo. El daño ambiental generará prioritariamente la obligación de recomponer, según lo establezca la ley.')}
      <ul>
        <li>La <strong>Nación</strong> dicta los <strong>presupuestos mínimos</strong> de protección y las <strong>provincias</strong> las normas que los complementan.</li>
        <li>Se prohíbe el ingreso de residuos peligrosos y radiactivos.</li>
        <li>Incorpora el <strong>desarrollo sustentable</strong>, los derechos de incidencia colectiva y el acceso a la información y educación ambiental.</li>
      </ul>
      <h3>Ley General del Ambiente 25.675 (2002)</h3>
      <p>Fija los presupuestos mínimos para una gestión sustentable del ambiente, la preservación de la diversidad biológica y el desarrollo sustentable. Sus principios (art. 4):</p>
      ${table(['Principio', 'En pocas palabras'], [
        ['Congruencia', 'La normativa provincial y municipal debe adecuarse a esta ley; si no, prevalece la ley'],
        ['Prevención', 'Atender las causas de los problemas ambientales antes de que haya daño'],
        ['Precautorio', 'Ante peligro de daño grave o irreversible, la falta de certeza científica no impide tomar medidas'],
        ['Equidad intergeneracional', 'Cuidar el ambiente pensando en las generaciones presentes y futuras'],
        ['Progresividad', 'Los objetivos se alcanzan gradualmente, con un cronograma'],
        ['Responsabilidad', 'Quien degrada el ambiente paga las acciones preventivas y correctivas'],
        ['Subsidiariedad', 'El Estado colabora y participa en forma complementaria con los particulares'],
        ['Sustentabilidad', 'Desarrollo y uso de recursos sin comprometer a las generaciones futuras'],
        ['Solidaridad', 'Nación y provincias responden por los efectos transfronterizos de su accionar'],
        ['Cooperación', 'Los recursos compartidos se usan en forma equitativa y racional'],
      ])}
      ${def('Evaluación de impacto ambiental (art. 11, Ley 25.675)', 'Toda obra o actividad que, en el territorio de la Nación, sea susceptible de degradar el ambiente, alguno de sus componentes, o afectar la calidad de vida de la población, en forma significativa, estará sujeta a un procedimiento de evaluación de impacto ambiental, previo a su ejecución.')}
      ${note('Para el ingeniero: una planta, una obra o un tendido que pueda degradar el ambiente necesita la evaluación de impacto ambiental <strong>antes</strong> de ejecutarse.', 'exam')}
      <p><strong>Daño ambiental</strong> (art. 27): toda alteración relevante que modifique negativamente el ambiente, sus recursos, el equilibrio de los ecosistemas o los bienes colectivos. Pueden pedir la recomposición el afectado, el Defensor del Pueblo, las ONG ambientales y el Estado; el damnificado directo puede pedir además la indemnización (art. 30).</p>

      <h2>El consumidor (art. 42)</h2>
      <p>Los consumidores y usuarios tienen derecho, en la relación de consumo, a la protección de su salud, seguridad e intereses económicos; a información adecuada y veraz; a la libertad de elección y a un trato equitativo y digno. La <strong>Ley 24.240</strong> (1992, reformada en 2008 y 2014) lo reglamenta.</p>
      ${table(['Concepto', 'Definición (Ley 24.240)'], [
        ['Consumidor', 'Persona humana o jurídica que adquiere o utiliza bienes o servicios, gratuita u onerosamente, como <strong>destinatario final</strong>, en beneficio propio o de su grupo familiar o social. También quien, sin ser parte, los usa como consecuencia de una relación de consumo'],
        ['Proveedor', 'Persona pública o privada que en forma profesional, aun ocasional, produce, monta, crea, construye, importa, distribuye o comercializa bienes y servicios para consumidores. <strong>No</strong> incluye a los profesionales liberales con título y matrícula (salvo su publicidad)'],
        ['Relación de consumo', 'El vínculo jurídico entre proveedor y consumidor. En caso de duda, prevalece la interpretación <strong>más favorable al consumidor</strong>'],
      ])}
      <h3>Obligaciones del proveedor</h3>
      <ul>
        <li><strong>Información</strong> cierta, clara, detallada y gratuita (art. 4).</li>
        <li><strong>Seguridad</strong>: en uso normal, los bienes y servicios no deben ser peligrosos (art. 5).</li>
        <li><strong>Oferta</strong>: la dirigida a consumidores indeterminados obliga mientras se difunda, con fecha de inicio y fin (art. 7).</li>
        <li><strong>Publicidad</strong>: lo que se anuncia obliga y se tiene por incluido en el contrato (art. 8).</li>
        <li><strong>Trato digno</strong> y prohibición de prácticas abusivas (art. 8 bis).</li>
      </ul>
      <p>Ante una denuncia, la autoridad de aplicación (en Tucumán, la Dirección de Comercio Interior) llama a conciliación; si no hay acuerdo, imputa, recibe el descargo y puede sancionar con apercibimiento, multa, decomiso, clausura de hasta 30 días, suspensión de hasta 5 años como proveedor del Estado o pérdida de beneficios. La sanción se publica.</p>`,
    quiz: [
      { q: 'Según el art. 41, el daño ambiental genera prioritariamente la obligación de…', o: ['pagar una multa', 'recomponer', 'cerrar la empresa', 'indemnizar al Estado'], a: 1, e: 'Recomponer, según lo establezca la ley.' },
      { q: 'Los presupuestos mínimos de protección ambiental los dicta…', o: ['cada municipio', 'la Nación, y las provincias los complementan', 'solo las provincias', 'la ONU'], a: 1, e: 'Art. 41, tercer párrafo.' },
      { q: 'El principio que permite actuar ante un peligro grave aunque falte certeza científica es el…', o: ['de prevención', 'precautorio', 'de congruencia', 'de progresividad'], a: 1, e: 'La prevención actúa sobre causas conocidas.' },
      { q: 'La evaluación de impacto ambiental debe hacerse…', o: ['después de la obra', 'antes de ejecutar la obra o actividad', 'solo si hay denuncia', 'cada 5 años'], a: 1, e: 'Art. 11, Ley 25.675.' },
      { q: 'Un ingeniero matriculado que presta servicios profesionales está alcanzado por la Ley de Defensa del Consumidor.', o: ['Verdadero', 'Falso'], a: 1, e: 'Se excluye a los profesionales liberales con título y matrícula, salvo la publicidad que hagan.' },
      { q: 'Lo prometido en una publicidad…', o: ['no obliga al proveedor', 'obliga y se tiene por incluido en el contrato', 'obliga solo si está firmado', 'es solo orientativo'], a: 1, e: 'Art. 8, Ley 24.240.' },
      { q: 'En caso de duda en una relación de consumo, se interpreta…', o: ['a favor del proveedor', 'a favor del consumidor', 'según el contrato', 'a favor del Estado'], a: 1, e: 'Art. 3, Ley 24.240.' },
      { q: 'La Ley General del Ambiente es la…', o: ['24.240', '25.675', '19.587', '24.557'], a: 1, e: 'Sancionada en 2002.' },
    ],
    develop: [
      { q: 'Explicá el art. 41 CN y nombrá al menos cinco principios de la Ley 25.675.', a: '<p>El art. 41 reconoce a todos el derecho a un ambiente sano, equilibrado y apto para el desarrollo humano, sin comprometer a las generaciones futuras, y el deber de preservarlo; el daño ambiental obliga prioritariamente a recomponer. La Nación dicta presupuestos mínimos y las provincias los complementan; se prohíbe ingresar residuos peligrosos y radiactivos. Principios de la Ley 25.675: congruencia, prevención, precautorio, equidad intergeneracional, progresividad, responsabilidad, subsidiariedad, sustentabilidad, solidaridad y cooperación.</p>' },
      { q: 'Definí consumidor, proveedor y relación de consumo según la Ley 24.240.', a: '<p><strong>Consumidor</strong>: persona humana o jurídica que adquiere o utiliza bienes o servicios, gratuita u onerosamente, como destinatario final, en beneficio propio o de su grupo familiar o social. <strong>Proveedor</strong>: persona pública o privada que desarrolla profesionalmente, aun en forma ocasional, actividades de producción, creación, construcción, importación, distribución o comercialización de bienes y servicios para consumidores (excluye a los profesionales liberales matriculados). <strong>Relación de consumo</strong>: el vínculo jurídico entre ambos; en duda, prevalece lo más favorable al consumidor.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Art. 41 y Ley 25.675; art. 42 y Ley 24.240.'] }],
  },

  {
    id: 'supremacia-y-piramide-juridica',
    module: 'u5',
    title: 'Supremacía constitucional y pirámide jurídica',
    keywords: 'sistema normativo jerárquico supremacía art 31 pirámide jurídica kelsen tratados jerarquía constitucional art 75 inc 22 diez tratados dos tercios leyes decretos art 99 resoluciones inconstitucionalidad control difuso caso concreto elortondo 1888 constitución tucumán art 24',
    tldr: 'Las normas forman un sistema <mark>jerárquico</mark> con la Constitución en la cúspide (<strong>art. 31</strong>). La pirámide: <strong>Constitución + tratados de derechos humanos</strong> (art. 75 inc. 22), tratados, leyes, decretos y resoluciones. Si una norma contradice la Constitución, cualquier juez puede declararla <mark>inconstitucional, solo para el caso concreto</mark>.',
    goals: ['Explicar el principio de supremacía del art. 31.', 'Ordenar la pirámide jurídica argentina.', 'Saber cómo un tratado de derechos humanos obtiene jerarquía constitucional.', 'Explicar el control de constitucionalidad y sus efectos.'],
    body: `
      <h2>El sistema normativo</h2>
      <p>Las normas no están aisladas: forman un sistema <strong>jerárquico</strong> en cuya cúspide está la Constitución, a la que deben adaptarse todas las demás. Si no lo hacen, puede pedirse su declaración de inconstitucionalidad.</p>
      ${def('Art. 31 CN', 'Esta Constitución, las leyes de la Nación que en su consecuencia se dicten por el Congreso y los tratados con las potencias extranjeras son la ley suprema de la Nación; y las autoridades de cada provincia están obligadas a conformarse a ella, no obstante cualquiera disposición en contrario que contengan las leyes o constituciones provinciales…')}
      <p>La supremacía implica dos cosas: la <strong>primacía de la Constitución</strong> sobre las leyes del Congreso, y la <strong>primacía de la legislación nacional</strong> sobre la provincial, necesaria para la unidad nacional. Las disposiciones de la Constitución no pueden ser derogadas por el legislador ordinario (modelo norteamericano).</p>

      <h2>La pirámide jurídica</h2>
      ${lab(0)}
      ${lab(1)}
      <h3>Los tratados con jerarquía constitucional</h3>
      <p>La reforma de 1994 dio jerarquía constitucional (${art('75 inc. 22', 'CN')}) a diez instrumentos: la Declaración Universal de Derechos Humanos; la Declaración Americana de los Derechos y Deberes del Hombre; la Convención Americana sobre Derechos Humanos (Pacto de San José de Costa Rica); los Pactos Internacionales de Derechos Económicos, Sociales y Culturales y de Derechos Civiles y Políticos; y las convenciones sobre genocidio, discriminación racial, discriminación contra la mujer, tortura y derechos del niño.</p>
      <p>Para que <strong>otro</strong> tratado de derechos humanos tenga jerarquía constitucional hacen falta dos actos del Congreso: aprobarlo y, después, otorgarle jerarquía con el voto de las <strong>2/3 partes de la totalidad de los miembros de cada Cámara</strong>. Así la obtuvieron, por ejemplo, la Convención sobre Desaparición Forzada de Personas (1997), la de imprescriptibilidad de crímenes de lesa humanidad (2003), la de Personas con Discapacidad (2014) y la de Personas Mayores (2022).</p>

      <h2>La inconstitucionalidad</h2>
      <p>Los jueces deben aplicar la supremacía constitucional: tienen la obligación de no aplicar las leyes que violan la Constitución. Lo dijo la Corte Suprema en <em>Municipalidad de la Capital c/ Elortondo</em> (1888): los tribunales deben examinar las leyes en los casos concretos, compararlas con la Constitución y abstenerse de aplicarlas si se oponen a ella.</p>
      ${note('El control es <strong>difuso</strong> (lo hace cualquier juez) y la declaración vale <strong>solo para el caso concreto</strong>: la norma sigue vigente para todos los demás hasta que la derogue quien la dictó. La Constitución de Tucumán (art. 24) dice lo mismo.', 'exam')}`,
    labs: [
      { type: 'piramide', title: 'La pirámide jurídica argentina', intro: 'Tocá cada escalón para ver qué norma es y quién la dicta.', niveles: PIRAMIDE },
      { type: 'order', kind: 'Ordenar', title: 'Armá la pirámide de arriba hacia abajo', items: PIRAMIDE.map((x) => x.t), explain: '<p>Cada norma debe respetar a todas las que están por encima.</p>' },
    ],
    quiz: [
      { q: 'El principio de supremacía constitucional está en el art. …', o: ['1', '14', '31', '75'], a: 2, e: 'La Constitución, las leyes nacionales y los tratados son la ley suprema.' },
      { q: '¿Qué está más arriba en la pirámide?', o: ['Una ley del Congreso', 'Un tratado internacional sin jerarquía constitucional', 'Un decreto', 'Una resolución ministerial'], a: 1, e: 'Los tratados tienen jerarquía superior a las leyes (art. 75 inc. 22).' },
      { q: 'Un decreto del Poder Ejecutivo puede contradecir una ley.', o: ['Verdadero', 'Falso'], a: 1, e: 'Está por debajo en la pirámide.' },
      { q: 'Para dar jerarquía constitucional a un nuevo tratado de derechos humanos hace falta…', o: ['un decreto', 'una reforma constitucional', 'el voto de 2/3 de la totalidad de los miembros de cada Cámara', 'un plebiscito'], a: 2, e: 'Después de aprobar el tratado.' },
      { q: 'Cuando un juez declara inconstitucional una ley, la ley…', o: ['queda derogada para todos', 'no se aplica en ese caso concreto, pero sigue vigente', 'vuelve al Congreso', 'queda suspendida un año'], a: 1, e: 'Efecto para el caso concreto.' },
      { q: 'El fallo que fundó el control judicial de constitucionalidad citado en el apunte es…', o: ['Elortondo (1888)', 'Siri (1957)', 'Kot (1958)', 'Marbury (1803)'], a: 0, e: 'Municipalidad de la Capital c/ Elortondo.' },
      { q: '¿Cuántos instrumentos de derechos humanos recibieron jerarquía constitucional en 1994?', o: ['5', '10', '15', 'todos los firmados'], a: 1, e: 'Art. 75 inc. 22.' },
    ],
    develop: [
      { q: 'Explicá el principio de supremacía constitucional y describí la pirámide jurídica argentina.', a: '<p>Por el art. 31, la Constitución, las leyes nacionales dictadas en su consecuencia y los tratados son la ley suprema, y las provincias deben conformarse a ella. Implica la primacía de la Constitución sobre las leyes y de lo nacional sobre lo provincial. La pirámide, de arriba hacia abajo: Constitución y tratados de derechos humanos con jerarquía constitucional (art. 75 inc. 22); tratados sin esa jerarquía (superiores a las leyes); leyes del Congreso; decretos del Poder Ejecutivo (art. 99); resoluciones administrativas.</p>' },
      { q: '¿Qué es la declaración de inconstitucionalidad, quién la hace y qué efectos tiene?', a: '<p>Es la decisión de un juez de no aplicar una norma por ser contraria a la Constitución. El control es difuso: cualquier juez puede y debe hacerlo en los casos que se le presentan (Elortondo, 1888). Sus efectos se limitan al caso concreto: la norma sigue vigente en general hasta que la derogue el órgano que la dictó. La Constitución de Tucumán (art. 24) lo establece expresamente.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Sistema normativo, art. 31, pirámide jurídica, tratados con jerarquía constitucional e inconstitucionalidad.'] }],
  },
];
