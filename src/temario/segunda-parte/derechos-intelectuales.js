/* Unidad 11: Derechos reales e intelectuales. Apunte de la Prof. Ana Inés Ortega. */
import { note, def, table, art, lab } from '../redaccion.js';

const FUENTE = { title: 'Unidad 11: Derechos intelectuales', ref: 'Prof. Ana Inés Ortega, cátedra de Legislación UTN-FRT' };

export default [
  {
    id: 'derecho-de-autor-y-software',
    module: 'u11',
    title: 'Derechos intelectuales y derecho de autor',
    keywords: 'derechos intelectuales art 17 CN autor inventor propietario absolutos temporarios registrables categorías ley 11723 propiedad intelectual expresión de ideas no las ideas obras protegidas ley 25036 programas de computación fuente objeto bases de datos titulares art 4 empleador dependientes plazos vida 70 años 50 años derechos patrimoniales morales paternidad integridad registro nacional depósito art 63 delitos reproducción ilícita plagio',
    tldr: 'Los <strong>derechos intelectuales</strong> dan al autor o inventor la explotación exclusiva de su creación (art. 17 CN): son <mark>absolutos, temporarios y registrables</mark>. La Ley 11.723 protege la <strong>expresión</strong> de las ideas, no las ideas. Desde la Ley 25.036 incluye el <mark>software, fuente y objeto</mark>. Dura toda la vida del autor y 70 años más para sus herederos.',
    goals: ['Definir los derechos intelectuales y sus caracteres.', 'Explicar qué protege la Ley 11.723 y cómo alcanza al software.', 'Identificar titulares, plazos, derechos patrimoniales y morales.', 'Conocer la exigencia de registro y los delitos.'],
    body: `
      <h2>Los derechos intelectuales</h2>
      ${def('Art. 17 CN', 'Todo autor o inventor es propietario exclusivo de su obra, invento o descubrimiento, por el término que le acuerde la ley.')}
      <p>Son derechos <strong>patrimoniales</strong>, junto con los personales y los reales. Sus caracteres: <strong>absolutos</strong> (oponibles a todos), <strong>temporarios</strong> (la ley da un plazo) y <strong>registrables</strong>.</p>
      ${table(['Categoría', 'Ley', 'Qué protege'], [
        ['<strong>Derecho de autor</strong>', '11.723', 'Una forma original de expresión: obras literarias, artísticas, científicas y el software'],
        ['<strong>Patentes de invención</strong>', '24.481 (reformada por 24.572)', 'Una idea nueva con aplicación industrial'],
        ['<strong>Marcas</strong>', '22.362', 'Un signo que distingue productos o servicios'],
        ['<strong>Know how</strong>', 'Sin regulación', 'Conocimientos prácticos; se protege con el secreto'],
      ])}

      <h2>El derecho de autor (Ley 11.723)</h2>
      ${def('Art. 1 Ley 11.723', 'La protección del derecho de autor abarcará la expresión de ideas, procedimientos, métodos de operación y conceptos matemáticos pero no esas ideas, procedimientos, métodos y conceptos en sí.')}
      <p>Protege los escritos, obras dramáticas y musicales, cinematográficas, de dibujo, pintura, escultura y arquitectura, planos, mapas, fotografías y fonogramas. La <strong>Ley 25.036</strong> sumó los <strong>programas de computación fuente y objeto</strong> y las compilaciones de datos.</p>
      ${note('Un software se considera <strong>publicado</strong> cuando se pone a disposición del público, e <strong>inédito</strong> cuando su autor lo mantiene en reserva o negocia su cesión con interesados particulares.', 'tip')}
      <h3>Titulares (art. 4)</h3>
      <ul>
        <li>El autor; sus herederos o derechohabientes.</li>
        <li>Quienes, con permiso del autor, traducen, adaptan o modifican la obra, sobre la obra nueva.</li>
        <li>Las personas o empresas cuyos <strong>empleados</strong> desarrollaron un programa en el desempeño de sus funciones, salvo pacto en contrario.</li>
      </ul>
      ${note('Si programás un sistema como empleado, en cumplimiento de tus tareas, el derecho de autor sobre ese programa es de tu <strong>empleador</strong>, salvo que pactaran otra cosa.', 'exam')}
      <h3>Qué da y cuánto dura</h3>
      ${table(['Derechos', 'Contenido'], [
        ['<strong>Patrimoniales</strong> (art. 2)', 'Disponer, publicar, ejecutar, representar, exponer, enajenar, traducir, adaptar y reproducir la obra en cualquier forma'],
        ['<strong>Morales</strong>', 'Que se reconozca la <strong>paternidad</strong> de la obra y se respete su <strong>integridad</strong>. Solo del autor'],
      ])}
      ${lab(0)}
      ${table(['Caso', 'Plazo'], [
        ['El autor', 'Toda su vida'],
        ['Sus herederos', '<strong>70 años</strong> desde el 1 de enero siguiente a la muerte del autor'],
        ['Obras anónimas de personas jurídicas', '<strong>50 años</strong> desde su publicación'],
      ])}
      <p>Para gozar de la protección hay que <strong>depositar y registrar</strong> la obra en el Registro Nacional de la Propiedad Intelectual; si no, los derechos quedan suspendidos (art. 63).</p>
      <h3>Delitos</h3>
      <ul>
        <li><strong>Reproducción ilícita</strong>: editar, vender o reproducir una obra sin autorización del autor.</li>
        <li><strong>Plagio</strong>: editarla, venderla o reproducirla suprimiendo o cambiando el nombre del autor o el título, o alterando su texto.</li>
      </ul>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Lo protege la Ley 11.723?', buckets: ['Sí', 'No'], items: [
      { t: 'El código fuente de una app', b: 0 },
      { t: 'La idea de una app para compartir viajes', b: 1, why: 'Se protege la expresión, no la idea.' },
      { t: 'Los planos de un edificio', b: 0 },
      { t: 'Un algoritmo de ordenamiento como concepto matemático', b: 1, why: 'Los conceptos matemáticos en sí no se protegen; su expresión en un programa, sí.' },
      { t: 'Una base de datos compilada', b: 0 },
      { t: 'El ejecutable (código objeto) de un programa', b: 0, why: 'Ley 25.036: fuente y objeto.' },
    ] }],
    quiz: [
      { q: 'Los derechos intelectuales son…', o: ['relativos, perpetuos y no registrables', 'absolutos, temporarios y registrables', 'extrapatrimoniales', 'personalísimos'], a: 1, e: '' },
      { q: 'La Ley 11.723 protege…', o: ['las ideas', 'la expresión de las ideas', 'solo los libros', 'los inventos'], a: 1, e: 'Art. 1.' },
      { q: 'La ley que incorporó el software a la Ley 11.723 es la…', o: ['24.481', '25.036', '22.362', '24.240'], a: 1, e: 'Programas fuente y objeto.' },
      { q: 'Si un empleado desarrolla un programa en sus funciones, el titular es…', o: ['el empleado', 'el empleador, salvo pacto en contrario', 'el Estado', 'nadie'], a: 1, e: 'Art. 4 inc. d.' },
      { q: 'Los herederos del autor conservan los derechos durante…', o: ['20 años', '50 años', '70 años', 'para siempre'], a: 2, e: 'Desde el 1 de enero siguiente a la muerte.' },
      { q: 'El derecho a que se reconozca la paternidad de la obra es un derecho…', o: ['patrimonial', 'moral', 'real', 'creditorio'], a: 1, e: '' },
      { q: 'Si la obra no se registra…', o: ['no pasa nada', 'los derechos del autor quedan suspendidos', 'pasa al dominio público inmediatamente', 'es nula'], a: 1, e: 'Art. 63.' },
      { q: 'Vender una obra cambiando el nombre del autor es…', o: ['reproducción lícita', 'plagio', 'cita', 'dominio público'], a: 1, e: '' },
    ],
    develop: [
      { q: '¿Cómo protege el derecho argentino al software?', a: '<p>Por el <strong>derecho de autor</strong> (Ley 11.723), que desde la Ley 25.036 incluye los programas de computación fuente y objeto y las compilaciones de datos. Se protege la expresión, no la idea ni los métodos en sí (art. 1). El titular es el autor o, si lo desarrolló un empleado en sus funciones, el empleador salvo pacto (art. 4). Da derechos patrimoniales (reproducir, enajenar, adaptar) y morales (paternidad, integridad). Dura toda la vida del autor y 70 años para sus herederos. Hay que depositarlo y registrarlo en el Registro Nacional de la Propiedad Intelectual; si no, los derechos se suspenden. Los programas de computación no son patentables.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Derechos intelectuales y propiedad intelectual (Leyes 11.723 y 25.036).'] }],
  },

  {
    id: 'patentes-marcas-y-know-how',
    module: 'u11',
    title: 'Patentes, marcas y know how',
    keywords: 'patentes de invención ley 24481 24572 monopolio temporal novedad estado de la técnica actividad inventiva aplicación industrial no son invenciones programas de computación descubrimientos Dirección Nacional de la Propiedad Industrial INPI 20 años improrrogable territorial marcas ley 22362 signo distintivo registrables no registrables originalidad novedad 10 años renovable no uso 5 años know how secreto',
    tldr: 'La <strong>patente</strong> da un monopolio de explotación por <mark>20 años improrrogables</mark> a una invención <strong>nueva, con actividad inventiva y aplicación industrial</strong>; los programas de computación no son invenciones. La <strong>marca</strong> distingue productos o servicios, se adquiere con el <strong>registro</strong> por <mark>10 años renovables</mark> y se pierde si no se usa en 5. El <strong>know how</strong> se protege con el secreto.',
    goals: ['Enumerar los requisitos de patentabilidad y lo que no es invención.', 'Conocer el plazo y el organismo de las patentes.', 'Saber qué se puede registrar como marca y cuánto dura.', 'Definir el know how.'],
    body: `
      <h2>Patentes de invención (Ley 24.481)</h2>
      <p>La patente es un certificado del Estado que da al inventor un <strong>monopolio temporal</strong> de explotación. Pueden pedirla personas humanas o jurídicas, nacionales o extranjeras, con domicilio en el país, para productos o procedimientos que cumplan:</p>
      ${table(['Requisito', 'Qué significa'], [
        ['<strong>Novedad</strong>', 'No estar comprendida en el <strong>estado de la técnica</strong>: lo público hasta la fecha de la solicitud'],
        ['<strong>Actividad inventiva</strong>', 'Que el proceso creativo no se deduzca de manera evidente del estado de la técnica'],
        ['<strong>Aplicación industrial</strong>', 'Que conduzca a un producto o resultado industrial'],
      ])}
      ${lab(0)}
      <h3>No son invenciones</h3>
      <ul>
        <li>Descubrimientos, teorías científicas y métodos matemáticos.</li>
        <li>Obras literarias, artísticas o científicas.</li>
        <li>Planes, reglas y métodos, y los <strong>programas de computación</strong>.</li>
        <li>Formas de presentar información.</li>
        <li>Métodos de tratamiento quirúrgico, terapéutico o de diagnóstico.</li>
        <li>La yuxtaposición de invenciones o mezclas de productos conocidos.</li>
        <li>La materia viva y las sustancias que ya existen en la naturaleza.</li>
      </ul>
      ${note('Se otorga por <strong>20 años improrrogables</strong>, tiene validez <strong>territorial</strong> y puede transferirse. La aplica la Dirección Nacional de la Propiedad Industrial.', 'exam')}

      <h2>Marcas (Ley 22.362)</h2>
      <p>La marca es el <strong>signo que distingue productos o servicios</strong>. Pueden registrarse palabras, dibujos, emblemas, imágenes, combinaciones de colores y todo signo con capacidad distintiva. Requisitos: <strong>originalidad y novedad</strong>.</p>
      ${table(['No son marcas', 'No pueden registrarse'], [
        ['La designación necesaria o habitual del producto, o la que describe sus cualidades', 'Una marca idéntica o similar a otra registrada o pedida para los mismos productos'],
        ['Signos y frases que ya pasaron al uso general', 'Denominaciones de origen; marcas que induzcan a error'],
        ['La forma de los productos', 'Signos contrarios a la moral; símbolos oficiales del Estado o de naciones extranjeras'],
        ['El color natural del producto o un solo color', 'El nombre o retrato de una persona sin su consentimiento; frases publicitarias sin originalidad'],
      ])}
      <ul>
        <li>La propiedad se adquiere con el <strong>registro</strong>, por <strong>10 años renovables</strong> por igual plazo.</li>
        <li>Se pierde por <strong>no uso durante 5 años</strong>.</li>
        <li>Se puede transferir, registrando la transferencia.</li>
      </ul>

      <h2>Know how</h2>
      <p>Conjunto de conocimientos y experiencias técnicas, comerciales, administrativas o financieras aplicables a una empresa o profesión. No lo protegen las patentes ni el derecho de autor: se protege mediante el <strong>secreto</strong> (por ejemplo, con acuerdos de confidencialidad).</p>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Cómo se protege?', buckets: ['Derecho de autor', 'Patente', 'Marca', 'Secreto (know how)'], items: [
      { t: 'Un nuevo procedimiento industrial para reciclar plástico', b: 1 },
      { t: 'El código de un sistema de gestión', b: 0, why: 'El software no es patentable.' },
      { t: 'El logo y el nombre de una startup', b: 2 },
      { t: 'La forma en que una empresa organiza su soporte técnico', b: 3 },
      { t: 'El manual de usuario de un producto', b: 0 },
      { t: 'Un nuevo motor más eficiente', b: 1 },
    ] }],
    quiz: [
      { q: 'Los requisitos de una patente son…', o: ['originalidad y registro', 'novedad, actividad inventiva y aplicación industrial', 'uso y distintividad', 'secreto y valor'], a: 1, e: '' },
      { q: 'La patente dura…', o: ['10 años renovables', '20 años improrrogables', 'toda la vida del inventor', '70 años'], a: 1, e: '' },
      { q: 'Los programas de computación…', o: ['se patentan', 'no se consideran invenciones: se protegen por derecho de autor', 'son marcas', 'no tienen protección'], a: 1, e: '' },
      { q: 'El estado de la técnica es…', o: ['la tecnología del inventor', 'los conocimientos técnicos públicos hasta la solicitud', 'la ley de patentes', 'el registro de marcas'], a: 1, e: '' },
      { q: 'La marca se registra por…', o: ['5 años', '10 años renovables', '20 años improrrogables', 'para siempre'], a: 1, e: '' },
      { q: 'La marca se pierde si no se usa durante…', o: ['1 año', '3 años', '5 años', '10 años'], a: 2, e: '' },
      { q: 'Un solo color aplicado sobre un producto puede ser marca.', o: ['Verdadero', 'Falso'], a: 1, e: 'Tampoco el color natural del producto.' },
      { q: 'El know how se protege mediante…', o: ['una patente', 'el registro de marca', 'el secreto', 'la Ley 11.723'], a: 2, e: '' },
    ],
    develop: [
      { q: 'Explicá los requisitos de patentabilidad y qué no se considera invención.', a: '<p>Se patentan productos o procedimientos <strong>nuevos</strong> (fuera del estado de la técnica: lo público hasta la solicitud), con <strong>actividad inventiva</strong> (no deducibles en forma evidente del estado de la técnica) y <strong>aplicación industrial</strong>. No son invenciones los descubrimientos, teorías y métodos matemáticos; las obras literarias, artísticas o científicas; los planes, reglas, métodos y programas de computación; las formas de presentar información; los métodos médicos; la yuxtaposición de invenciones conocidas; y la materia viva preexistente. La patente dura 20 años improrrogables, es territorial y transferible.</p>' },
      { q: 'Compará la patente y la marca.', a: '<p>La <strong>patente</strong> (Ley 24.481) protege una invención nueva, con actividad inventiva y aplicación industrial, con un monopolio de explotación de 20 años improrrogables. La <strong>marca</strong> (Ley 22.362) protege un signo que distingue productos o servicios, que debe ser original y novedoso; se adquiere con el registro por 10 años renovables indefinidamente y se pierde por no usarla en 5 años. Ambas son transferibles.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Patentes (Ley 24.481), marcas (Ley 22.362) y know how.'] }],
  },
];
