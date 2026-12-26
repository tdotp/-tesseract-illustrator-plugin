# Consolidación de repositorios de Tesseract

**Fecha:** 2026-11-20.
**Encargo del usuario:** un único repositorio oficial con toda la evolución de Tesseract, de v0.9 a V3, con su historia verificable.

| Papel | Repositorio |
|---|---|
| Oficial | [`tdotp/-tesseract-illustrator-plugin`](https://github.com/tdotp/-tesseract-illustrator-plugin) |
| Respaldo, pasa a privado | [`tdotp/tesseract-v3-audit`](https://github.com/tdotp/tesseract-v3-audit) |

## 0. Resumen

| Paso | Estado |
|---|---|
| Respaldos completos de ambos repositorios y del clon local | **Hecho y verificado:** restauración con referencias idénticas, `fsck` limpio |
| Versión original identificada | **v0.9.0-beta**: etiqueta existente `v0.9.0-beta` → `c14540e` y GitHub Release con ZIP. Con una discrepancia documentada entre fuente y ZIP (§3) |
| Rama de preservación `legacy/v0.9` en el repositorio oficial | **Hecho** (→ `c14540e`). Las descargas desde GitHub equivalen exactamente a `c14540e` |
| Integración de V3 conservando ambas historias | **Preparada y validada en local**, en la rama `integracion/consolidacion-oficial` |
| `tdotp/tesseract-v3-audit` → privado | **Hecho** (verificado con la API); contenido intacto |
| Publicar la integración en `main` del repositorio oficial | **Hecho el 2026-12-26**, por fast-forward y sin `--force`, con las etiquetas `v3.0.0-rc.1`, `v3.0.1-rc.1` y `v3.0.1-rc.2` ([pre-release](https://github.com/tdotp/-tesseract-illustrator-plugin/releases/tag/v3.0.1-rc.2)). Ver §9 |
| `origin` → repositorio oficial | **Hecho el 2026-12-26.** El respaldo privado queda como remoto `auditoria` |

## 1. Inventario antes de operar (verificado con la API de GitHub y `git ls-remote`)

| | `-tesseract-illustrator-plugin` | `tesseract-v3-audit` |
|---|---|---|
| Visibilidad | pública | pública, y privada desde el 2026-11-20 |
| Licencia detectada | MIT | NOASSERTION (texto propietario) |
| Ramas | `main` = `c14540e` | `main` = `02c5ecf`, `audit/f2a2` = `e246cee` |
| Etiquetas | `v0.9.0-beta` → `c14540e` (ligera) | `v3.0.0-rc.1` (objeto `fd574bf`) → `7258524`; `v3.0.1-rc.1` (objeto `96cc26c`) → `1f83f82` (anotadas) |
| Releases | 1: «Tesseract v0.9.0 Beta», con `tesseract-v0.9.0-beta.zip` (244 275 B, 19 descargas) | 0 |
| Commits | 4 (`74550b9`, `07d10f5`, `f99a60d`, `c14540e`; 2026-03-16) | 181 |
| Ascendencia común | **Ninguna**: historias independientes (`git merge-base` vacío) | |
| Colisión de etiquetas | No: `v0.9.0-beta` frente a `v3.*` | |

## 2. Respaldos

Ubicación local, fuera de cualquier repositorio: `~/Documents/Antigravity/Tesseract/respaldos-git/2026-11-20/`.

**Contenido:**

| Archivo | Qué es |
|---|---|
| `plugin-original.git` y `.bundle` | Mirror de `-tesseract-illustrator-plugin` |
| `tesseract-v3-audit.git` y `.bundle` | Mirror de `tesseract-v3-audit`, con las etiquetas anotadas |
| `tesseract-v3-local.bundle` | Todas las referencias del clon local, incluida `audit/f2a2` local = `2a00433` |
| `release-assets/` | ZIP del Release v0.9.0-beta y metadatos de releases |
| `*.refs.txt`, `SHA256SUMS.txt`, `LEEME.txt` | Referencias, huellas e instrucciones |

**Verificación:**
- `git bundle verify` correcto;
- clon desde cada bundle con `fsck --full` sin errores;
- referencias restauradas idénticas a las de origen;
- etiquetas anotadas conservadas como objetos `tag`.

Restaurar:

```bash
git clone --mirror <archivo>.bundle destino.git
```

## 3. Versión original: identificación

| Evidencia | Valor |
|---|---|
| Etiqueta git (existente, ligera) | `v0.9.0-beta` → `c14540e` |
| GitHub Release | «Tesseract v0.9.0 Beta» (2026-03-16): primera beta pública |
| `GITHUB_SETUP.md` del propio repositorio | `git tag -a v0.9.0-beta -m "Tesseract beta funcional"` |
| `CSXS/manifest.xml` | `ExtensionBundleId="com.tato.tesseract"`, `ExtensionBundleVersion="0.1.0"` (número técnico no actualizado) |
| Licencia | MIT, © 2026 Tatto_Posada |

**Conclusión:** la versión publicada es **0.9.0-beta**. El manifiesto mantiene un número técnico 0.1.0 que nunca se actualizó. No se modificó nada retroactivamente.

**Discrepancia entre la fuente y el ZIP publicado** (hecho verificado, no corregido):
- El commit `c14540e` se hizo el 2026-03-15, hora local. El 2026-03-16 a las 15:39, `main.js` recibió dos cambios: exportación de arte con el lado mayor a 4096 px (escala 100–800 %), y mipmaps y anisotropía en las texturas. Ese build se subió al Release a las 21:02 UTC.
- Por tanto, **el ZIP no coincide con el commit** en `main.js` (`719942d1…` frente a `ba741b03…`). Los demás archivos son idénticos.
- El código exacto distribuido se conserva en tres lugares:
  1. el ZIP del Release (respaldado en el §2);
  2. el plugin instalado en `/Library/Application Support/Adobe/CEP/extensions/tesseract`;
  3. `reference/legacy-baseline/` de V3, una copia congelada con huellas que ya forma parte de la historia de V3.

**Preservación aplicada:**
- La etiqueta `v0.9.0-beta` existente **no se tocó**. No se creó otra anotada porque ya existe una para esa versión, y duplicarla con otro nombre confundiría.
- Se creó la rama **`legacy/v0.9`** → `c14540e` en el repositorio oficial. Era el único cambio sin riesgo: no modifica nada existente.
- Las descargas `tarball` de `legacy/v0.9` y de `v0.9.0-beta` desde GitHub coinciden byte a byte con `git archive c14540e`.

**Características de v0.9.0-beta** (README y notas del Release):
- extracción de dielines (`Cuts`/`Creases`);
- vista previa 3D;
- panel base y plegado por creases;
- presets White/Kraft/Gray;
- espesor;
- arte Front/Back o Tiro/Retiro, con textura 4K (solo en el ZIP);
- exportación GLB «lo que ves es lo que exportas».

## 4. Integración preparada (sin publicar)

**Rama local:** `integracion/consolidacion-oficial`. Es un commit de integración con **dos padres**:

| Padre | Commit | Línea |
|---|---|---|
| 1 | `c14540e` | Línea del repositorio oficial |
| 2 | `main` de V3 | Toda la historia de V3 |

**Por qué es seguro:**
- Ningún commit se reescribe. Las etiquetas `v0.9.0-beta`, `v3.0.0-rc.1` y `v3.0.1-rc.1` siguen resolviendo a sus commits originales.
- Actualizar el `main` oficial a este commit sería un **avance rápido** (`c14540e` es ancestro), sin `--force`.

**Árbol:**
- el árbol de V3 tal cual;
- más el árbol completo de `c14540e` en **`historico/tesseract-v0.9.0-beta/`**, idéntico al de `c14540e` (mismo objeto tree).

**Por qué no un merge ordinario:**
- habría puesto el plugin 0.9 (`main.js`, `CSXS/`, `index.html`…) en la raíz junto a V3;
- habría generado conflictos de `LICENSE`, `README.md` y `.gitignore`;
- según el encargo, los conflictos importantes no se resuelven automáticamente.

La construcción fue explícita (`read-tree` + `commit-tree`), sin heurísticas de resolución.

**Reubicación documentada:** en el árbol integrado, los archivos de v0.9 están en `historico/tesseract-v0.9.0-beta/`. En su historia original (`c14540e`, `legacy/v0.9`, `v0.9.0-beta`) siguen en la raíz.

**Duplicidades:**
- `historico/tesseract-v0.9.0-beta/` (fuente versionada de la beta) y `reference/legacy-baseline/` (lo que se distribuyó e instaló) comparten la mayoría de archivos, pero **no son duplicados**: `main.js` difiere, y cada uno documenta un hecho distinto.
- `reference/legacy-baseline/` está fijado por huellas y goldens de V3. **No se eliminó nada.**

**Documentación:** el `README.md` se reescribió como README central del proyecto. El README anterior de V3 y el de v0.9 siguen en la historia, y el de v0.9 también en `historico/`.

## 5. Auditoría de licencias y titularidad

| Componente | Titular / origen | Licencia | ¿Impide abrir V3? |
|---|---|---|---|
| v0.9.0-beta | Tatto_Posada (usuario de GitHub `tdotp`) | MIT | No |
| Código de V3 (`src/`, `experimental/`, `ui/`, `tools/`, `tests/`) | «Gerardo Calambas - Tatto / TesserArt» según `LICENSE`. Autor único en git. Desarrollo asistido por IA | Propietaria («PROPRIETARY AND CONFIDENTIAL»); `package.json`: `UNLICENSED`, `private: true` | **Sí, mientras no se cambie**; depende solo del titular |
| `reference/legacy-baseline/`, `panel/` | Derivados del plugin 0.9 (mismo autor) | MIT de origen | No, si se conserva el aviso MIT |
| `LICENSE` de V3 | Copiado de `tesseract-web` (mismo titular) | Propietaria | Es el texto a sustituir |
| three.js r132 (`three.min.js`) | Three.js Authors | MIT (cabecera presente) | No |
| `OrbitControls.js` r132 | Three.js Authors | MIT; el archivo no trae cabecera. Idéntico byte a byte al oficial de r132 (`d4f83a29…`) | No. El texto MIT se añadió en `third_party/licenses/three-r132-MIT.txt` el 2026-12-26 |
| esbuild 0.28.2 | Evan Wallace | MIT; solo herramienta de build, no se distribuye | No |
| Texturas de `ui/materiales/` | Cuatro PNG de 5016 px aportados por el usuario (huellas en `tools/materiales/manifiesto.json`) | MIT, hasta donde alcancen los derechos del titular | No. Generadas con ChatGPT y editadas en Photoshop ([`LICENCIAS_Y_DERECHOS.md`](LICENCIAS_Y_DERECHOS.md) §3.1) |
| `linkedin_logo.svg` | Marca de LinkedIn | Marca registrada, no es una licencia de código | No; uso de enlace al perfil, según las normas de marca de LinkedIn |
| Documentación y evidencias | Usuario | Propietaria (bajo `LICENSE`) | Decidir si van con la misma licencia o con CC BY 4.0 |
| Código de Adobe | — | — | No se incluye `CSInterface.js`; el panel usa `window.__adobe_cep__` |
| Holospot | — | — | No incluido; solo referencia de la propuesta B3 |

**Conclusión:**
- Ninguna dependencia de terceros impide publicar V3 como código abierto.
- **El único obstáculo es la licencia propietaria de V3**, que solo puede cambiar su titular.
- Publicar ahora V3 en el repositorio oficial MIT produciría un repositorio incoherente: raíz propietaria dentro de un proyecto MIT. Por eso, como indica el encargo, **la integración queda preparada y el push al `main` oficial se detuvo**.

**Necesario para abrir V3** (lista del 2026-11-20, antes de la decisión; estado actualizado en el §5.1):
1. Confirmar la titularidad: «Tatto_Posada», «Gerardo Calambas - Tatto» y «TesserArt» son la misma persona. Si TesserArt es una sociedad, necesita su autorización.
2. Elegir la licencia. **MIT** sería coherente con v0.9 y con las dependencias.
3. Sustituir `LICENSE`. Actualizar `package.json` (`license`, `private`, descripción), `third_party/THIRD_PARTY_NOTICES.md` y el README §5.
4. Confirmar los derechos de las cuatro texturas originales, o licenciarlas aparte (p. ej. CC BY 4.0).
5. Decidir la licencia de la documentación y de las evidencias.
6. Añadir el aviso MIT de three.js a `OrbitControls.js`, o retirarlo (KI-16: está cargado y sin uso). Retirarlo es un cambio de código y necesita su propia autorización.

### 5.1 Decisión de licencia (2026-11-20) — SUSTITUIDA por el §5.2

> **PolyForm Shield ya no es la licencia de V3.** Nunca se publicó. Esta sección se conserva como registro.

**Decisión del usuario:** *«lo que quieres prohibir es vender o revender el plugin en sí… PolyForm Shield»*. La intención: que la gente pueda descargarlo, usarlo, también en trabajos pagados, y modificarlo, pero que nadie lo venda ni comercialice.

**Aplicado en local (sin publicar):**
- `LICENSE`: texto oficial de **PolyForm Shield 1.0.0**, sin modificar. Fuente: `polyformproject/polyform-licenses`, archivo `PolyForm-Shield-1.0.0.md` (último cambio `9443b50`, 2020-06-16); sha256 del texto `56328093…`. Las reglas de PolyForm prohíben modificarlo. Se añadieron dos líneas previstas por la propia licencia:
  - `Required Notice: Copyright 2026 Gerardo Calambas - Tatto / TesserArt (…)`;
  - `Licensor Line of Business: Tesseract, plugin de plegado 3D…`. Sin esta línea, si el titular dejara de ofrecer Tesseract, otros podrían competir con él (cláusula «Discontinued Products»).
- `package.json`: `"license": "SEE LICENSE IN LICENSE"` y la descripción. `private: true` se mantiene: solo evita publicarlo en npm.
- `third_party/THIRD_PARTY_NOTICES.md` y `README.md` §5: licencia, resumen en español y v0.9.0-beta como MIT.
- **Alcance:** todo V3, incluidas las texturas y la documentación. Se descartó CC BY-NC 4.0 para texturas y documentación: prohibiría usarlas en trabajos pagados, lo contrario de la decisión.

**Matices que el usuario debe conocer:**
- La licencia prohíbe ofrecer cualquier producto que **compita**, **aunque sea gratis**. Un fork modificado publicado como sustituto de Tesseract también está prohibido. Las modificaciones para uso propio o para trabajos de clientes están permitidas.
- No es «open source» según la OSI: es *source-available*.
- v0.9.0-beta sigue siendo MIT y eso es irrevocable para quien ya la tiene.
- El paquete CEP no incluye hoy el archivo de licencia. Al distribuir V3 habría que incluirlo, lo que es un cambio de build y requiere autorización.

### 5.2 Decisión definitiva (2026-12-26)

**Decidido por el titular:**
- **Licencia MIT** para el código propio y la documentación de V3, igual que v0.9.0-beta. La concesión cubre también los commits y etiquetas anteriores, sin modificarlos ([`LICENCIAS_Y_DERECHOS.md`](LICENCIAS_Y_DERECHOS.md) §4).
- **Texturas:** generadas con ChatGPT y editadas en Photoshop. Autoriza su distribución.
- **Publicación** del historial completo de V3, y una pre-release con una etiqueta nueva, `v3.0.1-rc.2`, para distinguirla de las versiones históricas.
- **«Caja Botánica»:** el push se detuvo ese día porque el troquel está en casi todo el historial de V3 y su autoría no constaba. El titular la confirmó expresamente y autorizó incluirlo ([`LICENCIAS_Y_DERECHOS.md`](LICENCIAS_Y_DERECHOS.md) §3.2).

**Antecedente:** `tesseract-v3-audit`, con este mismo material, fue público del 2026-10-28 al 2026-11-20.

## 6. Verificaciones previas a integrar en `main`

| # | Verificación | Resultado |
|---|---|---|
| 1 | Historia original accesible | `c14540e` es el primer padre del commit de integración. `legacy/v0.9` y `v0.9.0-beta` están en GitHub, y sus descargas son idénticas a `c14540e` |
| 2 | Commits de V3 conservados | Todos los commits de V3 son ancestros del commit de integración, sin reescritura (mismos SHAs) |
| 3 | Etiquetas RC | `v3.0.0-rc.1` → `7258524` y `v3.0.1-rc.1` → `1f83f82`; objetos de etiqueta `fd574bf` y `96cc26c` sin cambios |
| 4 | Archivos funcionales de `3.0.1-rc.1` | Árboles idénticos a `1f83f82` en `src`, `ui`, `panel`, `experimental`, `tools`, `tests`, `reference`, `third_party`, `LICENSE`, `package.json` y `pnpm-lock.yaml`. El bundle reconstruido desde la integración da `main.js` `955a3b9a…`, el fingerprint validado |
| 5 | Secretos y archivos sensibles | 0 patrones de secretos en todo el historial integrado; 0 archivos `.env`, `.p12`, `.pem`, `.key`, `.zip` o `.zxp`; `historico/` sin rutas personales |
| 6 | Pruebas | Sin regresiones funcionales. Todos los fallos clasificados en el §6.2: ninguno es del producto |
| 7 | RC instalado | Árbol del slot `6628de5b…` (`drwx------`), igual antes y después. `main.js` `955a3b9a…` |

### 6.1 Pruebas sobre la integración

**Ejecución completa válida:**
- **Cuándo:** 2026-11-20, de 18:20 a 18:47 UTC, con el reposo del equipo bloqueado (`caffeinate`).
- **Dónde:** *worktree* temporal de la integración `bccdb94`, la que ya incluye la licencia PolyForm Shield.
- **Condiciones:** Illustrator cerrado y el RC en el slot, así que se esperan los fallos de aislamiento E1 conocidos.
- **Registro:** `.scratch/consolidacion/baterias-integracion-bccdb94.log` (local).

| Batería | Integración `bccdb94` | Línea base dev.8.1 (RC en el slot) | Diferencia |
|---|---|---|---|
| `run-all`, Node | 658 correctas, 4 fallidas y 2 omitidas, de 664 | 660, 3 E1 y 1 omitida | +1 fallo (guarda de git) y +1 omitida (entorno) |
| `run-all`, navegador | 148/148 (8 suites) | todo en verde | igual |
| `run-all`, producto | **231/231** | 231/231 | igual |
| `run-experimental` | 520/521 (1 E1) | 520/521 (1 E1) | igual |
| `run-historico`, Node | 658 correctas, 3 E1 y 2 omitidas, de 663 | 659, 3 E1 y 1 omitida | +1 omitida (entorno) |
| `run-historico`, navegador | 148/148 | en verde | igual |

**Las diferencias, explicadas:**
- **Fallo de más: la guarda de git** de `tests/node/isolation.test.mjs`. Exige un único nombre de autor y ningún remoto. Ya falla en `main` desde el 2026-11-19, por los remotos, y la integración añade el nombre `Tatto_Posada`. Es una guarda de gobierno, no una regresión funcional; actualizarla requiere autorización (§5.1, punto 4).
  - **Actualizada el 2026-12-26, con autorización.** Acepta solo los nombres «Gerardo Calambas posada» y «Tatto_Posada», y solo los dos repositorios de `tdotp` como remotos. Sigue prohibiendo los trailers de coautoría.
- **Omitida de más:** «KI-02 en el GLB real de evidencia» (`tests/node/glb-inspector.test.mjs`). Lee un GLB de `../TESSERACT_MEJORA`, fuera del repositorio, al que el *worktree* temporal no llega. En el clon principal pasa (4/4). Es entorno, no una regresión.
- **Fallos E1** (instalador dry-run, residuos, `verify-isolation.sh` y aislamiento experimental): los conocidos con el RC en el slot.

**Conclusión:** sin regresiones funcionales.

**Ejecución anterior, interrumpida:** sobre el candidato `bd6c300` (sin la licencia nueva), quedó colgada unas 17 horas en `tests/browser/a8.test.mjs`, sin Chrome activo; lo probable es que el equipo entrara en reposo. Se detuvo a las 18:19 UTC. Registro: `.scratch/consolidacion/baterias-candidato-bd6c300-interrumpidas.log`.

### 6.2 Repetición del 2026-12-26 y clasificación de los fallos

**Ejecución:** las tres baterías sobre la integración `16e55ae`, de 05:18 a 05:45 UTC, con el RC en el slot e Illustrator cerrado. Los cambios posteriores son solo de documentación. No se modificó ningún golden ni criterio.

| Batería | Correctas | Fallidas | Omitidas |
|---|---|---|---|
| `run-all`, Node | 658 de 664 | 4 | 2 |
| `run-all`, navegador | 147 de 148 | 1 | 0 |
| `run-all`, producto | **231 de 231** | 0 | 0 |
| `run-experimental` | 520 de 521 | 1 | 0 |
| `run-historico`, Node | 658 de 663 | 3 | 2 |
| `run-historico`, navegador | 147 de 148 | 1 | 0 |

**Son 10 fallos, de 6 pruebas distintas:**

| Clase | Prueba | Veces | Causa | Cómo se demostró |
|---|---|---|---|---|
| **Producto** | — | **0** | — | — |
| **Aislamiento** | `verify-isolation.sh` termina con código 0 | 2 | Exige que no haya ninguna copia de V3 instalada, y el RC lo está | Con una carpeta de usuario temporal y vacía, sin tocar el RC, pasan: 11/11 en la integración y 11/11 en la versión histórica |
| **Aislamiento** | Dry-run correcto del instalador | 2 | La misma | La misma |
| **Aislamiento** | El instalador no deja residuos | 2 | La misma | La misma |
| **Aislamiento** | Aislamiento de extensiones CEP (experimental) | 1 | La misma | Con la carpeta temporal pasa: 11/11 en `f2a3-bundle` |
| **Entorno** | A9 · golden de interfaz del plugin original | 2 | Chrome 159 escribe `background: none` donde antes escribía `background: transparent` | Con Chrome 147, 32/32 en las dos versiones. Es la única diferencia |
| **Entorno** | Inventario informativo de APIs | 1 | Escribe en `tests/results/`, una carpeta sin versionar que no existe en un clon nuevo | Sin la carpeta, 6/7; con ella, 7/7 |

**Las 2 omitidas** son también esperadas:
- una quedó sustituida por otra prueba en A6.5;
- la otra lee un GLB de `../TESSERACT_MEJORA`, fuera del repositorio.

**La guarda de git** ya pasa, tras la actualización autorizada el 2026-12-26.

**Lo que esto no demuestra.** «0 fallos de producto» no significa que el producto no tenga defectos. Varias pruebas fijan a propósito los defectos conocidos del motor predeterminado, como los 11 de 13 paneles de la Caja Botánica (KI-04, KI-22), y por eso salen en verde. Ver [`KNOWN_ISSUES.md`](KNOWN_ISSUES.md) y el README §4.

**Pendiente de autorización:** corregir las dos pruebas de entorno. En la primera habría que aceptar las dos formas equivalentes del estilo; en la segunda, crear la carpeta antes de escribir.

## 7. Estado final de repositorios y remotos

| | Estado |
|---|---|
| `tdotp/-tesseract-illustrator-plugin` | Público, MIT. `main` = `60d1608` o posterior, `legacy/v0.9` = `c14540e`, etiquetas `v0.9.0-beta`, `v3.0.0-rc.1`, `v3.0.1-rc.1` y `v3.0.1-rc.2`. Release de v0.9.0-beta intacto |
| `tdotp/tesseract-v3-audit` | **Privado**. `main` = `02c5ecf`, `audit/f2a2` = `e246cee`, etiquetas RC intactas. Archivo de respaldo; no se borró ni se vació |
| Clon local | `origin` = `-tesseract-illustrator-plugin`; `auditoria` = `tesseract-v3-audit`. `main` sigue a `origin/main` |

## 8. Para completar la consolidación

**Completado el 2026-12-26** (§9). Se conserva el procedimiento.

1. ~~Aplicar la decisión de licencia~~: MIT, hecho en local. El bloqueo del §5.2 quedó resuelto.
2. Regenerar el commit de integración con el mismo procedimiento del §4 y repetir las verificaciones del §6.
3. Publicar sin `--force`:

   ```bash
   git push oficial <commit-de-integración>:refs/heads/main
   ```

   ```bash
   git push oficial refs/tags/v3.0.0-rc.1 refs/tags/v3.0.1-rc.1
   ```

4. Verificar con `git ls-remote oficial` y con la API.
5. Cambiar `origin` al repositorio oficial y actualizar `HANDOFF.md` y el handoff de continuidad.
6. Crear la etiqueta `v3.0.1-rc.2` y su GitHub Release como **pre-release**, con [`release/NOTAS_v3.0.1-rc.2.md`](release/NOTAS_v3.0.1-rc.2.md) y sin adjuntar un instalador.

## 9. Publicación (2026-12-26)

- **Repositorio:** <https://github.com/tdotp/-tesseract-illustrator-plugin>
- **`main`:** avanzó por fast-forward desde `c14540e` hasta el commit de integración **`60d1608062384d60ac2f3b5f42f42ab734d468cb`**, sin `--force`. Es el que señala la etiqueta `v3.0.1-rc.2`. Los commits posteriores son de documentación.
- **Etiquetas históricas:** `v3.0.0-rc.1` → `7258524` y `v3.0.1-rc.1` → `1f83f82`, con sus objetos originales (`fd574bf` y `96cc26c`).
- **Versión nueva:** `v3.0.1-rc.2`, pre-release sin instalador ni binarios adjuntos.
- **v0.9.0-beta:** etiqueta, rama `legacy/v0.9` y Release sin cambios.
- **Remotos locales:** `origin` = oficial; `auditoria` = `tesseract-v3-audit`, privado e intacto.

**Verificado en GitHub después del push**, con un clon nuevo y con la API:

| Comprobación | Resultado |
|---|---|
| Historial | 196 commits: los 191 de V3, los 4 de v0.9.0-beta y el de integración. No falta ninguno; `git fsck` sin errores |
| Archivos | 1.664, los mismos que en local |
| Licencia detectada por GitHub | MIT |
| `historico/tesseract-v0.9.0-beta/` | Idéntico al árbol de la etiqueta `v0.9.0-beta` |
| ZIP del Release v0.9.0-beta | Misma huella (`0c5504a0…`); sigue siendo «Latest» |
| Plugin construido desde el clon de GitHub | `main.js` `955a3b9a…`, idéntico al RC instalado |
| Pruebas antes del push, con carpeta de usuario vacía | Node 662/664 (2 omitidas); experimental 521/521 |
| Pruebas de navegador y de producto | No se repitieron: el código no cambió desde la ejecución del §6.2 (producto 231/231; navegador con el fallo conocido de Chrome 159) |
| Secretos en el historial | Ninguno detectado |
| RC instalado | 18 archivos sin cambios |
| `tesseract-v3-audit` | Privado, mismas ramas y etiquetas |
