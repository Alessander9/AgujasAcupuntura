# Plan de Trabajo y Limpieza del Proyecto AguasAcupunturaPeru

## Objetivo

Reordenar el proyecto para que el sitio quede alineado con el nuevo alcance definido en el prompt:

- Mantener `index.html`
- Mantener `productos.html`
- Mantener todas las subpáginas que contengan `masterclass`
- Eliminar las subpáginas antiguas que no pertenecen al nuevo alcance
- Preparar la base para construir 2 páginas principales nuevas en la siguiente fase:
  - `cursos-presenciales`
  - `cursos-online`
- Preparar además una subpágina individual por cada curso, taller o seminario, tanto presencial como online

## Estado actual del proyecto

### Archivos HTML detectados

- `acupuntura-estetica-presencial.html`
- `acupuntura-presencial.html`
- `auriculoterapia-online.html`
- `auriculoterapia-presencial.html`
- `dietetica-presencial.html`
- `fitoterapia-presencial.html`
- `index.html`
- `masterclass-control-de-peso.html`
- `masterclass-paralisis-facial.html`
- `masterclass-trastornos-genitourinarios.html`
- `masterclass-trastornos-musculoesqueleticos.html`
- `masterclass-tratamiento-lumbalgia.html`
- `paralisisfacialpresencial.html`
- `productos.html`

## Criterio de conservación

Según tu instrucción, deben conservarse:

- `index.html`
- `productos.html`
- Todas las páginas cuyo nombre incluya `masterclass`

## Archivos HTML que deben permanecer

- `index.html`
- `productos.html`
- `masterclass-control-de-peso.html`
- `masterclass-paralisis-facial.html`
- `masterclass-trastornos-genitourinarios.html`
- `masterclass-trastornos-musculoesqueleticos.html`
- `masterclass-tratamiento-lumbalgia.html`

## Archivos HTML que deben eliminarse

- `acupuntura-estetica-presencial.html`
- `acupuntura-presencial.html`
- `auriculoterapia-online.html`
- `auriculoterapia-presencial.html`
- `dietetica-presencial.html`
- `fitoterapia-presencial.html`
- `paralisisfacialpresencial.html`

## Alcance funcional de la siguiente fase

En la siguiente etapa, el proyecto debe reconstruirse alrededor de:

- 2 landings principales
- 1 subpágina individual por cada curso, taller o seminario

Esto significa que no bastará con listar contenidos en una sola página por categoría. También deberá existir una ficha/subpágina independiente para cada oferta formativa real del proyecto.

### 1. Cursos presenciales

Página de alta conversión con:

- Hero institucional
- Formaciones certificadas
- Talleres intensivos
- Sección de docentes
- CTA final a WhatsApp y correo

### 2. Cursos online

Página de alta conversión con:

- Hero orientado a compra inmediata
- Tabs por categoría:
  - Todos
  - Cursos
  - Talleres
  - Seminarios
- Grid completo de cards online
- Tabla visual de precios
- Sección de master class gratuitas en YouTube
- Beneficios del formato online
- CTA final

### 3. Subpáginas individuales por oferta formativa

Debe crearse una subpágina independiente para cada elemento incluido en estas categorías:

- Cursos presenciales
- Formaciones presenciales
- Talleres presenciales
- Cursos online
- Talleres online
- Seminarios online

Cada subpágina individual deberá construirse usando únicamente la información validada del proyecto y deberá incluir, según corresponda:

- Nombre exacto de la formación
- Tipo
- Modalidad
- Duración
- Horario
- Lugar
- Docente o ponente
- Descripción o slogan
- Precio o inversión
- URL o referencia de origen
- CTA principal a WhatsApp

## Arquitectura esperada

La estructura final del proyecto deberá contemplar tres niveles:

### Nivel 1

- `index.html`
- `productos.html`

### Nivel 2

- `cursos-presenciales.html`
- `cursos-online.html`
- páginas `masterclass-*`

### Nivel 3

Subpáginas individuales, una por cada curso, taller o seminario.

Ejemplo conceptual:

- una página individual para una formación presencial
- una página individual para cada taller presencial
- una página individual para cada curso online
- una página individual para cada seminario online

Los nombres definitivos de archivo deberán salir del contenido real validado, no de nombres inventados.

## Reglas de contenido para la siguiente fase

- No trabajar nada con `webhook`
- Usar solo información real y validada del proyecto
- No inventar cursos fuera del contenido validado
- Mantener coherencia visual con la identidad de marca definida en el prompt
- Hacer que `index.html` y la navbar reflejen el nuevo sistema de categorías:
  - Presenciales
  - Online
  - Masterclass
  - Seminarios
  - Talleres
- Hacer que las páginas principales enlacen a las subpáginas individuales de cada oferta formativa

## Riesgos detectados

- `index.html` todavía tiene enlaces a subpáginas antiguas que dejarán de existir tras la limpieza
- Las futuras páginas `cursos-presenciales` y `cursos-online` aún no existen
- El contenido actual del home mezcla cursos, productos y masterclass con enlaces heredados

## Orden recomendado de implementación posterior

1. Limpiar archivos obsoletos
2. Extraer y normalizar todo el contenido útil disponible
3. Construir la nueva arquitectura de navegación
4. Crear `cursos-presenciales.html`
5. Crear `cursos-online.html`
6. Crear una subpágina individual por cada curso, taller o seminario
7. Reemplazar enlaces viejos en `index.html`
8. Conectar navbar, cards y listados con las subpáginas individuales
9. Revisar responsive completo en desktop y móvil

## Estado de esta fase

Esta fase solo deja documentado el alcance y limpia las subpáginas fuera del prompt.

