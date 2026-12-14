# Estrategia de Branching (GitFlow), Semantic Versioning y Despliegue Seguro

Documento de consolidación de la **Parte 1** (estrategia de ramificación y versionamiento) y **Parte 4** (pruebas de aceptación, despliegue continuo en producción simulada y políticas de aprobación) para la **Evaluación Final Transversal — AUY1102 (Ciclo de vida del Software I)**.

## 1. Estrategia de Ramificación: GitFlow

El equipo `grupo-4duoc` implementa el modelo **GitFlow** con cinco tipos de ramas diferenciadas:

| Rama | Origen | Destino (PR) | Propósito y reglas de uso |
| :--- | :--- | :--- | :--- |
| `main` | Inicial | — | Código estable y productivo. Protegida por el Ruleset `proteger-main` (prohíbe push directo, force push y borrado; exige PR con aprobación y los 7 status checks en verde). Cada versión productiva se etiqueta con SemVer (`v1.0.0`, `v1.0.1`). |
| `develop` | `main` | `release/*` | Rama de integración continua del equipo. Cada push a develop ejecuta los controles de integración continua aplicables y publica la imagen verificada en Docker Hub si estos aprueban. Los Pull Requests hacia develop y main incorporan adicionalmente Dependency Review, completando los siete controles. |
| `feature/*` | `develop` | `develop` | Desarrollo aislado de nuevas funcionalidades (ej. `feature/docker-ci-abraham`, `feature/seguridad-simon`, `feature/eft-despliegue-continuo`). Se integra mediante Pull Request con revisión de pares. |
| `release/*` | `develop` | `main` y `develop` | Estabilización y documentación previa a producción (ej. `release/1.0.0`). Al integrarse en `main` dispara el despliegue a `production` y se marca con tag `v1.0.0`. |
| `hotfix/*` | `main` | `main` y `develop` | Corrección urgente sobre producción sin arrastrar cambios incompletos de `develop` (ej. `hotfix/1.0.1`). Se integra vía PR a `main` (tag `v1.0.1`) y se sincroniza mediante back-merge a `develop`. |

## 2. Semantic Versioning (SemVer) y Conventional Commits

Se aplica **Semantic Versioning 2.0.0** (`MAJOR.MINOR.PATCH`) junto a **Conventional Commits** (`commitlint.config.js` y `.releaserc`):

- `MAJOR` (`X.0.0`): cambios incompatibles (`BREAKING CHANGE`).
- `MINOR` (`0.Y.0`): nuevas funcionalidades compatibles hacia atrás (`feat:`).
- `PATCH` (`0.0.Z`): correcciones de errores o hotfixes compatibles (`fix:` / `hotfix/*`).

## 3. Despliegue seguro en producción simulada

La versión [v1.0.0](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/releases/tag/v1.0.0) ejecutaba las pruebas HTTP después de la autorización. El [hotfix #38](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/38) añadió una validación independiente antes de solicitarla. La versión [v1.0.1](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/releases/tag/v1.0.1) conserva además las comprobaciones posteriores.

1. `publish` recibe la imagen aprobada por Scout y comunica el digest de Docker Hub y el ID de la imagen.
2. En un push a `main`, `acceptance-tests` descarga por digest, verifica el ID, espera disponibilidad y ejecuta los cinco casos sobre un contenedor temporal.
3. `deploy-production` requiere éxito de ambos jobs. Una prueba fallida impide solicitar autorización. Esta propiedad se verificó en el código. La ejecución documentada fue exitosa.
4. `production` admite solo `main` y requiere un revisor. En la [ejecución definitiva](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090) autorizó Abraham Ravelo tras la integración de Simón Lagos. La configuración permite autoaprobación y bypass administrativo.
5. Un nuevo runner inicia la misma imagen, repite las pruebas y elimina el contenedor. Ambos jobs conservan registros por separado.

[Índice de evidencias](../README.md#evidencias-para-la-evaluación) · [Resultados técnicos](RESULTADOS_EFT.md) · [Guía original en el tag](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/docs/BRANCHING_Y_DESPLIEGUE.md)
