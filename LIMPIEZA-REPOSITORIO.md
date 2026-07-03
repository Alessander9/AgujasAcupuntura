# Limpieza del Repositorio AguasAcupunturaPeru

## Objetivo

Este documento define criterios simples para mantener el repositorio limpio, consistente y fácil de mantener.

## Qué se ignora

Se excluye del control de versiones todo lo que sea:

- ruido del sistema operativo
- archivos temporales
- cachés de herramientas
- configuraciones locales del editor
- builds o artefactos generados
- respaldos y duplicados accidentales

## Qué se conserva

Se debe mantener en el repositorio todo lo que sea parte del sitio real:

- archivos `.html` finales
- documentación global
- scripts de mantenimiento
- recursos necesarios para publicación

## Regla práctica de limpieza

Antes de añadir un archivo nuevo, revisar si cumple una de estas condiciones:

1. ¿Es un archivo final que verá el usuario?
2. ¿Es documentación útil para el proyecto?
3. ¿Es un script necesario para mantenimiento o automatización?

Si la respuesta es no, probablemente debe ir al `.gitignore` o no versionarse.

## Casos típicos

- `prueba.html` es un duplicado funcional y conviene tratarlo como archivo de trabajo temporal.
- `Formaciones` es un archivo sin extensión y sin utilidad aparente.
- Los archivos de respaldo como `.bak`, `.old` o `.orig` no deberían quedar en el repo.
- Los exportables puntuales como `.xlsx` o `.csv` deben versionarse solo si tienen valor documental real.

## Revisión recomendada

Para mantener ordenado el proyecto conviene revisar:

- duplicados de páginas
- slugs inconsistentes
- enlaces rotos
- archivos de prueba
- documentos obsoletos

## Convención sugerida

- usar nombres descriptivos y consistentes
- evitar páginas duplicadas sin motivo
- documentar cambios estructurales en `contexto.md`
- actualizar `README.md` cuando cambie la arquitectura general

## Estado

Este documento acompaña la limpieza del repositorio y sirve como guía rápida para evitar acumulación de ruido técnico.

