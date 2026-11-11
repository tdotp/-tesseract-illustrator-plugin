# Ebony dev.6: cierre

**Fecha:** 2026-11-11 · **Decisión del usuario:** **dev.6 CERRADA Y APROBADA CON RESERVAS DOCUMENTADAS.**
**Base:** los 11 criterios obligatorios aprobaron en Illustrator real (`EBONY_DEV6_VALIDACION_CEP.md`), y el RC `b36f3d89…` quedó restaurado y confirmado en memoria.

## 1. Lo que se conserva

| Elemento | Valor |
|---|---|
| Versión | `3.0.1-dev.6`: código `8328546`, pruebas `78cdb4b` y documentación `b05b884` |
| Bundle validado | `main.js` `d8bcceb9e781d6d25f2b42b4b3ba510c58de7b0bd18c3ee46ee50d701b18cc1a`, huella `tests/golden/producto-3.0.1-dev.6.SHA256SUMS` (congelada) |
| GLB de control en CEP | `cd799b59ef81eccd9b344b795f2f14ad9b0041cbb3ff7a54bbbd3202cf019b1f`, para el control y para R4, tras Blanco → Kraft → Blanco |
| Validación CEP real | Informe `docs/ui/EBONY_DEV6_VALIDACION_CEP.md` (`4d7ebe9`); evidencia anonimizada en `docs/ui/evidencia/dev6-cep/` (`7da9ab4`) |
| Procedimiento y herramientas | `EBONY_DEV6_PROCEDIMIENTO_CEP.md`, revisión 2 (`b3fce4f`); conductor `tools/a4/ebony-cep.mjs` (`0ed9dbf`) |
| Instalación | RC `3.0.0-rc.1` en el slot experimental; dev.6 no instalada. El plugin original y `TesserArt_Validator` no cambiaron |

**Reglas de congelación:**
- No se modifican el código de dev.6, su huella, su evidencia ni sus informes.
- Cualquier cambio posterior lleva una versión nueva (`3.0.1-dev.7` o posterior) con su propia huella.

## 2. Reservas de cobertura abiertas

No son defectos corregidos ni bloqueos actuales: son límites de la evidencia CEP real, cubiertos solo en banco.

| # | Reserva | Evidencia actual | Cómo cerrarla |
|---|---|---|---|
| R-a | Estabilidad de recursos GPU (geometrías, texturas, memoria) no medible en CEP: no hay acceso a `renderer.info` | Banco: `tests/producto/ebony-estado.test.mjs`. CEP real: un oyente por control y 0 errores | Una sonda de recursos accesible en CEP, si se autoriza |
| R-b | GLB a 1,50 mm y tras restaurar el espesor, no exportado en CEP | Banco: GLB igual a una construcción desde cero y vuelta al GLB inicial. CEP real: pose y caja (2 px y 0 px) | Exportar en una validación CEP futura |
| R-c | La cadena material + artwork no se ejercitó en CEP: N0-A no tiene artwork | Banco | Validación CEP con un troquel con artwork (por ejemplo, N0-B) |

**Fuera de dev.6 y sin cambios:** KI-38, el caso límite del mensaje breve, B4, B5, B6 y las etapas D a G.

## 3. Siguiente

El usuario autorizó el 2026-11-11 el inicio de **dev.7: geometría perforada** (KI-05 y KI-06 en la línea de producto, sobre el motor experimental). Ver `docs/fase2/DEV7_PROPUESTA_HUECOS.md` y los documentos de dev.7.
