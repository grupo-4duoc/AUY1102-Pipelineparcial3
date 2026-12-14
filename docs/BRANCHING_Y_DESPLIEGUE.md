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

## 3. Parte 4: Despliegue Seguro y Continuo en Producción Simulada

1. **Servicio HTTP (`src/server.ts`):** Expone `GET /`, `GET /health` y `GET /compare?a=X&b=Y` reutilizando `NumberValueObject`, validado con pruebas unitarias (`test/server.test.ts`).
2. **Trazabilidad por digest inmutable:** `docker-scout` exporta `production.tar`; `publish` verifica el `image_id` sin reconstruir la imagen y publica el `sha256` digest exacto en Docker Hub; `deploy-production` descarga únicamente esa imagen inmutable (`$REPOSITORY@$DIGEST`) y vuelve a verificar su `image_id`.
3. **Pruebas de aceptación (`scripts/acceptance-tests.sh`):** Tras levantar el contenedor productivo en `http://127.0.0.1:3000` y validar `/health`, se ejecutan 5 casos HTTP de aceptación (`/health`, `/`, `/compare?a=10&b=5`, error `400` y error `404`), guardando evidencias en el artifact `production-<run_id>-<attempt>`.
4. **Políticas de aprobación en GitHub:**
   - **Environment `production`:** configurado con *Required reviewers* (revisión y aprobación manual obligatoria antes de ejecutar `deploy-production`) y restringido únicamente a la rama `main`.
   - **Ruleset `proteger-main`:** exige Pull Request con revisión aprobada y los 7 status checks obligatorios en verde antes del merge.
