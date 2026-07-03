# Contexto del sitio AguasAcupunturaPeru

## Resumen general

Este repositorio contiene un sitio web estático en HTML para AguasAcupunturaPeru, enfocado en:

- cursos presenciales
- cursos online
- talleres
- seminarios
- masterclasses
- productos terapéuticos
- páginas institucionales y de apoyo

La estructura actual mezcla páginas finales, borradores y navegación heredada. El sitio está pensado para publicarse dentro de Wix mediante HTML embebido, por lo que cada página conserva CSS y JS incrustados en el mismo archivo.

## Estado del proyecto

El proyecto ya tiene una base visual unificada con:

- `Inter` como tipografía principal
- `Material Symbols Outlined` para iconografía
- `Font Awesome` en algunas páginas
- estilos modernos con Tailwind compilado o CSS incrustado
- navegación tipo navbar con menús desplegables
- botones de WhatsApp
- enfoque responsive para desktop y mobile

También existe documentación interna que define el alcance futuro y decisiones de limpieza:

- `PLAN-CURSOS-INSTEIP.md`
- `CHECKLIST-OPTIMIZACION-RENDIMIENTO-INSTEIP.md`

## Objetivo funcional del sitio

La dirección del proyecto, según la documentación interna, es reorganizar el sitio alrededor de:

1. `index.html`
2. `productos.html`
3. páginas `masterclass-*`
4. dos landings principales nuevas:
   - `cursos-presenciales.html`
   - `cursos-online.html`
5. una subpágina individual por cada curso, taller o seminario

La meta es pasar de listados y enlaces heredados a una arquitectura más clara, con landing pages y fichas individuales por oferta formativa.

## Estructura actual detectada

### Páginas principales

- `index.html`
- `productos.html`
- `cursos-presenciales.html`
- `cursos-online.html`
- `sobreNosotros.html`
- `TutorialesInsteip.html`
- `impulsaMarca.html`
- `prueba.html`

### Masterclasses

- `masterclass-control-de-peso.html`
- `masterclass-paralisis-facial.html`
- `masterclass-trastornos-genitourinarios.html`
- `masterclass-trastornos-musculoesqueleticos.html`
- `masterclass-tratamiento-lumbalgia.html`

### Cursos presenciales

- `curso-formacion-anual-de-acupuntura.html`
- `curso-formacion-de-auriculoterapia.html`
- `curso-formacion-de-masaje-terapeutico-y-digitopresion-mecanica.html`
- `curso-taller-acupuntura-en-paralisis-facial.html`
- `curso-taller-acupuntura-estetica.html`
- `curso-taller-moxibustion-y-ventosas.html`
- `curso-taller-reflexologia-podal.html`
- `curso-taller-streching-terapeutico.html`

### Cursos online

- `curso-online-auriculoterapia.html`
- `curso-online-formacion-de-acupuntura.html`
- `curso-online-masaje-terapeutico-y-digitopresion.html`
- `curso-online-reflexologia.html`
- `curso-online-taller-acupuntura-estetica.html`
- `curso-online-taller-de-streching-terapeutico.html`
- `curso-online-taller-paralisis-facial-acupuntura-y-fisioterapia.html`
- `curso-online-taller-paralisis-facial-terapia-manual.html`

### Seminarios online

- `curso-online-seminario-auriculoterapia-y-acupuntura-control-de-peso.html`
- `curso-online-seminario-de-acupuntura-tung.html`
- `curso-online-seminario-de-reflexologia.html`

### Archivos auxiliares o ambiguos

- `Formaciones` existe como archivo vacío sin extensión
- `prueba.html` duplica el contenido de `productos.html`

## Navegación y arquitectura

El sitio usa una navegación rica con menús para:

- Inicio
- Cursos
- Masterclass
- Productos
- Tutoriales
- Conócenos
- Contactar por WhatsApp

En `index.html` se observa una estructura de navbar con:

- menú de cursos presenciales
- menú de cursos online
- menú de masterclasses
- enlaces directos a productos, tutoriales y sobre nosotros

La navegación actual todavía mezcla:

- URLs absolutas al dominio productivo `https://www.agujasacupunturaperu.com/...`
- páginas locales del repositorio
- enlaces heredados que probablemente ya no coinciden con los nuevos slugs finales

## Dependencias técnicas

### Fuentes e iconografía

- `Inter` desde `fonts.gstatic.com`
- `Material Symbols Outlined` desde `fonts.gstatic.com`
- `Font Awesome` desde `cdnjs.cloudflare.com` en varias páginas

### Recursos visuales

- imágenes alojadas en el entorno de Wix o rutas externas
- varias páginas incluyen hero images, cards y secciones promocionales

### Scripts y comportamiento

- en varias páginas se usa Tailwind compilado embebido
- hay scripts para navegación, menús y animaciones
- el proyecto mantiene compatibilidad con embebidos de Wix

## Catálogo documental confirmado

### Presenciales

- Formación de Auriculoterapia
- Formación Anual de Acupuntura
- Formación de Masaje Terapéutico y Digitopresión Mecánica
- Taller de Reflexología Podal
- Taller de Acupuntura en Parálisis Facial
- Taller de Moxibustión y Ventosas
- Taller de Acupuntura Estética
- Taller de Stretching Terapéutico

### Online

- Curso de Auriculoterapia
- Formación de Acupuntura
- Curso de Masaje Terapéutico y Digitopresión
- Curso de Reflexología
- Taller de Acupuntura Estética
- Taller de Stretching Terapéutico
- Taller Parálisis Facial con Acupuntura y Fisioterapia
- Taller Parálisis Facial con Terapia Manual

### Seminarios online

- Seminario Auriculoterapia y Acupuntura en Control de Peso
- Seminario de Acupuntura Tung
- Seminario de Reflexología

### Masterclasses

- Masterclass Control de Peso
- Masterclass Parálisis Facial
- Masterclass Trastornos Genitourinarios
- Masterclass Trastornos Musculoesqueléticos
- Masterclass Tratamiento de Lumbalgia

## Hallazgos importantes

1. `index.html` sigue siendo el núcleo de navegación y ventas.
2. `productos.html` contiene un catálogo amplio de productos terapéuticos.
3. `prueba.html` es un duplicado funcional de `productos.html`.
4. `sobreNosotros.html` mantiene una versión más antigua del patrón visual, con Tailwind CDN y dependencias externas.
5. `TutorialesInsteip.html` tiene el título de cursos online, pero su H1 dice `Tutoriales Insteip`, lo que sugiere que mezcla roles o está a medio reusar.
6. `Formaciones` existe como archivo vacío y no aporta contenido.
7. Hay rutas absolutas al dominio principal que probablemente deban revisarse si el proyecto se trabaja localmente.

## Riesgos y deuda técnica

- enlaces antiguos o inconsistentes entre páginas
- archivos duplicados o de prueba
- slugs largos y a veces no uniformes
- mezcla de contenidos institucionales, productos y formaciones en páginas con distinto nivel de madurez
- posibilidad de páginas que aún dependan de URLs externas del entorno productivo

## Recomendación de uso de este contexto

Este archivo sirve como mapa del proyecto para:

- limpieza de archivos obsoletos
- normalización de navegación
- creación de landings nuevas
- construcción de fichas individuales por formación
- revisión de slugs y enlaces
- documentación futura del sitio

## Estado de este documento

Este `contexto.md` resume la información visible del repositorio y la documentación interna disponible en esta fase.
