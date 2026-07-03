# Checklist de Optimizacion de Rendimiento AguasAcupunturaPeru

## Objetivo

Aplicar mejoras de rendimiento en todo el sitio sin cambiar el diseno, sin alterar la estructura visual, sin romper funcionalidades existentes y sin ocultar, recortar ni perder contenido visible.

Restriccion operativa: Wix solo permite HTML embebido, por lo tanto cada pagina debe conservar CSS y JS incrustados dentro del mismo archivo HTML.

## Prompt Maestro

```text
Optimiza el rendimiento de este sitio web completo con estas reglas estrictas:

1. No cambies el diseno visual ni la estructura percibida de las paginas.
2. No cambies textos, rutas, navegacion, formularios, WhatsApp, menus, carruseles ni animaciones de forma que el usuario perciba una diferencia funcional.
3. Todo el contenido debe seguir viendose completo en desktop y mobile.
4. No elimines secciones ni simplifiques layout.
5. Mantén todo el codigo dentro del mismo archivo HTML:
   - CSS incrustado en `<style>`
   - JS incrustado en `<script>`
   - no mover CSS ni JS a archivos externos del proyecto
   - si se compila algo para produccion, el resultado final debe quedar nuevamente incrustado en el HTML
6. Prioriza solo optimizaciones invisibles o practicamente invisibles:
   - carga de recursos
   - prioridades de imagen
   - preconnect y hints de red
   - decoding y loading de imagenes
   - reduccion de bloqueos innecesarios
7. Si una optimizacion tiene riesgo visual o funcional, no la apliques todavia y dejala documentada como pendiente.
8. Revisa dos veces antes de entregar:
   - primera revision: integridad visual/estructural
   - segunda revision: funcionamiento, enlaces, scripts y presencia completa del contenido
9. Entrega solo cambios seguros y explica claramente que se ejecuto y que se dejo pendiente por riesgo.
```

## Checklist de Seguridad

- [ ] No modificar colores, tipografias, espaciados, jerarquia visual ni layout.
- [ ] No cambiar clases de Tailwind con impacto visual.
- [ ] No eliminar efectos si eso cambia la estetica percibida.
- [ ] No tocar logica de menus, dropdowns, sliders, CTA ni enlaces.
- [ ] No romper carga de GSAP ni animaciones existentes.
- [ ] No hacer lazy load en contenido above-the-fold critico si empeora el LCP.
- [ ] No convertir recursos a otra ruta si no hay garantia total de compatibilidad.
- [ ] No introducir build tooling nuevo si el repo no lo soporta todavia.
- [ ] Mantener CSS y JS dentro del mismo HTML por compatibilidad con Wix embebido.
- [ ] No externalizar estilos ni scripts del sitio a archivos separados.

## Checklist de Optimizaciones Seguras

### Recursos externos

- [x] Agregar `preconnect` a dominios criticos de CDN usados en primer render.
- [ ] Agregar `dns-prefetch` a dominios externos frecuentes si aporta sin riesgo.
- [x] Mantener Inter y Material Symbols sin cambios visuales, mejorando su estrategia de carga.
- [x] Incrustar en cada HTML el CSS de fuentes externas para evitar hojas de estilo bloqueantes.

### Imagenes

- [x] Marcar como prioritarias solo las imagenes principales above-the-fold.
- [ ] Mantener `loading="lazy"` en tarjetas, galerias, embeds y contenido fuera de viewport.
- [x] Agregar `decoding="async"` a imagenes donde no cambie el render.
- [ ] No cambiar dimensiones visibles ni clases de contenedor.

### Scripts

- [x] No cambiar el orden de ejecucion si puede romper menus o reveal animations.
- [x] Incrustar GSAP dentro del mismo HTML sin alterar el comportamiento existente.
- [ ] Documentar como pendiente cualquier optimizacion de JS que requiera refactor.

### CSS y HTML

- [ ] Evitar cambios en clases visuales.
- [ ] Permitir solo cambios de performance invisibles en `head` y atributos de carga.
- [ ] No tocar semantica visible si no es necesario.
- [x] Si se optimiza CSS o JS, el resultado final debe seguir incrustado en el mismo HTML.

## Pendientes de Alto Impacto pero Mayor Riesgo

Estas mejoras son recomendables, pero requieren una fase separada de validacion:

- [x] Reemplazar `@tailwindcss/browser` por CSS compilado para produccion.
- [x] Si se reemplaza `@tailwindcss/browser`, incrustar el CSS compilado dentro del mismo HTML final.
- [ ] Auditar pesos reales de imagenes y generar versiones optimizadas con control de calidad visual.
- [ ] Revisar carga diferida de GSAP con una secuencia segura para no alterar animaciones.

## Criterio de Entrega

Solo se considera terminado si:

- [ ] El sitio mantiene el mismo aspecto.
- [ ] El sitio mantiene el mismo funcionamiento.
- [ ] Todo el contenido sigue siendo visible.
- [ ] La optimizacion fue revisada dos veces.

## Ejecutado Hasta Ahora

- [x] Tailwind del navegador eliminado y reemplazado por CSS compilado embebido en los 29 HTML.
- [x] GSAP embebido dentro del HTML donde se utilizaba, sin cambiar su orden de uso.
- [x] Hojas de estilo externas de Inter y Material Symbols sustituidas por bloques `<style>` embebidos.
- [x] Font Awesome de `index.html` sustituido por CSS embebido con rutas absolutas de fuentes para no romper iconos.
- [x] `preconnect` limpiado para conservar solo dominios que siguen siendo utiles tras el inline.
- [x] Imagenes principales criticas marcadas con `fetchpriority=\"high\"` donde corresponde.
- [x] Revisión tecnica 1: integridad estructural y ausencia de CSS/JS externos del sitio.
- [x] Revisión tecnica 2: presencia de contenido, bloques embebidos y atributos de carga esperados.
