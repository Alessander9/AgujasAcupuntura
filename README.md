# AguasAcupunturaPeru

<p align="center">
  <strong>Sitio web oficial de cursos, masterclasses, productos terapéuticos y contenido educativo en salud integral.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML-Static%20Site-orange?style=for-the-badge" alt="HTML Static Site" />
  <img src="https://img.shields.io/badge/Wix-Embedded%20Ready-blue?style=for-the-badge" alt="Wix Embedded Ready" />
  <img src="https://img.shields.io/badge/Responsive-Desktop%20%26%20Mobile-success?style=for-the-badge" alt="Responsive" />
  <img src="https://img.shields.io/badge/Status-Active%20Project-brightgreen?style=for-the-badge" alt="Active Project" />
</p>

---

## ✨ Visión general

`AguasAcupunturaPeru` es un proyecto web estatico enfocado en la difusion y venta de:

- cursos presenciales
- cursos online
- talleres
- seminarios
- masterclasses
- productos terapeuticos
- paginas institucionales y de apoyo

El sitio esta preparado para funcionar dentro de Wix mediante HTML embebido, por lo que cada pagina conserva sus estilos y scripts dentro del mismo archivo.

---

## 🧭 Mapa del proyecto

```mermaid
flowchart TD
  A[Inicio: index.html] --> B[Catalogo de Productos]
  A --> C[Cursos Presenciales]
  A --> D[Cursos Online]
  A --> E[Masterclasses]
  A --> F[Tutoriales]
  A --> G[Sobre Nosotros]

  B --> B1[productos.html]
  C --> C1[Landing presenciales]
  C --> C2[Subpaginas individuales]
  D --> D1[Landing online]
  D --> D2[Subpaginas individuales]
  E --> E1[masterclass-*.html]
  F --> F1[TutorialesInsteip.html]
  G --> G1[sobreNosotros.html]
```

---

## 🗂 Estructura actual

### Paginas principales

| Archivo | Proposito |
|---|---|
| `index.html` | Home principal del sitio |
| `productos.html` | Catalogo de productos terapeuticos |
| `cursos-presenciales.html` | Landing de cursos y formaciones presenciales |
| `cursos-online.html` | Landing de oferta online |
| `sobreNosotros.html` | Pagina institucional |
| `TutorialesInsteip.html` | Contenido/tutoriales online |
| `impulsaMarca.html` | Pagina de marca / promocion |
| `prueba.html` | Copia de trabajo / duplicado de productos |

### Masterclasses

| Archivo | Tema |
|---|---|
| `masterclass-control-de-peso.html` | Control de peso |
| `masterclass-paralisis-facial.html` | Paralisis facial |
| `masterclass-trastornos-genitourinarios.html` | Trastornos genitourinarios |
| `masterclass-trastornos-musculoesqueleticos.html` | Trastornos musculoesqueleticos |
| `masterclass-tratamiento-lumbalgia.html` | Tratamiento de lumbalgia |

### Formaciones presenciales

| Archivo | Formacion |
|---|---|
| `curso-formacion-anual-de-acupuntura.html` | Formacion anual de acupuntura |
| `curso-formacion-de-auriculoterapia.html` | Formacion de auriculoterapia |
| `curso-formacion-de-masaje-terapeutico-y-digitopresion-mecanica.html` | Formacion de masaje terapeutico y digitopresion mecanica |

### Talleres presenciales

| Archivo | Taller |
|---|---|
| `curso-taller-acupuntura-en-paralisis-facial.html` | Acupuntura en paralisis facial |
| `curso-taller-acupuntura-estetica.html` | Acupuntura estetica |
| `curso-taller-moxibustion-y-ventosas.html` | Moxibustion y ventosas |
| `curso-taller-reflexologia-podal.html` | Reflexologia podal |
| `curso-taller-streching-terapeutico.html` | Stretching terapeutico |

### Cursos online

| Archivo | Curso |
|---|---|
| `curso-online-auriculoterapia.html` | Auriculoterapia |
| `curso-online-formacion-de-acupuntura.html` | Formacion de acupuntura |
| `curso-online-masaje-terapeutico-y-digitopresion.html` | Masaje terapeutico y digitopresion |
| `curso-online-reflexologia.html` | Reflexologia |

### Talleres online

| Archivo | Taller |
|---|---|
| `curso-online-taller-acupuntura-estetica.html` | Acupuntura estetica |
| `curso-online-taller-de-streching-terapeutico.html` | Stretching terapeutico |
| `curso-online-taller-paralisis-facial-acupuntura-y-fisioterapia.html` | Paralisis facial con acupuntura y fisioterapia |
| `curso-online-taller-paralisis-facial-terapia-manual.html` | Paralisis facial con terapia manual |

### Seminarios online

| Archivo | Seminario |
|---|---|
| `curso-online-seminario-auriculoterapia-y-acupuntura-control-de-peso.html` | Auriculoterapia y acupuntura en control de peso |
| `curso-online-seminario-de-acupuntura-tung.html` | Acupuntura Tung |
| `curso-online-seminario-de-reflexologia.html` | Reflexologia |

---

## 🎯 Objetivos del proyecto

### Corto plazo

- mantener el sitio funcional
- documentar bien el estado real del proyecto
- unificar la navegacion
- limpiar referencias antiguas
- conservar solo contenido util y validado

### Mediano plazo

- consolidar `cursos-presenciales.html`
- consolidar `cursos-online.html`
- crear una ficha individual por cada oferta formativa
- conectar todo con una navegacion limpia y escalable

### Largo plazo

- convertir el sitio en una experiencia clara de captacion y conversion
- reducir duplicados
- normalizar slugs y URLs
- facilitar mantenimiento continuo

---

## 🧩 Arquitectura esperada

```mermaid
graph LR
  A[Home] --> B[Productos]
  A --> C[Presenciales]
  A --> D[Online]
  A --> E[Masterclasses]
  A --> F[Tutoriales]

  C --> C1[Ficha individual]
  C --> C2[Ficha individual]
  C --> C3[Ficha individual]

  D --> D1[Ficha individual]
  D --> D2[Ficha individual]
  D --> D3[Ficha individual]

  E --> E1[Landing de masterclass]
```

La idea es pasar de paginas tipo listado a un sistema de:

1. landing principal
2. categoria
3. ficha individual

---

## 🎨 Identidad visual

El sitio utiliza una linea visual moderna con:

- tipografia `Inter`
- iconografia `Material Symbols Outlined`
- algunos componentes con `Font Awesome`
- fondos claros, azul institucional y acentos suaves
- tarjetas redondeadas
- botones con hover y transiciones
- enfoque responsive pensado para desktop y mobile

La estetica apunta a transmitir:

- confianza
- profesionalismo
- cercania
- salud integral
- formacion de calidad

---

## 🛠 Tecnologias y recursos

### Frontend

- HTML5
- CSS incrustado
- Tailwind compilado embebido en varias paginas
- JavaScript incrustado

### Fuentes e iconos

- `Inter`
- `Material Symbols Outlined`
- `Font Awesome`

### Integracion

- compatibilidad con Wix
- enlaces a WhatsApp
- embeds de mapas y contenidos externos

---

## 📌 Documentacion interna

Estos archivos sirven como guia de decisiones del proyecto:

- `contexto.md`
- `PLAN-CURSOS-INSTEIP.md`
- `CHECKLIST-OPTIMIZACION-RENDIMIENTO-INSTEIP.md`

Tambien hay scripts utilitarios para tareas repetitivas:

- `scripts/update-navbar.ps1`
- `scripts/update-navbar-simple.ps1`
- `scripts/update-navbar-regex.ps1`
- `scripts/render-static-courses.js`
- `scripts/export-productos-xlsx.ps1`
- `scripts/create-tutorials.js`

---

## 🔎 Hallazgos relevantes

- `index.html` es el nucleo del sitio
- `productos.html` y `prueba.html` comparten contenido muy similar
- `sobreNosotros.html` usa una version mas antigua del stack visual
- `TutorialesInsteip.html` parece una pagina reutilizada con contenido de cursos online
- existen muchos enlaces absolutos al dominio productivo
- el proyecto ya tiene una base de navegacion bastante completa, pero con slugs antiguos en algunos lugares

---

## 🚦 Estado del trabajo

```mermaid
stateDiagram-v2
  [*] --> Documentacion
  Documentacion --> Inventario
  Inventario --> Limpieza
  Limpieza --> EstructuraNueva
  EstructuraNueva --> FichasIndividuales
  FichasIndividuales --> NavegacionFinal
  NavegacionFinal --> [*]
```

Estado actual:

- documentacion inicial completada
- inventario de paginas identificado
- arquitectura objetivo definida
- pendientes: ordenamiento final y normalizacion de enlaces

---

## ✅ Buenas practicas del proyecto

- mantener todo el contenido visible
- evitar cambios visuales innecesarios
- conservar CSS y JS dentro del HTML cuando el flujo lo requiera
- no inventar formaciones nuevas
- usar solo informacion validada
- revisar responsive antes de cerrar cambios

---

## ⚠ Riesgos a vigilar

- enlaces rotos entre paginas antiguas y nuevas
- duplicidad de contenido
- slugs demasiado largos o inconsistentes
- mezcla de paginas institucionales con landings comerciales
- dependencia de URLs absolutas que pueden cambiar

---

## 📷 Idea de navegacion visual

```text
Home
├── Presenciales
│   ├── Formaciones
│   └── Talleres
├── Online
│   ├── Cursos
│   ├── Talleres
│   └── Seminarios
├── Masterclass
├── Productos
└── Tutoriales
```

---

## 📝 Notas para mantenimiento

Si se trabaja este repositorio, conviene seguir este orden:

1. revisar la navegacion principal
2. validar slugs reales
3. depurar duplicados
4. consolidar landings nuevas
5. crear fichas individuales por oferta
6. revisar mobile y desktop
7. documentar cualquier cambio importante en `contexto.md`

---

## 💬 Conclusión

`AguasAcupunturaPeru` ya tiene una base amplia, funcional y con mucho contenido real. Lo que sigue es ordenar esa base para que el sitio se vea mas claro, mas facil de navegar y mas eficiente de mantener.

---

<p align="center">
  <strong>AguasAcupunturaPeru</strong><br>
  Documentacion global del proyecto
</p>

