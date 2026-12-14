# Evaluación Final Transversal · AUY1102

**Duoc UC · Ciclo de Vida del Software I**  
Simón Lagos y Abraham Ravelo · Equipo grupo-4duoc  
Versión evaluada [v1.0.1](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/releases/tag/v1.0.1) · [Código exacto](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/tree/0ddac04a92641a225167657cf36022ed04c94d30) · Corte del 14 de diciembre de 2026

## Evidencias para la evaluación

Para seguir la demostración, abra primero la ejecución definitiva. En los dos jobs de aceptación y producción, expanda el paso 8. Los registros de aprobación de la API requieren acceso a GitHub.

| Pregunta | Evidencia directa | Qué comprobar |
|---|---|---|
| ¿Funcionó el pipeline completo? | [Ejecución 49366661090](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090) · [Workflow](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/.github/workflows/ci-docker.yml) | Nueve jobs exitosos y Dependency Review omitido en el push |
| ¿Qué detectó Gitleaks? | [Ejecución 45571756950](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/45571756950) · [Job exacto](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/45571756950/job/139059851044) | `leaks found: 5` |
| ¿Qué se bloqueó? | [Publicación omitida](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/45571756950/job/139060975739) · [Captura](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/docs/evidencias/01-pipeline-bloqueado.jpg) | Fallaron varios controles en esa ejecución |
| ¿Cómo se corrigió? | [Commit 21cbec8](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/21cbec8) · [PR #15](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/15) | Remediación de código y configuración. Evitar proyectar el diff histórico con datos sensibles |
| ¿Qué ocurrió después? | [Gitleaks limpio](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/45578212808/job/139081339507) · [Publicación posterior exitosa](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/45591148440/job/139126840539) · [Último escaneo de la versión](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151928091851) | El primer escaneo limpio aún tenía otros controles pendientes |
| ¿Quién revisó la funcionalidad? | [PR #33](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/33) · [Aprobación de Chichu124](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/33#pullrequestreview-6334344156) | Servicio, aceptación, CD e integración en develop |
| ¿Cómo se liberó 1.0.0? | [PR #34](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/34) · [Aprobación de simlagos](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/34#pullrequestreview-6335312486) · [PR #37](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/37) · [Release](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/releases/tag/v1.0.0) | Release a main y retorno a develop |
| ¿Qué cambió en 1.0.1? | [PR #38](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/38/files) · [Aprobación de simlagos](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/38#pullrequestreview-6337524770) · [Checks](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49363925488) · [Release](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/releases/tag/v1.0.1) | Aceptación previa independiente |
| ¿Se sincronizaron las ramas? | [PR #44](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/44) · [Merge da7efd3](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/da7efd3) · [CI de develop](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49370681137) | Mismo contenido que main |
| ¿Qué imagen se publicó? | [Scout](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151929233799) · [Publicación](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151930418255) · [Docker Hub](https://hub.docker.com/v2/repositories/araveloo/auy1102-pipeline/tags/sha-0ddac04) | Comparar el digest con ambos archivos `version.txt` |
| ¿Pasaron las pruebas previas? | [Aceptación, paso 8](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151930684225#step:8:1) · [ZIP de aceptación](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/artifacts/16797452537) | 5 aprobadas, 0 fallidas |
| ¿Quién autorizó production? | [Historial de aprobación de la API](https://api.github.com/repos/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/approvals) · [Resumen de Actions](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090) | `Chichu124`, `approved`, `production` |
| ¿Funcionó el despliegue? | [Producción](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151930891295) · [Verificaciones posteriores](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151930891295#step:8:1) · [Limpieza](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151930891295#step:10:1) · [ZIP de producción](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/artifacts/16798524285) | 5 aprobadas, 0 fallidas y contenedor eliminado |

**Consulta sin depender de los ZIP.** Los artefactos tienen retención limitada. [Anexo de resultados y comprobaciones](docs/RESULTADOS_EFT.md) · [Informe original de la Evaluación Parcial 3](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/README.md) · [Galería histórica](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/tree/v1.0.1/docs/evidencias). Los enlaces a la versión original conservan el contexto de las evaluaciones anteriores.

**Índice** · [Objetivo y equipo](#objetivo-y-equipo) · [Aplicación](#aplicación-http) · [GitFlow](#gitflow-y-versionamiento) · [Pipeline](#pipeline-cicd) · [Controles](#calidad-y-seguridad) · [Despliegue](#publicación-y-despliegue) · [Pauta](#matriz-de-la-pauta) · [Límites](#limitaciones-y-mejoras) · [Conclusiones](#conclusiones)

## Objetivo y equipo

Automatizar la entrega de una biblioteca TypeScript expuesta mediante HTTP. El objetivo es detectar errores antes de publicar, probar la imagen que se va a desplegar y dejar evidencia de la decisión humana de producción.

**Resumen ejecutivo.** En `0ddac04`, GitHub Actions ejecutó 59 pruebas unitarias, publicó la imagen tras superar los controles aplicables y validó cinco respuestas HTTP. Abraham autorizó el despliegue tras la integración de Simón. En un segundo runner se descargó la misma imagen y se repitieron las cinco verificaciones con éxito. La producción simulada terminó al eliminar el contenedor.

| Integrante | Contribuciones verificables |
|---|---|
| Simón Lagos · `simlagos` | [Controles DevSecOps](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/208ef0f), [remediación](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/21cbec8), [servidor y pruebas](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/a9d8b10), [automatización inicial de CD](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/d7ec6b9), [validación de PR a develop](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/0cff1e7). Revisó e integró #34 y #38. |
| Abraham Ravelo · `Chichu124` | [Docker y CI inicial](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/6d44519), revisión e integración de #33, [documentación de release](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/e7c5820), [aceptación previa](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/6595ad2), publicación de ambas Releases, autorización de producción en 1.0.1 y sincronizaciones #37 y #44. |

## Aplicación HTTP

[El servidor](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/src/server.ts) usa `node:http`. La función `createAppServer()` permite crear una instancia para pruebas sin abrir un puerto al importar el módulo. El ejecutable `dist/server.js` escucha en `0.0.0.0:3000`. Para comparar, valida dos valores finitos y usa una subclase de `NumberValueObject` de la biblioteca original.

| Solicitud | Contrato |
|---|---|
| `GET /` | 200 y nombre de la aplicación |
| `GET /health` | 200 y estado `ok` |
| `GET /compare?a=10&b=5` | 200, operandos y resultados de mayor, menor e igualdad |
| Parámetro ausente, vacío, inválido o no finito | 400 |
| Ruta desconocida o método no admitido | 404 o 405, respectivamente |

### Reproducción local con Docker

Desde la raíz, con Docker, Bash y Node.js 22 disponibles, ejecutar en una terminal de pruebas con el puerto 3000 libre.

```bash
set -e
docker build --target test -t auy1102:test .
docker run --rm auy1102:test npm run test:unit -- --passWithNoTests=false
docker build --target production -t auy1102:local .
(
  id=$(docker run -d -p 127.0.0.1:3000:3000 auy1102:local)
  trap 'docker rm -f "$id" >/dev/null' EXIT
  curl -fsS --retry 15 --retry-connrefused --retry-delay 1 http://127.0.0.1:3000/health
  BASE_URL=http://127.0.0.1:3000 bash scripts/acceptance-tests.sh
)
```

Esta guía reconstruye la copia local. Para reproducir la versión publicada, usar la referencia por digest indicada más abajo.

## GitFlow y versionamiento

| Rama | Uso y recorrido verificado |
|---|---|
| `feature/eft-despliegue-continuo` | Aislar la funcionalidad desde `develop` y devolverla por #33. |
| `develop` | Integrar trabajo y recibir las sincronizaciones de `main` por #37 y #44. |
| `release/1.0.0` | Estabilizar la versión desde `develop` e integrarla en `main` por #34. |
| `main` | Mantener versiones estables y disparar el flujo de producción. |
| `hotfix/1.0.1` | Corregir desde `main` el orden de aceptación por #38 y propagar la corrección a `develop`. |

SemVer distingue cambios incompatibles (MAJOR), funcionalidad compatible (MINOR) y correcciones compatibles (PATCH). La [v1.0.0](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/b72d865) ejecutaba aceptación después de autorizar producción. La [v1.0.1](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/0ddac04) corrige el orden sin cambiar el contrato HTTP. El número de parche corresponde al tag Git y a la Release. `package.json` conserva `1.0.0`.

Conventional Commits identifica la intención mediante tipo, ámbito opcional y descripción. Ejemplos reales son [`feat`](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/a9d8b10), [`ci`](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/0cff1e7), [`docs`](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/a14269c) y [`fix(cd)`](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/6595ad2). Los merges conservan los commits de cada integrante. La configuración [`.releaserc`](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/.releaserc) apunta a `stable`. Las Releases verificadas fueron publicadas por `Chichu124` y no se atribuyen a Semantic Release.

### Revisión y protección

El [ruleset proteger-main](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/settings/rules/28054657) activo exige PR, una aprobación y los siete controles indicados abajo. Bloquea eliminación y actualización forzada. En #33 y #38 los integrantes intercambiaron los papeles de autor y revisor. En #37 y #44 la API no mostró revisiones aprobatorias. `develop` figura sin protección, aunque recibe validaciones de CI. [Detalle del flujo](docs/BRANCHING_Y_DESPLIEGUE.md).

## Pipeline CI/CD

[Workflow principal](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/.github/workflows/ci-docker.yml) · [Seguridad reutilizable](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/.github/workflows/security.yml) · [Dockerfile](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/Dockerfile)

El Dockerfile utiliza Node 22 Alpine. `builder` instala con `npm ci --ignore-scripts` y compila TypeScript. `test` hereda la compilación y ejecuta Jest. `production` instala con `--omit=dev --ignore-scripts`, copia `dist`, usa el usuario `node` y arranca `node dist/server.js`.

```mermaid
flowchart TD
  E["PR o push a develop o main / ejecución manual"] --> T["Imagen test y Jest"]
  E --> Q["SonarCloud"]
  E --> S["Snyk"]
  E --> H["CodeQL y Gitleaks. Dependency Review solo en PR"]
  T --> D["Imagen production y Docker Scout"]
  D --> C{"¿Aprobaron los controles aplicables?"}
  Q --> C
  S --> C
  H --> C
  C -->|Fallo| X["Sin publicación ni despliegue"]
  C -->|PR aprobado| Y["Fin de la validación del PR"]
  C -->|Push o manual en main o develop con éxito| P["Publicar imagen verificada y obtener digest"]
  P -->|Solo push a main| A["Descargar por digest y probar en contenedor temporal"]
  A -->|Fallo| F["Guardar evidencia y bloquear producción"]
  A -->|Cinco pruebas aprobadas| M{"Revisión manual de production"}
  M -->|Autorizada| Z["Desplegar el mismo digest en otro runner"]
  Z --> V["Repetir pruebas, guardar logs y limpiar"]
```

La CI ofrece resultados al equipo en cada integración. Los PR no publican ni despliegan. Los pushes a `develop` y las ejecuciones manuales elegibles terminan tras publicar. Solo un push a `main` puede avanzar desde publicación hacia aceptación y producción. La espera humana separa la entrega de la autorización efectiva.

## Calidad y seguridad

| Control obligatorio en PR a main | Qué evalúa y cuándo bloquea | Evidencia |
|---|---|---|
| Build y pruebas unitarias | Jest dentro del contenedor. `--passWithNoTests=false` exige pruebas reales. | [59 pruebas en 13 suites](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151928091954#step:6:1) |
| SonarCloud | Análisis estático de `src` y resultados LCOV de Jest. Espera el Quality Gate hasta 300 s. Se usó el servicio cloud de Sonar, sin instancia local de SonarQube. | [Quality Gate aprobado](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151928092027) |
| Snyk | `snyk test` analiza dependencias y `snyk code test` analiza código. Ambos usan umbral alto. El segundo puede ejecutarse tras fallar el primero sin anular el fallo. | [Resultados](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151928091291) |
| CodeQL | Analiza JavaScript y TypeScript. El workflow inspecciona el SARIF y bloquea hallazgos con `security-severity` de 7 o más. | [Análisis](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151928092093) |
| Gitleaks | Examina los archivos del checkout con `dir`, oculta valores y sale con código 1 ante detecciones. El alcance excluye una revisión completa de commits históricos. | [Escaneo limpio](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151928091851) |
| Dependency Review | Evalúa cambios de dependencias en PR con umbral alto. En el push definitivo se omitió. | [PR #38 aprobado](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49363925488/job/151918276677) · [Omisión en main](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151928095068) |
| Docker Scout | Revisa la imagen de producción y bloquea CVE altas o críticas con corrección disponible. Quedan fuera del bloqueo las que aún carecen de parche. | [Escaneo de imagen](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151929233799) |

**Cobertura global de Jest.** El informe de la ejecución definitiva muestra 95,87 % de sentencias, 86,66 % de ramas, 100 % de funciones y 95,78 % de líneas. Son métricas de ejecución de código. El resultado del Quality Gate se comprueba independientemente en el log de SonarCloud.

**Dependabot.** La [configuración](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/.github/dependabot.yml) programa revisiones diarias de npm y semanales de Docker y GitHub Actions, dirigidas a `develop`. Las [alertas de seguridad](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/security/dependabot) y las propuestas de actualización requieren evaluación y seguimiento.

**Caso histórico de seguridad.** En `bf94adc` Gitleaks informó cinco hallazgos y varios controles fallaron. La publicación quedó omitida. El equipo retiró datos incrustados y trasladó la lectura de credenciales a variables de entorno. Tras integrar la remediación en `7876b32`, Gitleaks informó `no leaks found`. [La publicación aún se omitió](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/45578212808/job/139082456970). La secuencia demuestra que corregir un solo control no basta. No hay evidencia de revocación de las credenciales históricas.

## Publicación y despliegue

El job de Scout guarda la imagen analizada. `publish` restaura ese archivo, comprueba el ID y publica sin reconstruir. El tag `sha-0ddac04` facilita la búsqueda. Los dos jobs siguientes usan esta referencia exacta:

```text
araveloo/auy1102-pipeline@sha256:cfc821baf8d616b940c27b34a1dd6b657539cae227016779f9ed038185841d90
```

1. **Aceptación previa.** `acceptance-tests` depende de `publish`. Descarga por digest, compara el ID con el de la imagen analizada, levanta un contenedor temporal sobre loopback y espera `GET /health`. El [script compartido](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/scripts/acceptance-tests.sh) valida estado, tipo de contenido y JSON exacto. `pipefail` conserva el error al guardar la salida con `tee`.
2. **Autorización.** `deploy-production` exige éxito de `publish` y `acceptance-tests`. GitHub solicita revisión del environment `production`, limitado a `main`. Simón integró #38 y Abraham autorizó esta ejecución. Los revisores configurados eran `Chichu124`, `simlagos` y `sinnada`.
3. **Producción simulada.** Otro runner descarga el mismo digest y valida el ID. Inicia un contenedor nuevo, espera disponibilidad y repite las cinco verificaciones. Los pasos de logs, limpieza y carga de evidencias usan `always()`. Los dos contenedores se eliminaron al terminar.

| Caso HTTP | Estado esperado | Antes | Después |
|---|---:|---|---|
| `GET /health` | 200 | Aprobado | Aprobado |
| `GET /` | 200 | Aprobado | Aprobado |
| `GET /compare?a=10&b=5` | 200 | Aprobado | Aprobado |
| `GET /compare?a=abc&b=5` | 400 | Aprobado | Aprobado |
| `GET /missing` | 404 | Aprobado | Aprobado |

## Matriz de la pauta

Fuente consultada en *EFT225_AUY1102_Estudiante.pdf*, instrucciones de las páginas 3 a 5 e indicadores de las páginas 6 a 9. El encargo pondera 35 % y la presentación 65 % dentro de la evaluación. La matriz orienta la demostración y no asigna calificación.

| Instrucción | Evidencia | Alcance |
|---|---|---|
| Parte 1. Configurar cinco tipos de rama, explicar su propósito y demostrar feature y hotfix mediante PR | [GitFlow](#gitflow-y-versionamiento), #33, #34, #37, #38, #44 | Recorrido comprobado. Protección desigual entre ramas. |
| Parte 2. Dockerfile, construcción, pruebas internas y publicación condicionada. Push a develop y PR a main | [CI de develop](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49370681137), [PR a main](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49363925488), [publicación](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151930418255) | Eventos verificados. El PR solo valida. |
| Parte 3. Análisis estático, dependencias, secretos y bloqueo por calidad o seguridad | [Controles](#calidad-y-seguridad) y [fallo histórico](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/45571756950) | SonarCloud y herramientas de seguridad verificadas. La evidencia de uso no acredita por sí sola una licencia de GHAS ni todos sus servicios nativos. |
| Parte 4. Producción simulada, aceptación previa y revisión | [Aceptación](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151930684225), [autorización](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090), [producción](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151930891295) | Secuencia exitosa demostrada. Fallo de aceptación evaluado por código. |
| Entrega del repositorio semestral y decisiones detalladas en commits | [Historial](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commits/v1.0.1/) y [documentación anterior](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/README.md) | Hay trazabilidad. No se acredita detalle exhaustivo en cada mensaje histórico. |
| Presentación desde Git y demostración de pipelines sin PowerPoint ni Word | [Recorrido por indicador](docs/RESULTADOS_EFT.md#guía-de-defensa) | Pendiente de demostración y respuestas personales. |

## Limitaciones y mejoras

- **Dependencias.** `npm audit` registró 99 vulnerabilidades con desarrollo y 0 con `--omit=dev`. Dependabot registró 74 alertas abiertas de desarrollo. [Desglose y alcance](docs/RESULTADOS_EFT.md#riesgo-residual). Priorizar las críticas y altas y repetir CI después de cada actualización.
- **Gobernanza.** `develop` carece de protección. En `production`, `prevent_self_review=false` y `can_admins_bypass=true`. La separación se observó en esta ejecución. Para exigirla de forma sistemática, proteger `develop`, impedir autoaprobación y restringir el bypass.
- **Secretos.** Verificar rotación o revocación con los responsables y revisar el historial completo con resultados redactados. Eliminar un dato del código actual no revoca su acceso.
- **Pruebas.** No se identificó una prueba específica de estrés ni una ejecución con aceptación fallida. Validar el caso negativo en un entorno aislado y conservar el job de producción omitido. La repetición HTTP cubre regresión de cinco contratos concretos.
- **Operación.** El runner es efímero. No se demostró disponibilidad sostenida, escalabilidad ni un servidor permanente. Alinear la estrategia de Semantic Release con las ramas reales antes de automatizar versiones.

## Conclusiones

El hotfix adelantó la detección de errores HTTP a la etapa anterior a la aprobación. El digest permite verificar que ambas etapas usaron la misma imagen. El caso histórico de Gitleaks demuestra cómo una integración puede impedir la publicación y por qué hay que interpretar cada control según su alcance.

**Declaración de uso de IA.** Se utilizó asistencia de IA para preparar código y pruebas, consultar evidencias, ejecutar operaciones autorizadas en GitHub y redactar documentación. Las cuentas citadas identifican las operaciones registradas. Cada integrante debe explicar sus decisiones y validar esta declaración según las instrucciones docentes antes de entregar.
