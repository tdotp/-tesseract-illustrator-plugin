# Tesseract V3 — promoción a release candidate 3.0.1-rc.1

**Fecha:** 2026-11-19 (hora local; los registros están en UTC, 2026-11-20 01:02–02:14). **Autorización:** del usuario, misma fecha: «autorizo la promoción controlada de Tesseract `3.0.1-dev.8.1` a RC», con siete condiciones: repositorio limpio y build validado, respaldo completo verificado, procedimiento oficial, carga en Illustrator con fingerprint correcto y sin errores, nueve materiales con espesores y orientación del corrugado, rollback disponible y documentado, documentación. **Restricciones:** sin cambios de código funcional, sin F0 (color), sin B3, sin tocar geometría, Artwork, plegado ni exportación, sin push. Si fallaba algo, restaurar el RC anterior.
**Evidencia:** [`evidencia/rc-3.0.1/`](evidencia/rc-3.0.1/) (rutas anonimizadas con `~`). Registro de versiones: [`REGISTRO_DE_VERSIONES.md`](REGISTRO_DE_VERSIONES.md).

## Veredicto

**PROMOCIÓN COMPLETADA.** `3.0.1-rc.1` sustituye a `3.0.0-rc.1` en el slot `tesseract-v3-experimental`. Illustrator carga el código promovido (fingerprint en memoria correcto, 0 errores de consola). Las siete comprobaciones pasaron y no hizo falta restaurar nada. El RC anterior está respaldado, verificado y es restaurable con dos scripts ensayados (§6).

## 1. Identidad del nuevo RC

| Dato | Valor |
|---|---|
| **Identificador** | **`3.0.1-rc.1`** (manifiesto `ExtensionBundleVersion="3.0.1"`; versión interna del bundle `3.0.1-dev.8.1`) |
| Contenido | Exactamente `3.0.1-dev.8.1`: cartones texturizados de dev.8 + corrección D8-1, validados en Illustrator CEP real el 2026-11-19 ([`DEV8_VALIDACION_CEP.md`](../fase2/DEV8_VALIDACION_CEP.md), [`DEV8_D81_CORRECCION.md`](../fase2/DEV8_D81_CORRECCION.md)) |
| Commit de origen | `1f83f82236b314012ccfc81d44c84f733ef10336` (el código validado). HEAD al promover: `273b9ac` (solo documentación encima) |
| **Fingerprint (`main.js`)** | **`955a3b9a33f7fa4af48167d440f621b03be3a48cfa7f41b44d611ff42d77ed0b`** (302 069 B) = golden `tests/golden/producto-3.0.1-dev.8.1.SHA256SUMS` |
| Manifiesto | `ce8eca5e526743d4748c95e903cdb6d7191343081e680f7d887266ccbcd994d3` |
| Identidad CEP | bundle `com.tato.tesseract.v3.experimental` · extensión `com.tato.tesseract.v3.experimental.panel` · menú **Tesseract V3 (experimental)** · ILST `[0.0,99.9]` · CSXS 12.0 (sin cambios respecto a rc.1) |
| Paquete | `release/tesseract-v3-3.0.1-rc.1.zip` · sha256 **`251f8593f6986832ccb8d23c6b2a473ecf8ba4d915d43cf458ffb551d9c5eda4`** y carpeta `release/tesseract-v3-3.0.1-rc.1/` (no versionados; se reconstruyen) |
| `SHA256SUMS` de la extensión | sha256 `3fd6807f9e93d6b84ef0fc350038d6d2e376646f1d180358f1455714416df62c` |
| Slot instalado | árbol `6628de5bd7f54d35e5ed9141d941184d64f27161435d07ce52c3154c320ab01c`, `drwx------` |
| Motor | arranca en modo **sombra** (legacy; el experimental solo se compara); el modo activo requiere confirmación explícita y no persiste |

**Reproducir y verificar el paquete:**

```bash
node tools/build/build-rc.mjs --commit 1f83f82 --version 3.0.1-rc.1 --verify
```

Respuesta esperada: `OK … reproducible desde 1f83f82… (sha256 251f8593…)`.

**Nota sobre `RELEASE.json`.** `build-rc.mjs` escribe un texto fijo en `compatibilidad.validado` («Illustrator 30.8.2»), heredado de rc.1. No se modificó la herramienta: hacerlo cambiaría el zip de rc.1 y rompería su `--verify`. 3.0.1-rc.1 está validado en **Illustrator 31.0.0**, CEP 12.1.1, Chromium 99.0.4844.84.

## 2. Repositorio y build (condición 1)

| Comprobación | Resultado |
|---|---|
| Árbol de trabajo | limpio (`git status` vacío), `main`, sin remotos, HEAD `273b9ac` |
| `1f83f82..273b9ac` | solo `docs/` y `HANDOFF.md` |
| Clon limpio de `1f83f82` → `build-experimental` | `SHA256SUMS` idéntico al golden dev.8.1; `main.js` `955a3b9a…` |
| `build-rc --commit 1f83f82 --version 3.0.1-rc.1` y `--verify` | reproducible, zip `251f8593…`; `extension/SHA256SUMS` = golden |
| `build-rc --commit 7258524 --verify` (rc.1) | sigue reproducible (`8f4edc7d…`) |
| `dist-experimental/` (fuente del instalador) | reconstruido desde HEAD limpio: = golden; idéntico al paquete salvo `BUILD_INFO.json` (el paquete no registra commit; el instalado registra `273b9ac`, `con_cambios_sin_confirmar: false`) |
| Pruebas del build validado | en `1f83f82` ([`DEV8_D81_CORRECCION.md`](../fase2/DEV8_D81_CORRECCION.md) §4–5): producto 231/231; con el slot vacío `ESTADO GLOBAL: CORRECTO` (Node 663/664 con 1 omitida, experimental 521/521, histórico en verde) |

## 3. Procedimiento de promoción (condiciones 2 y 3)

El proyecto no tiene un procedimiento rotulado «promoción»; se siguió su vía oficial de RC y de instalación, sin instalación manual:
1. **Paquete del RC** con `tools/build/build-rc.mjs` desde el commit validado (como rc.1).
2. **Instalación** con el instalador oficial `tools/a4/a4-experimental.sh` **solo a través de su envoltorio** de procedimiento CEP. El envoltorio comprueba que Illustrator esté cerrado, el golden, el slot, las extensiones protegidas y los respaldos; hace respaldo verificado; retira; instala; verifica.
3. Los scripts de la promoción (`.scratch/ebony/cep-promo301-*`, `restaurar-rc-promo301.sh`) se derivaron **en un solo paso** de los de dev.8.1, ejecutados ese mismo día. Solo hubo sustituciones explícitas: respaldo nuevo `cep-rollback-promo301`, `cep-rollback-dev81` añadido a los respaldos previos y como referencia, y nombres de registro. Copias y huellas en `evidencia/rc-3.0.1/herramientas/`.

| Hora (UTC) | Paso | Resultado |
|---|---|---|
| 01:02 | Ensayo de rechazos (`probar-rechazos-promo301.sh`) | **26/26**; slot, extensiones y respaldos sin cambios |
| 01:02 | `cep-promo301-paso1.sh --ensayo` | `ENSAYO CORRECTO`, 74 OK |
| 01:02 | `cep-promo301-paso1.sh --autorizado-por-usuario=2026-11-19` | `PASO 1 CORRECTO`, 101 OK. Antes de tocar el slot: respaldo `cep-rollback-promo301` verificado (= RC, idéntico a los 7 respaldos previos, `rc.tar` `672577da…`). Después: `DESINSTALACIÓN CORRECTA` del RC e `INSTALACIÓN CORRECTA` de 3.0.1-rc.1 |
| 01:02 | Verificación independiente del disco | slot `main.js` `955a3b9a…`, manifiesto `ce8eca5e…`, `drwx------`, `SHA256SUMS` interno OK; = golden salvo `.debug`; = paquete 3.0.1-rc.1 salvo `.debug`/`SHA256SUMS`/`BUILD_INFO`. Plugin original `2fc430e9…` y TesserArt_Validator `2bae95d0…` intactos; solo esas dos extensiones junto al slot |
| 01:02 | Ensayos del rollback (§6) | `cep-promo301-retirar.sh --ensayo` y `restaurar-rc-promo301.sh --ensayo`: `ENSAYO CORRECTO` |

**Respaldo del RC anterior** (`.scratch/ebony/cep-rollback-promo301/`, `huellas.txt`): árbol `ecf2b3d4…`, `main.js` `b36f3d89…`, manifiesto `c760989a…`, `.debug` `9cb00705…`, `drwx------`, `PlayerDebugMode` 1.

## 4. Carga en Illustrator (condición 4)

Illustrator **31.0.0**, CEP 12.1.1, Chromium 99.0.4844.84, escala 1,25, panel 601×701, three.js r132.

| Comprobación (`ebony-cep.mjs identidad`) | Resultado |
|---|---|
| Al abrir el panel, sin documentos (02:11) | código en memoria `955a3b9a…` (302 069 B), **coincide**; extensión `com.tato.tesseract.v3.experimental.panel`; interfaz Ebony; **0 errores de consola** (`cep/medidas/identidad-rc301-carga.json`) |
| Tras las pruebas y cerrar N0-A (02:14) | `955a3b9a…`, coincide, **0 errores** (`identidad-rc301-final.json`) |

## 5. Materiales, espesores y orientación del corrugado (condición 5)

Documento desechable N0-A (11 paneles), abierto con `run-nivel0.mjs a4-open` y cerrado sin guardar. Solo controles reales del panel.

**Espesores** (`cep/medidas/espesores-N0-A.json`, conductor de D8-1): **APRUEBA**.

| Comprobación | Resultado |
|---|---|
| Control y campo visible tras pulsar cada cartón | los 9 exactos: 0,32 · **0,425** · 0,52 · 0,62 · 0,80 · 1,60 · 3,20 · 4,00 · 4,80 |
| «Aplicar» sin editar (botón real y campo visible) | «Espesor aplicado» = nominal, 9/9 |
| Flechas desde 0,425 | ↑ 0,475 · ↓ 0,425 |
| Errores de consola | 0 |

**Materiales y canal** (`cep/medidas/materiales-N0-A.json`, conductor de dev.8): 13 pasos, 0 errores de consola.
- Los 9 cartones quedan seleccionados con su píldora y su espesor.
- La fila **Canal** está oculta en los Paperboard y visible en los 5 Corrugated.
- Con Corrugated B, **canal horizontal** y **canal vertical** quedan seleccionados al pulsarlos. El render del visor cambia (≈ 9 % de píxeles distintos entre las dos vistas cercanas).
- Al volver a blanco liso, la fila Canal se oculta.
- **Frente a la validación de dev.8 del mismo día:** los 13 pasos son idénticos (preset, píldora, selección, Canal y dirección, plegado). La única diferencia es la corrección D8-1: Paperboard 425 muestra `0,425` en lugar de `0,42`.
- Texturas a la vista en las capturas: cartón blanco en Paperboard, kraft con canto corrugado en Corrugated (`cep/capturas/hoja-materiales-canal.png`).
- El recuento de texturas por Resource Timing es 0 en las dos ejecuciones: CEP no registra los archivos locales del panel. Es una limitación del instrumento, la misma que en dev.8.

Geometría, Artwork, plegado y exportación GLB no se tocaron. La promoción no cambia el código respecto a lo validado: el GLB de control de D8-1 (11/11 paneles a 0,425 mm) y los de dev.8 siguen siendo la referencia de ese mismo bundle.

## 6. Rollback al RC anterior (condición 6)

**Disponible y ensayado.** Vuelve a `3.0.0-rc.1` (`main.js` `b36f3d89…`) desde el respaldo verificado `cep-rollback-promo301`:

1. Guardar los documentos y **salir de Illustrator** (los scripts se niegan si está abierto).
2. Retirar 3.0.1-rc.1. Solo retira esa versión exacta y exige el respaldo verificado:

   ```bash
   bash .scratch/ebony/cep-promo301-retirar.sh --ensayo
   ```

   ```bash
   bash .scratch/ebony/cep-promo301-retirar.sh --autorizado-por-usuario=AAAA-MM-DD
   ```

3. Restaurar el RC anterior. Hace `restaurar-rc.sh` + `verify-isolation.sh --experimental-instalado` y verifica el slot:

   ```bash
   bash .scratch/ebony/restaurar-rc-promo301.sh --ensayo
   ```

   ```bash
   bash .scratch/ebony/restaurar-rc-promo301.sh --autorizado-por-usuario=AAAA-MM-DD
   ```

4. Abrir Illustrator sin documentos y el panel, y confirmar la identidad en memoria:

   ```bash
   node tools/a4/ebony-cep.mjs identidad --esperado=b36f3d8998555391627cc995a73e1f63714624015122b5e9a1400fe7d8275428
   ```

- **Respaldos alternativos:** los idénticos `cep-rollback`, `-dev3`, `-dev5`, `-dev6`, `-dev7`, `-dev8` y `-dev81` (`restaurar-rc-promo301.sh --ensayo --respaldo=<carpeta>` los verifica).
- **Último recurso:** el paquete `release/tesseract-v3-3.0.0-rc.1/`, reproducible con `node tools/build/build-rc.mjs --commit 7258524 --verify` (`8f4edc7d…`).
- **Advertencia:** `.scratch/` y `release/` no están versionados. Un clon del repositorio no trae ni los respaldos ni los scripts. Las copias de los scripts y sus huellas (`SHA256SUMS-scripts-locales.txt`) están en `evidencia/rc-3.0.1/herramientas/`.
- El dev.8.1 ya pasó una vez por este ciclo de retirada y restauración (validación de D8-1, 36 OK y RC confirmado en memoria).

## 7. Reservas que se mantienen

1. **Paquete sin firmar:** solo carga con `PlayerDebugMode=1` (configurado de antes; no se modificó). Para usuarios finales hace falta ZXP firmado. Distribución y firma no están autorizadas.
2. **F0 (gestión de color)** sigue como dependencia separada (texturas en `LinearEncoding` a propósito); no se tocó.
3. **D8-2:** la barra de estado heredada redondea el espesor a 1 decimal (`toFixed(1)`). Es cosmético, fuera del alcance de D8-1.
4. **KI-40** (uniones en T del motor experimental) y el corpus real reducido del experimental siguen como en rc.1. El motor predeterminado es el legacy en sombra.
5. **Observaciones de dev.8:** GLB de cartón de 1,5–2,5 MB; `glb-clasificar.mjs` no reconoce paneles texturizados (limitación de la herramienta).
6. **`RELEASE.json`:** texto de compatibilidad heredado (§1).

## 8. Qué no se hizo

Sin cambios de código funcional, de herramientas versionadas ni de goldens; sin F0; sin B3; geometría, Artwork, plegado y exportación intactos; sin push, firma ni distribución. El RC anterior no se borró: está en el respaldo. Al cerrar, Illustrator queda abierto sin documentos con el panel de 3.0.1-rc.1 cargado.
