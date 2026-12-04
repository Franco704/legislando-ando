/* Unidad 6: Sociedades. Apunte de Raúl E. M. Tejerizo. */
import { note, def, table, art, flow, lab } from '../redaccion.js';

const FUENTE = { title: 'Unidad 6: Sociedades', ref: 'Raúl E. M. Tejerizo, cátedra de Legislación UTN-FRT' };
const LGS = 'LGS';

export default [
  {
    id: 'la-sociedad-y-sus-elementos',
    module: 'u6',
    title: 'La sociedad: concepto, elementos y constitución',
    keywords: 'ley general de sociedades 19550 ley 26994 sociedad unipersonal concepto art 1 personalidad jurídica art 143 clasificación partes de interés cuotas acciones responsabilidad limitada ilimitada mixta personalistas capitalistas elementos pluralidad tipicidad aportes empresa ganancias pérdidas art 13 consentimiento capacidad cónyuges art 27 objeto art 18 ilícito forma instrumento público privado art 11 contenido inscripción registro público edictos',
    tldr: 'Hay sociedad si <mark>una o más personas, en forma organizada según un tipo legal, se obligan a hacer aportes</mark> para producir o intercambiar bienes o servicios, participando de las ganancias y soportando las pérdidas (art. 1 LGS). Es una persona distinta de sus socios. Desde 2015 la ley es una sola, la <strong>Ley General de Sociedades 19.550</strong>, y admite la sociedad <strong>unipersonal</strong>, solo como anónima.',
    goals: ['Definir sociedad y explicar sus elementos específicos.', 'Clasificar las sociedades.', 'Aplicar las reglas de capacidad, objeto y forma.', 'Enumerar el contenido del instrumento constitutivo.'],
    body: `
      <h2>Qué cambió con el Código Civil y Comercial</h2>
      <ul>
        <li>Desaparecieron las sociedades civiles: todas se rigen por la Ley 19.550, ahora <strong>Ley General de Sociedades</strong> (LGS).</li>
        <li>Los contratos de colaboración empresaria pasaron al CCyC como contratos asociativos.</li>
        <li>Se incorporó la <strong>sociedad unipersonal</strong>.</li>
      </ul>
      ${def('Art. 1 LGS', 'Habrá sociedad si una o más personas en forma organizada conforme a uno de los tipos previstos en esta ley, se obligan a realizar aportes para aplicarlos a la producción o intercambio de bienes o servicios, participando de los beneficios y soportando las pérdidas. La sociedad unipersonal sólo se podrá constituir como sociedad anónima. La sociedad unipersonal no puede constituirse por una sociedad unipersonal.')}
      <p>La sociedad es una <strong>persona jurídica privada</strong> con personalidad distinta de la de sus socios, que no responden por sus deudas salvo lo que diga la ley (${art('143')}, ${art('2', LGS)}).</p>

      <h2>Elementos específicos</h2>
      ${table(['Elemento', 'Qué significa'], [
        ['<strong>Pluralidad</strong>', 'Dos o más socios, salvo la sociedad anónima unipersonal. Es un contrato plurilateral de organización: las prestaciones convergen en el ente'],
        ['<strong>Tipicidad</strong>', 'Adoptar uno de los tipos de la ley. Omitir un requisito tipificante ya no anula la sociedad: pasa a la Sección IV (' + art('17', LGS) + ')'],
        ['<strong>Aportes</strong>', 'Obligaciones de dar o de hacer que forman el capital. En la SA y la SRL, solo de dar bienes susceptibles de ejecución forzada'],
        ['<strong>Empresa</strong>', 'Producción o intercambio de bienes o servicios'],
        ['<strong>Ganancias y pérdidas</strong>', 'Todo socio participa de ambas. Es nula la cláusula que le da a uno todas las ganancias o lo excluye de las pérdidas (' + art('13', LGS) + ')'],
      ])}

      <h2>Clasificaciones</h2>
      ${table(['Criterio', 'Clases'], [
        ['Cómo se representa el capital', '<strong>Partes de interés</strong> (colectiva, comandita simple, capital e industria), <strong>cuotas</strong> (SRL), <strong>acciones</strong> (SA), mixtas (comandita por acciones)'],
        ['Responsabilidad de los socios', '<strong>Limitada</strong> (SA, SRL), <strong>ilimitada</strong> (colectiva), <strong>mixta</strong> (comanditas, capital e industria)'],
        ['Importancia de la persona del socio', '<strong>Personalistas</strong> (colectiva, comanditas, capital e industria), <strong>capitalistas</strong> (SA), mixtas (SRL)'],
      ])}

      <h2>Elementos generales: consentimiento, capacidad, objeto y forma</h2>
      <ul>
        <li><strong>Consentimiento</strong>: la nulidad del vínculo de un socio no anula la sociedad, salvo que su aporte sea esencial o sea socio único (${art('16', LGS)}).</li>
        <li><strong>Capacidad</strong>: los cónyuges pueden formar entre sí sociedades de cualquier tipo (${art('27', LGS)}). Las SA y comanditas por acciones solo pueden ser socias de sociedades por acciones y SRL (${art('30', LGS)}). Son nulas las participaciones recíprocas (${art('32', LGS)}).</li>
        <li><strong>Objeto</strong>: preciso y determinado. Los actos <strong>notoriamente extraños</strong> al objeto no obligan a la sociedad (${art('58', LGS)}). La sociedad de objeto ilícito es nula: el remanente va al Estado para la educación y socios y administradores responden en forma ilimitada y solidaria (${art('18', LGS)}).</li>
        <li><strong>Forma</strong>: instrumento público o privado (${art('4', LGS)}); la SA, siempre por <strong>instrumento público</strong>.</li>
      </ul>
      <h3>Qué debe decir el instrumento constitutivo (${art('11', LGS)})</h3>
      ${lab(0)}
      <p>Además, la sociedad debe <strong>inscribirse en el Registro Público</strong> para quedar regularmente constituida (${art('7', LGS)}); en Tucumán, en la Dirección de Personas Jurídicas. La SA y la SRL publican antes un edicto. Las modificaciones no inscriptas obligan a los socios pero no se oponen a terceros.</p>

      <h2>La responsabilidad de los socios</h2>
      ${table(['Puede ser', 'Según'], [
        ['Limitada o ilimitada', 'Si responde solo hasta su aporte o con todo su patrimonio'],
        ['Mancomunada o solidaria', 'Si responde por su parte o por el total (con acción de regreso contra sus socios)'],
        ['Principal o subsidiaria', 'Si responde junto con la sociedad o recién después de ejecutados los bienes sociales'],
      ])}`,
    labs: [{ type: 'order', kind: 'Ordenar', title: 'Ordená el contenido del instrumento constitutivo (art. 11 LGS)', items: ['Datos de los socios', 'Razón social o denominación y domicilio', 'Objeto preciso y determinado', 'Capital en moneda argentina y aporte de cada socio', 'Plazo de duración determinado', 'Organización de la administración, fiscalización y reuniones de socios', 'Reglas para distribuir utilidades y soportar pérdidas', 'Derechos y obligaciones de los socios', 'Funcionamiento, disolución y liquidación'], explain: '<p>Si el contrato no dice cómo se reparten utilidades y pérdidas, se reparten en proporción a los aportes.</p>' }],
    quiz: [
      { q: 'La sociedad unipersonal solo puede constituirse como…', o: ['SRL', 'sociedad anónima', 'colectiva', 'SAS únicamente'], a: 1, e: 'Art. 1 LGS. Por ley especial también existe la SAS unipersonal.' },
      { q: 'Si una sociedad omite un requisito tipificante, hoy…', o: ['es nula', 'queda en la Sección IV', 'se disuelve', 'se transforma en SA'], a: 1, e: 'Art. 17 LGS reformado.' },
      { q: 'Es nula la cláusula que…', o: ['reparte las ganancias según los aportes', 'excluye a un socio de soportar las pérdidas', 'fija un plazo', 'designa un gerente'], a: 1, e: 'Art. 13 LGS.' },
      { q: 'La sociedad anónima debe constituirse por…', o: ['instrumento privado', 'instrumento público', 'cualquier forma', 'acta notarial y edicto'], a: 1, e: 'Art. 165 LGS.' },
      { q: 'Los actos del representante notoriamente extraños al objeto social…', o: ['obligan siempre a la sociedad', 'no obligan a la sociedad', 'obligan a los socios', 'son nulos para todos'], a: 1, e: 'Art. 58 LGS.' },
      { q: 'La SRL es una sociedad…', o: ['personalista', 'capitalista', 'mixta en cuanto a la importancia del socio', 'de responsabilidad ilimitada'], a: 2, e: '' },
      { q: 'En la sociedad, los socios responden siempre por las deudas sociales.', o: ['Verdadero', 'Falso'], a: 1, e: 'La sociedad tiene personalidad distinta; depende del tipo.' },
      { q: 'Si la sociedad tiene objeto ilícito, el remanente de la liquidación va…', o: ['a los socios', 'al Estado para la educación común', 'a los acreedores', 'a una fundación'], a: 1, e: 'Art. 18 LGS.' },
    ],
    develop: [
      { q: 'Definí sociedad según la LGS y explicá sus elementos específicos.', a: '<p>Art. 1: hay sociedad si una o más personas, en forma organizada conforme a uno de los tipos legales, se obligan a realizar aportes para aplicarlos a la producción o intercambio de bienes o servicios, participando de los beneficios y soportando las pérdidas. Elementos: <strong>pluralidad</strong> (salvo la SA unipersonal), <strong>tipicidad</strong> (adoptar un tipo; su omisión la lleva a la Sección IV), <strong>aportes</strong> (de dar o hacer; en SA y SRL solo de dar), <strong>actividad empresaria</strong> y <strong>participación en ganancias y pérdidas</strong> (es nula la cláusula leonina, art. 13).</p>' },
      { q: 'Clasificá las sociedades según la responsabilidad de los socios y según la importancia de su persona.', a: '<p>Por la <strong>responsabilidad</strong>: limitada (SA, SRL: responden por su aporte), ilimitada (colectiva) y mixta (comandita simple, comandita por acciones y capital e industria, con socios de ambas clases). Por la <strong>persona del socio</strong>: personalistas (colectiva, comanditas, capital e industria), capitalistas (SA) y mixtas (SRL).</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Primera parte, puntos 1 a 7: concepto, personalidad, clasificaciones, elementos, constitución y responsabilidad.'] }],
  },

  {
    id: 'vida-de-la-sociedad',
    module: 'u6',
    title: 'Sección IV, administración, reorganización y disolución',
    keywords: 'sociedades sección IV irregulares art 21 art 22 art 23 art 24 mancomunados partes iguales subsanación art 25 administración representación art 58 art 59 buen hombre de negocios art 60 transformación art 74 fusión art 82 absorción escisión art 88 resolución parcial muerte exclusión disolución art 94 94 bis reducción a uno prórroga reconducción remoción art 100 liquidación art 99',
    tldr: 'La sociedad que no adopta un tipo o no se inscribe queda en la <strong>Sección IV</strong>: los socios responden <mark>simplemente mancomunados y por partes iguales</mark> y pueden subsanarla. Los administradores deben obrar como un <strong>buen hombre de negocios</strong>. Las sociedades se <strong>transforman, fusionan o escinden</strong>; la <strong>disolución</strong> abre la liquidación, no termina la sociedad.',
    goals: ['Explicar el régimen de la Sección IV.', 'Distinguir administración y representación y la responsabilidad del administrador.', 'Diferenciar transformación, fusión y escisión.', 'Enumerar causales de disolución y explicar la liquidación.'],
    body: `
      <h2>Sociedades de la Sección IV</h2>
      <p>Se rigen por ella las sociedades que no se constituyen según un tipo, omiten requisitos esenciales o no cumplen formalidades como la inscripción (${art('21', LGS)}). La reforma de 2015 le quitó el carácter sancionador:</p>
      <ul>
        <li>El contrato social puede invocarse entre los socios.</li>
        <li>Frente a terceros, <strong>cualquier socio representa</strong> a la sociedad, salvo que el tercero conociera las reglas de representación.</li>
        <li>Los socios responden como obligados <strong>simplemente mancomunados y por partes iguales</strong>, salvo pacto o las reglas del tipo que manifestaron adoptar (${art('24', LGS)}).</li>
        <li>Puede <strong>subsanarse</strong> en cualquier momento durante el plazo de duración; a falta de unanimidad, la ordena el juez y el socio disconforme puede retirarse (${art('25', LGS)}).</li>
      </ul>

      <h2>Administración y representación</h2>
      <p>La <strong>administración</strong> es la gestión interna; la <strong>representación</strong>, la actuación frente a terceros. El representante obliga a la sociedad por todo acto no notoriamente extraño al objeto (${art('58', LGS)}).</p>
      ${note('Los administradores deben obrar con lealtad y con la <strong>diligencia de un buen hombre de negocios</strong>. Si faltan a ese deber responden <strong>ilimitada y solidariamente</strong> por los daños (art. 59 LGS). Su designación y cese se inscriben.', 'exam')}

      <h2>Reorganización societaria</h2>
      ${lab(0)}
      ${table(['Figura', 'Qué pasa', 'Efecto'], [
        ['<strong>Transformación</strong>', 'La sociedad adopta otro tipo', 'No se disuelve: sigue siendo la misma, con sus derechos y obligaciones. No cambia la responsabilidad anterior de los socios salvo que los acreedores lo consientan'],
        ['<strong>Fusión</strong> (' + art('82', LGS) + ')', 'Dos o más sociedades se disuelven sin liquidarse para crear una nueva (fusión propiamente dicha) o una absorbe a otras (absorción)', 'La nueva o la absorbente recibe todos los derechos y obligaciones; los socios pasan a ella'],
        ['<strong>Escisión</strong> (' + art('88', LGS) + ')', 'Una sociedad destina parte de su patrimonio a fusionarse con otras o a crear nuevas, o se disuelve sin liquidarse para crear varias', 'Los socios de la escindente pasan a serlo de las escisionarias'],
      ])}

      <h2>Resolución parcial</h2>
      <p>Se desvincula uno o más socios y la sociedad sigue con los demás: por <strong>muerte</strong> del socio (en colectiva, comandita simple y capital e industria), por <strong>exclusión con justa causa</strong> o por causas del contrato. El socio que sale cobra el valor de su parte.</p>

      <h2>Disolución y liquidación</h2>
      ${flow('Causal de disolución', 'Liquidación', 'Balance final y distribución', 'Cancelación de la inscripción')}
      <p>La <strong>disolución</strong> detiene la vida normal de la sociedad y abre la liquidación. Causas legales (${art('94', LGS)}):</p>
      <ol>
        <li>Decisión de los socios.</li>
        <li>Vencimiento del plazo.</li>
        <li>Cumplimiento de la condición.</li>
        <li>Consecución del objeto o imposibilidad de lograrlo.</li>
        <li>Pérdida del capital social.</li>
        <li>Quiebra (queda sin efecto si hay avenimiento o conversión en concurso).</li>
        <li>Fusión.</li>
        <li>Cancelación de la oferta pública o de la cotización de sus acciones.</li>
        <li>Retiro de la autorización para funcionar.</li>
      </ol>
      ${note('La <strong>reducción a uno de los socios ya no disuelve</strong> la sociedad (art. 94 bis): las comanditas y la de capital e industria se transforman de pleno derecho en SA unipersonal si en <strong>3 meses</strong> no se decide otra cosa.', 'tip')}
      <ul>
        <li><strong>Prórroga</strong>: se decide e inscribe antes del vencimiento del plazo. <strong>Reconducción</strong>: después, mientras no se haya inscripto el liquidador.</li>
        <li>Las causales pueden <strong>removerse</strong> si hay viabilidad económica y social, antes de cancelar la inscripción (${art('100', LGS)}).</li>
        <li>En la <strong>liquidación</strong> se venden los activos, se pagan las deudas y se reparte el remanente. La sociedad conserva su personalidad solo para liquidarse; los actos ajenos a la liquidación hacen responder a socios y administradores en forma solidaria e ilimitada.</li>
      </ul>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Transformación, fusión o escisión?', buckets: ['Transformación', 'Fusión', 'Escisión'], items: [
      { t: 'Una SRL pasa a ser sociedad anónima', b: 0 },
      { t: 'Dos SA se disuelven sin liquidarse y crean una nueva', b: 1 },
      { t: 'Una SA destina su división software a crear una nueva sociedad', b: 2 },
      { t: 'Una SA grande absorbe a una más chica', b: 1, why: 'Fusión por absorción.' },
      { t: 'Una sociedad se disuelve sin liquidarse y reparte su patrimonio en tres nuevas', b: 2, why: 'Escisión división.' },
    ] }],
    quiz: [
      { q: 'En la Sección IV, los socios responden frente a terceros…', o: ['solidaria e ilimitadamente', 'simplemente mancomunados y por partes iguales', 'solo con su aporte', 'no responden'], a: 1, e: 'Art. 24 LGS, salvo pacto o reglas del tipo.' },
      { q: 'La sociedad de la Sección IV puede regularizarse por…', o: ['transformación', 'subsanación', 'reconducción', 'nada'], a: 1, e: 'Art. 25 LGS.' },
      { q: 'Los administradores deben actuar con la diligencia de…', o: ['un buen padre de familia', 'un buen hombre de negocios', 'un funcionario público', 'un perito'], a: 1, e: 'Art. 59 LGS.' },
      { q: 'En la transformación, la sociedad…', o: ['se disuelve y nace otra', 'sigue siendo la misma con otro tipo', 'se liquida', 'pierde sus contratos'], a: 1, e: '' },
      { q: 'Hoy, la reducción a uno del número de socios…', o: ['disuelve la sociedad', 'no la disuelve', 'la convierte en Sección IV', 'obliga a liquidarla'], a: 1, e: 'Art. 94 bis.' },
      { q: 'La disolución de una sociedad…', o: ['la extingue en el acto', 'abre la etapa de liquidación', 'es lo mismo que la quiebra', 'requiere sentencia'], a: 1, e: 'Conserva su personalidad para liquidarse.' },
      { q: 'La reconducción se decide…', o: ['antes del vencimiento del plazo', 'después del vencimiento, mientras no se inscriba el liquidador', 'al constituir la sociedad', 'al fusionarse'], a: 1, e: 'Antes del vencimiento es prórroga.' },
    ],
    develop: [
      { q: 'Explicá el régimen de las sociedades de la Sección IV.', a: '<p>Comprende a las sociedades que no adoptan un tipo, omiten requisitos esenciales o no cumplen formalidades como la inscripción (art. 21). El contrato puede invocarse entre socios; frente a terceros cualquier socio representa a la sociedad salvo que el tercero conociera las reglas de representación; los socios responden en forma simplemente mancomunada y por partes iguales, salvo pacto o las reglas del tipo elegido (art. 24); y pueden subsanarse en cualquier momento del plazo de duración, incluso judicialmente, con derecho de receso del disconforme (art. 25).</p>' },
      { q: 'Diferenciá transformación, fusión y escisión.', a: '<p>En la <strong>transformación</strong> la sociedad adopta otro tipo sin disolverse ni alterar sus derechos y obligaciones. En la <strong>fusión</strong> dos o más sociedades se disuelven sin liquidarse para crear una nueva, o una absorbe a otras; la resultante asume todos los derechos y obligaciones (art. 82). En la <strong>escisión</strong> una sociedad destina parte de su patrimonio a fusionarse con otras o a crear nuevas, o se disuelve sin liquidarse para crear varias; sus socios pasan a las escisionarias (art. 88).</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Primera parte, puntos 8 a 13: Sección IV, administración, reorganización, resolución parcial, disolución y liquidación.'] }],
  },

  {
    id: 'tipos-societarios',
    module: 'u6',
    title: 'Los tipos societarios',
    keywords: 'sociedad colectiva comandita simple comanditados comanditarios capital e industria industrial SRL cuotas cincuenta socios gerentes tres cuartas partes sociedad anónima acciones capital mínimo asamblea ordinaria extraordinaria directorio sindicatura consejo de vigilancia art 299 fiscalización estatal permanente SAU SAPEM 51 comandita por acciones SGR SAS ley 27349 emprendedor',
    tldr: 'En la <strong>colectiva</strong> los socios responden en forma <mark>subsidiaria, ilimitada y solidaria</mark>; en la <strong>SRL</strong> (capital en cuotas, hasta 50 socios) y la <strong>SA</strong> (capital en acciones), solo por su aporte. La SA tiene <strong>asamblea</strong>, <strong>directorio</strong> y <strong>sindicatura</strong>. La <strong>SAS</strong> (Ley 27.349) es una sociedad por acciones simplificada pensada para emprender.',
    goals: ['Comparar los tipos de la LGS por capital, responsabilidad y administración.', 'Explicar los órganos de la SA y las asambleas.', 'Saber qué sociedades están sujetas a fiscalización estatal permanente.', 'Conocer la SAS.'],
    body: `
      ${lab(0)}
      <h2>Las sociedades por partes de interés</h2>
      <h3>Colectiva (${art('125', LGS)} a 133)</h3>
      <p>Los socios responden en forma <strong>subsidiaria, ilimitada y solidaria</strong>. Cualquier socio administra, salvo pacto; el administrador puede ser removido por mayoría sin causa. La modificación del contrato exige unanimidad. Ningún socio puede competir con la sociedad sin consentimiento unánime.</p>
      <h3>Comandita simple</h3>
      <p>Dos clases de socios: los <strong>comanditados</strong> responden como en la colectiva y administran; los <strong>comanditarios</strong> responden solo con su aporte (de dar) y <strong>no pueden administrar</strong>: si lo hacen, responden ilimitadamente. Pueden vigilar e inspeccionar.</p>
      <h3>Capital e industria</h3>
      <p>Los <strong>capitalistas</strong> responden como en la colectiva; los <strong>industriales</strong>, que aportan solo su trabajo, responden hasta las ganancias no percibidas. La administran los socios.</p>

      <h2>Sociedad de responsabilidad limitada</h2>
      <ul>
        <li>Capital en <strong>cuotas</strong> de igual valor ($10 o múltiplos), suscripto íntegramente al constituirse; responsabilidad limitada a la integración de las cuotas. <strong>Máximo 50 socios</strong>.</li>
        <li>Aportes en dinero: 25 % al suscribir y el resto en 2 años; en especie, 100 %. Todos garantizan solidariamente la integración.</li>
        <li>La administran uno o más <strong>gerentes</strong>, socios o no.</li>
        <li>Cada cuota, un voto. Modificar el contrato exige más de la mitad del capital o, si nada se pactó, <strong>3/4</strong>; si un solo socio tiene la mayoría, hace falta otro voto.</li>
        <li>Si su capital alcanza el monto del art. 299 inc. 2, la fiscalización (sindicatura o consejo de vigilancia) es obligatoria.</li>
      </ul>

      <h2>Sociedad anónima</h2>
      <p>El capital está representado por <strong>acciones</strong> y los socios limitan su responsabilidad a las acciones suscriptas (${art('163', LGS)}). Debe tener un <strong>capital mínimo</strong> que fija el Poder Ejecutivo; se integra un 25 % al suscribir y el resto en 2 años. Omitir “sociedad anónima” en el nombre hace responsables a los representantes.</p>
      ${table(['Órgano', 'Quién', 'Qué hace'], [
        ['<strong>Gobierno</strong>', 'Asamblea de accionistas', '<strong>Ordinaria</strong>: balances, gestión, designación y remoción de directores y síndicos, aumentos de capital hasta el quíntuplo. <strong>Extraordinaria</strong>: todo lo demás, reforma del estatuto, fusión, transformación, disolución, liquidadores'],
        ['<strong>Administración</strong>', 'Directorio (uno o más directores, hasta 3 ejercicios, reelegibles)', 'Administra; el <strong>presidente</strong> representa a la sociedad'],
        ['<strong>Fiscalización</strong>', 'Sindicatura (abogados o contadores) o consejo de vigilancia (3 a 15 accionistas)', 'Control de legalidad y del movimiento económico. Puede prescindirse si no está en el art. 299'],
      ])}
      <h3>Fiscalización estatal permanente (${art('299', LGS)})</h3>
      <p>La tienen las SA que: hacen oferta pública de acciones o debentures; superan el capital que fija el Ejecutivo; son de economía mixta o con participación estatal mayoritaria; captan ahorro del público; explotan concesiones o servicios públicos; controlan o son controladas por otra de estas; o son <strong>unipersonales</strong>. Deben tener al menos tres directores y tres síndicos (la SAU puede tener uno de cada).</p>
      ${table(['Variante', 'Particularidad'], [
        ['<strong>SAU</strong> (unipersonal)', 'No puede constituirla otra unipersonal; capital <strong>integrado totalmente</strong> al constituirse; fiscalización estatal permanente'],
        ['<strong>SAPEM</strong>', 'El Estado tiene al menos el <strong>51 %</strong> del capital y prevalece en las asambleas; la minoría privada tiene lugar en el directorio'],
        ['<strong>Comandita por acciones</strong>', 'Comanditados con responsabilidad ilimitada; los comanditarios, con acciones, responden por su aporte. Se aplican las reglas de la SA'],
      ])}

      <h2>Sociedades en otras leyes</h2>
      <ul>
        <li><strong>SGR</strong>, sociedades de garantía recíproca (Ley PyME 24.467): dan garantías para que las PyME accedan al crédito.</li>
        <li><strong>SAS</strong>, sociedades por acciones simplificadas (Ley 27.349 de Apoyo al Capital Emprendedor, 2017): una o varias personas que limitan su responsabilidad a sus acciones, aunque garantizan solidariamente la integración. Se constituyen por instrumento público o privado con firma certificada, incluso digital, y se inscriben en <strong>24 horas</strong> con el modelo tipo. Capital mínimo: <strong>2 salarios mínimos</strong>. Los socios diseñan sus órganos; supletoriamente, reglas de la SRL. No pueden estar en los incisos 3, 4 y 5 del art. 299.</li>
      </ul>`,
    labs: [{ type: 'cuadro', title: 'Completá el cuadro de los tipos societarios', intro: 'Elegí cómo se representa el capital y cómo responden los socios.', head: ['Tipo', 'Capital', 'Responsabilidad de los socios'], rows: [
      ['Colectiva', '?Partes de interés', '?Subsidiaria, ilimitada y solidaria'],
      ['SRL', '?Cuotas', '?Limitada a sus cuotas'],
      ['Sociedad anónima', '?Acciones', '?Limitada a sus acciones'],
      ['Comandita simple', 'Partes de interés', '?Mixta: comanditados ilimitada, comanditarios limitada'],
    ] }],
    quiz: [
      { q: 'En la sociedad colectiva los socios responden en forma…', o: ['limitada', 'subsidiaria, ilimitada y solidaria', 'mancomunada y por partes iguales', 'principal y limitada'], a: 1, e: 'Art. 125 LGS.' },
      { q: 'El socio comanditario que administra la sociedad…', o: ['puede hacerlo libremente', 'asume responsabilidad solidaria e ilimitada', 'pierde su aporte', 'es excluido'], a: 1, e: '' },
      { q: 'La SRL puede tener como máximo…', o: ['20 socios', '50 socios', '100 socios', 'sin límite'], a: 1, e: '' },
      { q: 'En la SA, designar y remover directores corresponde a la asamblea…', o: ['ordinaria', 'extraordinaria', 'especial', 'del directorio'], a: 0, e: 'La reforma del estatuto es extraordinaria.' },
      { q: 'La representación de la SA la tiene…', o: ['el síndico', 'el presidente del directorio', 'la asamblea', 'cualquier accionista'], a: 1, e: '' },
      { q: 'La sociedad anónima unipersonal…', o: ['puede prescindir de la fiscalización estatal', 'está sujeta a fiscalización estatal permanente', 'puede constituirla otra SAU', 'integra el 25 % del capital'], a: 1, e: 'Art. 299 inc. 7.' },
      { q: 'Una SAPEM es una sociedad en la que el Estado tiene al menos…', o: ['el 20 %', 'el 51 %', 'el 75 %', 'el 100 %'], a: 1, e: 'Art. 308 LGS.' },
      { q: 'La SAS fue creada por…', o: ['la LGS', 'la Ley 27.349 de Apoyo al Capital Emprendedor', 'el CCyC', 'la Ley PyME'], a: 1, e: '' },
    ],
    develop: [
      { q: 'Compará la SRL y la SA: capital, responsabilidad, administración y fiscalización.', a: '<p><strong>SRL</strong>: capital dividido en cuotas, hasta 50 socios que responden por la integración de sus cuotas (garantizando solidariamente los aportes); la administra uno o más gerentes; la fiscalización es optativa salvo que su capital alcance el monto del art. 299 inc. 2. <strong>SA</strong>: capital representado en acciones, con capital mínimo; los socios responden por las acciones suscriptas; órganos: asamblea (gobierno, ordinaria o extraordinaria), directorio (administración, el presidente representa) y sindicatura o consejo de vigilancia (fiscalización), obligatoria para las del art. 299, que además tienen fiscalización estatal permanente.</p>' },
      { q: '¿Qué sociedades anónimas están sujetas a fiscalización estatal permanente?', a: '<p>Art. 299 LGS: las que hacen oferta pública de acciones o debentures; las que superan el capital que fija periódicamente el Poder Ejecutivo; las de economía mixta o participación estatal mayoritaria; las que captan dinero del público con promesa de prestaciones futuras; las que explotan concesiones o servicios públicos; las controlantes o controladas por otra comprendida; y las sociedades anónimas unipersonales.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Segunda y tercera parte: tipos de la LGS, SGR y SAS (Ley 27.349).'] }],
  },
];
