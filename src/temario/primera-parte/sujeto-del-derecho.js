/* Unidad 2: El sujeto del Derecho. Apunte de la Abog. Verónica Campos. */
import { note, def, table, art, flow, lab } from '../redaccion.js';

const FUENTE = { title: 'Unidad 2: El sujeto del Derecho', ref: 'Abog. Verónica Campos, cátedra de Legislación UTN-FRT' };

export default [
  {
    id: 'relacion-juridica-y-persona-humana',
    module: 'u2',
    title: 'La relación jurídica y la persona humana',
    keywords: 'relación jurídica conexión interna externa patrimoniales extrapatrimoniales absolutos relativos erga omnes reales creditorios intelectuales personalísimos familia sujeto objeto causa persona humana concepción art 19 art 20 época de la concepción 300 180 días art 21 nacimiento con vida persona por nacer art 93 muerte art 94 art 96 partidas ausencia presunción de fallecimiento 3 años 2 años 6 meses',
    tldr: 'Una relación de hecho se vuelve <strong>jurídica</strong> cuando el Derecho le da relevancia; sus elementos son <mark>sujeto, objeto y causa</mark>. La existencia de la persona humana <strong>comienza con la concepción</strong> (art. 19) y <strong>termina con la muerte</strong> (art. 93). Si el concebido no nace con vida, es como si nunca hubiera existido (art. 21).',
    goals: ['Definir relación jurídica y clasificarla.', 'Explicar el comienzo y el fin de la existencia de la persona humana.', 'Distinguir los tres casos de ausencia con presunción de fallecimiento.'],
    body: `
      <h2>La relación jurídica</h2>
      <p>Es una relación de hecho contemplada por el ordenamiento jurídico: se vuelve jurídica cuando las normas le asignan relevancia. Tiene una <strong>conexión interna</strong> (la persona con la cosa: soy dueño de una silla) y una <strong>externa</strong> (la comunidad debe respetar mi derecho).</p>
      ${flow('Sujeto: la persona', 'Objeto: el patrimonio', 'Causa: hechos y actos jurídicos')}
      ${table(['Criterio', 'Clases', 'Derechos'], [
        ['Contenido', '<strong>Patrimoniales</strong> (valor económico)', 'Reales, creditorios, intelectuales'],
        ['', '<strong>Extrapatrimoniales</strong>', 'Personalísimos, de familia'],
        ['Sujeto pasivo', '<strong>Absolutos</strong> (<em>erga omnes</em>: oponibles a todos)', 'Reales, intelectuales, personalísimos'],
        ['', '<strong>Relativos</strong> (frente a personas determinadas)', 'Creditorios, de familia'],
      ])}

      <h2>Comienzo de la persona humana</h2>
      <p>El Código de Vélez definía a la persona por su capacidad (“entes susceptibles de adquirir derechos y contraer obligaciones”). El CCyC habla de <strong>persona humana</strong> y no la define: es persona todo ser humano por el hecho de serlo.</p>
      ${def('Art. 19 CCyC', 'La existencia de la persona humana comienza con la concepción.')}
      <p>La concepción es la fecundación del óvulo. A diferencia de Vélez, el Código ya no exige que ocurra “en el seno materno”: puede ser natural, por inseminación artificial (dentro) o por fecundación <em>in vitro</em> (fuera).</p>
      <ul>
        <li><strong>Época de la concepción</strong> (${art('20')}): el lapso entre el máximo y el mínimo del embarazo. Se presume, salvo prueba en contrario, un máximo de <strong>300 días</strong> y un mínimo de <strong>180</strong>, sin contar el día del nacimiento. Importa para el estado de familia y ciertos derechos.</li>
        <li><strong>Nacimiento con vida</strong> (${art('21')}): los derechos del concebido quedan irrevocablemente adquiridos si nace con vida, aunque sea por instantes. Si no, <strong>la persona nunca existió</strong>. El nacimiento con vida se presume.</li>
        <li>La persona por nacer puede adquirir derechos pero no ejercerlos: la representan sus padres.</li>
      </ul>

      <h2>Fin de la persona humana</h2>
      <p>La existencia termina por la <strong>muerte</strong> (${art('93')}). Disuelve el matrimonio y abre la sucesión. Su comprobación sigue los estándares médicos (${art('94')}); para la ablación de órganos, la ley exige criterio neurológico y dos médicos (uno neurólogo o neurocirujano) ajenos al equipo de trasplante. Nacimiento y muerte se prueban con las <strong>partidas del Registro Civil</strong> (${art('96')}).</p>
      <h3>Ausencia con presunción de fallecimiento</h3>
      <p>Cuando alguien desaparece de su domicilio sin noticias por un tiempo prolongado, la ley presume su muerte:</p>
      ${lab(0)}
      ${table(['Caso', 'Plazo sin noticias', 'Desde'], [
        ['Ordinario', '<strong>3 años</strong> (aunque haya dejado apoderado)', 'La última noticia'],
        ['Extraordinario genérico (incendio, terremoto, guerra)', '<strong>2 años</strong>', 'El suceso'],
        ['Extraordinario específico (naufragio, pérdida de buque o aeronave)', '<strong>6 meses</strong>', 'El suceso'],
      ])}
      <p>Quien tenga un derecho subordinado a la muerte del ausente pide al juez la sentencia, que disuelve el matrimonio y abre la sucesión.</p>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Cuánto hay que esperar para presumir el fallecimiento?', buckets: ['6 meses', '2 años', '3 años'], items: [
      { t: 'Un pasajero de un avión que desapareció en el mar', b: 0 },
      { t: 'Una persona que se fue de su casa sin dejar rastro', b: 2 },
      { t: 'Alguien que estaba en la zona de un terremoto', b: 1 },
      { t: 'Un tripulante de un barco hundido', b: 0 },
      { t: 'Una persona que dejó apoderado y no volvió a dar noticias', b: 2, why: 'Aunque haya dejado apoderado, es el caso ordinario.' },
      { t: 'Un vecino de un pueblo arrasado por un incendio', b: 1 },
    ] }],
    quiz: [
      { q: 'Según el art. 19 CCyC, la existencia de la persona humana comienza…', o: ['con el nacimiento', 'con la concepción', 'con la inscripción en el Registro', 'a las 24 horas de nacer'], a: 1, e: 'Sin exigir que sea en el seno materno.' },
      { q: 'Si el concebido no nace con vida…', o: ['conserva los derechos adquiridos', 'se considera que nunca existió', 'sus derechos pasan a los padres', 'el juez decide'], a: 1, e: 'Art. 21.' },
      { q: 'El plazo máximo de embarazo que presume la ley es de…', o: ['270 días', '300 días', '180 días', '365 días'], a: 1, e: 'Mínimo 180.' },
      { q: 'Los derechos creditorios son…', o: ['absolutos', 'relativos', 'extrapatrimoniales', 'erga omnes'], a: 1, e: 'Se ejercen frente a un deudor determinado.' },
      { q: 'En el caso ordinario de ausencia, se presume el fallecimiento a los…', o: ['6 meses', '2 años', '3 años', '5 años'], a: 2, e: 'Desde la última noticia.' },
      { q: 'La muerte de una persona fallecida en la República se prueba con…', o: ['testigos', 'la partida del Registro Civil', 'una declaración jurada', 'el certificado del cementerio'], a: 1, e: 'Art. 96.' },
      { q: 'Los derechos reales son patrimoniales y absolutos.', o: ['Verdadero', 'Falso'], a: 0, e: 'Recaen sobre cosas y se oponen a todos.' },
    ],
    develop: [
      { q: 'Explicá el comienzo de la existencia de la persona humana en el CCyC.', a: '<p>Comienza con la concepción (art. 19), entendida como la fecundación del óvulo, que puede ocurrir dentro o fuera del seno materno. La época de la concepción es el lapso entre 300 y 180 días antes del nacimiento (art. 20). Los derechos del concebido quedan irrevocablemente adquiridos si nace con vida, aunque sea por instantes; si no, se considera que nunca existió (art. 21). El nacimiento con vida se presume. Mientras tanto lo representan sus padres.</p>' },
      { q: 'Explicá la ausencia con presunción de fallecimiento y sus casos.', a: '<p>Se da cuando una persona desaparece de su domicilio sin noticias por un tiempo prolongado. Caso ordinario: 3 años desde la última noticia, aunque haya dejado apoderado. Extraordinario genérico (incendio, terremoto, guerra): 2 años desde el suceso. Extraordinario específico (naufragio o pérdida de buque o aeronave): 6 meses desde el suceso. Quien tenga un derecho subordinado a la muerte pide la sentencia, que disuelve el matrimonio y abre la sucesión.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Relaciones jurídicas, persona humana, arts. 19 a 21 y 93 a 96 CCyC, ausencia.'] }],
  },

  {
    id: 'derechos-personalisimos-y-atributos',
    module: 'u2',
    title: 'Derechos personalísimos, nombre, domicilio y estado',
    keywords: 'derechos personalísimos inviolabilidad dignidad imagen consentimiento veinte años intimidad vida integridad física cuerpo sangre ley 22990 atributos nombre prenombre apellido más de tres nombres extravagantes hijos matrimoniales sorteo cónyuges de seudónimo sobrenombre domicilio real legal especial contractual procesal residencia habitación estado civil político patrimonio',
    tldr: 'Los <strong>derechos personalísimos</strong> protegen la personalidad: dignidad, imagen, intimidad, vida, integridad física. Los <strong>atributos</strong> de la persona son <mark>nombre, capacidad, domicilio, estado y patrimonio</mark>. El domicilio general es legal, necesario y único; el <strong>real</strong> lo elige la persona y el <strong>legal</strong> lo fija la ley.',
    goals: ['Enumerar los derechos personalísimos y las excepciones al derecho a la imagen.', 'Enumerar los atributos de la persona humana.', 'Explicar las reglas del nombre y del apellido.', 'Clasificar el domicilio.'],
    body: `
      <h2>Derechos personalísimos</h2>
      <p>Son derechos extrapatrimoniales que protegen la personalidad humana en sus distintos aspectos.</p>
      <ul>
        <li><strong>Inviolabilidad y dignidad</strong>: la persona es inviolable y tiene derecho al respeto de su dignidad.</li>
        <li><strong>Imagen</strong>: captar o reproducir la imagen o la voz requiere consentimiento, salvo que la persona participe en actos públicos, haya un interés científico, cultural o educacional prioritario, o se ejerza el derecho a informar sobre hechos de interés general. Si murió, consienten sus herederos; <strong>pasados 20 años</strong>, la reproducción no ofensiva es libre.</li>
        <li><strong>Intimidad</strong>, honra, identidad: quien es lesionado puede pedir la prevención y reparación del daño.</li>
        <li><strong>Vida</strong>: el de mayor jerarquía, con rango constitucional.</li>
        <li><strong>Integridad física</strong>: el cuerpo humano no es una cosa; los negocios sobre él son ilícitos. Lo que se desprende (cabello, leche) sí puede ser objeto de contratos, salvo la sangre, cuya venta está prohibida (Ley 22.990).</li>
      </ul>

      <h2>Los atributos de la persona</h2>
      ${flow('Nombre', 'Capacidad', 'Domicilio', 'Estado', 'Patrimonio')}
      <p>Son las cualidades jurídicas que hacen a su esencia. La capacidad se ve en la lección siguiente y el patrimonio en la Unidad 3.</p>

      <h3>El nombre</h3>
      <p>Se compone de <strong>prenombre</strong> (identifica a la persona en la familia) y <strong>apellido</strong> (identifica al grupo familiar). Se adquiere con la inscripción en el Registro Civil.</p>
      <ul>
        <li>El prenombre lo eligen los padres, libremente, salvo prohibiciones: <strong>más de tres nombres</strong>, apellidos como prenombres, el mismo primer prenombre que un hermano vivo y nombres extravagantes.</li>
        <li><strong>Hijos matrimoniales</strong>: el primer apellido de uno de los cónyuges; si no hay acuerdo, <strong>sorteo</strong> en el Registro. Puede agregarse el del otro. Todos los hermanos llevan el que se decidió para el primero.</li>
        <li><strong>Extramatrimoniales</strong>: el del progenitor que lo reconoció; si la segunda filiación llega después, los padres acuerdan el orden o decide el juez según el interés superior del niño.</li>
        <li><strong>Cónyuges</strong> (adquisición derivada): cualquiera puede usar el apellido del otro, con o sin “de”. El divorciado no puede, salvo autorización judicial; el viudo sí, mientras no se case ni forme una unión convivencial.</li>
        <li>El <strong>seudónimo</strong> (nombre elegido para una actividad, en general artística) se protege como el nombre si alcanzó notoriedad. El <strong>sobrenombre</strong> es como lo llaman la familia y los amigos.</li>
      </ul>

      <h3>El domicilio</h3>
      ${def('Domicilio', 'El asiento jurídico de la persona: el lugar donde se la puede encontrar para hacerle soportar cualquier efecto legal.')}
      <p>No es lo mismo que la <strong>residencia</strong> (donde habita normalmente) ni que la <strong>habitación</strong> (donde está de paso, como un hotel). Sirve para notificar y para fijar la competencia del juez. El domicilio general es <strong>legal, necesario y único</strong>.</p>
      ${lab(0)}
      ${table(['Domicilio', 'Qué es', 'Caracteres'], [
        ['<strong>Real</strong> (general)', 'Donde la persona tiene su residencia habitual', 'Voluntario, mutable, inviolable'],
        ['<strong>Legal</strong> (general)', 'Donde la ley presume, sin prueba en contra, que reside (funcionarios públicos, militares en servicio)', 'Forzoso, excepcional'],
        ['<strong>Contractual</strong> (especial)', 'El que se fija en un contrato para sus efectos', ''],
        ['<strong>Procesal</strong> (especial)', 'El que se constituye en la primera presentación en un juicio; vale solo para ese juicio', ''],
      ])}

      <h3>El estado</h3>
      <p>La posición jurídica de la persona en la familia (<strong>estado civil</strong>) y frente al Estado (<strong>estado político</strong>). Genera derechos y deberes: el casado debe asistencia y alimentos a su cónyuge.</p>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Qué domicilio es?', buckets: ['Real', 'Legal', 'Contractual', 'Procesal'], items: [
      { t: 'La casa donde vivo con mi familia', b: 0 },
      { t: 'El que fija la ley para un militar en servicio activo', b: 1 },
      { t: 'El que pongo en un contrato de alquiler para recibir notificaciones', b: 2 },
      { t: 'El que constituyo al presentar una demanda', b: 3 },
      { t: 'El lugar donde un funcionario público ejerce su cargo', b: 1 },
      { t: 'Un departamento al que me mudé para vivir', b: 0, why: 'El real es mutable: lo cambio cuando me mudo.' },
    ] }],
    quiz: [
      { q: '¿Cuál NO es un atributo de la persona humana?', o: ['Nombre', 'Domicilio', 'Nacionalidad', 'Patrimonio'], a: 2, e: 'Son nombre, capacidad, domicilio, estado y patrimonio.' },
      { q: 'Se puede reproducir libremente, sin ofender, la imagen de una persona fallecida pasados…', o: ['5 años', '10 años', '20 años', '70 años'], a: 2, e: 'Antes deciden los herederos.' },
      { q: 'Si los cónyuges no se ponen de acuerdo sobre el apellido del primer hijo…', o: ['lleva el del padre', 'lleva el de la madre', 'se sortea en el Registro Civil', 'decide el juez'], a: 2, e: '' },
      { q: 'No se pueden inscribir más de…', o: ['dos prenombres', 'tres prenombres', 'cuatro prenombres', 'no hay límite'], a: 1, e: 'Tampoco apellidos como prenombres ni nombres extravagantes.' },
      { q: 'El domicilio real es…', o: ['forzoso y excepcional', 'voluntario, mutable e inviolable', 'el que se fija en un contrato', 'el que fija el juez'], a: 1, e: 'El legal es forzoso y excepcional.' },
      { q: 'El domicilio procesal vale para todos los juicios de la persona.', o: ['Verdadero', 'Falso'], a: 1, e: 'Solo para el juicio en que se constituyó.' },
      { q: 'La venta de sangre está permitida porque, separada del cuerpo, es una cosa.', o: ['Verdadero', 'Falso'], a: 1, e: 'La Ley 22.990 la prohíbe.' },
      { q: 'El cónyuge viudo puede seguir usando el apellido del otro…', o: ['nunca', 'mientras no se case ni forme una unión convivencial', 'solo con autorización judicial', 'por 5 años'], a: 1, e: '' },
    ],
    develop: [
      { q: 'Enumerá los atributos de la persona humana y explicá el domicilio y su clasificación.', a: '<p>Los atributos son nombre, capacidad, domicilio, estado y patrimonio. El <strong>domicilio</strong> es el asiento jurídico de la persona, donde se la encuentra para hacerle soportar efectos legales; el general es legal, necesario y único. Puede ser <strong>real</strong> (residencia habitual: voluntario, mutable, inviolable) o <strong>legal</strong> (lo presume la ley, sin prueba en contra, para funcionarios o militares: forzoso y excepcional). Los <strong>especiales</strong> son el contractual (fijado en un contrato) y el procesal (constituido en un juicio). Se diferencia de la residencia y de la habitación.</p>' },
      { q: '¿Qué es el derecho a la imagen y cuáles son sus excepciones?', a: '<p>Es un derecho personalísimo: para captar o reproducir la imagen o la voz de una persona hace falta su consentimiento. Excepciones: que participe en actos públicos; que haya un interés científico, cultural o educacional prioritario, evitando daños innecesarios; o que se ejerza regularmente el derecho a informar sobre hechos de interés general. Si murió, consienten sus herederos o quien haya designado; pasados 20 años, la reproducción no ofensiva es libre.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Derechos personalísimos y atributos: nombre, domicilio y estado.'] }],
  },

  {
    id: 'capacidad',
    module: 'u2',
    title: 'La capacidad y sus restricciones',
    keywords: 'capacidad de derecho de ejercicio incapacidad de derecho art 1002 funcionarios jueces abogados cónyuges incapacidad de ejercicio persona por nacer menor de edad adolescente 13 16 años tratamientos invasivos título habilitante mayoría de edad 18 emancipación matrimonio capacidad restringida apoyo incapacidad curador tutor representación legal necesaria dual controlada',
    tldr: 'La <strong>capacidad de derecho</strong> es la aptitud para ser titular de derechos; la <strong>de ejercicio</strong>, para ejercerlos por uno mismo. Las incapacidades de derecho son excepcionales y fundadas en razones morales (art. 1002). La de ejercicio protege: <mark>persona por nacer, menores de 18 y declarados incapaces</mark>. Desde los <strong>16</strong> el adolescente decide como adulto sobre su cuerpo.',
    goals: ['Distinguir capacidad de derecho y de ejercicio.', 'Dar ejemplos de incapacidad de derecho (art. 1002).', 'Explicar el régimen de los menores, adolescentes y la emancipación.', 'Diferenciar capacidad restringida e incapacidad.'],
    body: `
      <h2>Capacidad de derecho y de ejercicio</h2>
      ${table(['', 'Capacidad de derecho', 'Capacidad de ejercicio'], [
        ['Qué es', 'Aptitud para ser <strong>titular</strong> de derechos y deberes', 'Aptitud para <strong>ejercer por sí mismo</strong> los derechos'],
        ['Incapacidad', 'La ley prohíbe ser titular de un derecho concreto', 'La ley no deja actuar solo: se actúa por un representante'],
        ['Fundamento', 'Razones morales', 'Proteger al incapaz'],
        ['Alcance', 'Siempre relativa y excepcional: nadie carece de toda capacidad de derecho', 'Puede ser amplia'],
      ])}
      <h3>Incapacidades de derecho (${art('1002')})</h3>
      <p>No pueden contratar en interés propio:</p>
      <ul>
        <li>los <strong>funcionarios públicos</strong>, sobre los bienes que administran;</li>
        <li>los <strong>jueces</strong>, funcionarios y auxiliares de justicia y mediadores, sobre bienes de los procesos en que intervienen;</li>
        <li>los <strong>abogados y procuradores</strong>, sobre los bienes litigiosos de sus procesos;</li>
        <li>los <strong>cónyuges</strong> bajo el régimen de comunidad, entre sí.</li>
      </ul>

      <h2>Incapaces de ejercicio</h2>
      <h3>Personas por nacer</h3>
      <p>Adquieren derechos pero no pueden ejercerlos: los representan sus padres.</p>
      <h3>Menores de edad</h3>
      ${lab(0)}
      ${table(['Edad', 'Situación'], [
        ['Menos de 13', '<strong>Menor de edad</strong>: actúa por sus representantes'],
        ['13 a 16', '<strong>Adolescente</strong>: decide solo los tratamientos <em>no invasivos</em>; en los invasivos o riesgosos consiente con acompañamiento de los padres'],
        ['16 a 18', 'Se lo considera <strong>adulto</strong> para las decisiones sobre el cuidado de su propio cuerpo'],
        ['18', '<strong>Mayoría de edad</strong>: plena capacidad'],
      ])}
      <ul>
        <li>El menor con <strong>título habilitante</strong> puede ejercer su profesión por cuenta propia sin autorización, administrar lo que gane con ella y estar en juicio por esas cuestiones.</li>
        <li><strong>Emancipación</strong>: el único caso es el <strong>matrimonio</strong>. Para casarse, el menor de 16 necesita autorización judicial; el mayor de 16, la de sus representantes.</li>
      </ul>

      <h3>Capacidad restringida e incapacidad</h3>
      ${table(['', 'Capacidad restringida', 'Incapacidad'], [
        ['Cuándo', 'Adicción o alteración mental permanente o prolongada, con riesgo de daño a su persona o bienes', 'La persona está absolutamente imposibilitada de interactuar y expresar su voluntad, y los apoyos son ineficaces'],
        ['Qué hace el juez', 'Restringe <strong>actos determinados</strong>, con la menor afectación posible, y designa <strong>apoyos</strong>', 'Declara la incapacidad y designa un <strong>curador</strong>'],
      ])}
      ${note('El <strong>apoyo</strong> no reemplaza a la persona: es cualquier medida, judicial o extrajudicial, que le facilita tomar sus propias decisiones. El <strong>curador</strong>, en cambio, la representa.', 'exam')}
      <h3>Representación de los incapaces</h3>
      <p>Es <strong>legal</strong> (la fija la ley), <strong>necesaria</strong>, <strong>dual y conjunta</strong> (representante individual y representante promiscuo, el Ministerio Público) y <strong>controlada</strong> por el juez. Representan: a las personas por nacer, sus padres; a los menores, padres o <strong>tutores</strong>; a los incapaces, los <strong>curadores</strong>.</p>`,
    labs: [{ type: 'order', kind: 'Ordenar', title: 'Ordená las etapas de la capacidad por edad', items: ['Persona por nacer: la representan sus padres', 'Menor de 13 años: actúa por sus representantes', 'Adolescente de 13 a 16: decide tratamientos no invasivos', 'De 16 a 18: adulto para el cuidado de su cuerpo', '18 años: plena capacidad'] }],
    quiz: [
      { q: 'La capacidad de derecho es la aptitud para…', o: ['ejercer los derechos por uno mismo', 'ser titular de derechos y deberes', 'contratar con el Estado', 'votar'], a: 1, e: 'La de ejercicio es para ejercerlos.' },
      { q: 'Que un abogado no pueda comprar los bienes litigiosos de su juicio es una incapacidad de…', o: ['ejercicio', 'derecho', 'hecho', 'goce absoluto'], a: 1, e: 'Art. 1002: fundada en razones morales.' },
      { q: 'A partir de qué edad el adolescente es considerado adulto para decidir sobre el cuidado de su cuerpo?', o: ['13', '16', '18', '21'], a: 1, e: '' },
      { q: 'El único caso de emancipación que prevé el Código es…', o: ['por título habilitante', 'por matrimonio', 'por trabajo', 'por decisión de los padres'], a: 1, e: '' },
      { q: 'En la capacidad restringida el juez designa…', o: ['un curador que representa a la persona', 'apoyos para actos determinados', 'un tutor', 'un albacea'], a: 1, e: 'El curador es para la incapacidad.' },
      { q: 'Un menor con título habilitante necesita autorización de sus padres para ejercer su profesión.', o: ['Verdadero', 'Falso'], a: 1, e: 'Puede ejercerla por cuenta propia sin autorización previa.' },
      { q: 'La representación de los incapaces es controlada porque…', o: ['la elige el incapaz', 'está sujeta a aprobación judicial', 'la ejerce la policía', 'es gratuita'], a: 1, e: 'Además es legal, necesaria y dual.' },
    ],
    develop: [
      { q: 'Diferenciá capacidad de derecho y de ejercicio, con ejemplos de incapacidad de cada una.', a: '<p>La <strong>de derecho</strong> es la aptitud para ser titular de derechos y deberes; las incapacidades son excepcionales, fundadas en razones morales y se refieren a actos concretos: por ejemplo, los jueces no pueden contratar sobre bienes de los procesos en que intervienen o los cónyuges en comunidad no pueden contratar entre sí (art. 1002). La <strong>de ejercicio</strong> es la aptitud para ejercer los derechos por sí mismo; su falta protege a la persona, que actúa por un representante: la persona por nacer, los menores de edad y los declarados incapaces.</p>' },
      { q: 'Explicá la diferencia entre capacidad restringida e incapacidad.', a: '<p>En la <strong>capacidad restringida</strong> la persona es capaz, pero por una adicción o alteración mental permanente o prolongada con riesgo de daño, el juez le restringe actos determinados, con la menor afectación posible de su autonomía, y le designa apoyos que la ayudan a decidir. La <strong>incapacidad</strong> se declara solo si la persona está absolutamente imposibilitada de interactuar y expresar su voluntad y los apoyos son ineficaces; el juez designa un curador que la representa.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Capacidad de derecho y de ejercicio, menores, emancipación, capacidad restringida y representación.'] }],
  },

  {
    id: 'persona-juridica',
    module: 'u2',
    title: 'La persona jurídica',
    keywords: 'persona jurídica definición comienzo constitución públicas privadas Estado provincias municipios entidades autárquicas Iglesia Católica sociedades asociaciones civiles simples asociaciones fundaciones mutuales cooperativas consorcio atributos nombre domicilio sede patrimonio capacidad objeto duración estatuto Dirección de Personas Jurídicas disolución causales liquidación asociación civil fundación destino de los bienes',
    tldr: 'Son personas jurídicas los entes a los que el ordenamiento da aptitud para adquirir derechos y contraer obligaciones <mark>para cumplir su objeto y sus fines</mark>. Pueden ser <strong>públicas</strong> (Estado, provincias, municipios, Iglesia Católica) o <strong>privadas</strong> (sociedades, asociaciones civiles, fundaciones, cooperativas, consorcios). Su capacidad está limitada por su objeto.',
    goals: ['Definir persona jurídica y saber cuándo comienza.', 'Clasificarlas en públicas y privadas.', 'Explicar sus atributos, disolución y liquidación.', 'Comparar asociación civil y fundación.'],
    body: `
      ${def('Persona jurídica', 'Todos los entes a los cuales el ordenamiento jurídico les confiere aptitud para adquirir derechos y contraer obligaciones para el cumplimiento de su objeto y los fines de su creación.')}
      <p>La privada existe <strong>desde su constitución</strong> y no necesita autorización para funcionar, salvo que la ley la exija; en ese caso no puede funcionar antes de obtenerla.</p>
      ${lab(0)}
      ${table(['Públicas', 'Privadas'], [
        ['El Estado nacional, las provincias, la CABA, los municipios, las entidades autárquicas', 'Sociedades, asociaciones civiles, simples asociaciones, fundaciones'],
        ['Estados extranjeros y organizaciones reconocidas por el derecho internacional', 'Iglesias y entidades religiosas, mutuales, cooperativas'],
        ['La Iglesia Católica', 'Consorcio de propiedad horizontal y las demás que prevean las leyes'],
      ])}
      ${note('Que el Estado participe en una persona jurídica privada <strong>no la vuelve pública</strong>, aunque la ley o el estatuto pueden darle derechos diferenciados.', 'exam')}

      <h2>Atributos de la persona jurídica privada</h2>
      <ul>
        <li><strong>Nombre</strong>: con el aditamento de la forma jurídica (“S.A.”, “Asociación Civil”); veraz, novedoso y distintivo. Si está en liquidación, debe aclararlo. Usar el nombre de una persona humana requiere su conformidad.</li>
        <li><strong>Domicilio y sede</strong>: el domicilio es el del estatuto, y cambiarlo exige reformarlo; la sede puede cambiarla el órgano de administración si no está en el estatuto. Las notificaciones en la sede inscripta son válidas.</li>
        <li><strong>Patrimonio</strong>: obligatorio.</li>
        <li><strong>Capacidad</strong>: actúa por sus representantes y está <strong>limitada por su objeto</strong> y sus fines.</li>
      </ul>
      <p>La duración es <strong>ilimitada</strong> salvo que la ley o el estatuto digan otra cosa; el objeto debe ser <strong>preciso y determinado</strong>. El <strong>estatuto</strong> fija nombre, domicilio, objeto, gobierno, administración y fiscalización. Lo controla la Dirección de Personas Jurídicas en Tucumán y la Inspección General de Justicia en la CABA.</p>

      <h2>Disolución y liquidación</h2>
      <p>Se disuelve por: decisión de los miembros; condición resolutoria; cumplimiento o imposibilidad del objeto; vencimiento del plazo; quiebra; fusión; reducción a uno de los miembros si la ley exige pluralidad y no se recompone en <strong>3 meses</strong>; revocación de la autorización estatal; agotamiento de los bienes; u otra causa del estatuto o la ley.</p>
      <p>Disuelta, ya no puede hacer operaciones nuevas: se <strong>liquida</strong>, pagando las deudas con el activo; el remanente va a los miembros o a terceros según el estatuto o la ley. Si se infringe, responden ilimitada y solidariamente los administradores y los miembros que pudieron evitarlo.</p>

      <h2>Asociación civil y fundación</h2>
      ${table(['', 'Asociación civil', 'Fundación'], [
        ['Qué es', 'Varias personas se organizan para un objeto de interés general o bien común', 'Una o más personas aportan un <strong>patrimonio</strong> para una finalidad de bien común'],
        ['Lucro', 'No puede ser su fin principal ni beneficiar a miembros o terceros', 'Sin propósito de lucro'],
        ['Constitución', 'Instrumento público, inscripción y autorización estatal', 'Instrumento público y autorización estatal; puede crearse por testamento. Exige un patrimonio inicial suficiente'],
        ['Gobierno', 'Asamblea, comisión directiva y órgano de fiscalización', 'Consejo de administración'],
        ['Al disolverse', 'Los bienes <strong>no se reparten</strong> entre los asociados: van a lo que diga el estatuto o a otra asociación de objeto similar', 'Los bienes van a una entidad pública o privada de bien común, sin lucro y domiciliada en el país'],
      ])}
      <p>La asociación civil también se disuelve si sus asociados quedan por debajo del número de miembros de la comisión directiva y del órgano de fiscalización y no se recompone en <strong>6 meses</strong>. Su base constitucional es el derecho a asociarse con fines útiles (${art('14', 'CN')}).</p>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Persona jurídica pública o privada?', buckets: ['Pública', 'Privada'], items: [
      { t: 'La Municipalidad de San Miguel de Tucumán', b: 0 },
      { t: 'Una sociedad anónima', b: 1 },
      { t: 'La Iglesia Católica', b: 0 },
      { t: 'Una iglesia evangélica', b: 1 },
      { t: 'Una cooperativa de trabajo', b: 1 },
      { t: 'Una entidad autárquica del Estado', b: 0 },
      { t: 'Una sociedad privada con participación del Estado', b: 1, why: 'La participación estatal no cambia su carácter.' },
      { t: 'El consorcio de un edificio', b: 1 },
    ] }],
    quiz: [
      { q: 'La persona jurídica privada comienza su existencia…', o: ['con la autorización estatal, siempre', 'desde su constitución', 'con la inscripción en la AFIP', 'al año de constituida'], a: 1, e: 'Salvo que la ley exija autorización para funcionar.' },
      { q: '¿Cuál es una persona jurídica pública?', o: ['Una fundación', 'La Iglesia Católica', 'Una mutual', 'Un consorcio'], a: 1, e: 'Las demás iglesias son privadas.' },
      { q: 'La capacidad de la persona jurídica está limitada por…', o: ['la edad de sus socios', 'su objeto y los fines de su creación', 'su domicilio', 'nada'], a: 1, e: '' },
      { q: 'Si una persona jurídica que exige pluralidad queda con un solo miembro, se disuelve si no la recompone en…', o: ['30 días', '3 meses', '6 meses', '1 año'], a: 1, e: 'Para la asociación civil y su comisión directiva el plazo es de 6 meses.' },
      { q: 'Al disolverse una asociación civil, el remanente se reparte entre los asociados.', o: ['Verdadero', 'Falso'], a: 1, e: 'Va al destino del estatuto o a otra asociación de objeto similar.' },
      { q: 'Lo característico de una fundación es…', o: ['tener muchos socios', 'el aporte de un patrimonio para un fin de bien común', 'buscar lucro', 'no necesitar autorización'], a: 1, e: '' },
      { q: 'La duración de una persona jurídica privada es, en principio…', o: ['99 años', 'ilimitada', '50 años', 'la que fije el Estado'], a: 1, e: 'Salvo que la ley o el estatuto digan otra cosa.' },
    ],
    develop: [
      { q: 'Definí persona jurídica, clasificalas y enumerá sus atributos.', a: '<p>Son los entes a los que el ordenamiento confiere aptitud para adquirir derechos y contraer obligaciones para cumplir su objeto y sus fines. <strong>Públicas</strong>: Estado nacional, provincias, CABA, municipios, entidades autárquicas, Estados extranjeros y organismos internacionales, y la Iglesia Católica. <strong>Privadas</strong>: sociedades, asociaciones civiles, simples asociaciones, fundaciones, iglesias, mutuales, cooperativas, consorcios. Atributos: nombre (con la forma jurídica, veraz y distintivo), domicilio y sede, patrimonio y capacidad, limitada por el objeto.</p>' },
      { q: 'Compará la asociación civil y la fundación.', a: '<p>Ambas son personas jurídicas privadas sin fin de lucro que requieren instrumento público y autorización estatal. La <strong>asociación civil</strong> reúne a varias personas para un objeto de bien común, con asamblea, comisión directiva y órgano de fiscalización. La <strong>fundación</strong> se basa en el aporte de un patrimonio por una o más personas, puede crearse por testamento y exige un patrimonio inicial suficiente. En ambas, al disolverse, el remanente no se reparte: la asociación lo destina a lo previsto o a otra asociación similar; la fundación, a una entidad de bien común sin lucro domiciliada en el país.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Persona jurídica: concepto, clasificación, atributos, disolución, liquidación, asociaciones civiles y fundaciones.'] }],
  },
];
