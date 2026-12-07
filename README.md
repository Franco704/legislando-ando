# Legislando Ando

Guía de estudio de **Legislación (UTN-FRT, 4.º año)** armada sobre los apuntes de la cátedra: toda la materia, del concepto de Derecho al ejercicio de la ingeniería, con los artículos que conviene saber citar.

- **Primera parte**: el Derecho, las personas, el patrimonio, los hechos y actos jurídicos, la Constitución Nacional y las sociedades.
- **Segunda parte**: las obligaciones, el Derecho del Trabajo y de la Seguridad Social (con la reforma laboral 2026, Leyes 27.742 y 27.802), el ejercicio de la ingeniería, el Derecho Administrativo, el Derecho Procesal y los derechos intelectuales.
- 41 lecciones con definiciones destacadas, cuadros y las citas de cada artículo.
- Herramientas: **calculadora de liquidación final** (antigüedad, art. 245 con tope, preaviso, integración, vacaciones y SAC proporcionales), cuadros comparativos para completar, la **pirámide jurídica** interactiva, ordenamientos y clasificaciones.
- 316 preguntas de opción múltiple y verdadero/falso, y 82 **preguntas a desarrollar** con respuesta modelo para autocorregirse.
- Cuestionario por unidad, simulacro por parte, **integral** con reloj de 120 minutos, repaso de lo fallado y la página de **artículos clave** (115).

Sitio en GitHub Pages: [franco704.github.io/legislando-ando](https://franco704.github.io/legislando-ando/)

No necesita instalación ni compilación: es HTML, CSS y JavaScript con módulos ES. Como los navegadores no cargan módulos desde `file://`, para usarlo sin internet descargá el repositorio, levantá un servidor estático en la carpeta (por ejemplo `python3 -m http.server`) y abrí `http://localhost:8000`. El progreso se guarda en el navegador de cada persona.

Pruebas: `npm test` (carga todo el temario y valida lecciones, laboratorios, preguntas, artículos y la calculadora de liquidación).

> La guía resume los apuntes para estudiar; no es asesoramiento legal. La división en dos partes es de la guía, no de la cátedra.

## Cómo está organizado

La estructura cuenta de qué trata la materia (arquitectura *screaming*):

```
index.html              armazón: barra, índice, dock inferior en móvil
src/main.js             raíz de composición: rutas por hash y vistas
src/temario/            primera-parte/ y segunda-parte/ (un archivo por unidad), catálogo y ayudantes de redacción
src/laboratorios/       liquidación final, cuadros comparativos, pirámide y laboratorios genéricos
src/estudio/            progreso, opción múltiple, preguntas a desarrollar, artículos clave y otras guías
src/vistas/             inicio, lección, cuestionarios (unidad, simulacro, repaso, integral) y recursos
src/ui/ src/nucleo/     armazón, íconos, barras de avance; DOM, almacenamiento y rutas
styles/                 tokens, base, armazón, contenido, estudio, laboratorios, vistas y animaciones
```

El diseño es *mobile-first* y toma la forma de un código anotado de bolsillo: en el celular todo se alcanza desde el dock inferior (Inicio, Índice, Herramientas, Simulacro, Repasar); desde 1024 px el índice queda fijo y las herramientas pasan a la barra superior.

## También probá

### 1.er año

- [Proyectando Ando](https://franco704.github.io/proyectando-ando/): Álgebra y Geometría Analítica ([repositorio](https://github.com/Franco704/proyectando-ando))
- [Programando Ando](https://franco704.github.io/programando-ando/): Algoritmos y Estructuras de Datos ([repositorio](https://github.com/Franco704/programando-ando))

### 2.º año

- [Integrando Ando](https://franco704.github.io/integrando-ando/): Análisis Matemático II ([repositorio](https://github.com/Franco704/integrando-ando))
- [Operando Ando](https://franco704.github.io/operando-ando/): Sistemas Operativos ([repositorio](https://github.com/Franco704/operando-ando))
- [Induciendo Ando](https://franco704.github.io/induciendo-ando/): Física II ([repositorio](https://github.com/Franco704/induciendo-ando))

### 3.er año

- [Consultando Ando](https://franco704.github.io/consultando-ando/): Gestión de Datos ([repositorio](https://github.com/Franco704/consultando-ando))
- [Cifrando Ando](https://franco704.github.io/cifrando-ando/): Seguridad Informática ([repositorio](https://github.com/Franco704/cifrando-ando))
- [Prototipando Ando](https://franco704.github.io/prototipando-ando/): Diseño de experiencia de usuario (UX) ([repositorio](https://github.com/Franco704/prototipando-ando))
- [Backeando Ando](https://franco704.github.io/backeando-ando/): Desarrollo de Software, backend ([repositorio](https://github.com/Franco704/backeando-ando))
- [Fronteando Ando](https://franco704.github.io/fronteando-ando/): Desarrollo de Software, frontend ([repositorio](https://github.com/Franco704/fronteando-ando))
- [Diseñando Ando](https://franco704.github.io/disenando-ando/): Diseño de Sistemas de Información ([repositorio](https://github.com/Franco704/disenando-ando))
- [Iterando Ando](https://franco704.github.io/iterando-ando/): Matemática Superior ([repositorio](https://github.com/Franco704/iterando-ando))
- [Modulando Ando](https://franco704.github.io/modulando-ando/): Comunicación de Datos ([repositorio](https://github.com/Franco704/modulando-ando))
- [Probando Ando](https://franco704.github.io/probando-ando/): Probabilidad y Estadística ([repositorio](https://github.com/Franco704/probando-ando))
- [Economizando Ando](https://franco704.github.io/economizando-ando/): Economía ([repositorio](https://github.com/Franco704/economizando-ando))

## Agradecimientos

A los docentes de la cátedra, autores de los apuntes en los que se basa cada lección.

A **Mateo Rusconi**, autor original de las animaciones que esta guía hereda de Backeando Ando: la pantalla de entrada a cada unidad y los glifos de las lecciones vienen de su "Laboratorio Frontend DSW".
