/* Unidad 8: Derecho del Trabajo y de la Seguridad Social. Apunte "Derecho del Trabajo 2026" (Raúl Tejerizo),
   con las reformas de la Ley Bases (27.742) y la Ley de Modernización Laboral (27.802, vigente desde el 06/03/2026). */
import { note, def, table, art, linea, lab, flow } from '../redaccion.js';

export default [
  {
    id: 'derecho-del-trabajo-y-sus-fuentes',
    module: 'u8',
    title: 'El Derecho del Trabajo, su historia y sus fuentes',
    keywords: 'concepto trabajo dependiente autónomo benévolo familiar individual colectivo orden público cuestión social revolución industrial leyes 4661 9688 11544 11729 14 bis 20744 LCT ley bases 27742 27802 modernización laboral fuentes ámbito aplicación principios protectorio irrenunciabilidad conservación',
    tldr: 'El Derecho del Trabajo rige las relaciones entre trabajadores y empleadores en el <mark>trabajo dependiente</mark>, impregnado del <strong>principio protectorio</strong>. Nació con la “cuestión social” de la Revolución Industrial. Su ley central es la <strong>LCT 20.744</strong> (1974), reformada en 2024 por la Ley Bases y en 2026 por la <mark>Ley 27.802 de Modernización Laboral</mark>.',
    goals: ['Definir el Derecho del Trabajo y el trabajo en relación de dependencia.', 'Explicar el origen histórico de la disciplina.', 'Enumerar las fuentes del art. 1 LCT y las que no enumera.', 'Saber a quiénes no se aplica la LCT y cuáles son sus principios.'],
    body: `
      <h2>Concepto</h2>
      ${def('Derecho del Trabajo', 'Rama del Derecho que rige las relaciones entre los trabajadores y los empleadores, originadas en el marco del trabajo dependiente.', 'Apunte de la cátedra')}
      <p>En sentido amplio, <strong>trabajo humano</strong> es toda actividad realizada por el hombre que produce bienes y servicios. Pero al Derecho del Trabajo le interesa el <strong>trabajo en relación de dependencia</strong>: toda actividad lícita prestada a favor de quien tiene la facultad de dirigirla, a cambio de una remuneración (${art('4', 'LCT')}).</p>
      <p>Quedan <strong>excluidos</strong>: el trabajo <em>autónomo</em>, el <em>benévolo</em> o gratuito y el <em>familiar</em>.</p>
      <h3>Clasificación y naturaleza</h3>
      ${table(['Rama', 'Sujetos'], [['<strong>Derecho individual</strong> del trabajo', 'Un trabajador y un empleador'], ['<strong>Derecho colectivo</strong> del trabajo', 'Sujetos colectivos: sindicatos y grupos o asociaciones de empleadores']])}
      <p>Es una rama del <strong>Derecho Privado</strong>, pero integrada por normas de <strong>orden público</strong>: las partes no pueden pactar condiciones peores que las de la ley.</p>

      <h2>Origen histórico</h2>
      ${flow('Época preindustrial: esclavos, vasallos, artesanos', 'Revolución Francesa: libertad y autonomía para contratar', 'Revolución Industrial: fábricas y concentración de obreros', '“Cuestión social”: explotación de la clase obrera', 'Intervención del Estado: normas que regulan el contrato de trabajo')}
      <p>La libertad absoluta para contratar, en un contexto de fábricas y desigualdad entre obrero y patrón, terminó en la explotación de la clase obrera. La respuesta fue la intervención del Estado con normas protectoras: ahí nace el Derecho del Trabajo.</p>
      <h3>Antecedentes en la Argentina</h3>
      ${linea([
        ['Época virreinal', 'Leyes de Indias'],
        ['Época patria', 'Leyes de “conchabo”'],
        ['1853', 'La Constitución consagra la libertad de trabajar'],
        ['Código Civil', 'El trabajo como locación de servicios, con autonomía para contratar'],
        ['Primeras leyes', '4.661 (descanso semanal), 9.688 (accidentes de trabajo), 11.544 (jornada), 11.729 (dependientes de comercio)'],
        ['1949', 'Reforma constitucional con derechos sociales (luego derogada)'],
        ['1957', 'Reforma que incorpora el art. 14 bis'],
        ['1974', 'Ley 20.744 de Contrato de Trabajo (LCT): primera regulación integral'],
        ['2024', 'Ley 27.742 “Bases” (vigente desde el 09/04/2024)'],
        ['2026', 'Ley 27.802 de Modernización Laboral (vigente desde el 06/03/2026): modifica más de 50 artículos de la LCT'],
      ])}
      ${lab(0)}
      <h3>Reformas recientes que conviene conocer</h3>
      ${table(['Ley', 'Qué cambió'], [
        ['26.390 (2008)', 'Prohíbe el trabajo infantil y eleva la edad mínima para trabajar a 16 años'],
        ['26.428 (2008)', 'Art. 9: principio protectorio (in dubio pro operario también en la apreciación de la prueba)'],
        ['26.574 (2009)', 'Art. 12: irrenunciabilidad'],
        ['27.073 (2015)', 'Art. 122: la segunda cuota del SAC se paga el 18 de diciembre'],
        ['27.320 (2016)', 'Art. 147: embargo de haberes, no se puede embargar la cuenta sueldo'],
        ['27.555 (2020)', 'Régimen del teletrabajo (derogado desde el 1/1/2027 por la Ley 27.802)'],
        ['27.742 “Bases” (2024)', 'Ámbito de aplicación, presunción del contrato, período de prueba de 6 meses, nuevas justas causas, despido discriminatorio'],
        ['27.802 (2026)', 'Ámbito, registración, jornada (banco de horas), vacaciones, indemnizaciones, juicios laborales'],
      ])}

      <h2>Fuentes del Derecho del Trabajo</h2>
      <p>Según el ${art('1', 'LCT')}, el contrato y la relación de trabajo se rigen:</p>
      <ol><li>Por esta ley (la LCT).</li><li>Por las leyes y estatutos profesionales.</li><li>Por las convenciones colectivas o laudos con fuerza de tales.</li><li>Por la voluntad de las partes.</li><li>Por los usos y costumbres.</li></ol>
      ${note('El orden no es una jerarquía rígida: en el Derecho del Trabajo se aplica la <strong>norma más favorable al trabajador</strong>, aunque esté más abajo en la lista.', 'exam')}
      <p>Fuentes que la LCT <strong>no enumera</strong> pero rigen: la <strong>Constitución Nacional</strong> (en especial el ${art('14 bis', 'CN')}) y los <strong>tratados internacionales</strong> (en especial los convenios de la OIT).</p>
      <h3>El artículo 14 bis</h3>
      ${table(['Protege a', 'Qué garantiza'], [
        ['El trabajador', 'Condiciones dignas y equitativas, jornada limitada, descanso y vacaciones pagados, retribución justa, salario mínimo vital y móvil, igual remuneración por igual tarea, participación en las ganancias, protección contra el despido arbitrario, estabilidad del empleado público, organización sindical libre'],
        ['Los gremios', 'Concertar convenios colectivos, recurrir a la conciliación y al arbitraje, derecho de huelga; garantías para los representantes gremiales'],
        ['Todos (seguridad social)', 'Beneficios integrales e irrenunciables: seguro social obligatorio, jubilaciones y pensiones móviles, protección integral de la familia, bien de familia, compensación familiar, vivienda digna'],
      ])}

      <h2>¿A quiénes no se aplica la LCT?</h2>
      <p>El ${art('2', 'LCT')}, reformado por la Ley 27.802, excluye:</p>
      <ul>
        <li>Los dependientes de la <strong>Administración Pública</strong> nacional, provincial o municipal (derecho administrativo).</li>
        <li>El personal de <strong>casas particulares</strong> (Ley 26.844).</li>
        <li>Los <strong>trabajadores agrarios</strong> (Ley 26.727).</li>
        <li>Las contrataciones de <strong>obra, servicios, agencia</strong> y todas las reguladas en el Código Civil y Comercial.</li>
        <li>Los trabajadores <strong>independientes y sus colaboradores</strong> (art. 97 de la Ley 27.742).</li>
        <li>Los prestadores independientes de <strong>plataformas tecnológicas</strong>.</li>
        <li>El personal <strong>embarcado</strong> de la Ley de Navegación 20.094.</li>
        <li>Las personas <strong>privadas de libertad</strong>.</li>
      </ul>

      <h2>Principios de la LCT</h2>
      ${table(['Principio', 'Qué dice'], [
        ['<strong>Protectorio</strong> (art. 9)', 'En caso de duda se resuelve a favor del trabajador; siempre se aplica la norma más favorable; subsisten las condiciones más beneficiosas'],
        ['<strong>Irrenunciabilidad</strong> (art. 12)', 'El trabajador no puede renunciar a los derechos que le dan la ley, los estatutos y los convenios'],
        ['<strong>Conservación de la relación</strong> (art. 10)', 'En caso de duda, se entiende que el contrato sigue, no que se extinguió'],
      ])}`,
    labs: [{ type: 'order', kind: 'Línea de tiempo', title: 'Ordená la historia del Derecho del Trabajo argentino', intro: 'De lo más antiguo a lo más reciente.', items: ['Leyes de Indias', 'Constitución de 1853: libertad de trabajar', 'Ley 9.688 de accidentes de trabajo', 'Reforma constitucional de 1957: art. 14 bis', 'Ley 20.744 de Contrato de Trabajo', 'Ley 27.742 “Bases”', 'Ley 27.802 de Modernización Laboral'], explain: '<p>Las primeras leyes laborales (descanso, accidentes, jornada) son anteriores a la LCT; el 14 bis llega en 1957 y la LCT en 1974. Las dos últimas reformas son de 2024 y 2026.</p>' }],
    quiz: [
      { q: 'El Derecho del Trabajo regula principalmente…', o: ['todo trabajo humano, incluso el autónomo', 'el trabajo en relación de dependencia', 'solo el empleo público', 'el trabajo benévolo'], a: 1, e: 'Art. 4 LCT: actividad lícita prestada a favor de quien tiene la facultad de dirigirla, a cambio de remuneración.' },
      { q: 'El Derecho del Trabajo es una rama del Derecho Privado integrada por normas de orden público.', o: ['Verdadero', 'Falso'], a: 0, e: 'Es privado, pero las partes no pueden pactar por debajo de la ley.' },
      { q: '¿Qué artículo de la Constitución consagra los derechos del trabajador, de los gremios y de la seguridad social?', o: ['Art. 14', 'Art. 14 bis', 'Art. 16', 'Art. 75 inc. 22'], a: 1, e: 'Incorporado por la reforma de 1957.' },
      { q: 'Según el art. 1 LCT, ¿cuál NO es fuente del contrato de trabajo?', o: ['Los convenios colectivos', 'Los usos y costumbres', 'La voluntad de las partes', 'La jurisprudencia de la Corte'], a: 3, e: 'Enumera: la LCT, leyes y estatutos, convenciones colectivas o laudos, voluntad de las partes, usos y costumbres.' },
      { q: 'La LCT se aplica a los empleados de la Administración Pública.', o: ['Verdadero', 'Falso'], a: 1, e: 'Están excluidos por el art. 2: los rige el derecho administrativo.' },
      { q: 'Si dos normas laborales se contradicen, se aplica…', o: ['siempre la de mayor jerarquía', 'la más reciente', 'la más favorable al trabajador', 'la que elija el empleador'], a: 2, e: 'Principio protectorio (art. 9).' },
      { q: 'La “cuestión social” que dio origen al Derecho del Trabajo surge con…', o: ['las Leyes de Indias', 'la Revolución Industrial', 'el Código Civil', 'la Ley Bases'], a: 1, e: 'Fábricas, concentración de obreros y explotación de la clase obrera.' },
      { q: '¿Desde cuándo rige la Ley 27.802 de Modernización Laboral?', o: ['09/04/2024', '06/03/2026', '01/01/2027', '1974'], a: 1, e: 'El 09/04/2024 es la Ley Bases; el 01/01/2027 se deroga el régimen de teletrabajo.' },
      { q: 'El principio de conservación de la relación laboral está en el art. …', o: ['9', '10', '12', '21'], a: 1, e: 'Art. 9 protectorio, art. 12 irrenunciabilidad.' },
    ],
    develop: [
      { q: '¿Qué es el Derecho del Trabajo y qué clase de trabajo regula? ¿Cuáles quedan afuera?', a: '<p>Es la rama del Derecho que rige las relaciones entre trabajadores y empleadores en el trabajo <strong>dependiente</strong>, impregnada del principio protectorio. Regula el trabajo en relación de dependencia: actividad lícita prestada a favor de quien tiene la facultad de dirigirla, a cambio de remuneración (art. 4 LCT). Quedan afuera el trabajo autónomo, el benévolo o gratuito y el familiar.</p>' },
      { q: 'Enumerá las fuentes del Derecho del Trabajo, las del art. 1 LCT y las que no enumera.', a: '<p>Art. 1 LCT: la propia LCT; las leyes y estatutos profesionales; las convenciones colectivas o laudos; la voluntad de las partes; los usos y costumbres. No enumeradas: la Constitución Nacional (art. 14 bis) y los tratados internacionales, en especial los convenios de la OIT. Entre ellas rige la norma más favorable al trabajador.</p>' },
      { q: 'Explicá los tres principios de la LCT.', a: '<ul><li><strong>Protectorio</strong> (art. 9): en duda, a favor del trabajador; norma más favorable; condición más beneficiosa.</li><li><strong>Irrenunciabilidad</strong> (art. 12): no se puede renunciar a los derechos legales y convencionales.</li><li><strong>Conservación</strong> (art. 10): en duda, el contrato subsiste.</li></ul>' },
    ],
    sources: [{ title: 'Derecho del Trabajo 2026', ref: 'Raúl Tejerizo, cátedra de Legislación UTN-FRT', points: ['Concepto, clasificación, origen histórico, antecedentes argentinos, reformas, fuentes, art. 14 bis, ámbito de aplicación y principios.'] }],
  },

  {
    id: 'contrato-de-trabajo',
    module: 'u8',
    title: 'El contrato de trabajo y sus modalidades',
    keywords: 'contrato relación de trabajo art 21 22 23 presunción dependencia económica técnica jurídica caracteres consensual personal tracto sucesivo sujetos trabajador empleador menores 16 18 socio empleado subcontratación art 30 período de prueba plazo fijo tiempo parcial eventual temporada aprendizaje equipo teletrabajo 27555 pasantía 26427',
    tldr: 'Hay contrato de trabajo cuando una persona humana se obliga a prestar servicios <mark>bajo la dependencia</mark> de otra a cambio de una remuneración (art. 21 LCT). La prestación de servicios <strong>hace presumir</strong> el contrato, salvo que haya facturas o recibos de obra o servicios. El contrato es por tiempo indeterminado, con un <mark>período de prueba de 6 meses</mark>.',
    goals: ['Distinguir contrato y relación de trabajo, y explicar la presunción del art. 23.', 'Caracterizar la relación de dependencia.', 'Identificar los sujetos y los casos especiales (socio empleado, subcontratación).', 'Comparar las modalidades del contrato, el teletrabajo y la pasantía.'],
    body: `
      <h2>Contrato y relación de trabajo</h2>
      ${def('Contrato de trabajo (art. 21 LCT)', 'Habrá contrato de trabajo cuando, cualquiera sea su forma o denominación, una persona humana se obligue a realizar actos, ejecutar obras o prestar servicios a favor de la otra y bajo la dependencia de ésta, durante un período determinado o indeterminado de tiempo, mediante el pago de una remuneración.')}
      ${def('Relación de trabajo (art. 22 LCT)', 'Habrá relación de trabajo cuando una persona humana realice actos, ejecute obras o preste servicios a favor de otra, bajo la dependencia de ésta en forma voluntaria y mediante el pago de una remuneración.')}
      <p>El contrato es el <em>acuerdo</em>; la relación es la <em>prestación efectiva</em> del trabajo. Puede haber relación sin contrato escrito.</p>
      <h3>Presunción (art. 23 LCT)</h3>
      <p>El hecho de la prestación de servicios <strong>hace presumir</strong> la existencia de un contrato de trabajo, salvo prueba en contrario. Desde la Ley Bases la presunción <strong>no se aplica</strong> cuando hay contrataciones de obra o servicios profesionales o de oficios y se emiten los recibos o facturas correspondientes, o el pago se hace por los sistemas bancarios que fije la reglamentación.</p>
      ${note('Para un ingeniero que trabaja por su cuenta y factura, esto importa: si emite facturas por servicios profesionales, no se presume que es empleado de su cliente.', 'tip')}

      <h2>La relación de dependencia</h2>
      <p>Es la nota que distingue al contrato de trabajo de otros contratos: la <strong>subordinación</strong> del trabajador al empleador. Se la caracteriza con tres criterios:</p>
      ${table(['Dependencia', 'Significa'], [['Económica', 'El trabajador vive de lo que le paga el empleador y trabaja en una organización ajena'], ['Técnica', 'Sigue las instrucciones técnicas del empleador sobre cómo hacer el trabajo'], ['Jurídica', 'El empleador tiene el poder de dirigir, organizar y sancionar']])}
      <h3>Caracteres del contrato</h3>
      <p>Es <strong>consensual</strong> (se perfecciona con el consentimiento), <strong>personal</strong> (el trabajador no puede hacerse reemplazar), de <strong>tracto sucesivo</strong> (se cumple en el tiempo), <strong>no formal</strong>, <strong>oneroso</strong>, <strong>bilateral</strong>, <strong>conmutativo</strong> y <strong>típico</strong> o nominado.</p>

      <h2>Los sujetos</h2>
      ${table(['Edad', 'Puede trabajar'], [['Desde los 18', 'Libremente'], ['De 16 a 18', 'Con autorización de los padres'], ['De 14 a 16', 'Solo en empresas de su padre, madre o tutor, hasta 3 horas diarias y 15 semanales, en tareas no penosas ni peligrosas y cumpliendo la escolaridad']])}
      <p><strong>Empleador</strong> es la persona humana o jurídica, o conjunto de ellas, aun sin personalidad jurídica propia, que requiera los servicios de un trabajador bajo su dependencia (${art('26', 'LCT')}).</p>
      <h3>Casos especiales</h3>
      <ul>
        <li><strong>Socio empleado</strong> (${art('28', 'LCT')}): quien integra una sociedad y le presta toda su actividad en forma personal y habitual, siguiendo instrucciones concretas, es trabajador dependiente de la sociedad. Se exceptúan las sociedades de familia.</li>
        <li><strong>Subcontratación</strong> (${art('30', 'LCT')}): quien cede su establecimiento o subcontrata trabajos de su actividad normal y específica debe exigir a los contratistas el CUIL de cada trabajador, la constancia de pago de la seguridad social y de los sueldos, la cuenta sueldo y una cobertura de riesgos del trabajo con endoso a su favor. Si los controla, queda eximido; si omite pedirlos, <strong>responde solidariamente</strong>.</li>
      </ul>

      <h2>Modalidades del contrato</h2>
      <p>El principio general es la <strong>indeterminación del plazo</strong>: el contrato dura hasta que el trabajador se jubile.</p>
      ${note('<strong>Período de prueba</strong>: los primeros <strong>6 meses</strong> (Ley 27.742), ampliables por convenio a 8 meses en empresas de 6 a 100 empleados y a 12 en las de hasta 5. Se puede extinguir sin indemnización y, desde la Ley 27.802, <strong>sin preaviso</strong>. No se puede contratar a prueba más de una vez al mismo trabajador.', 'exam')}
      ${lab(0)}
      <h3>Teletrabajo</h3>
      <p>Lo define el ${art('102 bis', 'LCT')}: el trabajo hecho total o parcialmente en el domicilio del trabajador o fuera del establecimiento, con tecnologías de la información. Lo regula la Ley 27.555 (vigente desde el 1/4/2021), que la Ley 27.802 <strong>deroga a partir del 1/1/2027</strong>. Mientras rige:</p>
      <ul>
        <li>El pase al teletrabajo es <strong>voluntario</strong> y <strong>reversible</strong> (salvo si se pactó desde el inicio).</li>
        <li>Mismos derechos y la misma remuneración que el trabajo presencial; <strong>derecho a la desconexión</strong>; horarios compatibles con tareas de cuidado; compensación de gastos de conectividad.</li>
        <li>El empleador provee el equipamiento y asume su mantenimiento.</li>
      </ul>
      <h3>Pasantías (Ley 26.427)</h3>
      <p>Actividades formativas de estudiantes en empresas u organismos, relacionadas con lo que estudian. Requieren un convenio con la institución educativa y otro individual; el pasante tiene al menos 18 años, cobra una <strong>asignación estímulo</strong> proporcional al básico del convenio, trabaja hasta <strong>20 horas semanales</strong>, durante 2 a 12 meses (renovable 6 más), con obra social y ART. <strong>No es relación laboral</strong>, pero en caso de duda se considera que hay contrato de trabajo.</p>`,
    labs: [{ type: 'cuadro', title: 'Completá el cuadro de modalidades', intro: 'Elegí la característica que corresponde a cada modalidad del contrato de trabajo.', head: ['Modalidad', 'Característica'], rows: [
      ['Período de prueba', '?Primeros 6 meses; se extingue sin indemnización ni preaviso'],
      ['Plazo fijo', '?Hasta 5 años, por escrito, por necesidades excepcionales'],
      ['Tiempo parcial', '?Menos horas que la jornada legal, con pago proporcional'],
      ['Eventual', '?Empieza y termina con una necesidad eventual de la empresa'],
      ['Por temporada', '?Permanente y discontinuo: se trabaja en una época del año'],
      ['Aprendizaje', '?Jóvenes de 18 a 25 años, de 3 meses a 1 año, hasta 40 h semanales'],
      ['Trabajo en equipo', '?Se contrata a un grupo por medio de un delegado o representante'],
    ] }],
    quiz: [
      { q: 'La nota que distingue al contrato de trabajo de otros contratos es…', o: ['la onerosidad', 'la relación de dependencia', 'la forma escrita', 'el plazo'], a: 1, e: 'La subordinación económica, técnica y jurídica.' },
      { q: 'El hecho de prestar servicios hace presumir que existe contrato de trabajo.', o: ['Verdadero', 'Falso'], a: 0, e: 'Art. 23 LCT, salvo prueba en contrario o facturas de servicios profesionales.' },
      { q: '¿Cuándo NO se aplica la presunción del art. 23?', o: ['Cuando el trabajador es menor', 'Cuando hay contratación de servicios profesionales y se emiten facturas', 'Cuando el contrato es verbal', 'Nunca'], a: 1, e: 'Lo agregó la Ley Bases.' },
      { q: 'El período de prueba general dura…', o: ['3 meses', '6 meses', '1 año', '5 años'], a: 1, e: 'Ley 27.742; ampliable por convenio a 8 o 12 meses según el tamaño de la empresa.' },
      { q: 'El contrato a plazo fijo puede durar hasta…', o: ['1 año', '2 años', '5 años', 'sin límite'], a: 2, e: 'Por escrito y por necesidades excepcionales.' },
      { q: 'Si el principal no exige a sus subcontratistas los requisitos del art. 30…', o: ['no responde', 'responde solidariamente', 'responde solo por la mitad', 'el contrato es nulo'], a: 1, e: 'Si los controla, queda eximido.' },
      { q: 'Un chico de 15 años puede trabajar…', o: ['en cualquier empresa con autorización', 'solo en la empresa de su padre, madre o tutor, hasta 3 h diarias', 'nunca', 'solo de noche'], a: 1, e: 'Y hasta 15 horas semanales, en tareas no penosas y con escolaridad.' },
      { q: 'La pasantía educativa constituye una relación laboral.', o: ['Verdadero', 'Falso'], a: 1, e: 'No lo es, aunque en caso de duda se presume contrato de trabajo.' },
      { q: 'El contrato de trabajo es de tracto sucesivo porque…', o: ['se hace por escrito', 'se cumple a lo largo del tiempo', 'lo firma un sindicato', 'es gratuito'], a: 1, e: 'Las prestaciones se repiten en el tiempo.' },
    ],
    develop: [
      { q: 'Definí contrato de trabajo según el art. 21 LCT y explicá la presunción del art. 23 con su excepción.', a: '<p>Hay contrato de trabajo cuando una persona humana se obliga a realizar actos, ejecutar obras o prestar servicios a favor de otra y bajo su dependencia, por tiempo determinado o indeterminado, mediante una remuneración. Por el art. 23, la prestación de servicios hace presumir el contrato salvo prueba en contrario. La presunción no se aplica a contrataciones de obra o de servicios profesionales u oficios cuando se emiten recibos o facturas o el pago se hace por los sistemas bancarios reglamentados.</p>' },
      { q: '¿Qué es la relación de dependencia y con qué criterios se la caracteriza?', a: '<p>Es la subordinación del trabajador al empleador, la nota que distingue al contrato de trabajo. Criterios: <strong>económico</strong> (trabaja para una organización ajena y vive de su salario), <strong>técnico</strong> (sigue las instrucciones sobre cómo hacer la tarea) y <strong>jurídico</strong> (el empleador puede dirigir, organizar y sancionar).</p>' },
      { q: 'Explicá el período de prueba según las reformas de 2024 y 2026.', a: '<p>Son los primeros 6 meses del contrato por tiempo indeterminado (Ley 27.742), ampliables por convenio a 8 meses (empresas de 6 a 100 empleados) o 12 (hasta 5 empleados). Durante ese período el contrato puede extinguirse sin indemnización y, desde la Ley 27.802, sin preaviso ni integración del mes de despido. No se puede contratar a prueba más de una vez al mismo trabajador.</p>' },
    ],
    sources: [{ title: 'Derecho del Trabajo 2026', ref: 'Raúl Tejerizo', points: ['Arts. 21, 22, 23, 26, 28 y 30 LCT; modalidades; teletrabajo; pasantías.'] }],
  },

  {
    id: 'remuneracion-jornada-y-descansos',
    module: 'u8',
    title: 'Remuneración, jornada, descansos y licencias',
    keywords: 'remuneración art 103 formas de pago cuenta bancaria recibo salario mínimo vital móvil SAC aguinaldo 30 junio 18 diciembre embargo descanso diario 12 horas semanal sábado 13 vacaciones 14 21 28 35 sueldo/25 licencias matrimonio nacimiento examen maternidad 45 días despido matrimonio jornada 8 48 nocturna 7 42 insalubre 6 36 horas extras 50 100 banco de horas',
    tldr: 'La remuneración es la contraprestación del contrato de trabajo y se paga por cuenta bancaria. El <mark>SAC</mark> es la doceava parte de lo cobrado en el año, en dos cuotas (30/6 y 18/12). La jornada es de <strong>8 h diarias o 48 semanales</strong>; las vacaciones van de <mark>14 a 35 días</mark> según la antigüedad, y el día de vacaciones se paga <strong>sueldo/25</strong>.',
    goals: ['Definir la remuneración, el SMVM y el SAC.', 'Conocer los límites del embargo de sueldos.', 'Calcular los días de vacaciones según la antigüedad.', 'Distinguir los tipos de jornada y el pago de las horas extra.'],
    body: `
      <h2>Remuneración</h2>
      ${def('Remuneración (art. 103 LCT)', 'La contraprestación que debe percibir el trabajador como consecuencia del contrato de trabajo.')}
      <p>Se debe por el solo hecho de poner a disposición del empleador la fuerza de trabajo, <strong>aunque no se presten servicios</strong>.</p>
      ${table(['Forma', 'Ejemplos'], [['Por unidad de tiempo', 'Diario, semanal, quincenal, mensual'], ['Por rendimiento', 'Por unidad de obra, comisiones, habilitación']])}
      <ul>
        <li>Se paga en dinero (moneda nacional o extranjera); lo no dinerario no puede superar el <strong>20 %</strong>.</li>
        <li>A los mensualizados, dentro de los <strong>4 días hábiles</strong> del vencimiento del mes; a los demás, dentro de los 3.</li>
        <li>Bajo pena de nulidad, solo por <strong>acreditación en una cuenta</strong> a nombre del trabajador.</li>
        <li>El empleador entrega el <strong>recibo</strong>, en papel o con firma digital o electrónica.</li>
      </ul>
      <h3>Salario mínimo, vital y móvil</h3>
      <p>Es la menor remuneración que debe percibir en efectivo el trabajador sin cargas de familia, en su jornada legal, de modo que le asegure alimentación, vivienda, educación, vestuario, salud, transporte, esparcimiento, vacaciones y previsión. Lo fija el <strong>Consejo del Salario</strong>, con representantes del Estado, los trabajadores y los empleadores.</p>
      <h3>Sueldo anual complementario (aguinaldo)</h3>
      <p>Es la <strong>doceava parte</strong> de los salarios percibidos en el año: en la práctica, un sueldo más por año. Se paga en dos cuotas: el <strong>30 de junio</strong> y el <strong>18 de diciembre</strong> (Ley 27.073).</p>
      <h3>Embargo del sueldo</h3>
      ${table(['Sueldo', 'Se puede embargar'], [['Hasta 1 SMVM', 'Nada (salvo deudas de alimentos)'], ['Hasta 2 SMVM', 'Hasta el 10 %'], ['Más de 2 SMVM', 'Hasta el 20 %']])}
      <p>El embargo se traba en el empleador; no se puede embargar la cuenta sueldo. Las deudas por alimentos no tienen límite.</p>

      <h2>Descansos</h2>
      <ul>
        <li><strong>Diario</strong>: entre jornada y jornada, al menos <strong>12 horas</strong> (${art('197', 'LCT')}); dentro de la jornada, para almorzar o por razones de higiene.</li>
        <li><strong>Semanal</strong>: se prohíbe trabajar desde las <strong>13 h del sábado hasta las 24 h del domingo</strong> (${art('204', 'LCT')}). Quien trabaja esos días tiene descanso compensatorio; si trabaja en su día de descanso, se le paga doble. El feriado nacional equivale al domingo.</li>
        <li><strong>Vacaciones anuales</strong>: período mínimo, continuado y pago de descanso.</li>
      </ul>
      <h3>Vacaciones</h3>
      ${table(['Antigüedad', 'Días corridos'], [['Menos de 5 años', '14'], ['De 5 a 10 años', '21'], ['De 10 a 20 años', '28'], ['Más de 20 años', '35']])}
      <ul>
        <li>Para gozarlas hay que haber trabajado al menos <strong>6 meses</strong>; si no, corresponde 1 día cada 20 trabajados.</li>
        <li>Se otorgan entre el <strong>1 de octubre y el 30 de abril</strong>, empezando un lunes o primer día hábil.</li>
        <li>El día de vacaciones se paga <strong>sueldo / 25</strong>.</li>
        <li>Desde la Ley 27.802 (art. 154): de común acuerdo pueden tomarse fuera de ese período, <strong>fraccionarse en tramos de al menos 7 días</strong>, y cada trabajador debe tenerlas en verano al menos una vez cada 3 años.</li>
      </ul>
      ${lab(0)}
      <h3>Licencias especiales pagas</h3>
      ${table(['Motivo', 'Días'], [['Nacimiento de hijo', '2 corridos'], ['Matrimonio', '10 corridos'], ['Fallecimiento de cónyuge o conviviente, hijo o padres', '3 corridos'], ['Fallecimiento de hermano', '1'], ['Examen de enseñanza media o universitaria', '2 corridos por examen, hasta 10 por año']])}
      <h3>Maternidad y matrimonio</h3>
      <ul>
        <li>Se prohíbe trabajar <strong>45 días antes y 45 después</strong> del parto (se puede reducir la licencia previa a 10 días y pasar el resto a después, hasta 90). Hay que notificar el embarazo; se conserva el empleo y se cobra.</li>
        <li>Se presume despido por embarazo si ocurre dentro de los <strong>7 meses y medio</strong> anteriores o posteriores al parto; despido por matrimonio, si es sin causa dentro de los <strong>3 meses anteriores o 6 posteriores</strong> (notificado el matrimonio). En los dos casos la indemnización especial es de <strong>un año de remuneraciones</strong>.</li>
      </ul>

      <h2>Jornada de trabajo</h2>
      <p>Es todo el tiempo en que el trabajador está <strong>a disposición</strong> del empleador sin poder usarlo en beneficio propio, aunque esté inactivo por causas ajenas a él.</p>
      ${table(['Jornada', 'Horario', 'Límite'], [['Diurna', 'Entre las 6 y las 21 h', '8 h diarias o 48 semanales'], ['Nocturna', 'Entre las 21 y las 6 h', '7 h diarias o 42 semanales'], ['Insalubre', 'En medio declarado insalubre por la autoridad', '6 h diarias o 36 semanales']])}
      <p><strong>Horas extra</strong>: lo trabajado en exceso de la jornada legal. Recargo del <strong>50 %</strong> en días hábiles y del <strong>100 %</strong> los sábados después de las 13 h, domingos y feriados.</p>
      <p><strong>Banco de horas</strong> (arts. 197 bis y 198, Ley 27.802): empleador y trabajador pueden acordar por escrito compensar las horas extra con francos o con jornadas más cortas otros días, respetando el descanso de 12 h entre jornadas y el semanal de 35 h.</p>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Cuántos días de vacaciones corresponden?', buckets: ['14 días', '21 días', '28 días', '35 días'], items: [
      { t: 'Ingeniera con 3 años de antigüedad', b: 0, why: 'Menos de 5 años.' },
      { t: 'Técnico con 7 años', b: 1, why: 'Entre 5 y 10.' },
      { t: 'Operario con 12 años', b: 2, why: 'Entre 10 y 20.' },
      { t: 'Jefe de planta con 22 años', b: 3, why: 'Más de 20.' },
      { t: 'Analista con 4 años y 11 meses', b: 0, why: 'Todavía no llegó a 5 años.' },
      { t: 'Supervisor con 15 años', b: 2, why: 'Entre 10 y 20.' },
    ] }],
    quiz: [
      { q: 'El SAC equivale a…', o: ['la doceava parte de lo percibido en el año', 'un 10 % del sueldo', 'dos sueldos por año', 'las vacaciones no gozadas'], a: 0, e: 'En la práctica, un sueldo más por año, en dos cuotas.' },
      { q: 'La segunda cuota del aguinaldo se paga el…', o: ['31 de diciembre', '18 de diciembre', '30 de junio', '1 de enero'], a: 1, e: 'Ley 27.073.' },
      { q: 'El valor de un día de vacaciones se calcula como…', o: ['sueldo / 30', 'sueldo / 25', 'sueldo / 22', 'sueldo / 20'], a: 1, e: 'Por eso el día de vacaciones vale más que un día común.' },
      { q: 'Un trabajador con 8 años de antigüedad tiene … días de vacaciones.', o: ['14', '21', '28', '35'], a: 1, e: 'Entre 5 y 10 años: 21 días corridos.' },
      { q: 'La jornada nocturna tiene un límite de…', o: ['8 h diarias', '7 h diarias o 42 semanales', '6 h diarias', '9 h diarias'], a: 1, e: 'La insalubre, 6 h o 36 semanales.' },
      { q: 'Una hora extra un domingo se paga con recargo del…', o: ['25 %', '50 %', '100 %', '200 %'], a: 2, e: '50 % en días hábiles; 100 % sábados después de las 13, domingos y feriados.' },
      { q: 'Se puede embargar la cuenta sueldo del trabajador.', o: ['Verdadero', 'Falso'], a: 1, e: 'El embargo se traba en el empleador (Ley 27.320).' },
      { q: 'Desde la Ley 27.802, las vacaciones pueden fraccionarse en tramos de al menos…', o: ['3 días', '7 días', '14 días', 'no pueden fraccionarse'], a: 1, e: 'Por acuerdo de partes.' },
      { q: 'La licencia por matrimonio es de…', o: ['2 días', '5 días', '10 días corridos', '15 días'], a: 2, e: 'Nacimiento de hijo: 2 días.' },
      { q: 'Entre una jornada y la siguiente debe haber al menos…', o: ['8 horas', '10 horas', '12 horas', '24 horas'], a: 2, e: 'Art. 197 LCT.' },
    ],
    develop: [
      { q: '¿Qué es el salario mínimo, vital y móvil y quién lo fija?', a: '<p>Es la menor remuneración que debe percibir en efectivo un trabajador sin cargas de familia, en su jornada legal, que le asegure alimentación adecuada, vivienda digna, educación, vestuario, asistencia sanitaria, transporte, esparcimiento, vacaciones y previsión. Lo fija el Consejo del Salario Mínimo, Vital y Móvil, integrado por representantes del Estado, los trabajadores y los empleadores.</p>' },
      { q: 'Explicá el régimen de vacaciones: requisitos, época, días según antigüedad y los cambios de la Ley 27.802.', a: '<p>Hay que haber trabajado al menos 6 meses (si no, 1 día cada 20 trabajados). Se otorgan entre el 1/10 y el 30/4, comenzando un lunes o primer día hábil. Días corridos: 14 (menos de 5 años), 21 (5 a 10), 28 (10 a 20) y 35 (más de 20). Se pagan a razón de sueldo/25 por día. Con la Ley 27.802 pueden tomarse fuera de ese período por acuerdo, fraccionarse en tramos de al menos 7 días, y cada trabajador debe gozarlas en verano al menos una vez cada 3 años.</p>' },
      { q: 'Compará las tres clases de jornada y explicá cómo se pagan las horas extra.', a: '<p>Diurna (6 a 21 h): 8 h diarias o 48 semanales. Nocturna (21 a 6 h): 7 h o 42. Insalubre (declarada por la autoridad): 6 h o 36. Las horas extra se pagan con 50 % de recargo en días hábiles y 100 % los sábados desde las 13, domingos y feriados. La Ley 27.802 permite pactar por escrito un banco de horas, respetando 12 h entre jornadas y 35 h de descanso semanal.</p>' },
    ],
    sources: [{ title: 'Derecho del Trabajo 2026', ref: 'Raúl Tejerizo', points: ['Remuneración, SMVM, SAC, embargo, descansos, vacaciones, licencias, maternidad, matrimonio, jornada y horas extra.'] }],
  },

  {
    id: 'extincion-del-contrato-de-trabajo',
    module: 'u8',
    title: 'Extinción del contrato e indemnizaciones',
    keywords: 'extinción despido directo indirecto justa causa sin causa renuncia telegrama mutuo acuerdo escribano abandono fuerza mayor jubilación 70 años muerte quiebra vencimiento plazo incapacidad injuria bloqueos tomas discriminatorio 245 bis preaviso 15 días 1 mes 2 meses integración mes de despido antigüedad 245 mejor remuneración tope 3 veces promedio convenio 67% indemnización reducida 50% rubros vacaciones proporcionales SAC',
    tldr: 'El contrato se extingue por voluntad de una parte (despido, renuncia), de ambas (mutuo acuerdo) o por causas ajenas (muerte, fuerza mayor, jubilación). El despido <mark>sin justa causa</mark> obliga a pagar la indemnización por antigüedad del <strong>art. 245</strong>: <mark>un mes de la mejor remuneración por año o fracción mayor de 3 meses</mark>, más el preaviso y la integración del mes si no se avisó.',
    goals: ['Clasificar las causas de extinción del contrato de trabajo.', 'Saber qué causa da indemnización completa, reducida o ninguna.', 'Calcular el preaviso, la integración y la indemnización del art. 245.', 'Explicar las nuevas justas causas y el despido discriminatorio.'],
    body: `
      <h2>Causas de extinción</h2>
      ${table(['Origen', 'Causa', 'Indemnización'], [
        ['Voluntad del empleador', 'Despido <strong>sin</strong> justa causa', 'Completa'],
        ['Voluntad del empleador', 'Despido <strong>con</strong> justa causa', 'No'],
        ['Voluntad del trabajador', '<strong>Renuncia</strong>: solo por telegrama (físico o digital) o ante la autoridad del trabajo', 'No'],
        ['Voluntad del trabajador', '<strong>Despido indirecto</strong>: se considera despedido por la conducta del empleador', 'Completa'],
        ['Voluntad de ambos', '<strong>Mutuo acuerdo</strong> ante escribano o autoridad del trabajo', 'No'],
        ['Voluntad de ambos', '<strong>Abandono</strong> de la relación (comportamiento de las partes)', 'No'],
        ['Ajenas a las partes', 'Fuerza mayor, falta o disminución de trabajo', 'Reducida (50 %)'],
        ['Ajenas a las partes', '<strong>Jubilación</strong>: se intima al trabajador desde los 70 años y se le da un año', 'No'],
        ['Ajenas a las partes', 'Muerte del trabajador (a sus derechohabientes) o del empleador', 'Reducida'],
        ['Ajenas a las partes', 'Quiebra del empleador', 'Completa si es imputable, reducida si no'],
        ['Ajenas a las partes', 'Vencimiento del plazo (contrato de más de 1 año)', 'Reducida'],
        ['Ajenas a las partes', 'Incapacidad sobreviniente absoluta / parcial', 'Completa / reducida'],
        ['Ajenas a las partes', 'Inhabilidad sobreviniente', 'Reducida, salvo dolo o culpa grave del trabajador'],
      ])}
      ${lab(1)}
      <h3>Justa causa (art. 242, según Ley Bases)</h3>
      <p>Cualquiera de las partes puede denunciar el contrato si la otra incumple sus obligaciones de modo que configure una <strong>injuria</strong> que, por su gravedad, no permita seguir la relación. Además, puede ser grave injuria la <strong>participación activa en bloqueos o tomas</strong> del establecimiento. Se presume injuria grave si durante una medida de acción directa se afecta la libertad de trabajo de quienes no adhieren, se impide el ingreso o egreso de personas o cosas, o se dañan o retienen personas o bienes.</p>
      <h3>Despido discriminatorio (art. 245 bis, Ley Bases)</h3>
      <p>El originado por motivos de raza o etnia, religión, nacionalidad, ideología, opinión política o gremial, sexo o género, orientación sexual, posición económica, caracteres físicos o discapacidad. <strong>Quien lo invoca lo debe probar.</strong> Corresponde un agravamiento del <strong>50 %</strong> de la indemnización del art. 245 (el juez puede llevarlo al 100 %), y el despido <strong>extingue definitivamente</strong> el vínculo (no hay reinstalación).</p>

      <h2>Lo que se paga siempre</h2>
      <p>Cualquiera sea la causa: los <strong>haberes adeudados</strong>, las <strong>vacaciones proporcionales</strong> y el <strong>SAC proporcional</strong>.</p>

      <h2>Indemnizaciones por despido sin causa</h2>
      <h3>Preaviso</h3>
      <p>Es el deber de avisar la extinción con anticipación. Corre desde el día siguiente a la notificación; si se omite, se paga una <strong>indemnización sustitutiva</strong>.</p>
      ${table(['Quién avisa', 'Plazo'], [['El trabajador', '15 días'], ['El empleador, en período de prueba', 'No hay preaviso (Ley 27.802)'], ['El empleador, hasta 5 años de antigüedad', '1 mes'], ['El empleador, más de 5 años', '2 meses']])}
      <h3>Integración del mes de despido</h3>
      <p>Si el empleador despide <strong>sin preaviso</strong> y en una fecha que no es el último día del mes, debe pagar además los salarios de los días que faltan hasta fin de mes. No procede durante el período de prueba.</p>
      <h3>Indemnización por antigüedad (art. 245, según Ley 27.802)</h3>
      ${def('Art. 245 LCT', 'Un mes de sueldo por cada año de antigüedad o fracción mayor de tres meses, tomando como base la mejor remuneración mensual, normal y habitual devengada durante el último año o durante el tiempo de prestación de servicios si éste fuera menor.')}
      <ul>
        <li>Cuenta solo lo devengado y pagado <strong>mes a mes</strong>: no inciden el SAC, las vacaciones ni los premios que no son mensuales.</li>
        <li><strong>Tope</strong>: la base no puede superar <strong>3 veces el sueldo promedio del convenio</strong>, pero el tope nunca puede dejarla por debajo del <strong>67 %</strong> de la remuneración real.</li>
        <li><strong>Piso</strong>: nunca menos de <strong>un mes de sueldo</strong>, sin tope.</li>
        <li><strong>Indemnización reducida</strong>: el 50 % de la del art. 245.</li>
      </ul>
      ${note('Ejemplo: mejor remuneración $1.000.000, antigüedad 6 años y 4 meses. Años computables: 6 + 1 (4 meses es fracción mayor de 3) = <strong>7</strong>. Art. 245: 7 × $1.000.000 = <strong>$7.000.000</strong>. Preaviso omitido: más de 5 años, <strong>2 meses</strong> = $2.000.000.', 'exam')}
      ${lab(0)}`,
    labs: [
      { type: 'liquidacion', title: 'Calculadora de liquidación final', intro: 'Cambiá la causa, las fechas o el preaviso y mirá qué rubros aparecen y cuáles desaparecen. Usa las reglas del apunte 2026 (Leyes 27.742 y 27.802).', sueldo: 1000000, ingreso: '2020-03-10', egreso: '2026-07-15' },
      { type: 'classify', kind: 'Clasificar', title: '¿Qué indemnización corresponde?', buckets: ['Completa', 'Reducida (50 %)', 'Ninguna'], items: [
        { t: 'Despido sin justa causa', b: 0 },
        { t: 'Renuncia del trabajador', b: 2 },
        { t: 'Despido por fuerza mayor', b: 1 },
        { t: 'Despido indirecto por falta de pago de sueldos', b: 0, why: 'El trabajador se considera despedido por la injuria del empleador.' },
        { t: 'Muerte del trabajador (a sus derechohabientes)', b: 1 },
        { t: 'Despido con justa causa por participar en una toma', b: 2, why: 'La Ley Bases lo incorporó como injuria grave.' },
        { t: 'Quiebra del empleador no imputable a él', b: 1 },
        { t: 'Incapacidad absoluta sobreviniente del trabajador', b: 0 },
        { t: 'Mutuo acuerdo ante escribano', b: 2 },
        { t: 'Jubilación del trabajador intimado a los 70 años', b: 2 },
      ] },
    ],
    quiz: [
      { q: 'La indemnización del art. 245 es de…', o: ['medio sueldo por año', 'un mes de la mejor remuneración por año o fracción mayor de 3 meses', 'un mes por año completo, sin fracciones', 'tres sueldos fijos'], a: 1, e: 'Base: mejor remuneración mensual, normal y habitual del último año.' },
      { q: 'Con 4 años y 2 meses de antigüedad, ¿cuántos años se computan para el art. 245?', o: ['4', '5', '4,2', '3'], a: 0, e: '2 meses no es fracción mayor de 3 meses.' },
      { q: 'Con 4 años y 5 meses de antigüedad, ¿cuántos años se computan?', o: ['4', '5', '4,5', '6'], a: 1, e: '5 meses es fracción mayor de 3: suma un año.' },
      { q: 'El preaviso que debe dar el empleador a un trabajador con 7 años de antigüedad es de…', o: ['15 días', '1 mes', '2 meses', '3 meses'], a: 2, e: 'Más de 5 años: 2 meses.' },
      { q: 'El preaviso que debe dar el trabajador que renuncia es de…', o: ['15 días', '1 mes', '2 meses', 'no debe preavisar'], a: 0, e: '15 días.' },
      { q: 'Durante el período de prueba, el despido obliga a preavisar.', o: ['Verdadero', 'Falso'], a: 1, e: 'Desde la Ley 27.802 no hay preaviso en el período de prueba.' },
      { q: 'Para el art. 245, ¿se incluye el SAC en la base?', o: ['Sí', 'No', 'Solo si es mayor que el sueldo', 'Solo en despidos discriminatorios'], a: 1, e: 'Solo cuenta lo devengado mes a mes (Ley 27.802).' },
      { q: 'El tope del art. 245 nunca puede reducir la base por debajo del…', o: ['50 %', '67 %', '80 %', '100 %'], a: 1, e: 'Y la base topeada es 3 veces el promedio del convenio.' },
      { q: 'En el despido discriminatorio, el agravamiento es del…', o: ['10 %', '50 % de la del art. 245 (hasta 100 % según el juez)', '200 %', 'un año de sueldos'], a: 1, e: 'Art. 245 bis, y quien lo invoca debe probarlo.' },
      { q: 'La renuncia del trabajador puede hacerse de palabra.', o: ['Verdadero', 'Falso'], a: 1, e: 'Solo por telegrama (físico o digital) o ante la autoridad administrativa del trabajo.' },
      { q: '¿Qué rubros se pagan cualquiera sea la causa de extinción?', o: ['Preaviso e integración', 'Haberes adeudados, vacaciones y SAC proporcionales', 'Art. 245', 'Ninguno'], a: 1, e: 'Son créditos ya ganados por el trabajador.' },
    ],
    develop: [
      { q: 'Clasificá las causas de extinción del contrato de trabajo e indicá en cada grupo qué indemnización corresponde.', a: '<p><strong>Voluntad de una parte</strong>: despido sin causa (completa), con justa causa (ninguna), renuncia (ninguna), despido indirecto (completa). <strong>Voluntad concurrente</strong>: mutuo acuerdo ante escribano o autoridad, o abandono de la relación (ninguna). <strong>Causas ajenas</strong>: fuerza mayor, muerte del trabajador o del empleador, quiebra no imputable, vencimiento de un plazo mayor a un año, incapacidad parcial, inhabilidad (reducida); quiebra imputable e incapacidad absoluta (completa); jubilación (ninguna).</p>' },
      { q: 'Explicá cómo se calcula la indemnización del art. 245 según la Ley 27.802, con el tope y el piso.', a: '<p>Un mes de sueldo por cada año de antigüedad o fracción mayor de 3 meses. La base es la mejor remuneración mensual, normal y habitual del último año (o del tiempo trabajado si es menor), y solo cuenta lo devengado mes a mes: no inciden SAC, vacaciones ni premios no mensuales. La base tiene un tope de 3 veces el promedio del convenio, pero el tope no puede dejarla por debajo del 67 % de la remuneración real. Piso: nunca menos de un mes de sueldo. La indemnización reducida es el 50 %.</p>' },
      { q: '¿Qué son el preaviso y la integración del mes de despido? ¿Cuándo no proceden?', a: '<p>El preaviso es el deber de avisar con anticipación la extinción: 15 días si avisa el trabajador; si avisa el empleador, 1 mes hasta 5 años de antigüedad y 2 meses con más. Si se omite, se paga una indemnización sustitutiva. La integración del mes de despido son los salarios de los días que faltan hasta fin de mes cuando el empleador despide sin preaviso en una fecha que no es el último día del mes. Ninguno procede durante el período de prueba (Ley 27.802).</p>' },
    ],
    sources: [{ title: 'Derecho del Trabajo 2026', ref: 'Raúl Tejerizo', points: ['Extinción del contrato, justa causa y despido discriminatorio según la Ley Bases, preaviso, integración y art. 245 según la Ley 27.802.'] }],
  },

  {
    id: 'derecho-colectivo-y-seguridad-social',
    module: 'u8',
    title: 'Derecho colectivo, higiene y seguridad social',
    keywords: 'derecho colectivo sindicatos convenio colectivo 14250 homologación personería gremial higiene seguridad 19587 seguridad social declaración universal 1948 riesgos del trabajo 24557 ART autoseguro accidente in itinere enfermedad profesional prestaciones en especie dinerarias SIPA reparto aportes 11% contribuciones 16% jubilación 24241 60 65 años 30 años de aportes',
    tldr: 'El <strong>derecho colectivo</strong> regula sindicatos, convenios colectivos y conflictos. El <mark>convenio colectivo</mark> (Ley 14.250) lo firman los empleadores y un sindicato con personería gremial, lo homologa el Ministerio y alcanza a toda la actividad. La <strong>Ley 19.587</strong> regula la higiene y seguridad; la <mark>Ley 24.557</mark> los riesgos del trabajo con las ART; la jubilación es un sistema de <strong>reparto</strong> (aporte 11 %, contribución 16 %).',
    goals: ['Definir el derecho colectivo y el convenio colectivo de trabajo.', 'Conocer el objetivo de la Ley 19.587 de Higiene y Seguridad.', 'Explicar el sistema de riesgos del trabajo y qué contingencias cubre.', 'Describir el sistema jubilatorio: reparto, aportes y requisitos.'],
    body: `
      <h2>Derecho colectivo del trabajo</h2>
      <p>Regula las relaciones entre <strong>sujetos colectivos</strong>: las asociaciones de trabajadores (sindicatos) y las asociaciones o grupos de empleadores. Sus temas: los sindicatos, la negociación y los convenios colectivos, y los conflictos colectivos y medidas de fuerza.</p>
      ${def('Convenio colectivo de trabajo', 'Acuerdo escrito relativo a las condiciones de trabajo y empleo, celebrado entre un empleador, grupo de empleadores o asociación de empleadores y una asociación sindical de trabajadores con personería gremial.', 'Ley 14.250')}
      <ul>
        <li>Regula una determinada <strong>categoría profesional</strong> o actividad.</li>
        <li>Debe ser <strong>homologado</strong> por el Ministerio de Trabajo.</li>
        <li>Alcanza a <strong>todos</strong> los comprendidos en la actividad, firmantes y no firmantes (efecto <em>erga omnes</em>).</li>
      </ul>

      <h2>Higiene y seguridad en el trabajo</h2>
      <p>La <strong>Ley 19.587</strong> de Higiene y Seguridad rige en todos los lugares de trabajo. Busca proteger la vida y la integridad psicofísica de los trabajadores; prevenir, reducir, eliminar o aislar los riesgos; y estimular la prevención de accidentes y enfermedades laborales.</p>
      <p>Prevé servicios de higiene y seguridad y de medicina del trabajo, medidas mínimas de seguridad, estadísticas, y reglamenta las características constructivas de los establecimientos, las condiciones de higiene de los ambientes (máquinas, herramientas) y la protección personal del trabajador. Su cumplimiento es <strong>obligatorio</strong> para todos los empleadores y un derecho exigible para los trabajadores.</p>
      ${note('Es el terreno donde más actúa el ingeniero: el responsable de higiene y seguridad de una planta aplica esta ley y su reglamentación.', 'tip')}

      <h2>Seguridad social</h2>
      <p>Es un <strong>derecho humano fundamental</strong> que garantiza el bienestar inherente a la dignidad de las personas; el Estado es el responsable primario. La Declaración Universal de Derechos Humanos (1948) reconoce a toda persona el derecho a la seguridad social y a un nivel de vida adecuado, y a seguros en caso de desempleo, enfermedad, invalidez, viudez o vejez.</p>
      <h3>Riesgos del trabajo (Ley 24.557)</h3>
      <p>En vigencia desde 1996. Objetivos: <strong>reducir la siniestralidad</strong> con prevención, <strong>reparar los daños</strong> de accidentes y enfermedades profesionales (incluida la rehabilitación), promover la recalificación y recolocación de los damnificados, y la negociación colectiva para mejorar la prevención.</p>
      <p>El empleador puede <strong>autoasegurarse</strong> o contratar una <strong>Aseguradora de Riesgos del Trabajo (ART)</strong> de su elección, que lo asesora en prevención y repara los daños.</p>
      ${table(['Contingencias cubiertas', 'Prestaciones'], [['Accidente de trabajo', '<strong>En especie</strong>: médicas y farmacéuticas, prótesis, rehabilitación, recalificación, servicio funerario'], ['Accidente <em>in itinere</em> (en el trayecto casa-trabajo)', '<strong>Dinerarias</strong>: salarios e indemnización por incapacidad'], ['Enfermedades profesionales (listado del Poder Ejecutivo, revisado cada año)', 'Según la incapacidad: temporaria, definitiva parcial o total, o muerte']])}
      <h3>Jubilaciones y pensiones</h3>
      <p>Hay un único régimen público, el <strong>Sistema Integrado Previsional Argentino (SIPA)</strong>, de <strong>reparto solidario</strong>: los aportes de los activos pagan las jubilaciones de los pasivos.</p>
      ${table(['Quién', 'Cuánto'], [['Aporte del trabajador (se le retiene del sueldo)', '11 %'], ['Contribución del empleador', '16 %']])}
      <p>La <strong>Ley 24.241</strong> cubre invalidez, vejez y muerte. Requisitos: <strong>mujeres, 60 años</strong> y <strong>hombres, 65</strong>, con <strong>30 años de aportes</strong>. Hay regímenes especiales para quien no llega con los aportes.</p>`,
    quiz: [
      { q: 'El convenio colectivo de trabajo lo celebra un empleador o grupo de empleadores con…', o: ['cualquier grupo de trabajadores', 'una asociación sindical con personería gremial', 'el Ministerio de Trabajo', 'cada trabajador'], a: 1, e: 'Ley 14.250.' },
      { q: 'Un convenio colectivo homologado alcanza solo a los trabajadores afiliados al sindicato firmante.', o: ['Verdadero', 'Falso'], a: 1, e: 'Alcanza a todos los de la actividad, firmantes y no firmantes.' },
      { q: 'La ley de Higiene y Seguridad en el Trabajo es la…', o: ['24.557', '19.587', '20.744', '24.241'], a: 1, e: '24.557 es riesgos del trabajo; 20.744 la LCT; 24.241 jubilaciones.' },
      { q: 'El accidente in itinere es el que ocurre…', o: ['dentro de la fábrica', 'en el trayecto entre la casa y el trabajo', 'en vacaciones', 'por culpa grave del trabajador'], a: 1, e: 'Está cubierto por la Ley 24.557.' },
      { q: 'El sistema jubilatorio argentino actual es de…', o: ['capitalización individual', 'reparto solidario', 'ahorro voluntario', 'seguro privado'], a: 1, e: 'SIPA: los activos financian a los pasivos.' },
      { q: 'El aporte jubilatorio del trabajador es del…', o: ['11 %', '16 %', '3 %', '27 %'], a: 0, e: 'El empleador contribuye con el 16 %.' },
      { q: 'Requisitos para jubilarse un hombre:', o: ['60 años y 30 de aportes', '65 años y 30 de aportes', '65 años y 20 de aportes', '70 años sin aportes'], a: 1, e: 'Mujeres: 60 años y 30 de aportes.' },
      { q: 'El empleador puede autoasegurar los riesgos del trabajo en lugar de contratar una ART.', o: ['Verdadero', 'Falso'], a: 0, e: 'La ley permite las dos opciones.' },
    ],
    develop: [
      { q: '¿Qué es un convenio colectivo de trabajo? Indicá quiénes lo celebran, qué requisitos tiene y a quiénes alcanza.', a: '<p>Es un acuerdo escrito sobre condiciones de trabajo y empleo entre un empleador, grupo o asociación de empleadores y una asociación sindical con personería gremial (Ley 14.250). Regula una categoría profesional o actividad, debe ser homologado por el Ministerio de Trabajo y alcanza a todos los comprendidos en la actividad, hayan firmado o no.</p>' },
      { q: 'Explicá los objetivos de la Ley 24.557 de Riesgos del Trabajo, qué contingencias cubre y qué prestaciones otorga.', a: '<p>Objetivos: reducir la siniestralidad con prevención, reparar los daños de accidentes y enfermedades profesionales (incluida la rehabilitación), promover la recalificación y recolocación, y la negociación colectiva sobre prevención. Cubre accidentes de trabajo, accidentes in itinere y enfermedades profesionales del listado oficial. Prestaciones en especie (médicas, prótesis, rehabilitación, funerario) y dinerarias (salarios e indemnización según la incapacidad: temporaria, definitiva parcial o total, o muerte). El empleador se autoasegura o contrata una ART.</p>' },
    ],
    sources: [{ title: 'Derecho del Trabajo 2026', ref: 'Raúl Tejerizo', points: ['Derecho colectivo, Ley 14.250, Ley 19.587, seguridad social, Ley 24.557, SIPA y Ley 24.241.'] }],
  },
];
