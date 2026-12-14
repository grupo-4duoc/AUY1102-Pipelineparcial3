# Resultados de la EFT · v1.0.1

[Volver al índice de evidencias](../README.md#evidencias-para-la-evaluación)

## Registro de la ejecución

[Run 49366661090](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090) · intento 1 · push a `main` · 14 de diciembre de 2026 · horas UTC. Este anexo transcribe resultados seleccionados. Los ZIP y logs originales están sujetos a retención.

| Hito | Registro comprobado |
|---|---|
| Aceptación, 19:01:49 | Docker confirmó el digest de la imagen descargada. |
| Aceptación, 19:01:51 | Servicio disponible al segundo intento. `Passed: 5 Failed: 0`. |
| Revisión de production | [La API](https://api.github.com/repos/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/approvals) registró `Chichu124` y `approved`. La integración correspondió a `simlagos`. |
| Producción, 19:09:36 | El segundo runner descargó el mismo digest. |
| Producción, 19:09:38 | Servicio disponible al segundo intento. |
| Producción, 19:09:39 | `Passed: 5 Failed: 0`. Eliminación del contenedor completada. |

**Cómo comprobar la identidad de la imagen.** Abrir [Docker Hub](https://hub.docker.com/v2/repositories/araveloo/auy1102-pipeline/tags/sha-0ddac04) y comparar `digest` con los logs de descarga y con `version.txt` de cada ZIP. El digest identifica el manifiesto publicado. El ID local se contrasta además con el ID transferido desde Scout. No se presupone que esos campos sean intercambiables.

```text
commit=0ddac04a92641a225167657cf36022ed04c94d30
digest=sha256:cfc821baf8d616b940c27b34a1dd6b657539cae227016779f9ed038185841d90
```

| Artefacto | Archivo de prueba | Otros archivos |
|---|---|---|
| [acceptance-49366661090-1](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/artifacts/16797452537) | `acceptance.log` | `version.txt`, `health.txt`, `container.log` |
| [production-49366661090-1](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/artifacts/16798524285) | `post-deploy-verification.log` | `version.txt`, `health.txt`, `container.log` |

Ambos ZIP coincidieron con el SHA-256 declarado por GitHub para cada archivo. El workflow fija 14 días de retención. El hash del ZIP comprueba su integridad como descarga y cumple una función distinta del digest de la imagen.

**Sincronización.** Los commits [main](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/0ddac04a92641a225167657cf36022ed04c94d30) y [develop](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/da7efd3f3aa2ab00e3c749ffc4f5bbe0c4d3591c) tienen el mismo árbol Git `30622b23c885fb147208d1d9f14272d789c1a056`. El [PR #44](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/44) incorporó el contenido del hotfix preservando la historia propia de develop.

## Riesgo residual

Consulta del 14 de diciembre de 2026. El manifiesto y el lockfile locales se compararon con la versión evaluada antes de ejecutar npm. Los datos pueden cambiar al actualizarse los avisos de seguridad.

| Fuente | Críticas | Altas | Moderadas o medias | Bajas | Total |
|---|---:|---:|---:|---:|---:|
| `npm audit --json` | 3 | 43 | 48 | 5 | 99 |
| `npm audit --omit=dev --json` | 0 | 0 | 0 | 0 | 0 |
| [Dependabot, alertas abiertas de desarrollo](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/security/dependabot) | 5 | 41 | 23 | 5 | 74 |

npm informa vulnerabilidades según el árbol auditado. Dependabot contabiliza alertas abiertas. Las cifras no se suman ni permiten inferir por sí solas cuántos CVE únicos existen. Las dependencias de desarrollo intervienen en compilación y pruebas. Hay riesgo para CI incluso cuando la instalación de producción las excluye.

## Guía de defensa

La pauta repite IE 1.2.1 y rotula el último indicador como IL 4.3.2. Se conservan ambas formulaciones. Cada fila señala una demostración desde el repositorio y una pregunta que el equipo debe saber responder.

| Indicador | Demostración | Pregunta para la defensa |
|---|---|---|
| IE 1.1.1 | [Feature](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/33), [release](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/34) y [hotfix](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/38) | ¿Qué actividad repetitiva automatiza cada etapa del ciclo? |
| IE 1.2.1 · aplicaciones | [Bloqueo histórico](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/45571756950) | ¿Por qué ocultar secretos en logs y confirmar su revocación? |
| IE 1.2.1 · CI/CD | [PR](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49363925488) frente a [push](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090) | ¿Qué diferencia validar, publicar y autorizar? |
| IE 1.3.1 | [Script compartido](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/scripts/acceptance-tests.sh) | ¿Qué errores manuales evita repetir el mismo contrato? |
| IE 4.3.1 | [Workflow](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/.github/workflows/ci-docker.yml) | ¿Qué resultados necesita cada job para arrancar? |
| IE 1.1.2 | [Build](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151928091954) y [producción](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151930891295) | ¿Cómo reduce el tiempo de diagnóstico una falla temprana? |
| IE 1.3.2 | [Revisión cruzada](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/pull/38#pullrequestreview-6337524770) | ¿Qué decisión humana conserva el equipo? |
| IE 2.3.1 | [Merge de sincronización](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/commit/da7efd3) | ¿Por qué dos commits diferentes pueden contener los mismos archivos? |
| IE 2.3.2 | [Comparación de versiones](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/compare/v1.0.0...v1.0.1) | ¿Por qué corresponde PATCH y cuándo cambiaría MAJOR? |
| IE 2.3.3 | [GitFlow](BRANCHING_Y_DESPLIEGUE.md) | ¿Por qué iniciar el hotfix en main y devolverlo a develop? |
| IE 3.1.1 | [Jest](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/test/server.test.ts) y [HTTP real](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151930684225) | ¿Cómo difieren unidad, integración, regresión y estrés? El estrés exige aumentar carga y observar límites, errores y recuperación. |
| IE 3.1.2 | [Security](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/blob/v1.0.1/.github/workflows/security.yml) | ¿Qué detectan CodeQL, Dependency Review y Gitleaks? ¿Qué queda fuera? |
| IE 3.2.1 | [Sonar](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151928092027), [Snyk](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151928091291) y [Scout](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151929233799) | ¿Por qué un control aprobado puede coexistir con alertas abiertas? |
| IL 4.3.2 | [Aceptación](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151930684225) y [despliegue](https://github.com/grupo-4duoc/AUY1102-Pipelineparcial3/actions/runs/49366661090/job/151930891295) | ¿Cómo se evita reconstruir la imagen y qué impediría solicitar autorización? |

**Prueba negativa propuesta, pendiente.** En una réplica aislada sin acceso a producción real, introducir una expectativa JSON incorrecta y conservar el log de fallo, el código de salida y el resultado omitido del job dependiente. Comprobar que no se solicite aprobación. Repetir con el contrato correcto como control positivo. El bloqueo histórico de publicación corresponde a otro escenario.
