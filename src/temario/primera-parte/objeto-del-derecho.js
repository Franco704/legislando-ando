/* Unidad 3: El objeto del Derecho, el patrimonio. Apunte de la Prof. Ana Inés Ortega. */
import { note, def, table, art, lab } from '../redaccion.js';

const FUENTE = { title: 'Unidad 3: El objeto del Derecho, el patrimonio', ref: 'Prof. Ana Inés Ortega, cátedra de Legislación UTN-FRT' };

export default [
  {
    id: 'bienes-y-cosas',
    module: 'u3',
    title: 'Bienes y cosas',
    keywords: 'derechos individuales incidencia colectiva art 14 art 43 bienes cosas art 16 energía muebles semovientes locomóviles inmuebles por su naturaleza por accesión divisibles principales accesorias consumibles fungibles frutos productos fuera del comercio dominio público inenajenables inembargables imprescriptibles art 235 dominio privado del Estado art 236 particulares aguas art 240 ambiente',
    tldr: '<strong>Bienes</strong> son los objetos materiales e inmateriales con valor económico o utilidad (incluyen los derechos); <strong>cosas</strong>, solo los <mark>materiales</mark> (art. 16). Se clasifican en sí mismas (muebles, inmuebles, fungibles…), en relación con las personas (dominio público, privado del Estado, de particulares) y con los derechos de incidencia colectiva.',
    goals: ['Distinguir derechos individuales y de incidencia colectiva.', 'Diferenciar bienes y cosas.', 'Clasificar las cosas consideradas en sí mismas.', 'Diferenciar dominio público y privado del Estado.'],
    body: `
      <h2>Derechos individuales y de incidencia colectiva</h2>
      <p>El ${art('14')} reconoce ambos y no ampara el ejercicio abusivo de los individuales cuando afecta al ambiente o a los colectivos.</p>
      ${table(['', 'Individuales', 'De incidencia colectiva'], [
        ['Bien e interés', 'Individual', 'Colectivo: su titular es el grupo'],
        ['Quién reclama', 'Cada titular, en un proceso bilateral', 'El Defensor del Pueblo, las asociaciones y el afectado (' + art('43', 'CN') + ')'],
      ])}

      <h2>Bienes y cosas</h2>
      ${def('Bienes', 'Todos los objetos materiales e inmateriales susceptibles de tener un valor económico o utilidad. Incluyen los derechos.')}
      ${def('Cosas', 'Los objetos materiales susceptibles de tener un valor. Sus reglas se aplican a la energía y a las fuerzas naturales que pueden ponerse al servicio del hombre (art. 16 CCyC).')}
      ${note('Bienes es el género y cosas, la especie: toda cosa es un bien, pero un derecho de autor es un bien que no es cosa.', 'exam')}

      <h2>Las cosas consideradas en sí mismas</h2>
      ${lab(0)}
      ${table(['Clase', 'Qué son', 'Ejemplo'], [
        ['<strong>Muebles</strong> (' + art('227') + ')', 'Pueden desplazarse por sí mismas (<em>semovientes</em>) o por una fuerza externa (<em>locomóviles</em> si es artificial)', 'Un animal; un auto; una silla'],
        ['<strong>Inmuebles por su naturaleza</strong> (' + art('225') + ')', 'El suelo, lo incorporado a él orgánicamente y lo que está bajo el suelo sin obra del hombre', 'Árboles, ríos, minas'],
        ['<strong>Inmuebles por accesión</strong> (' + art('226') + ')', 'Muebles adheridos físicamente al suelo en forma perdurable', 'Los ladrillos de una casa'],
        ['<strong>Divisibles</strong> (' + art('228') + ')', 'Se dividen en porciones reales sin destruirse, cada una homogénea con el todo', 'Tierra, azúcar, dinero'],
        ['<strong>Principales / accesorias</strong> (' + art('229') + ' y ' + art('230') + ')', 'Las principales existen por sí; las accesorias dependen de otra y siguen su régimen', 'El auto y sus llaves'],
        ['<strong>Consumibles</strong> (' + art('231') + ')', 'Su existencia termina con el primer uso', 'Dinero, agua, azúcar (la ropa no)'],
        ['<strong>Fungibles</strong> (' + art('232') + ')', 'Cada individuo equivale a otro de la especie y pueden sustituirse', 'Dinero, trigo (un cuadro famoso no)'],
        ['<strong>Frutos / productos</strong> (' + art('233') + ')', 'Los frutos se renuevan sin alterar la sustancia; los productos la disminuyen', 'Una cosecha; el metal de una mina'],
        ['<strong>Fuera del comercio</strong> (' + art('234') + ')', 'Su transmisión está prohibida por la ley o por un acto jurídico', 'Bienes de dominio público'],
      ])}
      ${note('<strong>Lo accesorio sigue la suerte de lo principal.</strong> No confundir consumible (se acaba al usarla) con fungible (se puede reemplazar por otra igual): el dinero es las dos cosas; un caballo de carrera, ninguna.', 'tip')}

      <h2>Los bienes en relación con las personas</h2>
      ${table(['Bienes', 'Qué son', 'Régimen'], [
        ['<strong>Dominio público del Estado</strong> (' + art('235') + ')', 'Mar territorial, ríos, lagos, islas, calles, plazas, puentes, ruinas arqueológicas', 'Uso y goce de todos. <strong>Inenajenables, inembargables e imprescriptibles</strong>'],
        ['<strong>Dominio privado del Estado</strong> (' + art('236') + ')', 'Inmuebles sin dueño, minas de oro y plata, bienes que el Estado adquiere por cualquier título', 'El Estado es propietario como un particular: <strong>enajenables y embargables</strong>, pero imprescriptibles'],
        ['<strong>De los particulares</strong> (' + art('238') + ')', 'Todos los que no son del Estado', 'Según la ley común'],
      ])}
      <p>Las <strong>aguas</strong> que surgen en un terreno privado son de su dueño mientras no formen cauce natural; si lo forman, son del dominio público (${art('239')}).</p>
      <h3>Bienes y derechos de incidencia colectiva</h3>
      <p>El ejercicio de los derechos individuales sobre los bienes debe ser compatible con los derechos de incidencia colectiva, ajustarse al derecho administrativo dictado en interés público y <strong>no afectar el ambiente</strong>: ecosistemas, flora, fauna, biodiversidad, agua, valores culturales y paisaje (${art('240')}).</p>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Mueble o inmueble?', buckets: ['Mueble', 'Inmueble por su naturaleza', 'Inmueble por accesión'], items: [
      { t: 'Una vaca', b: 0, why: 'Semoviente: se mueve por sí misma.' },
      { t: 'Un yacimiento de cobre bajo el suelo', b: 1 },
      { t: 'Las tejas colocadas en el techo de una casa', b: 2 },
      { t: 'Un auto', b: 0 },
      { t: 'Un árbol plantado', b: 1 },
      { t: 'Una pila de ladrillos todavía en el corralón', b: 0, why: 'Recién al adherirse al suelo en forma perdurable pasan a ser inmuebles por accesión.' },
    ] }],
    quiz: [
      { q: 'La diferencia entre bien y cosa es que la cosa…', o: ['no tiene valor', 'es un objeto material', 'es siempre inmueble', 'es un derecho'], a: 1, e: 'Bien incluye lo inmaterial y los derechos.' },
      { q: 'Las reglas de las cosas se aplican también a…', o: ['las ideas', 'la energía y las fuerzas naturales', 'los derechos personalísimos', 'nada más'], a: 1, e: 'Art. 16.' },
      { q: 'Los animales son cosas muebles…', o: ['locomóviles', 'semovientes', 'inmuebles por accesión', 'fungibles'], a: 1, e: 'Se mueven por sí mismos.' },
      { q: 'Una cosecha es un…', o: ['producto', 'fruto', 'bien fuera del comercio', 'inmueble por accesión'], a: 1, e: 'Se renueva sin alterar la sustancia.' },
      { q: 'Los bienes del dominio público del Estado son…', o: ['enajenables y embargables', 'inenajenables, inembargables e imprescriptibles', 'de libre apropiación', 'de los municipios únicamente'], a: 1, e: 'Art. 235.' },
      { q: 'Un cuadro famoso es una cosa fungible.', o: ['Verdadero', 'Falso'], a: 1, e: 'No puede reemplazarse por otra igual.' },
      { q: 'Los derechos de incidencia colectiva pueden reclamarlos…', o: ['solo el Estado', 'el Defensor del Pueblo, las asociaciones y el afectado', 'solo un juez', 'nadie'], a: 1, e: 'Art. 43 CN.' },
      { q: 'Las llaves de un auto son una cosa…', o: ['principal', 'accesoria', 'consumible', 'inmueble'], a: 1, e: 'Siguen la suerte de lo principal.' },
    ],
    develop: [
      { q: 'Diferenciá bienes y cosas y clasificá las cosas consideradas en sí mismas.', a: '<p><strong>Bienes</strong> son los objetos materiales e inmateriales con valor económico o utilidad, incluidos los derechos; <strong>cosas</strong>, solo los materiales con valor (art. 16), regla que se extiende a la energía. Las cosas en sí mismas pueden ser muebles (semovientes o locomóviles) o inmuebles (por naturaleza o por accesión); divisibles o indivisibles; principales o accesorias; consumibles o no; fungibles o no; frutos (renovables) o productos (disminuyen la sustancia); y hay bienes fuera del comercio.</p>' },
      { q: 'Compará los bienes del dominio público y del dominio privado del Estado.', a: '<p>Los de <strong>dominio público</strong> (art. 235: mares, ríos, lagos, calles, plazas, puentes, ruinas) son de uso y goce de todos y son inenajenables, inembargables e imprescriptibles. Los de <strong>dominio privado</strong> (art. 236: inmuebles sin dueño, minas de oro y plata, bienes que el Estado adquiere) le pertenecen como a cualquier propietario: se pueden enajenar y embargar, aunque son imprescriptibles.</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Derechos individuales y colectivos, bienes y cosas, arts. 14, 16 y 225 a 240 CCyC.'] }],
  },

  {
    id: 'el-patrimonio',
    module: 'u3',
    title: 'El patrimonio y la garantía de los acreedores',
    keywords: 'patrimonio art 15 caracteres único indivisible necesario inalienable derechos subjetivos patrimoniales personales creditorios reales art 1887 numerus clausus intelectuales ley 11723 extrapatrimoniales familia personalísimos prenda común garantía art 242 art 743 privilegiados garantía real quirografarios a prorrata inembargables art 744 medidas cautelares embargo inhibición vivienda art 244',
    tldr: 'El <strong>patrimonio</strong> es el conjunto de bienes de una persona (art. 15): <mark>único, necesario e inalienable</mark>. Es la <strong>garantía común de los acreedores</strong> (art. 242), con dos límites: no todos los acreedores cobran igual (privilegiados, con garantía real, quirografarios) y hay bienes <strong>inembargables</strong> (art. 744), entre ellos la vivienda afectada.',
    goals: ['Definir el patrimonio y sus caracteres.', 'Clasificar los derechos patrimoniales y extrapatrimoniales.', 'Explicar el patrimonio como garantía común y sus límites.', 'Conocer el régimen de protección de la vivienda.'],
    body: `
      ${def('Patrimonio', 'El conjunto de los bienes de una persona (art. 15 CCyC). Su titular lo es de los derechos reales y creditorios que lo integran.')}
      <p>Es un <strong>atributo de la personalidad</strong> y es:</p>
      <ul>
        <li><strong>Único e indivisible</strong>: no se puede tener más de uno.</li>
        <li><strong>Necesario</strong>: toda persona lo tiene, aun la más desposeída.</li>
        <li><strong>Inalienable</strong>: no puede existir separado de su titular.</li>
      </ul>

      <h2>Los derechos subjetivos</h2>
      <p>Son facultades que las normas reconocen a las personas para satisfacer sus necesidades. A todo derecho subjetivo le corresponde un <strong>deber</strong>: el acreedor puede exigir el pago porque el deudor debe pagar.</p>
      ${lab(0)}
      ${table(['', 'Derecho', 'Qué da'], [
        ['<strong>Patrimoniales</strong><br>(valor económico; integran el patrimonio)', 'Personales o creditorios', 'Exigir a un deudor determinado una prestación de dar, hacer o no hacer. Vínculo entre personas: la obligación'],
        ['', 'Reales', 'Poder sobre una cosa propia o ajena. Solo los crea la ley (' + art('1887') + '): dominio, condominio, propiedad horizontal, conjuntos inmobiliarios, tiempo compartido, cementerio privado, superficie, usufructo, uso, habitación, servidumbre, hipoteca, prenda, anticresis'],
        ['', 'Intelectuales', 'Explotar una obra artística, literaria o científica e impedir que se copie. Se protege la materialización, no la idea (Ley 11.723)'],
        ['<strong>Extrapatrimoniales</strong><br>(sin valor económico)', 'De familia', 'Potestades por un vínculo familiar, como la responsabilidad parental'],
        ['', 'Personalísimos', 'Vida, integridad física, honor, libertad'],
      ])}
      ${note('Los derechos reales son <em>numerus clausus</em>: solo existen los que crea la ley. Las partes no pueden inventar uno nuevo en un contrato.', 'exam')}

      <h2>El patrimonio, garantía común de los acreedores</h2>
      ${def('Art. 242 CCyC. Garantía común', 'Todos los bienes del deudor están afectados al cumplimiento de sus obligaciones y constituyen la garantía común de los acreedores, con la excepción de aquellos que este código o leyes especiales declaran inembargables o inejecutables.')}
      <p>Si el deudor no paga, los acreedores pueden ejecutar sus bienes, presentes o futuros, en la medida necesaria para cobrar (${art('743')}). El principio tiene dos límites.</p>
      <h3>1. No todos los acreedores son iguales</h3>
      ${table(['Acreedor', 'Cómo cobra'], [
        ['<strong>Privilegiado</strong>', 'La ley le da preferencia para cobrar antes (empleados, el Estado)'],
        ['<strong>Con garantía real</strong> (prenda, hipoteca)', 'Tiene una cosa afectada a su crédito: se vende y cobra de ella'],
        ['<strong>Quirografario</strong> (común)', 'Sin preferencia: cobra al final y, si no alcanza, <strong>a prorrata</strong>'],
      ])}
      <h3>2. Hay bienes inembargables (${art('744')})</h3>
      <ul>
        <li>Ropa y muebles indispensables del deudor, su cónyuge o conviviente e hijos.</li>
        <li>Instrumentos necesarios para su profesión, arte u oficio.</li>
        <li>Los sepulcros.</li>
        <li>Los derechos de usufructo, uso, habitación y servidumbres prediales.</li>
        <li>Las indemnizaciones por daño moral y material, y por alimentos al cónyuge en caso de homicidio.</li>
        <li>Jubilaciones, pensiones, sueldos y salarios en la proporción que fija la ley.</li>
        <li>Los inmuebles afectados a <strong>vivienda</strong>.</li>
      </ul>
      <p>Para evitar que el deudor se desprenda de sus bienes antes del cobro existen las <strong>medidas cautelares</strong>: embargo preventivo, inhibición general de bienes, prohibición de innovar.</p>

      <h2>La protección de la vivienda (${art('244')} a 256)</h2>
      <p>Se apoya en el ${art('14 bis', 'CN')} y en los tratados de derechos humanos.</p>
      <ul>
        <li>Se afecta un inmueble destinado a vivienda, total o parcialmente, inscribiéndolo en el <strong>Registro de la Propiedad Inmueble</strong>. <strong>Solo uno</strong>.</li>
        <li>Pueden pedirlo el titular registral, el testador o el juez a pedido de parte.</li>
        <li>Benefician al propietario, su cónyuge, conviviente, ascendientes o descendientes (o colaterales hasta el 3.º grado que convivan con él); al menos uno debe habitarla.</li>
        <li>Sigue siendo ejecutable por las <strong>deudas anteriores</strong> a la afectación.</li>
        <li>Se desafecta cancelando la inscripción.</li>
      </ul>`,
    labs: [{ type: 'classify', kind: 'Clasificar', title: '¿Qué tipo de derecho es?', buckets: ['Personal o creditorio', 'Real', 'Intelectual', 'Extrapatrimonial'], items: [
      { t: 'Cobrarle a un cliente una factura impaga', b: 0 },
      { t: 'Ser dueño de un terreno', b: 1 },
      { t: 'Explotar un software que programé', b: 2 },
      { t: 'La responsabilidad parental sobre un hijo', b: 3 },
      { t: 'La hipoteca del banco sobre mi casa', b: 1 },
      { t: 'El derecho al honor', b: 3 },
      { t: 'Exigirle a un contratista que termine la obra', b: 0, why: 'Una obligación de hacer.' },
    ] }],
    quiz: [
      { q: '¿Cuál NO es un carácter del patrimonio?', o: ['Único', 'Necesario', 'Transferible en bloque', 'Inalienable'], a: 2, e: 'No puede existir separado del titular.' },
      { q: 'Los derechos reales…', o: ['los pueden crear las partes libremente', 'solo los crea la ley', 'son extrapatrimoniales', 'vinculan a dos personas determinadas'], a: 1, e: 'Art. 1887: numerus clausus.' },
      { q: 'El derecho de autor protege…', o: ['las ideas', 'la materialización de las ideas', 'solo los inventos', 'los nombres comerciales'], a: 1, e: 'Ley 11.723.' },
      { q: 'El acreedor quirografario…', o: ['cobra primero', 'cobra de una cosa hipotecada', 'no tiene preferencia y cobra a prorrata', 'no puede cobrar'], a: 2, e: '' },
      { q: '¿Cuál de estos bienes es embargable?', o: ['Las herramientas para el oficio del deudor', 'Un auto de colección', 'Los sepulcros', 'La vivienda afectada por deudas posteriores'], a: 1, e: 'Los demás están en el art. 744.' },
      { q: 'La vivienda afectada puede ejecutarse por deudas anteriores a la afectación.', o: ['Verdadero', 'Falso'], a: 0, e: 'La protección rige hacia adelante.' },
      { q: '¿Cuántos inmuebles se pueden afectar a vivienda?', o: ['Uno', 'Dos', 'Todos los que se habiten', 'Uno por beneficiario'], a: 0, e: '' },
      { q: 'La responsabilidad parental es un derecho…', o: ['patrimonial', 'real', 'extrapatrimonial de familia', 'intelectual'], a: 2, e: 'Antes se llamaba patria potestad.' },
    ],
    develop: [
      { q: 'Explicá el patrimonio como garantía común de los acreedores y sus limitaciones.', a: '<p>Según el art. 242, todos los bienes del deudor responden por sus deudas: si no paga, los acreedores ejecutan los necesarios para cobrar (art. 743). Límites: (1) <strong>no todos los acreedores son iguales</strong>: los privilegiados cobran antes, los que tienen garantía real cobran de la cosa afectada y los quirografarios cobran al final y a prorrata; (2) hay <strong>bienes inembargables</strong> (art. 744): ropa y muebles indispensables, instrumentos de trabajo, sepulcros, ciertos derechos reales, indemnizaciones, parte del sueldo y jubilación y la vivienda afectada.</p>' },
      { q: 'Clasificá los derechos subjetivos según su contenido económico.', a: '<p><strong>Patrimoniales</strong>, con valor económico: personales o creditorios (exigir a un deudor dar, hacer o no hacer), reales (poder sobre una cosa, solo los que crea la ley, art. 1887) e intelectuales (explotar una obra, Ley 11.723). <strong>Extrapatrimoniales</strong>, sin valor económico: de familia (responsabilidad parental) y personalísimos (vida, honor, integridad).</p>' },
    ],
    sources: [{ ...FUENTE, points: ['Patrimonio, derechos subjetivos, garantía común, arts. 15, 242, 743, 744 y 244 a 256 CCyC.'] }],
  },
];
