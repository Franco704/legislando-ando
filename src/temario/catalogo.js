/* Partes y unidades de la materia. El número de unidad es el de los apuntes de la cátedra
   (Administrativo y Procesal figuran las dos como unidad 10). La división en dos partes agrupa el programa en mitades. */
export const PARCIALES = [
  { id: 'p1', title: 'Primera parte', name: 'Derecho civil, Constitución y sociedades' },
  { id: 'p2', title: 'Segunda parte', name: 'Obligaciones, trabajo, profesión, Estado y proceso' },
];

// stop = nombre corto; tema = número de unidad de la cátedra
export const MODULOS = [
  { id: 'u1', unit: 'p1', tema: '1', title: 'El Derecho', stop: 'Derecho', blurb: 'normas, ramas, fuentes, la ley, decretos y el Código Civil y Comercial' },
  { id: 'u2', unit: 'p1', tema: '2', title: 'Sujeto del Derecho: las personas', stop: 'Personas', blurb: 'persona humana y jurídica, atributos, capacidad y restricciones' },
  { id: 'u3', unit: 'p1', tema: '3', title: 'Objeto del Derecho: el patrimonio', stop: 'Patrimonio', blurb: 'bienes y cosas, patrimonio, garantía de los acreedores y vivienda' },
  { id: 'u4', unit: 'p1', tema: '4', title: 'Hechos y actos jurídicos', stop: 'Actos', blurb: 'voluntad y sus vicios, forma, instrumentos, lesión, simulación y modalidades' },
  { id: 'u5', unit: 'p1', tema: '5', title: 'La Constitución Nacional', stop: 'Constitución', blurb: 'supremacía, reformas, derechos y garantías, poderes del Estado' },
  { id: 'u6', unit: 'p1', tema: '6', title: 'Sociedades', stop: 'Sociedades', blurb: 'Ley General de Sociedades, tipos, órganos y responsabilidad' },
  { id: 'u7', unit: 'p2', tema: '7', title: 'Las obligaciones', stop: 'Obligaciones', blurb: 'elementos, efectos, clases, extinción y fuentes' },
  { id: 'u8', unit: 'p2', tema: '8', title: 'Derecho del Trabajo y de la Seguridad Social', stop: 'Trabajo', blurb: 'contrato de trabajo, remuneración, despido, colectivo y seguridad social' },
  { id: 'u9', unit: 'p2', tema: '9', title: 'El ejercicio de la ingeniería', stop: 'Ingeniería', blurb: 'contrato profesional, ética, colegiación y responsabilidad' },
  { id: 'u10', unit: 'p2', tema: '10', title: 'Derecho Administrativo', stop: 'Administrativo', blurb: 'concepto, fuentes, contratos, licitación y bienes del Estado' },
  { id: 'u10p', unit: 'p2', tema: '10', title: 'Derecho Procesal', stop: 'Procesal', blurb: 'jurisdicción, competencia, el proceso, la pericia, mediación y arbitraje' },
  { id: 'u11', unit: 'p2', tema: '11', title: 'Derechos reales e intelectuales', stop: 'Intelectuales', blurb: 'derecho de autor y software, patentes, marcas y know how' },
];
