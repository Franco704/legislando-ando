/* Unidad 9: El ejercicio de la ingeniería. Presentación de la cátedra. */
import { note, def, table, art, flow, lab } from '../redaccion.js';

const FUENTE = { title: 'Unidad 9: El ejercicio de la ingeniería', ref: 'Presentación de la cátedra de Legislación UTN-FRT' };

export default [
  {
    id: 'contrato-profesional-y-etica',
    module: 'u9',
    title: 'El contrato profesional y la ética',
    keywords: 'ejercicio profesional naturaleza jurídica contrato de obra contrato de servicios art 1251 art 1252 resultado eficaz actividad mandato art 1319 contrato profesional ética deontología código de ética deberes tribunal de ética sanciones suspensión exclusión matrícula',
    tldr: 'El ingeniero independiente se vincula con su cliente por un <strong>contrato de obra</strong> (promete un <mark>resultado</mark> eficaz, reproducible o entregable) o <strong>de servicios</strong> (promete una <mark>actividad</mark>, independiente de su eficacia) (arts. 1251 y 1252); a veces, por un <strong>mandato</strong>. Si trabaja en relación de dependencia, rige el derecho laboral. La <strong>deontología</strong> fija sus deberes y los tribunales de ética los sancionan.',
    goals: ['Distinguir contrato de obra, de servicios y mandato.', 'Saber cuándo rige el derecho laboral.', 'Explicar qué es la deontología y quién juzga las faltas de ética.'],
    body: `
      <h2>¿Qué contrato une al ingeniero con su cliente?</h2>
      ${def('Art. 1251 CCyC. Contrato de obra y de servicios', 'Hay contrato de obra o de servicios cuando una persona, según el caso el contratista o el prestador de servicios, actuando independientemente, se obliga a favor de otra, llamada comitente, a realizar una obra material o intelectual o a proveer un servicio mediante una retribución.')}
      ${lab(0)}
      ${table(['', 'Contrato de obra', 'Contrato de servicios'], [
        ['Qué se promete', 'Un <strong>resultado</strong> eficaz, reproducible o susceptible de entrega', 'Una <strong>actividad</strong>, independiente de su eficacia'],
        ['Ejemplo', 'Proyectar y construir una nave industrial; desarrollar un software a medida', 'Asesorar a una empresa; dar soporte técnico mensual'],
        ['Si hay duda', 'Art. 1252: es de servicios si la obligación de hacer consiste en una actividad; es de obra si se promete un resultado', ''],
      ])}
      ${note('Los servicios prestados <strong>en relación de dependencia</strong> no son contrato de obra ni de servicios: se rigen por el <strong>derecho laboral</strong> (art. 1252).', 'exam')}
      <ul>
        <li><strong>Mandato</strong> (${art('1319')}): una parte se obliga a realizar actos jurídicos en interés de otra. Se da cuando el profesional hace trámites o gestiones en nombre de su comitente.</li>
        <li>Algunos autores hablaban de un <strong>contrato profesional</strong> autónomo, pero la comisión que redactó el CCyC entendió que no hacía falta regularlo aparte.</li>
      </ul>

      <h2>Ética o deontología profesional</h2>
      <p>Es la rama de la ética que trata de los <strong>deberes</strong> del ejercicio de una profesión. Se formaliza en <strong>códigos de ética</strong>, que imponen deberes:</p>
      <ul>
        <li>para con la sociedad y la dignidad de la profesión;</li>
        <li>para con los demás profesionales, los clientes y el público;</li>
        <li>entre profesionales funcionarios y privados, y entre los ligados por jerarquía;</li>
        <li>ante los contratos y los concursos.</li>
      </ul>
      <p>Comete una <strong>falta de ética</strong> quien transgrede uno de esos deberes. La califica y sanciona el <strong>tribunal de ética</strong> del colegio; la sanción puede llegar a la <strong>suspensión o exclusión de la matrícula</strong>.</p>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Obra, servicios, mandato o trabajo?', buckets: ['Contrato de obra', 'Contrato de servicios', 'Mandato', 'Contrato de trabajo'], items: [
      { t: 'Desarrollar e instalar un sistema de facturación terminado', b: 0 },
      { t: 'Asesorar mensualmente a una pyme sobre su infraestructura', b: 1 },
      { t: 'Presentar los planos y gestionar el permiso municipal en nombre del cliente', b: 2, why: 'Realiza actos jurídicos en interés de otro.' },
      { t: 'Trabajar 8 horas diarias en una fábrica, cumpliendo órdenes, con sueldo', b: 3 },
      { t: 'Calcular y entregar el proyecto estructural de un edificio', b: 0 },
    ] }],
    quiz: [
      { q: 'En el contrato de obra se promete…', o: ['una actividad diligente', 'un resultado eficaz', 'cumplir órdenes', 'realizar actos jurídicos'], a: 1, e: 'Art. 1252.' },
      { q: 'Si hay duda y la obligación consiste en realizar cierta actividad independiente de su eficacia, el contrato es…', o: ['de obra', 'de servicios', 'de mandato', 'laboral'], a: 1, e: '' },
      { q: 'Un ingeniero en relación de dependencia se rige por…', o: ['el contrato de obra', 'el contrato de servicios', 'el derecho laboral', 'el mandato'], a: 2, e: 'Art. 1252, último párrafo.' },
      { q: 'Hay mandato cuando una parte se obliga a…', o: ['construir una obra', 'realizar actos jurídicos en interés de otra', 'trabajar bajo dependencia', 'vender una cosa'], a: 1, e: 'Art. 1319.' },
      { q: 'El CCyC regula un contrato profesional especial.', o: ['Verdadero', 'Falso'], a: 1, e: 'La comisión entendió que no era necesario.' },
      { q: 'Las faltas de ética las juzga…', o: ['un juez penal', 'el tribunal de ética del colegio', 'Defensa del Consumidor', 'el cliente'], a: 1, e: 'Puede llegar a la exclusión de la matrícula.' },
    ],
    develop: [
      { q: 'Explicá la naturaleza jurídica de la relación entre el ingeniero independiente y su cliente.', a: '<p>Oscila entre el <strong>contrato de obra</strong> y el <strong>de servicios</strong> (art. 1251): en ambos una persona, actuando independientemente, se obliga a favor del comitente a cambio de una retribución. Según el art. 1252, es de obra si se promete un resultado eficaz, reproducible o susceptible de entrega, y de servicios si se promete una actividad independiente de su eficacia. A veces la actuación encuadra en el <strong>mandato</strong> (art. 1319), cuando se realizan actos jurídicos en nombre del cliente. Si hay relación de dependencia, rige el derecho laboral. El CCyC no reguló un contrato profesional especial.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Naturaleza jurídica del contrato profesional y ética profesional.'] }],
  },

  {
    id: 'colegiacion-y-matricula',
    module: 'u9',
    title: 'Título, matrícula y colegiación',
    keywords: 'título habilitante educación superior matriculación colegios profesionales derecho público no estatal poder de policía art 121 provincias Tucumán colegiación obligatoria art 40 inc 10 constitución provincial ley 7902 COPIT ley 6004 ingeniero civil ley 7490 colegio informática ley 5409 ley 5993 decreto ley 6070 58 ley 14467 aranceles honorarios art 1255',
    tldr: 'Para ejercer la ingeniería hacen falta un <mark>título habilitante</mark> y la <mark>matrícula</mark>. La matrícula la controlan colegios profesionales, entidades de derecho público no estatal, porque el poder de policía de las profesiones es una facultad <strong>provincial</strong> (art. 121 CN). En Tucumán la colegiación es <strong>obligatoria</strong>; los ingenieros se matriculan en el <strong>COPIT</strong> (Ley 7.902) y los informáticos en su colegio (Ley 7.490).',
    goals: ['Enumerar los requisitos para ejercer una profesión liberal.', 'Explicar qué son los colegios profesionales y por qué la matrícula es provincial.', 'Identificar las leyes de Tucumán y la norma nacional.', 'Explicar el régimen de los honorarios.'],
    body: `
      ${flow('Título habilitante (universidad)', 'Matrícula (colegio o Estado)', 'Ejercicio profesional')}
      <h2>El título habilitante</h2>
      <p>Lo otorgan las instituciones de educación superior (institutos y universidades) y certifica la formación académica. Una vez obtenido, las autoridades <strong>no pueden volver a evaluar</strong> la aptitud del profesional.</p>

      <h2>La matrícula y los colegios profesionales</h2>
      ${def('Colegio profesional', 'Persona jurídica de derecho público no estatal a la que el Estado delega el control de la matrícula de una rama profesional, porque los propios pares son los más idóneos para velar por el ejercicio de la actividad.')}
      <ul>
        <li>Ejercen el <strong>poder de policía</strong> de las profesiones liberales.</li>
        <li>Ese poder de policía <strong>no fue delegado</strong> por las provincias a la Nación (${art('121', 'CN')}): la matriculación es provincial, salvo para actuar en el ámbito federal.</li>
        <li>Tienen un régimen de faltas y sanciones que juzga un <strong>tribunal de ética y disciplina</strong>.</li>
      </ul>
      ${def('Art. 40 inc. 10 de la Constitución de Tucumán', 'La colegiación profesional es obligatoria. El Estado ejerce el poder de policía sobre las matrículas profesionales, que puede delegar por ley en los respectivos colegios o entidades profesionales. La matriculación única por profesión será válida para el ejercicio profesional en todo el territorio de la provincia.')}
      ${lab(0)}
      ${table(['Norma', 'Qué regula'], [
        ['<strong>Ley 7.902</strong>', 'Ingenieros y técnicos universitarios; la matrícula la gobierna el <strong>Consejo Profesional de la Ingeniería de Tucumán (COPIT)</strong>, para las especialidades sin colegio propio'],
        ['<strong>Ley 7.490</strong>', 'Crea el <strong>Colegio de Graduados en Ciencias y Tecnología Informática</strong>: deben matricularse los ingenieros en sistemas, informática y computación, licenciados y analistas universitarios (art. 55)'],
        ['<strong>Ley 6.004</strong>', 'Ingeniero civil'],
        ['<strong>Ley 5.409</strong>', 'Ingenieros agrónomos y zootecnistas'],
        ['<strong>Ley 5.993</strong>', 'Agrimensores, geodestas y afines'],
        ['<strong>Decreto ley 6.070/58</strong> (Ley 14.467)', 'Agrimensura, agronomía, arquitectura e ingeniería en jurisdicción nacional, en la CABA o ante autoridades y tribunales federales'],
      ])}
      ${note('Para un ingeniero en sistemas que ejerce en Tucumán, la matrícula es la del <strong>Colegio de Graduados en Ciencias y Tecnología Informática</strong> (Ley 7.490), no la del COPIT.', 'tip')}

      <h2>Honorarios</h2>
      <p>Son la retribución por el trabajo y la responsabilidad del profesional. Los colegios, si la ley los autoriza, suelen fijar <strong>aranceles mínimos</strong>, pero las partes pueden pactar otra cosa (${art('1255')}).</p>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Dónde se matricula en Tucumán?', buckets: ['Colegio de Informática (Ley 7.490)', 'COPIT (Ley 7.902)', 'Régimen nacional (Dec. ley 6.070/58)'], items: [
      { t: 'Una ingeniera en sistemas de información que ejerce en Tucumán', b: 0 },
      { t: 'Un ingeniero electrónico que ejerce en Tucumán', b: 1, why: 'Especialidad sin colegio propio.' },
      { t: 'Un analista universitario en sistemas', b: 0 },
      { t: 'Un ingeniero que actúa como perito ante un tribunal federal', b: 2 },
      { t: 'Un ingeniero mecánico que ejerce en Tucumán', b: 1 },
    ] }],
    quiz: [
      { q: 'Los requisitos para ejercer una profesión liberal son…', o: ['título y matrícula', 'solo título', 'solo matrícula', 'título, matrícula y examen estatal'], a: 0, e: 'Una vez titulado, no pueden evaluarlo de nuevo.' },
      { q: 'Los colegios profesionales son…', o: ['entes estatales', 'personas jurídicas de derecho público no estatal', 'asociaciones civiles', 'sindicatos'], a: 1, e: '' },
      { q: 'La matriculación es una facultad…', o: ['federal', 'provincial', 'municipal', 'universitaria'], a: 1, e: 'Art. 121 CN: poder no delegado.' },
      { q: 'En Tucumán, la colegiación profesional es…', o: ['optativa', 'obligatoria', 'solo para ingenieros civiles', 'inexistente'], a: 1, e: 'Art. 40 inc. 10 de la Constitución provincial.' },
      { q: 'Un ingeniero en sistemas que ejerce en Tucumán se matricula en…', o: ['el COPIT', 'el Colegio de Graduados en Ciencias y Tecnología Informática', 'el Colegio de Abogados', 'la UTN'], a: 1, e: 'Ley 7.490, art. 55.' },
      { q: 'Las partes pueden pactar honorarios distintos de los aranceles del colegio.', o: ['Verdadero', 'Falso'], a: 0, e: 'Art. 1255 CCyC.' },
    ],
    develop: [
      { q: 'Explicá la colegiación profesional: qué son los colegios, por qué la matrícula es provincial y cómo funciona en Tucumán.', a: '<p>Para ejercer hacen falta título habilitante y matrícula. Los colegios profesionales son personas jurídicas de derecho público no estatal a las que el Estado delega el control de la matrícula, porque los pares son los más idóneos para controlar el ejercicio. Ejercen el poder de policía de las profesiones liberales, facultad no delegada por las provincias a la Nación (art. 121 CN), por lo que la matrícula es provincial salvo para actuar en el ámbito federal (Decreto ley 6.070/58). En Tucumán la colegiación es obligatoria (art. 40 inc. 10 de la Constitución provincial); los ingenieros se matriculan en el COPIT (Ley 7.902) y los graduados en informática en su colegio (Ley 7.490). Cada colegio tiene un tribunal de ética y disciplina.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Legislación reguladora del ejercicio profesional, colegiación, matrícula y aranceles.'] }],
  },

  {
    id: 'responsabilidad-del-ingeniero',
    module: 'u9',
    title: 'La responsabilidad del ingeniero',
    keywords: 'responsabilidad civil subjetiva penal laboral administrativa profesional ética ley de defensa del consumidor 24240 art 2 profesionales liberales exclusión título universitario matrícula incumbencia publicidad art 8',
    tldr: 'El ingeniero puede responder en los ámbitos <mark>civil, penal, laboral, administrativo y ético</mark>. Su responsabilidad civil es <strong>subjetiva</strong>. La Ley de Defensa del Consumidor <strong>no se aplica</strong> a los profesionales liberales con título universitario y matrícula, salvo en la <strong>publicidad</strong> de sus servicios.',
    goals: ['Distinguir los ámbitos de responsabilidad del ingeniero.', 'Explicar por qué la Ley 24.240 excluye a los profesionales liberales y cuándo no.'],
    body: `
      <h2>Los ámbitos de responsabilidad</h2>
      ${lab(0)}
      ${table(['Responsabilidad', 'Cuándo', 'Consecuencia'], [
        ['<strong>Civil</strong>', 'Su actuación causa un daño por un acto ilícito o por incumplir un contrato, con relación de causalidad adecuada. Es <strong>subjetiva</strong>: se analiza su culpa o dolo', 'Reparar el daño'],
        ['<strong>Penal</strong>', 'Su actuación encuadra en un delito del Código Penal', 'Una pena'],
        ['<strong>Laboral</strong>', 'Trabaja en relación de dependencia y su actuación injuria al empleador', 'Suspensión sin goce de haberes o despido con causa'],
        ['<strong>Administrativa</strong>', 'Viola procedimientos ante autoridades administrativas', 'Las sanciones de cada régimen'],
        ['<strong>Profesional o ética</strong>', 'Viola el código de ética', 'Sanciones del tribunal de ética, hasta la pérdida de la matrícula'],
      ])}
      ${note('Un mismo hecho puede generar varias responsabilidades a la vez: un cálculo estructural negligente que provoca un derrumbe puede dar lugar a una demanda civil, una causa penal y un proceso ético.', 'tip')}

      <h2>La exclusión de la Ley de Defensa del Consumidor</h2>
      <p>El art. 2 de la <strong>Ley 24.240</strong> excluye de su aplicación a los <strong>profesionales liberales</strong> con <strong>título universitario y matrícula</strong>. El fundamento: su actuación, por ser técnica, solo pueden juzgarla sus pares (el colegio) y no un funcionario de defensa del consumidor sin formación técnica.</p>
      ${table(['Situación', '¿Se aplica la Ley 24.240?'], [
        ['Profesional con título y matrícula, dentro de su incumbencia', 'No'],
        ['Sin título universitario, pero con matrícula según la ley de su actividad', 'No'],
        ['Actúa fuera de la incumbencia de su título', '<strong>Sí</strong>'],
        ['Ejerce sin matrícula por decisión propia, o con la matrícula suspendida o cancelada (por no pagar o por sanción)', '<strong>Sí</strong>'],
        ['Sin matrícula por causas ajenas a él, en Tucumán', 'No'],
        ['La <strong>publicidad</strong> de sus servicios', '<strong>Sí</strong> (arts. 8 y 8 bis), aunque si viola normas profesionales la juzga el colegio'],
      ])}`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Qué responsabilidad se pone en juego?', buckets: ['Civil', 'Penal', 'Laboral', 'Ética'], items: [
      { t: 'El cliente reclama el dinero que perdió porque el sistema entregado no funciona', b: 0 },
      { t: 'El ingeniero accede sin autorización a datos ajenos y comete un delito informático', b: 1, why: 'Encuadra en un delito del Código Penal.' },
      { t: 'El empleador lo despide con causa por filtrar información de la empresa', b: 2 },
      { t: 'El colegio lo sanciona por desprestigiar a un colega ante un cliente', b: 3 },
      { t: 'Debe indemnizar a un vecino dañado por una obra mal calculada', b: 0 },
    ] }],
    quiz: [
      { q: 'La responsabilidad civil del profesional es…', o: ['objetiva', 'subjetiva', 'inexistente', 'solo contractual'], a: 1, e: 'Se analiza su culpa.' },
      { q: 'Si un ingeniero en relación de dependencia injuria a su empleador, su responsabilidad es…', o: ['penal', 'laboral', 'administrativa', 'ética'], a: 1, e: 'Puede llevar al despido con causa.' },
      { q: 'La Ley 24.240 excluye a los profesionales liberales con…', o: ['más de 10 años de ejercicio', 'título universitario y matrícula', 'una sociedad', 'seguro de responsabilidad'], a: 1, e: 'Art. 2.' },
      { q: 'La publicidad de los servicios profesionales…', o: ['está excluida de la Ley 24.240', 'queda alcanzada por la Ley 24.240', 'está prohibida', 'la regula solo el colegio'], a: 1, e: 'Arts. 8 y 8 bis.' },
      { q: 'Un profesional que actúa fuera de la incumbencia de su título puede invocar la exclusión de la Ley 24.240.', o: ['Verdadero', 'Falso'], a: 1, e: '' },
      { q: 'La exclusión se funda en que…', o: ['los profesionales no dañan', 'solo sus pares pueden juzgar su actuación técnica', 'pagan impuestos', 'son monopolios'], a: 1, e: '' },
    ],
    develop: [
      { q: 'Explicá los distintos ámbitos de responsabilidad del ingeniero.', a: '<p><strong>Civil</strong>: si causa un daño por un ilícito o por incumplir un contrato, con relación de causalidad; es subjetiva y obliga a reparar. <strong>Penal</strong>: si su conducta encuadra en un delito. <strong>Laboral</strong>: si trabaja en relación de dependencia y su actuación injuria al empleador, que puede suspenderlo o despedirlo con causa. <strong>Administrativa</strong>: si viola procedimientos ante la administración. <strong>Profesional o ética</strong>: si viola el código de ética; la juzga el tribunal del colegio y puede llevar a la pérdida de la matrícula.</p>' },
      { q: '¿Se aplica la Ley de Defensa del Consumidor a los ingenieros? Explicá.', a: '<p>En principio no: el art. 2 de la Ley 24.240 excluye a los profesionales liberales con título universitario y matrícula, porque su actuación técnica solo pueden juzgarla sus pares. También alcanza a quienes, sin título universitario, tienen matrícula según su ley. Sí se aplica si actúa fuera de su incumbencia, si ejerce sin matrícula por decisión propia o con la matrícula suspendida o cancelada, y a la publicidad de sus servicios (arts. 8 y 8 bis). En Tucumán, la falta de matrícula por causas ajenas al profesional no lo excluye de la exención.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Responsabilidad del ingeniero y exclusión de la Ley 24.240.'] }],
  },
];
