# HANDOFF — Tesseract V3 (actualizado: **3.0.1-dev.6 EN BANCO (2026-11-10): B/C acotadas e informe H0; sin instalar; sin push** · **EBONY A2 COMPLETADA (2026-11-09): baseline de interfaz `3.0.1-dev.5` congelado; RC `3.0.0-rc.1` instalado** · **LÍNEA DE PRODUCTO 3.0.1-dev.1 (D-0, 2026-11-01): robustez de estado y GLB conforme; RC restaurado en la instalación** · **RELEASE CANDIDATE 3.0.0-rc.1 PREPARADO** (APTO CON RESERVAS; validado en Illustrator real; experimental instalado; nada publicado) · **F2A-3 ENTREGA 2 COMPLETADA** (I-5…I-7: instalación aislada, interfaz experimental, validación en Illustrator REAL; bundle experimental INSTALADO en `~/Library/…/CEP/extensions/tesseract-v3-experimental`; `src/` sin cambios, `dist-a9`) · F2A-3 Entrega 1 completada (I-1…I-4) · F2A-3 propuesta auditada (viable con condiciones C-01…C-03) · F2A-2P cerrada (optimización experimental, resultados idénticos) · F2A-2R cerrada (H-01 y H-02 corregidos) · F2A-2 entregada (adaptador experimental a `PanelModel` v1 y árbol de plegado en `experimental/plegado/`, NO integrado) · F2A-1 aprobada · F2A-0 aprobada · F1 cerrada (1cc1065) · F2A-3/F2B NO iniciadas; V3 NO instalada · 2026-10-27)

> **ESTADO MÁS RECIENTE (2026-12-26): V3 PUBLICADA en el repositorio oficial `tdotp/-tesseract-illustrator-plugin` bajo MIT, con su historial completo, y pre-release [`v3.0.1-rc.2`](https://github.com/tdotp/-tesseract-illustrator-plugin/releases/tag/v3.0.1-rc.2). RC `3.0.1-rc.1` instalado sin cambios (mismo código). B3 no iniciado. Ver §55.**
>
> **(anterior, 2026-11-20, consolidación) repositorio oficial `tdotp/-tesseract-illustrator-plugin` (v0.9.0-beta, MIT). Integración de V3 preparada en local y DETENIDA antes del push por la licencia; `tesseract-v3-audit` PRIVADO como respaldo. RC `3.0.1-rc.1` instalado; B3 no iniciado. Ver §51 y [`docs/CONSOLIDACION_REPOSITORIOS.md`](docs/CONSOLIDACION_REPOSITORIOS.md).**
>
> **(anterior, 2026-11-20) RC `3.0.1-rc.1` instalado; repositorio publicado en `tdotp/tesseract-v3-audit` (público, rama predeterminada `main`); B3 no iniciado. Leer primero [`docs/HANDOFF_TESSERACT_V3_NUEVO_CHAT.md`](docs/HANDOFF_TESSERACT_V3_NUEVO_CHAT.md), sección «Lee esto primero». Estado en §50.**
>
> **(anterior, 2026-11-19) `3.0.1-dev.8` (cartones texturizados con las texturas del usuario) implementada y validada EN BANCO; validación CEP real preparada y pendiente de autorización; RC instalado (§45, [`docs/fase2/DEV8_MATERIALES_INFORME.md`](docs/fase2/DEV8_MATERIALES_INFORME.md)).**
>
> **(anterior) dev.7 CERRADA, APROBADA CON RESERVAS (§44, [`docs/fase2/DEV7_CIERRE.md`](docs/fase2/DEV7_CIERRE.md)).**
>
> **(anterior) F2/F3 resueltos con herramientas (F2 binario FALLA conservado; geométrico EQUIVALENTE); dev.7 pendiente de la revisión visual B2/D1 y de la aceptación del criterio F2 por el usuario; ver §43 y [`docs/fase2/DEV7_RESOLUCION_F2_F3.md`](docs/fase2/DEV7_RESOLUCION_F2_F3.md). Antes: validación CEP real de dev.7 EJECUTADA; RC restaurado. Ver §42 y [`docs/fase2/DEV7_VALIDACION_CEP.md`](docs/fase2/DEV7_VALIDACION_CEP.md). El punto de recuperación autocontenido sigue siendo [`docs/HANDOFF_DEV7_PRE_CEP.md`](docs/HANDOFF_DEV7_PRE_CEP.md) (contexto, huellas, scripts, rollback).**
>
> **(anterior) PUNTO DE RECUPERACIÓN PRINCIPAL (2026-11-11): leer primero [`docs/HANDOFF_DEV7_PRE_CEP.md`](docs/HANDOFF_DEV7_PRE_CEP.md), autocontenido (dev.7 candidata de banco, validación CEP preparada y NO autorizada; huellas, scripts locales, rollback y preflight). Estado en §41.**
>
> **(anterior) PUNTO DE RECUPERACIÓN (2026-11-10): leer primero `docs/HANDOFF_DEV6_H0_DEV7.md`, autocontenido para un chat nuevo (estado verificado, huellas, pruebas, H0, decisiones D1–D5 y cómo retomar la validación CEP de dev.6). dev.6 está validada SOLO en banco; dev.7 no está autorizada.**
>
> **(anterior) PUNTO DE RECUPERACIÓN DE LA INTERFAZ (2026-11-09): leer `docs/ui/EBONY_A2_CIERRE.md` (baseline `3.0.1-dev.5` congelado, reservas abiertas e instalación) y el estado en §33. Las etapas B y C y la línea KI-05/KI-06 tienen plan preparado, sin implementar ni autorizar.**
>
> **PUNTO PRINCIPAL DE RECUPERACIÓN (2026-11-01): leer primero `docs/release/TESSERACT_V3_MADURACION_ROBUSTEZ.md` (decisión D-0, defectos corregidos, baterías de producto, experimental e histórica, GLB y unidades, validación real, riesgos y rollback) y el estado exacto en §30; después `docs/release/TESSERACT_V3_HANDOFF_AUDITORIA.md` (contexto completo del RC).**
>
> **(anterior)** **PUNTO PRINCIPAL DE RECUPERACIÓN (2026-10-28): leer primero `docs/release/TESSERACT_V3_HANDOFF_AUDITORIA.md`: documento autocontenido para retomar en un chat nuevo y para la auditoría integral de GPT-6 (arquitectura, módulos, contratos, estado por fases, RC 3.0.0-rc.1, pruebas y evidencias reales, problemas por severidad, riesgos, pendientes, restricciones, commits, procedimiento para retomar e inventario de auditoría con rutas). Después, el informe del RC y §28.**
>
> **(anterior) PUNTO DE RECUPERACIÓN FINAL: leer primero `docs/release/TESSERACT_V3_RELEASE_CANDIDATE.md` (versión, artefacto y hashes, pruebas automatizadas y reales, rendimiento y memoria en CEP, instalación y rollback, riesgos y recomendación APTO CON RESERVAS) y el estado exacto en §28. La publicación estable, la distribución a terceros, la firma con un certificado, el reemplazo del Tesseract original y F2B NO están autorizados.**
>
> **(anterior) CONTINUAR EN UN CHAT NUEVO: leer primero `docs/fase2/F2A3_ENTREGA2_INFORME.md` (validación real en Illustrator: qué funciona en real, qué solo en automático, incidencias, pendientes para producción, estado de la instalación experimental y rollback) y el estado exacto en §27; después `docs/fase2/F2A3_ENTREGA1_INFORME.md`. La producción, la publicación estable y F2B NO están autorizadas.**
>
> **(anterior) CONTINUAR EN UN CHAT NUEVO: leer primero `docs/fase2/F2A3_ENTREGA1_INFORME.md` (Entrega 1 de F2A-3: arquitectura implementada, condiciones C-01…C-03, límite del fallback, pruebas, procedimiento de activación, riesgos, SHAs y rollback) y después `docs/fase2/F2A3_HANDOFF.md` (contexto, restricciones y repositorios). Estado exacto en §26. I-5 (instalación del bundle experimental), I-6 (interfaz), I-7 (CEP real), F2B y la integración en producción NO están autorizados.**
>
> **F2A-3 ENTREGA 1 (2026-10-28, completada): `experimental/integracion/{motor-v1,selector,entrada-cep}.js` + `tools/build/build-experimental.mjs` (bundle `com.tato.tesseract.v3.experimental.panel`, salida `dist-experimental/` ignorada por git). Bundle normal intacto (`dist-a9`); en el experimental, modo SOMBRA = bundle normal byte a byte y modo ACTIVO solo con `__tessMotorExperimental.activar('ACTIVAR-EXPERIMENTAL')` (Caja Botánica con 13 paneles en la interfaz real). 91 pruebas nuevas en `tests/experimental/f2a3-*`.**
>
> **F2A-3 PROPUESTA (2026-10-28, auditada: viable con condiciones; ver §25): `docs/fase2/F2A3_PROPUESTA.md` — bundle experimental aparte sin tocar `src/` (bundle normal = `dist-a9`), modo sombra por defecto, `buildAdjacency` con adyacencias exactas adjuntas a `panels` (clave Symbol, alternativa B), contrato de solo lectura con controles automáticos; pruebas de contrato aisladas (21) en verde. Estado en §24. NO implementar sin autorización nueva.**
>
> **F2A-2P CERRADA (2026-10-28): la auditoría independiente aprueba el cierre técnico; decisiones D-F2A2P-1…3 aprobadas (`docs/fase2/F2A2P_INFORME.md` §14): criterio 5 original conservado y pendiente (3/10, núcleo; intervención solo documentada), referencias compartidas bajo contrato explícito de solo lectura (verificar consumidores antes de integrar, sin copias defensivas indiscriminadas), `uniones` completas conservadas.**
>
> **F2A-2P (2026-10-27, entregada): `experimental/plegado/arbol.js` optimizado sin cambiar resultados (788/788 byte a byte frente a `d8b4bef`); adyacencias + árbol 0,45–0,61× de F2A-2R; criterio 5: de 4/10 a 3/10 casos más lentos que el legacy (los tres restantes dependen del núcleo; el criterio 5 original sigue sin cumplirse). Punto de recuperación `ff26426`. Informe `docs/fase2/F2A2P_INFORME.md`; estado en §23. F2A-3, F2B e integración NO autorizadas.**
>
> **F2A-2R CERRADA (2026-10-27): la segunda auditoría independiente aprueba el cierre con condiciones; decisiones D-F2A2R-1…4 aprobadas (`docs/fase2/F2A2R_INFORME.md` §13): uniones ambiguas bloqueadas por defecto, no plegables de A-7 conservadas y diagnosticadas, F2A-2P autorizada (rendimiento sin cambiar resultados), pruebas explícitas de islas y creases cerradas.**
>
> **F2A-2R (2026-10-27, entregada): H-01 (uniones no colineales ya no son bisagras: clases plegable/ambigua/no-plegable) y H-02 (ciclos solo reales, sobre el grafo completo) corregidos en `experimental/plegado/arbol.js`; 322/322 experimentales y `run-all.sh` en verde; criterio 5 de rendimiento 4/10 (sin optimizar por instrucción). Informe `docs/fase2/F2A2R_INFORME.md`; estado en §22. F2A-3, F2B e integración NO autorizadas.**
>
> **F2A-2 (2026-10-27, entregada y auditada): adaptador del núcleo a `PanelModel` v1 (`experimental/plegado/`) y árbol de plegado experimental; 0 diferencias con el oráculo, 0 errores del adaptador frente al legacy en 34 casos, Chrome headless = Node; criterio 5 de rendimiento aún NO cumplido (3/10). Sin cambios en `src/`, pruebas de F1, goldens ni huellas. Informe `docs/fase2/F2A2_INFORME.md`; estado exacto en §21. F2A-3, F2B e integración NO autorizadas.**
>
> **CONTINUAR EN UN CHAT NUEVO: leer primero `docs/fase2/F2A1_HANDOFF.md` (documento de transferencia autocontenido: estado, arquitectura, contratos, pruebas, riesgos, prohibiciones, rollback y decisiones D-1…D-3). F2A-1 cerrada y aprobada por el usuario en `3f75984`. F2A-2 se autorizó y se entregó después: ver §21 y `docs/fase2/F2A2_INFORME.md`.**
>
> **F2A-1 (2026-10-27, aprobada): núcleo geométrico experimental (`experimental/geometria/`, predicados exactos con expansiones, arreglo con vértices simbólicos, puntos homogéneos exactos en el ajuste) = oráculo en 31 casos + estrés 300 + 2000; pruebas en `tests/experimental/` (110) con `tests/run-experimental.sh` (aparte de `tests/node/` por una carrera latente de F1). Sin cambios en `src/`, pruebas, goldens ni huellas de F1. Informe `docs/fase2/F2A1_INFORME.md`. Lee §20.**
>
> **F2A-0 (2026-10-27, aprobada): oráculo geométrico independiente (`tests/lib/f2/`, aritmética racional exacta), 95 pruebas nuevas (`tests/node/f2-*`), documentación `docs/fase2/F2A0_00…07`. Sin cambios en `src/`, goldens ni huellas de F1. F2A-1 propuesta y NO autorizada (decisiones D-F2A1-1…5 en `F2A0_07` §7). Lee §19.**
>
> **F2.0 (2026-10-27, aprobada por el usuario como diagnóstico): diagnóstico geométrico entregado en `docs/fase2/` (índice `00_INFORME_F2.0.md`), scripts en `tools/f2/`; sin cambios en `src/`, goldens, huellas ni CEP. Esperando decisiones DP-1…DP-10 (`docs/fase2/08…` §5). Lee §18.**
>
> **Estado previo: A9 COMPLETADA (A9.0a–A9.6) y en verde; informe de cierre PC10: `docs/fase1/A9_INFORME.md`. La interfaz vive en `src/ui/{views,fold-controls,picking,controller}.js` y `src/app/actions.js` con texto idéntico; `main.js` = shell de 156 líneas; controles 148/148; huella vigente `dist-a9` (`main.js` `e5902a3c…`). **A9-CEP EJECUTADA el 2026-10-27 (autorización expresa y fechada) y REVERTIDA:** paridad idéntica con A8 real, GLB byte a byte (con arte, con la misma base previa que A8), diálogo real con KI-25, Shift/Alt+clic en el lienzo real sin `Pick error` (R13), 0 errores de consola, GPU Δ=0, rollback = snapshot previo. Observación O-1 (la base del documento anterior persiste y condiciona el GLB; comportamiento histórico) **registrada como KI-30** (defecto candidato). Limitación: GPU en real medida **sin artwork**. Informe: `docs/fase1/A9_VALIDACION_CEP_INFORME.md`. **F1 CERRADA por aprobación del usuario (2026-10-27). F2 NO iniciada: requiere autorización nueva.** Lee §2, §4, §11, §13–§17, `A9_INFORME.md` y `A9_VALIDACION_CEP_INFORME.md`.**

Documento **autosuficiente** para que otro agente (p. ej. Opus en un chat nuevo con contexto limpio) retome el trabajo sin el historial. Léelo completo antes de tocar nada. Idioma de trabajo con el usuario: **español**, explicaciones claras y breves, evidencia antes que afirmaciones.

## 1. Qué es esto
Tesseract es un plugin de Adobe Illustrator (panel CEP + three.js) que lee un troquel desde capas (corte/pliegue), lo pliega en 3D, proyecta arte Front/Back y exporta GLB. **V3** lo moderniza (geometría avanzada, plegado 3D, PBR, acabados, visor fluido, GLB/OBJ/PNG, abrir en Photoshop (PNG) y Dimension (GLB), rediseño UX/UI) conservando la funcionalidad actual. Illustrator es el único editor vectorial; se conserva CEP/Chromium y three.js (r132 hasta el spike PBR). **Fuera de alcance:** editor 2D de Tesseract Web, render fotográfico/path tracing, IA generativa.
Documento rector: `docs/PLAN_MAESTRO_V3.md` (8 fases 0–7, decisiones, compuertas, política de entregas).

## 2. Límites de modificación (NO negociables)
1. **No modificar la extensión instalada** (`/Library/Application Support/Adobe/CEP/extensions/tesseract`) ni escribir nada en `/Library/...`.
2. **No instalar V3 en la carpeta CEP del usuario** (`~/Library/Application Support/Adobe/CEP/extensions/`) sin autorización explícita y nueva del usuario. A 2026-10-23: **no autorizado**.
3. `reference/legacy-baseline/` es **solo lectura** (copia exacta del plugin instalado con huellas SHA-256). Nunca se edita ni se regenera.
4. **Desde A5 la fuente del build es `src/`** (módulos ES → un IIFE con esbuild). `panel/` aporta los estáticos del paquete CEP y su `main.js` queda **congelado como «referencia A1»** (baseline + parche A1), fijado por huellas (`tests/golden/panel.pins.json`); no se edita ni se empaqueta. Cambiar `src/` exige un paso aprobado y regenerar la huella vigente **`tests/golden/dist-a9.SHA256SUMS`** (desde A9.0b; `main.js` `e5902a3c…` al cierre de A9) solo después de verificar; las huellas históricas (**`dist-a8.SHA256SUMS`** de A8 —validada en CEP real, `4addceb7…`, reproducida desde `3ea0d8a` por «HISTÓRICO A8»—, `dist.SHA256SUMS` de A3/A4, **`dist-a5.SHA256SUMS`**, **`dist-a6.SHA256SUMS`** y **`dist-a7.SHA256SUMS`** de A5–A7, las tres validadas en CEP real; `panel.pins.json`, goldens y fixtures) **no se tocan**. **Desde A6 el motor geométrico vive en `src/core/`** (`engine.js` = contrato `GeometryEngine` v1 con solo `legacy`; `legacy/` = funciones con texto idéntico al vigente) y `main.js` lo usa solo vía `geometryEngine`. **Desde A7** el estado de dominio es el objeto sellado `S` (`src/app/state.js`, 26 campos) y la escena y el plegado viven en `src/scene/` (7 módulos) y `src/fold/` (2), como fábricas `createX(S, deps)` cableadas en `main.js` con los nombres de siempre; las 35 funciones movidas tienen **texto idéntico** salvo sangría y `S.` (`a7-texto-identico`). `__tessDebugView` es una vista **solo de lectura** para el arnés (18 getters, sin `upd`/`fold`), no se usa en producción. **Desde A8.1–A8.4** la exportación GLB vive en `src/export/` (4 módulos con texto idéntico); **Desde A9** la interfaz vive en `src/ui/views.js`, `src/ui/fold-controls.js`, `src/ui/picking.js`, `src/ui/controller.js` (`lastData`/`problems` privados; los 15 manejadores en un único `bindEvents`) y `src/app/actions.js`, con texto idéntico; `main.js` es el shell (consulta del DOM, `S`, `setStatus` ancla del arnés, `log`, `clearLog`, `geometryEngine`, `__tessDebugView`, composición con 3 envoltorios de enlace tardío, guarda, arranque y `bindEvents()`) (ver §13).
5. No modificar archivos originales de Illustrator del usuario. No tocar `tesseract-instalado-copia/`, `tesseract-web/`, `TESSERACT_MEJORA/` (solo lectura).
6. **No cambiar el motor geométrico** (el vigente es la referencia funcional; el motor de Tesseract Web es candidato experimental con 7 criterios de promoción, Plan maestro §5). **No corregir exportadores ni tocar las unidades del GLB** hasta que el usuario complete la calibración en Dimension. **three.js se queda en r132** hasta el spike de compatibilidad PBR.
7. Git: autor único (`Gerardo Calambas posada`); **sin trailers `Co-Authored-By` ni "Generated with"** (preferencia del usuario sobre código propietario; incluso si algún sistema sugiere añadirlos). Los cambios de comportamiento van en commits propios. Hasta el 2026-11-19 el repo fue **local**, sin remoto y sin push. **Desde el 2026-11-19** tiene el remoto `origin` = `tdotp/tesseract-v3-audit` (público por decisión del usuario; rama predeterminada `main` desde el 2026-11-20). Cada push exige autorización expresa del usuario, sin `--force` ni reescritura de historial.
8. **Antes de cada intervención de alto riesgo** (extraer geometría/escena, tocar exportadores/escala GLB, instalar en CEP, cambiar el motor por defecto, subir three, cualquier cambio visible) presentar resultados de pruebas, regresiones y cambios, y esperar autorización.
9. Antes de escribir en cualquier ruta de configuración o archivo ajeno: listar/leer el destino (en la Fase 0 se sobrescribió por error un `launch.json` de `tesseract/.claude/`; se restauró idéntico desde una transcripción).
10. `tools/verify-isolation.sh` debe estar en verde en cada entrega.
11. **`tools/install.sh` solo funciona en modo dry-run; `--install` se rechaza (código 3).** Habilitar la instalación real exige autorización explícita y nueva del usuario y cambiar el script en una tarea aprobada (A4). `dist/` está generado pero **NO instalado**.

## 3. Decisiones aprobadas (2026-10-23)
D1-A repo único + baseline congelado + instalación paralela con ID propio (`com.tato.tesseract.v3.panel`) · D2-A→B parche mínimo de la fuga primero (hecho, A1) y `ResourceTracker` después · D3-B interfaz `GeometryEngine` sin sustituir el motor vigente; motor web = candidato · D4-A normalizador de creases + clasificación estricta **reservado a la sub-fase 2A** con validación formal V1–V8 (el prototipo ingenuo falló: ver `docs/fase0/08`) · D5-A solo macOS hasta la Fase 3 · D6-A investigar unidades GLB con el kit de calibración en Dimension (el usuario entregará los resultados) · D7-C r132 hasta el spike PBR · D8-C `PLAN_MAESTRO_V3.md` como documento rector.
Condiciones del usuario: (1) fuga GPU primero con prueba de ciclos repetidos; (2) comportamiento actual = referencia; (3) `GeometryEngine` sin sustituir el motor; (4) motor web experimental; (5) normalización y clasificación estricta en 2A; (6) no tocar unidades GLB; (7) r132; (8) plan maestro rector con 8 fases e integraciones Photoshop/Dimension; (9) **KI-02: 12 errores del validador GLB = defecto pendiente, a corregir antes de habilitar Dimension**. El usuario entregará por separado los 3 GLB de calibración (resultados en Dimension) y el **corpus de troqueles reales**.
**Decisiones de cierre de Nivel 0 / PC4-preparación (usuario, 2026-10-23):** (1) KI-22 = defecto geométrico **crítico**, priorizado para **F2**; (2) fixtures y goldens históricos de A2/A3 **intactos** (congelados por huellas en `tests/golden/fixtures.pins.json`); (3) nueva familia de fixtures por extracción real de Illustrator a ×1,0 (`tests/fixtures/illustrator-real/`, golden `tests/golden/illustrator-real.golden.json`); (4) la discrepancia **13 vs 11 paneles** y su dependencia de escala queda registrada; (5) **no** corregir KI-22 con tolerancias ad hoc ni parches específicos de la Caja Botánica; (6) KI-10, KI-21 y KI-23 siguen documentados; (7) preparar **solo** A4; (8) no instalar sin autorización expresa; (9) no tocar `panel/`, baseline ni extensión instalada. Las intervenciones complejas de geometría/normalización/topología van a **Opus en chat nuevo** con este HANDOFF.
Gestión de agentes: las tareas de **alta complejidad** se hacen con **Opus en chat nuevo**; antes del cambio, `HANDOFF.md` actualizado (este documento). A2 se hizo con Sonnet.

## 4. Estado actual
| Fase/tarea | Estado |
|---|---|
| Fase 0 (auditoría) | Completada y aprobada |
| **A0** aislamiento · **A1** fuga GPU · **A2** caracterización · **A3** build IIFE + dry-run | Hechas y **aprobadas** (PC1, PC2, PC3; A3 = commit `b5a946e`) |
| **Validación Nivel 0 en Illustrator real** (sin instalar nada) | **EJECUTADA completa** (Illustrator 30.8.2, 16 ejecuciones de script sobre 6 documentos desechables, estado idéntico antes/después en todas). Informe: `docs/fase1/NIVEL0_INFORME.md`; diferencias: `NIVEL0_DIFERENCIAS_MAQUETA_VS_REAL.md`; evidencia: `docs/fase1/nivel0-real/`. Resultado: KI-10 confirmado; KI-04 reproducido con datos reales; nuevos KI-22 (escala) y KI-23 (PNG). Decisiones de cierre registradas (ver §3) |
| **A4 — primera carga del bundle en CEP real** | **EJECUTADO el 2026-10-23 (autorización expresa) y REVERTIDO.** Informe: `docs/fase1/A4_INFORME.md`; evidencia: `docs/fase1/a4-real/`. Resultado: carga a la primera en Illustrator 30.8.2 / CEP 12.1.1 / Chromium 99.0.4844.84; identidad y SHA-256 correctos; P-0…P-11 ✅ (reservas: arte a simple vista, visor externo, Shift+clic, memoria del proceso); 11 de 13 paneles (KI-04/22); GLB del CEP = GLB del baseline byte a byte; GPU Δ=0 (control positivo); 0 errores; rollback verificado (CEP, baseline e instalada intactos). **V3 NO está instalada ahora.** Pendiente: PC5 (decisión del usuario). Herramientas: `tools/a4/a4.sh` (install/rollback exigen `--autorizado-por-usuario=AAAA-MM-DD`), `cdp-run.mjs`, `a4-paridad.mjs`, `glb-baseline.mjs` |
| **A5 — refactorización estructural controlada (A5.0a–A5.5)** | **COMPLETADA el 2026-10-24** (autorizada por el usuario). Informe PC6: `docs/fase1/A5_INFORME.md`; propuesta: `docs/fase1/A5_PROPUESTA.md`; evidencia: `docs/fase1/a5/`. `src/` con `config/look`, `host/` (4 textos ExtendScript idénticos), `bridge/cep`, `bridge/fs`; geometría, plegado, escena, GLB y UI **sin cambios** en `src/main.js`. **Excepción documentada:** el primer build desde `src/` NO es idéntico byte a byte al de A4, solo por el comentario de ruta de esbuild (línea 3); normalizada esa línea, su SHA-256 = `bc260695…` (A4). KI-24 reproducido; KI-25 y KI-26 nuevos; todos preservados. **Pendiente: PC6** |
| **A5-CEP — validación corta del bundle A5 en Illustrator real** | **EJECUTADA el 2026-10-24 (autorización expresa) y REVERTIDA.** V-1…V-6 superados: identidad real con `main.js` = `70de82a8…`; extracción, GLB (2 poses) y GLB con arte **idénticos byte a byte a A4**; diálogo «Save GLB» **real** (4 guardados, 1 cancelado; KI-25 tal cual); textos ExtendScript recibidos = baseline; N0-B intacto; arte confirmado a simple vista por el usuario; 0 errores; rollback = snapshot previo. Incidencia de entorno: todas las extensiones (incl. Adobe Libraries) en gris en la primera sesión de Illustrator, resuelta reiniciando. Informe: `docs/fase1/A5_VALIDACION_CEP_INFORME.md`; evidencia: `docs/fase1/a5-real/` (fijada por `tests/node/a5-cep-evidencia.test.mjs`). **V3 NO está instalada ahora** |
| **A6 — motor geométrico tras `GeometryEngine` (A6.0a–A6.7)** | **COMPLETADA el 2026-10-25** (autorizada el 2026-10-24, decisiones D-A6-1…10). Informe PC7: `docs/fase1/A6_INFORME.md`; propuesta: `A6_PROPUESTA.md`; evidencia: `docs/fase1/a6/`. 23 funciones movidas a `src/core/legacy/` con **texto idéntico** (T2) + `validateGeometry` partida en `validateDieline` (cálculo) y presentación (D-A6-3) + `src/core/engine.js` (`createLegacyEngine`, sin selector). G2 por tres caminos (cargador, **módulo ES real**, bundle en Chrome): goldens, 11 de 13, log del motor, píxeles y **GLB byte a byte** (`737bcd23…`/`87aa2e4c…` = A4/A5 en real). Controles 46/46 (36 + 10 nuevos). Huella vigente `dist-a6` (`main.js` `6e36e325…`). Validación en CEP real **PREPARADA, NO ejecutada** (`A6_VALIDACION_CEP_PROCEDIMIENTO.md`). **Pendiente: PC7** |
| **A6-CEP — validación corta del bundle A6 en Illustrator real** | **EJECUTADA el 2026-10-25 (autorización expresa y fechada) y REVERTIDA.** Identidad real `main.js` = `6e36e325…`; `a6-comparar-paridad` → **PARIDAD IDÉNTICA** con la evidencia real de A5 en caja (N0-A) y arte (N0-B); extracciones y GLB (`737bcd23…`, `87aa2e4c…`, arte `b4973a54…`) **= A5 byte a byte**; 0 errores; N0-B intacto; rollback = snapshot previo; el usuario confirmó que «Tesseract V3» desapareció y el original funciona. Observación del usuario: el hueco de N0-B no se recorta = **KI-06** (preexistente, no regresión; primera confirmación visual en real). Incidencia: el panel no cargó en la primera sesión de Illustrator (como en A5), se resolvió reiniciando. Informe: `docs/fase1/A6_VALIDACION_CEP_INFORME.md`; evidencia: `docs/fase1/a6-real/` (fijada por `tests/node/a6-cep-evidencia.test.mjs`). **V3 NO está instalada ahora** |
| **A7 — estado, escena y plegado (A7.0a–A7.7)** | **COMPLETADA el 2026-10-26** (autorizada el 2026-10-25, ejecución autónoma; decisiones en `A7_PROPUESTA.md` §12 bis: **sin `ResourceTracker`**, vista de depuración solo de lectura, código muerto intacto, KI-27 solo registrado). Informe PC8: `docs/fase1/A7_INFORME.md`; evidencia: `docs/fase1/a7/`. `main.js` 1857 → 1078 líneas. Equivalencia: 71 funciones = `2939dbc` salvo sangría y `S.`; bundle A6→A7 131/131 funciones idénticas; píxeles, escena, inventario ordenado, L1–L3, log, GLB byte a byte, GPU Δ=0 (soak). Controles **57/57** (46 + 11). Rendimiento dentro del ruido (±5 %). Huella vigente `dist-a7` (`main.js` `9784ec70…`). Validación en CEP real: ver fila siguiente. **Pendiente: PC8** |
| **A7-CEP — validación corta del bundle A7 en Illustrator real** | **EJECUTADA el 2026-10-26 (autorización expresa y fechada) y REVERTIDA.** Identidad real `main.js` = `9784ec70…`, consola 0 errores, el panel cargó a la primera (sin reiniciar). `a6-comparar-paridad` → **PARIDAD IDÉNTICA** con la evidencia real de A6 en caja (N0-A) y arte (N0-B); extracciones y GLB (`737bcd23…`, `87aa2e4c…`, arte `b4973a54…`) **= A6 byte a byte**; **GPU en real: «SIN CRECIMIENTO ACUMULATIVO»** (Δ=0 desde el ciclo 2; el ciclo 1 solo libera: buffers −80, VAO −20, más que −8/−2 de A4; sin arte); N0-B intacto; rollback = snapshot previo; el usuario confirmó que «Tesseract V3» desapareció y el original funciona. Usuario: forma, colores y plegado bien; el hueco no se recorta = **KI-06** (preexistente, no regresión). Informe: `docs/fase1/A7_VALIDACION_CEP_INFORME.md`; evidencia: `docs/fase1/a7-real/` (fijada por `tests/node/a7-cep-evidencia.test.mjs`). **V3 NO está instalada ahora** |
| **A8 — exportación GLB (A8.0a–A8.5)** | **COMPLETADA el 2026-10-26** (A8.0a–A8.3 con autorización parcial; A8.4–A8.5 en un chat nuevo de Opus High, sin ampliar alcance). Commits `92e2511` propuesta · `c7dee4b` A8.0a · `5509e84` A8.0b · `bf5360f` A8.1 · `6494f94` A8.2 · `6e316d2` A8.3 · `5d40093`/`b490c27` punto de control y handoff · **`7c95b0b` A8.4** (`glb-builder.js`) · A8.5 (ver `git log -1`). Informe PC9: `docs/fase1/A8_INFORME.md`; evidencia: `docs/fase1/a8/`. 8 funciones con texto idéntico en 4 módulos de `src/export/`; `main.js` 1078 → 830 líneas; bundle A7→A8 141/141 funciones idénticas; **N1: GLB sin arte = Illustrator real byte a byte**; con arte: estructural idéntico y 0 píxeles distintos, **binario solo en CEP real**; controles **108/108**; huella vigente `dist-a8` (`main.js` `4addceb7…`). **Pendiente: PC9** |
| **A8-CEP — validación corta del bundle A8 en Illustrator real** | **EJECUTADA el 2026-10-26 (autorización expresa y fechada) y REVERTIDA.** Identidad real `main.js` = `4addceb7…`, consola 0 errores, el panel cargó a la primera. `a6-comparar-paridad` → **PARIDAD IDÉNTICA** con la evidencia real de A7 en caja (N0-A) y arte (N0-B); extracciones y GLB (`737bcd23…`, `87aa2e4c…`) **= A7 byte a byte** y **GLB con arte `b4973a54…` = A7 byte a byte** (cierra la igualdad binaria que headless no podía probar); diálogo «Save GLB» **real**: guardar = `737bcd23…` con `err 0`, cancelar sin escritura, **KI-25 intacto**, scripts ExtendScript = baseline; GPU Δ=0 en 3 ciclos; N0-B intacto; rollback = snapshot previo; el usuario confirmó el arte a simple vista (hueco = KI-06) y que «Tesseract V3» desapareció y el original funciona. Informe: `docs/fase1/A8_VALIDACION_CEP_INFORME.md`; evidencia: `docs/fase1/a8-real/` (fijada por `tests/node/a8-cep-evidencia.test.mjs`). **V3 NO está instalada ahora** |
| **A9 — interfaz, orquestación y manejadores (propuesta)** | **PROPUESTA APROBADA el 2026-10-26** (D-A9-1…16 = recomendadas, `A9_PROPUESTA.md` §16.1 y §17). Precheck en `3ea0d8a`: `run-all.sh --mutations --soak` TODO EN VERDE (Node 533 con 1 omitida, navegador 56+13+31+4+6+3+7, controles 108/108; `docs/fase1/a9/run-all-precheck-3ea0d8a.txt`); mapa de dependencias de `main.js` en `docs/fase1/a9/mapa-dependencias-main-3ea0d8a.json`. **Sin código de A9 todavía** |
| **A9 Bloque 1** (A9.0a caracterización H1–H6 · A9.0b andamiaje · A9.1 `ui/views.js` · A9.2 `app/actions.js`) | **COMPLETADO el 2026-10-27** (chat nuevo de Opus High). Commits `4034b05` A9.0a · `e3614d3` A9.0b · `1b056f5` A9.1 · `7c2ad11` A9.2 · cierre documental (ver `git log -1`). Informe: **`docs/fase1/A9_PUNTO_DE_CONTROL.md`**; evidencia: `docs/fase1/a9/`. `run-all.sh --mutations --soak` TODO EN VERDE tras cada paso; controles 108 → **135** (2 lagunas declaradas); 9 + 3 funciones con texto idéntico; bundle 144/144 funciones idénticas; GLB sin arte byte a byte, con arte estructural + 0 píxeles; rendimiento OK (un «investigar» bimodal en A9.1 resuelto con 20 corridas); **KI-29** registrado (Alt+clic), sin corregir. **Parada obligatoria: no se inició A9.3** |
| **A9 Bloque 2** (A9.3 `ui/fold-controls.js` · A9.4 `ui/picking.js` · A9.5 `ui/controller.js` · A9.6 cierre) | **COMPLETADO el 2026-10-27**: `674520e` A9.3 · `d462c79` A9.4 · `c41e1a5` informe intermedio · `a05c0f4` A9.5 · A9.6 (ver `git log -1`). **Informe PC10: `docs/fase1/A9_INFORME.md`**. 25 funciones y 15 manejadores con texto idéntico; bundle 143 idénticas + 1 renombrado de esbuild declarado + manejadores idénticos; H1–H6 y soak idénticos; Shift/Alt+clic sin `Pick error`, KI-29 tal cual; GLB sin arte byte a byte; controles 108 → **148**; rendimiento OK. Ajuste del cargador solo para `src` (D-A9-5) |
| **A9-CEP** — validación corta del bundle A9 en Illustrator real | **EJECUTADA el 2026-10-27 (autorización expresa y fechada) y REVERTIDA.** Identidad real `main.js` = `e5902a3c…`, el panel cargó a la primera, consola de toda la sesión 0 errores y **ningún `Pick error`**. Caja N0-A → **PARIDAD IDÉNTICA** con A8 real; extracciones y GLB sin arte (`737bcd23…`, `87aa2e4c…`) **= A8 byte a byte**; diálogo real: guardar `737bcd23…` `err 0`, cancelar sin escritura, **KI-25 intacto**, scripts = baseline. **Shift+clic y Alt+clic en el lienzo real** (usuario; Alt como primer clic tras reconstruir; cada cambio de base, una reconstrucción) y, con entrada CDP de confianza, Shift como primer clic, Escape, pestañas y Debug. GPU Δ=0 en 3 ciclos. Arte N0-B con la base previa de A8 (P0): paridad idéntica y **GLB con arte `b4973a54…` byte a byte**; N0-B intacto; el usuario confirmó el arte (perforación = KI-06). **O-1:** la primera pasada de arte dio `9e8dd2e5…` porque heredó la base de V-6 (P3 → por defecto P1 en N0-B); reproducido en los dos sentidos; mismo código en el baseline ⇒ registrado como **KI-30** (defecto candidato), no corregido. GPU medida sin artwork. Rollback = snapshot previo. Informe: `docs/fase1/A9_VALIDACION_CEP_INFORME.md`; evidencia: `docs/fase1/a9-real/` (fijada por `tests/node/a9-cep-evidencia.test.mjs`). **V3 NO está instalada ahora** |
| **F2.0 — diagnóstico KI-22, contrato y plan F2A** | **ENTREGADA el 2026-10-27** (Opus High). `docs/fase2/00…08` + `evidencia/`; `tools/f2/` (5 scripts + `lib/`). Primera divergencia = E3 (troceado, `pointOnSeg`); KI-22 = D1 (tolerancia ≈ geometría real de 0,5 mm) + D2 (adyacencia estricta/conectividad, KI-04); oráculo independiente = 13 paneles. Batería `run-all.sh` en verde. **Pendiente: decisiones DP-1…DP-10** |
| **F2A-0 — oráculos, fixtures y pruebas** | **ENTREGADA el 2026-10-27** (autorizada: DP-1…DP-10). Oráculo exacto independiente; 13 paneles candidatos con área exacta, 12 adyacencias y asignación de cada crease en las 3 extracciones; metamórficas exactas/double; histórico del legacy separado; KI-31…KI-34 registrados. `docs/fase2/F2A0_00_INFORME.md` |
| **F2A-1 — núcleo geométrico experimental** | **ENTREGADA el 2026-10-27** (autorización condicionada, puntos 1–5). `experimental/geometria/` (5 módulos, 434 líneas, sin dependencias); núcleo = oráculo en 22 sintéticos, 9 configuraciones reales, 40 metamórficas y estrés 300 + 2000; más rápido que el legacy en 7/10 casos. `docs/fase2/F2A1_INFORME.md` |
| **F2A-2 — adaptador a `PanelModel` v1 y árbol de plegado experimentales** | **ENTREGADA el 2026-10-27** (autorizada). `experimental/plegado/` (247 líneas); 199 pruebas nuevas en `tests/experimental/`; comparación con el legacy clasificada; rendimiento y memoria; Chromium 99 por empaquetado + Chrome headless. `docs/fase2/F2A2_INFORME.md` |
| **F2A-2R — correcciones H-01 y H-02 de la auditoría** | **ENTREGADA el 2026-10-27** (autorizada). `arbol.js` corregido; 13 pruebas nuevas y 6 sustituidas con evidencia; antes/después 33 de 42 idénticos. `docs/fase2/F2A2R_INFORME.md` |
| **F2A-2P — optimización de adyacencias y ciclos (D-F2A2R-3)** | **ENTREGADA el 2026-10-27**. Solo `arbol.js`; equivalencia 788/788; criterio 5: 3/10. `docs/fase2/F2A2P_INFORME.md` |
| **F2A-3 — propuesta de integración controlada** | **PROPUESTA ENTREGADA el 2026-10-28** (solo diseño y pruebas de contrato). `docs/fase2/F2A3_PROPUESTA.md`; decisiones D-F2A3-1…10 |
| Implementar F2A-3, integrar el núcleo, instalar o recargar V3 en CEP | **NO iniciadas y NO autorizadas** |

## 5. Commits y archivos relevantes
Commits locales (ver `git log --oneline`): `296db0f` A0 · `76a85ab` herramienta de ciclos · `6b76385` A1 (parche de fuga; único cambio de `panel/main.js`) · `980ed42` plan maestro/known issues/informe PC1 · `25401c3` A2 · commit de A3 (ver `git log -1`).
```
HANDOFF.md                         este documento
docs/PLAN_MAESTRO_V3.md            documento rector · docs/KNOWN_ISSUES.md  KI-01…KI-23 + cobertura de pruebas
docs/fase0/00–09                   auditoría, arquitectura, riesgos, baseline, decisiones D1–D8, estimación
docs/fase1/A0_A1_INFORME.md        PC1 · docs/fase1/A2_INFORME_CARACTERIZACION.md  PC2
docs/fase1/PROCEDIMIENTO_VALIDACION_ILLUSTRATOR.md   niveles 0/1/2 (Nivel 0 ejecutado; 1/2 NO)
docs/fase1/NIVEL0_INFORME.md · nivel0-real/   informe, evidencia cruda y registro de diferencias del Nivel 0 real
reference/legacy-baseline/         copia congelada del plugin instalado (+ reference/legacy-baseline.SHA256SUMS)
panel/                             copia de trabajo aislada (baseline − main.js.bak + parche A1)
tests/                             batería A2 (README propio): node/, browser/, lib/, fixtures/, golden/, tools/, run-all.sh
tools/a4/                          A4 preparado: a4.sh (instalación aislada con autorización, verify, diagnose, rollback) y cdp-run.mjs · docs/fase1/A4_PROCEDIMIENTO.md
tests/fixtures/illustrator-real/ · tests/golden/illustrator-real.golden.json · fixtures.pins.json   familia ×1,0 de Illustrator real y huellas de los históricos
tools/verify-isolation.sh          guarda de aislamiento (`--a4-instalado` solo para A4 autorizado) · tools/illustrator/*.jsx  scripts para Illustrator real (sin instalar) · run-nivel0.mjs  orquestador (osascript; solo documentos N0-*)
tools/build/build.mjs · tools/install.sh   build del bundle IIFE (→ dist/, no versionado) · instalador SOLO dry-run
package.json · pnpm-lock.yaml      esbuild 0.28.2 exacta (única dependencia; solo desarrollo)
third_party/THIRD_PARTY_NOTICES.md · third_party/licenses/    avisos y licencias
tools/baseline/                    sondas de rendimiento, arnés (setup_harness.py), kit GLB de calibración (glb_units_test/), resultados de Fase 0/1
```
Código del plugin: fuente `src/` (mapa en `docs/fase1/A6_INFORME.md` §3: `main.js` 1 857 líneas — DOM, estado, escena, plegado, arte, GLB, UI — + `core/engine.js` + `core/legacy/` (8 módulos del motor) + `config/`, `host/`, `bridge/`); referencia congelada `panel/main.js` (2 691 líneas; mapa de responsabilidades en `docs/fase0/02_MAPA_DEPENDENCIAS_PLUGIN.md`, anexo A de `A5_PROPUESTA.md` y §3 de `A6_PROPUESTA.md`).
Commits de A5: `bafe4d3` propuesta · `eda0ed5` A5.0a · `ab21f5e` A5.0b · `584282b` A5.1 · `23a1e3d` A5.2 · `5825452` A5.3 · `2d8ad55` A5.4 · A5.5 (ver `git log -1`).
Commits de A6: `09dc069` propuesta · `083cd7e` A6.0a · `8585aaf` A6.0b · `68a4960` A6.1 · `20f5f25` A6.2 · `c6e9abb` A6.3 · `ee13177` A6.4 · `62cbb56` A6.5 · `26a1479` A6.6 · `9f66015` A6.7 · `2939dbc` A6-CEP.
Commits de A8: `92e2511` propuesta · `c7dee4b` A8.0a · `5509e84` A8.0b · `bf5360f` A8.1 · `6494f94` A8.2 · `6e316d2` A8.3 · `5d40093` punto de control · `b490c27` handoff · `7c95b0b` A8.4 · `dda36a3` A8.5 · A8-CEP (ver `git log -1`). Archivos: **`A8_VALIDACION_CEP_INFORME.md`**, `docs/fase1/a8-real/` (evidencia real), `docs/fase1/A8_PROPUESTA.md`, `A8_PUNTO_DE_CONTROL.md`, `A8_HANDOFF_A84.md`, **`A8_INFORME.md`** (PC9), **`A8_VALIDACION_CEP_PROCEDIMIENTO.md`**, `docs/fase1/a8/` (evidencia), `src/export/`, `tests/browser/a8.test.mjs`, `tests/node/a8-*.test.mjs`, `tests/lib/a8.mjs`, `tests/golden/{dist-a8.SHA256SUMS,glb-structure.golden.json,a8.pins.json}`, `tests/tools/{a8-perf.mjs,a8-equivalencia.sh}`.
Commits de A9: `485deef` propuesta y handoff · `4034b05` A9.0a · `e3614d3` A9.0b · `1b056f5` A9.1 · `7c2ad11` A9.2 · `5d259ee` punto de control del Bloque 1 · `674520e` A9.3 · `d462c79` A9.4 · `c41e1a5` informe intermedio · `a05c0f4` A9.5 · A9.6 cierre (ver `git log -1`). Archivos de A9.5–A9.6: `src/ui/controller.js`, `tests/tools/a9-manejadores-bundle.mjs`, `tests/node/a9-cep-preparacion.test.mjs`, **`docs/fase1/A9_INFORME.md`**, **`docs/fase1/A9_VALIDACION_CEP_PROCEDIMIENTO.md`**, `docs/fase1/a9/equivalencia-final*.json|txt`. Archivos nuevos de A9.3–A9.4: `src/ui/fold-controls.js`, `src/ui/picking.js`, `tests/tools/a9-bundle-eq.mjs`, **`docs/fase1/A9_PUNTO_DE_CONTROL_A9.4.md`**. Archivos: `docs/fase1/A9_PROPUESTA.md`, `docs/fase1/A9_HANDOFF.md`, **`docs/fase1/A9_PUNTO_DE_CONTROL.md`**, `docs/fase1/a9/` (baterías, texto, equivalencia, rendimiento, GLB, inventario de patrones), `src/ui/views.js`, `src/app/actions.js`, `tests/browser/a9.test.mjs`, `tests/lib/a9.mjs`, `tests/node/a9-*.test.mjs`, `tests/tools/{a9-perf.mjs,a9-equivalencia.sh}`, `tests/golden/{ui-a9.golden.json,a9.pins.json,dist-a9.SHA256SUMS}`.
Commits de A7: `db5e592` propuesta · `41e3fe2` A7.0a · `af7090a` A7.0b · `67d698d` A7.1 · `e84758c` A7.2 · `2336ef6` A7.3 · `30d3047` investigación de rendimiento A7.3 · `a1ad1c2` A7.4 · `7f12fbc` A7.5 · `962b381` A7.7 · A7-CEP (ver `git log -1`).

## 6. Pruebas ejecutadas y resultados (**cierre de A8 (A8.5), 2026-10-26: ver `docs/fase1/A8_INFORME.md` §5 y §13 (batería final `docs/fase1/a8/run-all-cierre-A8.txt`). Cierre de A8.4: `run-all.sh --mutations --soak` TODO EN VERDE — Node 520 (519 + 1 omitida), navegador 56 + 13 + 31 + 4 + 6 + 3 + 7, controles negativos 57 + 45 + 6 = 108/108.** Antes, **cierre de A8.3, 2026-10-26: `run-all.sh --mutations --soak` TODO EN VERDE — Node 519 (518 + 1 omitida), navegador 56 + 13 (`a7`) + 31 (`a8`) + 4 + 6 + 3 + 7, controles negativos 54 + 43 + 6 = 103/103; detalle en `docs/fase1/A8_PUNTO_DE_CONTROL.md` §3–§5.** Antes, **cierre de A7, 2026-10-26: `run-all.sh --mutations --soak` TODO EN VERDE — ver `docs/fase1/A7_INFORME.md` §5**; nuevas: `browser/a7.test.mjs` (inventario ordenado de escena con golden desde el baseline, L1–L3), `node/a7-*.test.mjs`, `tools/a7-perf.mjs`, `tools/a7-bundle-eq.mjs`. Antes, tras A6-CEP, 2026-10-25: Node **416** (415 + 1 omitida) con `a6-cep-evidencia` 4/4. Cierre de A6: `tests/run-all.sh --mutations --soak` → TODO EN VERDE: Node 412 (1 omitida a propósito) · navegador 56/56 con --soak · Chromium-99 4/4 · puente CEP 6/6 · a5-observar 3/3 · A4-CDP 7/7 · controles negativos 46/46 (22 Node + 18 navegador + 6 bundle). Detalle en `docs/fase1/A6_INFORME.md` §5; lo que sigue es el estado al cierre de A5)
- **Tres objetivos** en todas las baterías: baseline congelado · `panel/` = referencia A1 congelada · `src/` (Node, por texto + módulos) y **bundle** construido desde `src/` (navegador).
- **Node:** **330/330** (233 previas + 72 sobre el objetivo `src` + build histórico + `host-scripts` 5 + `bridge-cep` 4 + `bridge-fs` 10 + `a5-limites` 5).
- **Navegador:** `browser.test.mjs` 44/44 (48 con `--soak`) · **`bridge.test.mjs` 6/6 (nuevo: 30 casos del puente CEP × 3 versiones)** · `chromium99.test.mjs` 4/4 · `a4-cdp.test.mjs` 7/7. GLB byte a byte, píxeles, escena, interacciones y GPU Δ=0 idénticos al baseline/referencia A1 en cada paso de A5.
- **Controles negativos: 36/36** (14 Node + 16 navegador + 6 bundle), aplicados a **copias de `src/`** (`TESS_SRC_DIR`, `TESS_DIST_ENTRY`, `TESS_BUILD_ENTRY`); `TESS_DIST_FROM` / `--src <carpeta>` construyen desde una carpeta de plugin completa (p. ej. el baseline sin A1).
- **Build:** `node tools/build/build.mjs` (entrada `src/main.js`, estáticos `panel/`); huella vigente `tests/golden/dist-a5.SHA256SUMS` (`main.js` `70de82a8…0701`); `--src panel` reproduce exactamente la histórica `dist.SHA256SUMS` (A4, `bc260695…`). Instalador: solo dry-run.
- **Aislamiento:** `verify-isolation.sh` verde en cada paso; baseline 15/15; referencia A1 14/14; V3 no instalado (CEP de usuario: solo `TesserArt_Validator`).
- Historial previo (A2–A4): `docs/fase1/A2_INFORME_CARACTERIZACION.md`, `A3_INFORME_BUNDLE.md`, `A4_INFORME.md`.

## 7. Hallazgos clave (detalle en `docs/KNOWN_ISSUES.md`)
KI-01 fuga GPU: **corregida en la copia aislada**; pendiente confirmar en Illustrator real (puerta para Fase 3). **KI-02: GLB con 12 errores del validador Khronos (normales de longitud 0 en `mesh_9` y `mesh_30`) — pendiente antes de Dimension; en A2 NO se reprodujo con los fixtures del arnés (16 GLB, 0 normales nulas): solo existe en el GLB de evidencia; falta el documento/pose de origen.** KI-03 GLB en mm (spec: metros; sin calibrar en Dimension). **KI-04 (nuevo en A2): causas raíz medidas** — la adyacencia estricta pierde un panel ante cualquier T de creases (reproducción mínima exacta: 2 paneles, 1600 de 3200 mm²) y el troquel real tiene 8 pares de extremos a 0.497–0.501 mm que caen a ambos lados del corte de 0.5 mm. KI-17…20: pliegues que no alcanzan pierden material (0.3 mm ⇒ −0.75 %), tolerancia lateral real de las T ≈ 2.5 mm, paneles < 4 mm² o delgados se descartan en silencio. **KI-10 (grupos anidados rompen la extracción; subcadena «Studies») CONFIRMADO en Illustrator real (Nivel 0).** **KI-22 (CRÍTICO, prioridad F2; nuevo, Nivel 0): el motor depende de la escala absoluta — la misma Caja Botánica da 13 paneles a ×0.75 y 11 a ×1.0, sin avisos; el fixture de A2 derivado del SVG estaba a ×0.75 (px CSS), la extracción real de Illustrator coincide con la salida real del plugin (11 de 13): KI-04 reproducido de extremo a extremo.** **KI-23:** PNG de arte con artboard redondeado a pt (3176×2264, no 3175×2268). **KI-21 (nuevo):** el script de arte del plugin no restaura el artboard activo si una exportación falla. A3: la base inicial de la interfaz es P0 (no el panel mayor); el bundle es funcionalmente idéntico a `panel/`. El arte simulado de las pruebas se hizo determinista (sin texto en el canvas): el GLB con arte de las pruebas pasó de ≈18.2 MB a ≈16.5 MB (las cifras de A2 no son comparables).

**A8 (2026-10-26):** ningún defecto cambia; **KI-28** registrado, **pendiente de confirmación** (`Math.max.apply(null, idxOut)` en `buildExportSceneMeshes`: ≥ 125 000 índices en una malla ⇒ `RangeError` en Node/V8; límite en Chromium 99 [NO VERIFICADO]; máximo real 120 índices; **no se corrige**).

**A7 (2026-10-26):** ningún defecto cambia; **KI-27** registrado como hallazgo **pendiente de confirmación** (textura frontal no liberada si la trasera falla en «Refresh Artwork»; sin efecto GPU [INFERENCIA]); laguna de `userData.center` cubierta.

**A5 (2026-10-24):** **KI-24** reproducido (cambiar el stock antes de 3D ⇒ `ReferenceError: buildChildrenOfMap is not defined`); **KI-25** (el mensaje final del GLB sobrescribe el resultado, también al cancelar); **KI-26** («Artwork load failed: undefined»). Todos preservados y protegidos por mutación.

## 8. Pendientes y riesgos
- **Bundles A4, A5, A6, A7 y A8 cargados y validados en CEP real** (y revertidos). Pendiente en real: fuga GPU **con arte**, rendimiento/FPS, Shift+clic, validador Khronos, Windows (ver `A8_VALIDACION_CEP_INFORME.md` §6).
- ~~A8: igualdad binaria del GLB con arte solo en CEP real~~ (superado: A8-CEP el 2026-10-26, `b4973a54…` byte a byte).
- ~~El bundle de A5 no se ha cargado en CEP real~~ (superado: A5-CEP el 2026-10-24).
- **Probado en Illustrator real: solo el Nivel 0** (extracción, inventario, exportación de arte vía ExtendScript, sin instalar nada). **No probado:** el panel en CEP real (Nivel 1/2, requiere autorización), la rama de fallo de KI-21, el permiso de macOS del Escritorio y troqueles/documentos de trabajo reales. Los resultados de navegador son piso optimista (Chromium 152/M1 Max vs Chromium 99 de CEP).
- **Bundle no cargado en CEP real:** compatibilidad con Chromium 99 respaldada por análisis estático + ejecución con APIs reducidas, no por Chromium 99 auténtico.
- Esperar del usuario: resultados de los 3 GLB en Dimension (D6), corpus de 8–10 troqueles reales (D4/2A), autorización de instalación cuando proceda, validaciones en Illustrator (G1/G3).
- Reproducir KI-02 en la batería (necesita el documento/pose que generó el GLB de evidencia, o un fixture con triángulos degenerados).
- KI-12 (botón PNG oculto) y KI-14 sin prueba; KI-15 (paneles negros) no reproducido.
- Windows sin evidencia (D5). Fechas de retiro de CEP/UXP sin verificar.
- Si el usuario cambia de portátil/entorno: la batería de navegador necesita Google Chrome (`CHROME_BIN`) y Node ≥ 22; para regenerar fixtures derivados hace falta una **copia construida** de `tesseract-web` (nunca construir dentro del original).

## 9. Entorno (máquina del usuario)
macOS (Darwin 25.6), Illustrator 2026 = 30.8.2, CEP 12 con CEF rama 4844 = **Chromium 99**, Photoshop 27.11.0, Adobe Dimension 4.1.9, Node v24.12, Google Chrome instalado, `PlayerDebugMode=1` para CSXS 11/12. `tesseract-web`: HEAD `c0aeb34` (propietario; referencia, no se modifica).

## 10. Cómo ejecutar
```bash
cd "Tesseract v3"
tools/verify-isolation.sh                  # aislamiento
tests/run-all.sh                           # todo (≈3 min); --mutations (+controles negativos), --soak (+25 ciclos)
node --test 'tests/node/*.test.mjs'        # solo Node (≈2 s)
node tests/tools/analyze-dieline.mjs <troquel.json>   # análisis de un troquel nuevo (corpus)
```

## 11. Siguiente tarea
**PUNTO DE RECUPERACIÓN: `docs/fase2/F2A3_HANDOFF.md`. Siguiente paso posible: implementar I-1 (`experimental/integracion/motor-v1.js`) e I-2 (`experimental/integracion/selector.js`) SOLO con autorización expresa en el chat nuevo; I-3…I-7, F2B e integración en producción no autorizadas.**
**F2A-3 PROPUESTA (2026-10-28): esperar la aprobación de `docs/fase2/F2A3_PROPUESTA.md` (decisiones D-F2A3-1…10, §11). No implementar nada de F2A-3 sin autorización nueva; publicar estos commits para auditoría requiere otra autorización.**
**F2A-2P ENTREGADA (2026-10-27): revisión pendiente; decisiones D-F2A2P-1…3 en `docs/fase2/F2A2P_INFORME.md` §12. F2A-3 sin autorización hasta evaluar la optimización y resolver las decisiones de contrato para integrar el motor.**
**F2A-2R ENTREGADA (2026-10-27): segunda revisión independiente pendiente; decisiones D-F2A2R-1…4 en `docs/fase2/F2A2R_INFORME.md` §10. No iniciar F2A-3, F2B ni integración sin autorización.**
**F2A-2 ENTREGADA (2026-10-27): esperar la revisión del usuario y las decisiones D-F2A2-1…10 de `docs/fase2/F2A2_INFORME.md` §10. F2A-3, F2B e integración del motor experimental en producción: NO autorizadas.**
**F2A-1 ENTREGADA (2026-10-27): esperar la revisión del usuario y las decisiones D-1…D-3 de `docs/fase2/F2A1_INFORME.md` §9. Lo siguiente, solo con autorización expresa: F2A-2 (adaptador a `PanelModel` v1 y plegado, validado sin integrar). Integrar el núcleo en Tesseract V3 NO está autorizado.** Antes: F2A-0 entregada y aprobada. Antes: F2.0 entregada y aprobada (DP-1…DP-10 decididas el 2026-10-27). Antes (histórico): F1 CERRADA (aprobada el 2026-10-27). Con autorización nueva: F2/2A (KI-22) o F7 (UX: KI-29, KI-30 —decidir el contrato de la base entre documentos—, deuda de formato de `main.js`). **No autorizado:** instalar V3, F2, corregir defectos, tocar goldens/huellas históricas, push. Gotchas de A9: re-escanear los patrones de mutación tras cualquier movimiento de código; no citar en comentarios código que busque un patrón; `a9-equivalencia` declara renombrados de esbuild; `a9-perf` bimodal (20 corridas); cargador: sangría 2 solo para `src`; no escribir `//` en mitad de una línea al parchear pruebas.
**No autorizado:** geometría/plegado, escena/materiales/artwork, three (r132), corregir defectos conocidos (KI-24/25/14/12 incluidos), tocar goldens/huellas históricos (`dist-a8` y anteriores), cambiar `setup_harness.py`, `window.__dbg` o `__tessDebugView`, instalar V3 en Illustrator, modificar el plugin original, A9 Bloque 2, A9-CEP, F2/2A, push/deploy. Gotchas: los controles de texto de A8 corren solo contra N4 (`mutN4`); `material.version` crece sin exportar (bucle continuo KI-11); Chrome headless no reproduce los bytes PNG de CEP (los píxeles sí); medir rendimiento **antes** de commitear (≥ 10 corridas; si hay un «investigar», repetir con 20: la mediana de 10 puede ser bimodal); el `find` del shell interactivo es `bfs` y `grep` es `ugrep`; el cargador de N4 carga `src/export/` en el orden de composición de `main.js` (`MODULE_ORDER`), no en el alfabético; mientras `dist/SHA256SUMS` ≠ la huella vigente, cada archivo de prueba reconstruye `dist/` y en paralelo puede romper a otro (regenera la huella solo tras verificar y vuelve a correr); la batería completa tarda ≈ 50 min (lanzarla desacoplada y esperar el marcador `EXIT=`); en `mutation-check-*.sh` el archivo de prueba va **antes** de cualquier comentario en la línea `run`; antes de instalar en CEP (solo con autorización) los registros de `tests/results/a4/` se apartan a `tests/results/a4-ejecucion-<fecha>/`.
**Con autorización nueva y por separado:** cualquier instalación en CEP (`tools/a4/a4.sh` exige `--autorizado-por-usuario=AAAA-MM-DD`), A8-CEP, A9 (UI), F2/2A (KI-22). **Tareas de alta complejidad: Opus** con este documento, los commits y las evidencias.
**Cómo se reproduce el Nivel 0** (solo con autorización, Illustrator abierto sin documentos): `node tools/illustrator/run-nivel0.mjs preflight|minimal|rest` → JSON en `tests/results/nivel0-real/` (ignorado por git) y `node tests/tools/nivel0-analizar.mjs <carpeta> --out <dir>`. El orquestador solo abre copias en `/tmp` de los SVG `N0-*`, cierra sin guardar y aborta ante cualquier anomalía. La sub-fase 2A depende además del corpus de troqueles del usuario.

## 12. Estilo de trabajo acordado con el usuario
Entregas verificables con puntos de control; cada informe incluye cambios, pruebas, regresiones, riesgos y límites (qué NO se probó); declarar con honestidad cualquier error propio; etiquetar evidencia ([MEDIDO]/[CONFIRMADO]/[INFERENCIA]/[NO VERIFICADO]); no avanzar a la siguiente intervención de alto riesgo sin autorización.

## 13. Arquitectura vigente de `src/` (A5–A8.4)
```
src/
  main.js            156 l. (830 tras A8, 779 tras A9.1, 724 tras A9.2, 454 tras A9.3, 419 tras A9.4)  shell: consulta del DOM, S, setStatus (ancla), log, clearLog, geometryEngine,
                     __tessDebugView, raíz de composición con 3 envoltorios de enlace tardío, guarda «UI mismatch», arranque y bindEvents()
  ui/controller.js   createController(S, deps): lastData y problems privados, applyMaterialPreset (KI-24), resetValidationUI, validateGeometry, render2D, bindEvents (15 manejadores) (A9.5)
  ui/fold-controls.js createFoldControls(S, deps): 7 funciones de plegado (buildFoldUI, setBasePanel…), 6 widgets privados (A9.3)
  ui/picking.js      createPicking(S, deps): pickPanelFromEvent, pickCreaseFromEvent (A9.4; KI-29 sin corregir)
  ui/views.js        createViews(S, deps): 9 funciones de presentación, interactionMode privado (A9.1)
  app/actions.js     createActions(S, deps): refreshArtwork, exportPNG, exportGLB (A9.2; document solo en exportPNG)
  app/state.js       createAppState(): S sellado con 26 campos de dominio (A7)
  config/look.js     constantes de aspecto/materiales (A5)
  host/              extract.js · art.js · test-connection.js · save-dialog.js     textos ExtendScript (ES3) idénticos al baseline (A5)
  bridge/cep.js      única puerta a window.__adobe_cep__ (hasCep, evalScript, evalScriptJSON, pathToFileURL); se consulta en cada llamada, nunca al cargar
  bridge/fs.js       triggerDownload, blobToBase64, askSavePathViaIllustrator, saveBlobWithDialog (único sitio con window.cep.fs)
  core/engine.js     GeometryEngine v1 (A6): createLegacyEngine({log}) → objeto congelado {id:'legacy', contract:1, validate, buildPanels, buildAdjacency, buildFoldTree, defaultBaseIndex}
  core/legacy/       constants · log · geom2d · topology · adjacency · fold-tree · panels · validate   (23 funciones con texto idéntico; sink de log único)
  scene/             three-utils · labels · materials · viewport · artwork · panel-meshes · crease-visuals   fábricas createX(S, deps) (A7)
  fold/              angles · folding
  export/            glb-bytes.js (A8.1)  glb-image.js (A8.2)  glb-scene.js (A8.3)  glb-builder.js (A8.4)
```
**Raíz de composición** (`main.js`, orden topológico; los nombres de siempre se desestructuran, así los orquestadores no cambiaron): `S = createAppState()` → `createMaterials(S)` → `createLabels()` → `createFoldAngles(S)` → `createViewport(S, {canvas3d, viewport3d, log, setStatus, pickPanelFromEvent, pickCreaseFromEvent})` → `createArtwork(S, {refreshPanelMaterials})` → `createCreaseVisuals(S, {…})` → `createPanelMeshes(S, {…})` → `createFolding(S, {…})` → **`createGlbImage({ log })`** → **`createGlbScene(S)`** → **`createGlbBuilder({ buildExportSceneMeshes, textureToImageBytes })`** (A8.4; este orden es obligatorio y lo replica `MODULE_ORDER` en `tests/lib/a8.mjs`) → **`createViews(S, {…25 widgets y funciones})`** (A9.1) → **`createFoldControls(S, {…})`** (A9.3) → **`createPicking(S, {…})`** (A9.4) → **`createActions(S, { log, setStatus, ensureCep, setArtStatus, loadTextureFromPath, applyArtworkToScene, disposeCurrentArtTextures, buildGLBBlobFromCurrentView })`** (A9.2) → **`createController(S, {…44 widgets y funciones})`** (A9.5); después, la guarda, `if(!ensureCep()) return;`, 6 llamadas de arranque y `bindEvents()`.
**Dependencias importantes**
- **GeometryEngine:** `main.js` lo usa solo vía `geometryEngine` (y `scene/panel-meshes.js` importa solo `getPolyCentroid` de `core/legacy/geom2d.js`). Las salidas del motor se guardan en `S.currentPanelData`/`S.currentAdjEdges` sin copiar. Unidades mm y tolerancias absolutas (KI-22). El log del motor se canaliza por el sink: texto y orden fijados por `a6-logs-golden`.
- **Estado `S`:** objeto sellado de 26 campos; los módulos reciben `S` y usan `S.<campo>` (regla 8 de `a7-limites`). `lastData`, `problems` y los widgets del DOM se quedan en `main.js`; `labelCache` y `creaseLinesGroup` son privados de su módulo. La exportación lee **solo** `S.scene3d` (y `S.foldRoot` como guarda en `exportGLB`); la pose entra por las matrices de la escena.
- **Three.js r132:** global cargado por `index.html` (`libs/three.min.js`); los módulos lo referencian **en tiempo de llamada**, nunca al importarse (todos se cargan en Node sin `window`, `document` ni `THREE`).
- **CEP:** `window.__adobe_cep__` solo en `bridge/cep.js`; `window.cep.fs` solo en `saveBlobWithDialog`. Illustrator 30.8.2 / CEP 12.1.1 / Chromium 99: las pruebas en Chrome headless 155 son un piso optimista (puente CEP simulado).
**Exportación GLB (A8)** — módulos y contratos (detalle en `A8_PROPUESTA.md` §3–§4):
| Módulo | Contenido | Límites |
|---|---|---|
| `export/glb-bytes.js` | `padBytes`, `toUint8View`, `typedArrayFromList` | puro: sin THREE, DOM, window ni `S` |
| `export/glb-image.js` | `createGlbImage({ log })` → `bytesFromDataURL`, `textureToImageBytes` | único con DOM (`document`, `HTMLCanvasElement`, solo en `textureToImageBytes`); el `log` de su rama de fallo está en un `try/catch` silencioso |
| `export/glb-scene.js` | `createGlbScene(S)` → `buildExportSceneMeshes` | THREE; solo `S.scene3d`; importa `typedArrayFromList` (desviación declarada) |
| `export/glb-builder.js` (A8.4, 154 l.) | `createGlbBuilder({ buildExportSceneMeshes, textureToImageBytes })` → `materialKey`, `buildGLBBlobFromCurrentView` | THREE (`Color`, `DoubleSide`), `TextEncoder`, `Blob`; importa `glb-bytes` |
Invariantes: **I-E1** orden de nodos = recorrido en preorden de `S.scene3d` (G1); **I-E2** la exportación solo muta la caché `matrixWorld`; **I-E3** no modifica geometrías, materiales ni jerarquía; **I-E4** no crea recursos de GPU; **I-G1…G6** nodos/materiales/imágenes numerados por primer uso, orden de `bufferViews` (POSITION, NORMAL, TEXCOORD_0, índices, [imagen]), orden de claves del JSON (`…buffers,images,textures,samplers`), alineación a 4 B (relleno `0x00`; JSON `0x20`), constantes de KI-03 (mm, `roughness 1`, `doubleSided`, sin extensiones, generador `Tesseract Phase 7B`); **I-X1** el Blob se construye **antes** de abrir el diálogo. Ninguno corrige defectos.

## 14. Estado detallado de A8.0a–A8.4
- **A8.0a** (`c7dee4b`, sin tocar `src/`): N1 (GLB sin arte de baseline, `panel/` y bundle = `docs/fase1/a7-real/glb/paridad-caja-plano.glb` y `…-todas60.glb` **byte a byte**), N2 (baseline = `panel/` = bundle en 6 estados × 2 fixtures, con y sin arte, y exportación repetida idéntica), N3 (GLB con arte real de N0-B), N4 (ejecución diferencial en Node de las 8 funciones sobre 44 escenas de three r132 real: 28 con nombre + 16 aleatorias con semilla; incluye Uint32, frontera 65 534/65 535, sin normales/UV/índice, opacidad 0.005/0.01, roles, nombres, deduplicación, texturas compartidas/sin tamaño/con fallo, jerarquías con TRS, orden de recorrido, alineación, I-E3 y KI-28), E1/E2 (no muta la escena ni `renderer.info.memory`), E3 (determinismo), E4/E5 (mensajes de estado con KI-25, cancelación, error de escritura, «Nothing exportable», «Build 3D first», fallo de textura con log, orden Blob → diálogo → escritura), E6 (estructura del GLB con golden `tests/golden/glb-structure.golden.json` **solo desde el baseline**, fijado por `a8.pins.json`). 27 controles negativos nuevos. KI-28 registrado.
- **A8.0b** (`5509e84`): `a8-texto-identico` (referencia `src/` de `a322d7a`), `a8-limites`, `dist-a8` (= bundle de A7 en ese paso), `tests/tools/a8-perf.mjs` (añade la exportación con arte), `tests/tools/a8-equivalencia.sh`. `HISTÓRICO A7` en `build.test` (reconstruye `a322d7a` y exige `dist-a7`).
- **A8.1** `bf5360f` (`glb-bytes.js`) · **A8.2** `6494f94` (`glb-image.js`) · **A8.3** `6e316d2` (`glb-scene.js`, + I-E3 en N4). Cada paso: texto idéntico, `run-all.sh --mutations --soak` en verde, rendimiento leído antes del commit, bundle A7→actual con las 141 funciones preexistentes idénticas.
- **Referencias de GLB y condiciones de comparación:** archivos reales `docs/fase1/a7-real/glb/` (idénticos en `a4-real`, `a5-real`, `a6-real`): plano `737bcd2312da1191…` (33 436 B), todas a 60° `87aa2e4c5cc39092…` (54 224 B), arte `b4973a54840cd0c1…` (295 440 B). **Sin arte → igualdad BINARIA exigida** (cumplida en headless). **Con arte → dos niveles que nunca se mezclan:** *estructural* (exigido y cumplido: JSON idéntico salvo desplazamientos y longitud de imagen, mismo orden de claves, 0 vistas no-imagen distintas, 2 imágenes 3176 × 2264 con **0 píxeles distintos**) y *binario* (no comparable en headless: 299 720 B frente a 295 440 B, solo por el codificador PNG; baseline = `panel/` = bundle sí coinciden entre sí). La igualdad binaria con `b4973a54…` solo se cierra en CEP real (A8-CEP).
- **Controles negativos:** Node 54 + navegador 43 + bundle 6 = **103/103**; los de texto de A8 (`mutN4`) se ejecutan solo contra N4 (con la batería completa, `a7-texto-identico` vería cualquier cambio de texto y no probaría nada sobre N4). **Soak:** 25 ciclos de plegado con GPU Δ=0 en `panel/` y bundle (caja e ill, con y sin arte) en cada batería; el baseline sigue creciendo (control positivo de KI-01).
- **Rendimiento** (`docs/fase1/a8/rendimiento-A8.*.json`, referencia `a322d7a`, 10 corridas intercaladas, ruido ±5 %): dentro del umbral en todas las etapas; una lectura de A8.3 dio `construir_ms` +15.9 % (referencia bimodal) y con 20 corridas −0.9 % (`rendimiento-A8.3-INVESTIGACION.md`). Exportación sin arte ≈ 5.9 ms; con arte ≈ 392 ms (KI-13).
- **Desviaciones documentadas:** (1) `glb-scene.js` importa `glb-bytes.js`; (2) `main.js` desestructura solo `textureToImageBytes` de `createGlbImage`; (3) N3 usa las imágenes del GLB real (el PNG original de Illustrator no se conservó); (4) se añadió I-E3 a N4; (5) `harness.mjs` `prepare()` admite `fixtures` opcionales; (6) `material.version` se excluye de E1 por crecer con el bucle de render.
- **Verificado en el handoff (2026-10-26):** HEAD limpio; Node 519/518; `a8.test.mjs` 31/31; `verify-isolation.sh` verde; `dist/` = `dist-a8`; históricos sin diferencias desde `a322d7a`. No se repitió la batería larga porque no hay cambios de código desde que corrió en verde.
- **A8.4** `7c95b0b` (`glb-builder.js`, 154 l.; `main.js` 973 → 830): texto movido idéntico salvo −2 espacios (ensayado en una copia y aplicado igual); bundle A8.3→A8.4 143/143 y `a322d7a`→A8.4 141/141 funciones idénticas; N1 byte a byte; N3 estructural + 0 píxeles; N4 51/51 sobre los 4 módulos reales; E1–E6; controles 108/108 (5 nuevos + el de A8.1 reubicado en `glb-builder.js`); rendimiento máx. +2.1 % (`rendimiento-A8.4.json`); `dist-a8` regenerada tras verificar. Incidencias: orden de carga de N4 (medido y corregido en el arnés) y un fallo transitorio de `a4-herramienta` por la reconstrucción en paralelo de `dist/` antes de regenerar la huella (explicado en `A8_INFORME.md` §10).

## 15. Próximos pasos (A8 cerrada; todo requiere decisión del usuario)
- **A8.4** y **A8.5**: **hechas** (`7c95b0b` y el commit de cierre). Guía histórica que se siguió: `docs/fase1/A8_HANDOFF_A84.md`.
- **PC9:** el usuario revisa `docs/fase1/A8_INFORME.md` y `A8_VALIDACION_CEP_INFORME.md` y decide el cierre definitivo.
- **A8-CEP:** **hecha** el 2026-10-26 (V-1…V-7 superados, revertida). Evidencia en `docs/fase1/a8-real/`.
- Después: A9 (UI) o F2/2A (KI-22), cada uno con su propia autorización. **Actualización 2026-10-26: el usuario eligió A9; propuesta aprobada y Bloque 1 autorizado (§17).**

## 17. A9 — estado exacto (2026-10-27: A9 COMPLETADA; PC10 en `docs/fase1/A9_INFORME.md`; A9-CEP ejecutada y revertida, `docs/fase1/A9_VALIDACION_CEP_INFORME.md`)
- **A9-CEP hecha (2026-10-27):** V-1…V-8 superados, rollback verificado. Herramientas nuevas: `tools/a9-cep/` (entrada CDP de confianza; en CEP hay que escalar las coordenadas por `devicePixelRatio` = 1,25). Gotchas: `cdp-run console` recupera al conectarse los mensajes desde la carga del panel (no hace falta una ventana larga); el panel conserva la base entre documentos (O-1): **antes de `a4-paridad arte`, dejar la base en P0** o el GLB con arte cambia. **F1 cerrada por el usuario el 2026-10-27; KI-30 registrado.**
- **A9.5–A9.6 hechos:** `a05c0f4` A9.5 (`ui/controller.js`, `bindEvents`, ajuste del cargador solo para `src`), A9.6 (informe, procedimiento A9-CEP, evidencia final). Controles 148/148. Lagunas: n.º 7, `!S.foldRoot`, n.º 14, n.º 20. **Esperando decisión del usuario (A9-CEP).**
- **A9.3–A9.4 hechos:** `674520e` A9.3 (`ui/fold-controls.js` + envoltorio de `updateSelectedCreaseVisuals`), A9.4 (`ui/picking.js` + 2 envoltorios de pick). Envoltorios: exactamente 3, forma y línea fijadas por `a9-limites` (regla 8). Controles 142/142; lagunas n.º 7, `!S.foldRoot`, n.º 14 (THREE) y n.º 20 (valor devuelto del envoltorio de pick). **A9.5/A9.6 sin iniciar.**
- **Bloque 1 hecho:** A9.0a `4034b05`, A9.0b `e3614d3`, A9.1 `1b056f5`, A9.2 `7c2ad11`, cierre documental (ver `git log -1`). Huella vigente `dist-a9` (`main.js` `2ada5d6a…`). Controles 135/135. Lagunas declaradas: n.º 7 y la cláusula `!S.foldRoot` de `exportGLB`. KI-29 registrado. **Bloque 2 sin iniciar.**
- **Base de producto:** `3ea0d8a` (`src/` = A8 validada en CEP real; `dist/main.js` = `4addceb7…` = `dist-a8`). El commit documental de A9 no toca `src/`, `panel/`, `tests/`, `tools/`, goldens ni huellas.
- **Arquitectura aprobada** (`A9_PROPUESTA.md` §5.2): `ui/views.js`, `ui/fold-controls.js`, `ui/picking.js`, `app/actions.js`, `ui/controller.js`; `main.js` queda como shell + raíz de composición (`setStatus` ancla del arnés, `log`, `clearLog`, `byId`, consulta del DOM, `geometryEngine`, `__tessDebugView`, composición con **3 envoltorios de enlace tardío**, guarda «UI mismatch», arranque, `bindEvents()`).
- **Hallazgos clave:** (1) `createViewport`/`createCreaseVisuals` copian `pickPanelFromEvent`, `pickCreaseFromEvent` y `updateSelectedCreaseVisuals` al crearse (hoy funcionan por elevación de funciones) ⇒ envoltorios en A9.3/A9.4; (2) el `onUp` del visor traga los fallos de pick con `log('Pick error: …')` ⇒ las pruebas deben exigir registro sin `Pick error`; (3) `lastData` (1 escritura, 6 lecturas) y `validateGeometry` (texto fijado; el cargador exige sangría 4/0) van juntos en A9.5; (4) no hay destrucción de componentes y A9 no la añade.
- **Bloque 1 autorizado / Bloque 2 no.** Garantías obligatorias: `A9_PROPUESTA.md` §17. Guía paso a paso, ajustes de pruebas previstos, controles por paso, criterios de parada y reversión: **`docs/fase1/A9_HANDOFF.md`**.

## 16. Defectos y riesgos relevantes (todos PRESERVADOS; ninguno se corrige en A8)
| ID | Resumen | Situación |
|---|---|---|
| KI-02 | GLB con 12 errores del validador Khronos (normales de longitud 0 en `mesh_9`/`mesh_30`) | Abierto, no reproducido en la batería; corregir antes de Dimension (Fase 5) |
| KI-03 | GLB en mm, sin calibrar en Dimension | No tocar unidades hasta la calibración |
| KI-04 / **KI-22** | 11 de 13 paneles; el resultado depende de la escala absoluta (13 a ×0.75, 11 a ×1.0) | **KI-22 crítico, reservado a F2/2A**; sin tolerancias ad hoc |
| **KI-06** | Los huecos no se restan del panel extruido | Confirmado a simple vista en CEP real (A6/A7-CEP); preexistente |
| KI-10, KI-21, KI-23 | Grupos anidados/subcadena en la extracción; artboard no restaurado si falla; PNG redondeado a pt | Abiertos |
| KI-11, KI-12, KI-13, KI-14 | Bucle de render continuo; botón PNG oculto; exportación con arte ≈ 18 MB y ≈ 1.4 s; espesor `0.3mm` por `toFixed(1)` | Abiertos |
| **KI-24** | `applyMaterialPreset` llama a `buildChildrenOfMap` inexistente (ReferenceError al cambiar stock antes de 3D) | Abierto; **lección: un identificador mal cableado en una clausura falla solo al ejecutar esa ruta** (de ahí la regla de identificadores libres de `a8-limites`) |
| **KI-25** | El mensaje final del GLB sobrescribe el resultado (también al cancelar) | Abierto; protegido por E4/E5 |
| **KI-26** | «Artwork load failed: undefined» | Abierto |
| **KI-27** | Textura frontal no liberada si la trasera falla en «Refresh Artwork» | Pendiente de confirmación |
| **KI-28** | `Math.max.apply` con ≥ 125 000 índices ⇒ `RangeError` (Node/V8; Chromium 99 [NO VERIFICADO]) | Pendiente de confirmación; caracterizado en N4 |
**Riesgos tras A8.4 (resueltos o abiertos):** (a) cableado del constructor (134 líneas, 5 clausuras): **cubierto** por N1–N4, identificadores libres y 4 controles nuevos; (b) orden de carga en `loadExporter`: **resuelto** con `MODULE_ORDER` y una guarda que lanza si falta una dependencia; (c) control de cableado A8.1: **reubicado** en `glb-builder.js`; (d) falsos «investigar» de la mediana: A8.4 sin ninguno (máx. +2.1 %); (e) **abierto**: igualdad binaria con arte y diálogo real solo en CEP real (A8-CEP).
**Diferencias PNG entre Chrome headless y CEP real:** el mismo mapa de píxeles se codifica con distinto compresor (145 407/145 400 B en Chrome 155 frente a 144 353/142 172 B en Chromium 99): la comparación binaria con arte fuera de CEP no es válida; los píxeles son idénticos.
**Pendiente de validar en Illustrator real (con autorización aparte):** GLB con arte `b4973a54…` byte a byte, GPU con arte, rendimiento/FPS, Shift+clic, validador Khronos, Windows, fallo de textura en real.

## 18. F2.0 — estado exacto (2026-10-27)
- **Entregables:** `docs/fase2/00_INFORME_F2.0.md` (índice y resumen), `01_DIAGNOSTICO_KI22.md`, `02_MAPA_PIPELINE.md`, `03_TOLERANCIAS_Y_POLITICA.md`, `04_CONTRATO_MATEMATICO.md`, `05_FIXTURES_Y_ORACULOS.md`, `06_EVALUACION_MOTOR_WEB.md`, `07_PLAN_F2A.md`, `08_INCERTIDUMBRES_RIESGOS_DECISIONES.md`, `evidencia/` (README con los comandos exactos).
- **Scripts (diagnóstico, fuera del producto):** `tools/f2/ki22-diagnostico.mjs` (etapas E1–E10 por escala y primera divergencia), `ki22-predicados.mjs` (escalas críticas s* = 0,5/L y barrido de 601 escalas), `metamorficas.mjs` (traslación/rotación/reflexión/permutaciones + correspondencia con el oráculo), `experimento-tolerancias.mjs` (sombras con ε variable), `motor-web.mjs` (legacy frente a `tesseract-web` `c0aeb34`). `lib/etapas.mjs` importa `src/core/legacy/` **sin modificarlo** y verifica su réplica de filtros contra `buildPanels` real en cada ejecución; `lib/sombra.mjs` evalúa el **texto** de `src/core/legacy/` en un vm con otro ε (control ε = 0,5 ≡ real) y empaqueta el motor web en `tests/results/f2/` (ignorado). Necesitan `../tesseract-web` en `c0aeb34` solo para lo que usa el motor web.
- **Hallazgos clave:** (1) 1.ª divergencia en E3; 35 predicados cambian entre ×0,75 y ×1 (L = 0,5005–0,5044 mm); 10/10 transiciones explicadas; (2) 9–10 resultados distintos según la escala, no monótonos; (3) ni 13@×0,75 ni 11@×1 son correctos: oráculo (arreglo exacto, área al 1e-8, 12 creases efectivas) = 13; a ×1 se pierden O4 y O9 (solapas de 665,6 mm²); (4) D1 + D2 apilados: con ε ≤ 0,1 el legacy da 11 invariantes sin conservar área; (5) los extremos de crease tocan el corte (0 / ≤ 0,005 mm): la premisa «0,375 mm» de D4 era KI-22 en el fixture; (6) el legacy depende del **sentido del contorno** y falla con coordenadas 1e7; (7) el motor web acierta con la extracción original (13, invariante) y **lanza** con la extracción real de Illustrator (ruido crease–crease); con snap+fusión ε ∈ [0,02, 0,1] da 13 en las tres variantes a ×0,25–×4.
- **Política propuesta:** ε_snap físico 0,05 mm (provisional, pendiente de corpus), solo para extremos de crease y por distancia lateral; contorno inmutable; banda ambigua ⇒ diagnóstico; δ_num relativo a la magnitud tras origen local; predicados exactos; sin filtros silenciosos.
- **Plan F2A (no iniciado):** F2A-0 oráculos/metamórficas → F2A-1 port del arreglo web a `src/core/candidate/` → F2A-2 origen local + predicados exactos → F2A-3 ajuste tipado → F2A-4 paneles/huecos/adyacencia/diagnósticos → F2A-5 adaptador + interruptor (única ruptura permitida de la huella vigente `dist-a9` ⇒ `dist-f2a`, con paridad byte a byte del modo por defecto) → F2A-6 corpus. Goldens/huellas del legacy y históricos: intactos siempre.
- **Pruebas:** `tests/run-all.sh` en verde al entregar (`docs/fase2/evidencia/run-all-F2.0.txt`): Node 567 + 1 omitida, navegador 52 + 13 + 31 + 32 + 4 + 6 + 3 + 7 (sin `--mutations`/`--soak`: F2.0 no cambia código). No se añadieron pruebas a la batería.
- **Gotchas:** el módulo ES del motor web es un namespace no extensible (copiar con `{...ns}` para añadir funciones); `tools/f2/lib/etapas.mjs` usa el sink de log del motor y lo deja a `null` al terminar; las distancias a segmentos de longitud 0 (el contorno real tiene aristas de longitud 0) deben tratarse aparte o dan NaN.
- **No autorizado:** F2A (cualquier unidad), cambiar `src/`, tolerancias, goldens, huellas, fixtures, `KNOWN_ISSUES.md` (KI-31…KI-34 solo propuestos), instalar en CEP, push.

## 19. F2A-0 — estado exacto (2026-10-27)
- **Decisiones del usuario (2026-10-27):** DP-1 detalles de 0,5 mm intencionales (provisional, no fusionar) · DP-2 13 paneles = candidato, no criterio único · DP-3 ε = 0,05 solo experimental, nunca constante de producto · DP-4 evaluar predicados exactos sin dependencias de producción · DP-5 motor web pospuesto (explicar diferencias) · DP-6 y DP-8 aplazadas · DP-7 diseñar, no implementar · DP-9 KI-31…34 con evidencia y correcciones con trazabilidad · DP-10 solo F2A-0.
- **Código de pruebas (no producto):** `tests/lib/f2/racional.mjs` (BigInt exacto), `oraculo.mjs` (ajuste tipado opcional B→A→C con ε explícito; arreglo exacto; paridad par-impar; paneles/adyacencias/tramos/componentes; conservación exacta; Euler; diagnósticos `ajuste`, `ambiguo`, `banda-ambigua`, `astilla`), `comparar.mjs` (clases topología/geometría/representación/discretización; transformaciones exactas `T.*` y `transformarDouble`; `PERMUTACIONES`; `mapaCreasesPorGeometria`), `fixtures-f2.mjs` (22 sintéticos analíticos; `RUIDO` = 1/256, `DETALLE` = 510/1024, `EPS_EXP` = '0.05'). Golden `tests/golden/f2-caja-botanica.golden.json` desde el oráculo (`tests/tools/make-f2-golden.mjs`).
- **Pruebas:** `f2-oraculo` 31 · `f2-caja-botanica` 10 · `f2-metamorficas` 38 (esperado de F2) · `f2-legacy-historico` 16 (HISTÓRICO). Node 663 (662 + 1 omitida).
- **Herramientas:** `tools/f2/matriz-correspondencia.mjs`, `diferencias-motor-web.mjs` (necesita `../tesseract-web` en `c0aeb34`), `evaluar-predicados.mjs`; evidencia `docs/fase2/evidencia/f2a0-*`.
- **Hallazgos:** extracción original sin ningún ajuste = 13 paneles exactos (12/12 creases); Illustrator real e histórico ×0,75 = misma topología (el histórico con creases en otro orden y Y invertida); el legacy a ×1 pierde paneles distintos según la extracción; motor web falla por ajuste vértice a vértice en double (KI-34); 60–73 % de las orientaciones reales son exactamente 0 (recomendado `orient2d` adaptativo con expansiones).
- **Propuesta F2A-1 (no iniciada):** núcleo de arreglo plano propio en `experimental/geometria/` (fuera de `src/`: `a6-limites` fija el inventario exacto de `src/core/`), predicados adaptativos propios, vértices simbólicos, objetivo ≤ legacy; DP-7 = bundle experimental aparte (define de esbuild) + modo sombra.
- **Gotchas:** la comprobación «es el módulo principal» con `import.meta.url` falla con espacios en la ruta (usar `fileURLToPath`); el histórico ×0,75 tiene otro orden de creases (reetiquetar con `mapaCreasesPorGeometria` antes de comparar); agrupar extremos coincidentes ANTES de proyectar al corte (si no, una esquina crea astillas de área ≈ 0); `known-issues` llama «correcto ≈ 7114.16» al área de las esquinas pero la Bézier del fixture mide ≈ 7102,26 (C-8, prueba de F1 sin tocar).
- **No autorizado:** F2A-1 y siguientes, cualquier cambio en `src/`/`panel/`/motor/tolerancias/goldens/huellas, instalar en CEP, push.

## 20. F2A-1 — estado exacto (2026-10-27)
- **Autorización (usuario, 2026-10-27):** F2A-0 aprobada (`dc1d917`); F2A-1 autorizada con condiciones: núcleo en `experimental/geometria/` separado de `src/`, `panel/` y `GeometryEngine`; arreglo plano con predicados robustos (adaptativo con respaldo exacto); 0,05 mm solo como parámetro experimental de ajuste de extremos (prohibido en contornos, huecos o predicados); validar con los oráculos y las 79 pruebas de comportamiento esperado de F2A-0, nunca solo por número de paneles; legacy por defecto, sin conectar al panel CEP ni interruptor de producción. Parar antes de integrar.
- **Código:** `experimental/geometria/{predicados,arreglo,caras,ajuste,nucleo,index}.js` + `package.json` (tipo módulo). Exactitud: decisiones topológicas exactas (expansiones TwoSum/TwoProduct; puntos homogéneos `{x,y,H:{X,Y,W}}` para los extremos ajustados); aproximados solo coordenadas de cruces, áreas, longitudes e islas. API: `nucleo(dieline, { eps?, rho?, curvas? })` → misma forma que `resumen()` del oráculo.
- **Pruebas:** `tests/experimental/f2a1-{predicados,arreglo,candidato,metamorficas,estres,aislamiento}.test.mjs` (110), ejecutor `tests/run-experimental.sh`; ayudantes `tests/lib/f2/{comparar-nucleo,aleatorios}.mjs`. **No van en `tests/node/`:** en paralelo con la batería de F1 hacían aflorar una carrera latente (`install-dry-run` frente a `a4-herramienta` → `install.sh --dry-run`, temporales `/tmp/tess-iso.*`); evidencia `docs/fase2/evidencia/f2a1-carrera-pruebas-paralelas.md`. Ejecutar siempre DESPUÉS de `tests/run-all.sh`.
- **Herramientas:** `tools/f2/estres-candidato.mjs` (semejanzas y sintéticos aleatorios frente al oráculo), `tools/f2/rendimiento-nucleo.mjs` (`node --expose-gc`; mediana de 20, heap retenido, pico RSS por proceso). Evidencia `docs/fase2/evidencia/f2a1-{estres,rendimiento}.*`.
- **Resultados:** núcleo = oráculo en todo lo probado; 13 paneles en las tres extracciones de la Caja Botánica y en 300 semejanzas aleatorias; 0 diferencias en 2000 sintéticos degenerados; rendimiento: 0,15× legacy en la Caja Botánica original, 0,05× en la rejilla 8×8, pero 1,72× en el histórico ×0,75 con ajuste y ~1,5–1,7× en casos diminutos (criterio 5 del Plan §5 aún no cumplido); pico de RSS mayor con ajuste.
- **Gotchas:** con puntos exactos no hay que «declarar» incidencias (la versión que lo hacía rompía Euler con rotaciones); decidir «ya está sobre el corte» y desempatar el segmento más cercano en EXACTO; los registros de punto del arreglo deben heredar `sobre` del punto exacto para el atajo de colinealidad; no usar coordenadas que subdesborden en los productos (los predicados lo suponen); `compararConOraculo` usa tolerancias de representación que escalan con la magnitud de las coordenadas.
- **Propuesto (no autorizado):** F2A-2 = adaptador a `PanelModel` v1 + árbol de plegado validado en Node/headless sin tocar `src/`, comparación con el legacy donde acierta, rendimiento del ajuste; KI-35 (carrera de pruebas) pendiente de decisión.
- **Cierre (2026-10-27):** el usuario aprobó el cierre técnico de F2A-1 en `3f75984` con las limitaciones de rendimiento y los casos ambiguos documentados. Transferencia: **`docs/fase2/F2A1_HANDOFF.md`**. Decisiones registradas: **D-1** F2A-2 pendiente de autorización (adaptar el núcleo a `PanelModel` v1 y árbol de plegado fuera de producción); **D-2** carrera `install-dry-run` ↔ `a4-herramienta` = incidencia provisional de infraestructura de pruebas, separada de los defectos del producto, no corregida; **D-3** las pruebas geométricas siguen en `tests/experimental/` y se ejecutan después de la batería F1; `run-all.sh` no se modifica.

## 21. F2A-2 — estado exacto (2026-10-27)
- **Autorización (usuario, 2026-10-27):** F2A-2 = adaptación experimental a `PanelModel` v1 y árbol de plegado, desde `c14da24`; independiente del bundle, del panel CEP y de Illustrator. **No autoriza** integrar el motor en V3, cambiar el motor por defecto, tocar `src/`/`panel/`/`reference/`/`GeometryEngine`/legacy/plegado o escena de producción/GLB/goldens/huellas/scripts de build e instalación, instalar V3, push ni deploy. Parar al terminar F2A-2.
- **Código:** `experimental/plegado/{adaptador,arbol,index}.js` (247 líneas) + `package.json`. Cambio mínimo en `experimental/geometria/`: `nucleoDetallado()` (la salida de `nucleo()` no cambia) y `refs` en las aristas del arreglo. API: `adaptarPanelModel(d, {eps?, rho?, curvas?})` → `{panels, creaseEdges, creases, f2a2}` (v1 + extensión declarada; `f2a2.detalle` no enumerable); `validarEntrada`; `ErrorPanelModel(codigo, diagnosticos)`; `construirAdyacencias(modelo)`; `construirArbolPlegado(modelo, ady, base)`; `baseDefecto(modelo, {area})`.
- **Decisiones de representación:** `area` bruta (como el legacy; neta en `f2a2`), `vertices` = anillo exterior sin antenas, `creaseEdges` = los del legacy (alias de anchors), una adyacencia por pareja con eje colineal exacto, signo por semiarista (no por centroide), BFS por niveles con desempates geométricos, índice v1 = orden canónico del núcleo + vértice mínimo en empates exactos.
- **Pruebas:** `tests/experimental/f2a2-{adaptador,arbol,legacy,aislamiento}.test.mjs` (56 + 100 + 37 + 6 = 199; con F2A-1, 309). Ayudantes: `tests/lib/f2/{plegado,plegado-legacy,casos-plegado}.mjs`. Herramientas: `tools/f2/comparar-legacy-plegado.mjs`, `tools/f2/rendimiento-plegado.mjs` (`node --expose-gc`). Evidencia: `docs/fase2/evidencia/f2a2-{legacy,rendimiento}.*`, `run-all-F2A-2.txt`.
- **Resultados:** 0 diferencias con el oráculo; 0 errores del adaptador en 34 casos frente al legacy; todas las diferencias topológicas (91) y geométricas (34) son correcciones explicadas por un KI o una ambigüedad; donde el legacy acierta, 0; `buildFoldTree` del legacy sobre el modelo v1 da los mismos niveles en los 34 casos; Chrome headless (APIs posteriores a la 99 eliminadas) = Node byte a byte. Rendimiento: más rápido en 7/10, **criterio 5 NO cumplido** (histórico ×0,75 con ajuste, caja simple, rejilla 2×2); adaptador + adyacencias + árbol ≤ 0,6 ms; sin fugas; el detalle del núcleo explica ≈ 80 % del heap retenido.
- **Hallazgos:** KI-09 convierte la cara exterior en la base por defecto del legacy (0 pliegues) en `x-cruz` y líneas completas; **propuesta KI-36** (`computeFoldSign` por centroide invierte el signo con un panel no convexo que envuelve al padre; no ocurre en los troqueles reales disponibles). No registrados en `KNOWN_ISSUES.md`.
- **Decisiones pendientes:** D-F2A2-1…10 en `docs/fase2/F2A2_INFORME.md` §10 (la principal: `buildAdjacency(panels, creaseEdges)` de v1 no puede reconstruir las adyacencias exactas sin el arreglo ⇒ precalcularlas en `buildPanels` o cambiar el contrato antes de integrar).
- **Gotchas:** el detalle del núcleo tiene ciclos (DCEL): nunca hacerlo enumerable (rompería `JSON.stringify`); identificar paneles simétricos en las pruebas por firma + área + vértice mínimo; el coste del adaptador medido por diferencia de medianas puede salir negativo (ruido); las pruebas nuevas usan temporales `tess-f2a2-*`, no `tess-iso.*`.
- **Punto de parada:** F2A-2 entregada. F2A-3, F2B e integración en producción **NO iniciadas y NO autorizadas**.

## 22. F2A-2R — estado exacto (correcciones de la auditoría independiente de F2A-2)
- **Autorización (usuario):** F2A-2R, intervención correctiva limitada a H-01 y H-02 sobre `2a00433`; no autoriza integrar el motor, cambiar tolerancias, optimizar, tocar producción, instalar, push ni deploy. Parar después y presentar el informe para una segunda revisión independiente.
- **Auditoría:** se publicó `2a00433` en la rama `audit/f2a2` de un repositorio **privado** nuevo (`tdotp/tesseract-v3-audit`; estuvo público unos minutos a petición del usuario y volvió a privado). El repositorio público antiguo `tdotp/-tesseract-illustrator-plugin` (MIT) no se tocó y nunca debe recibir V3 (licencia propietaria, rutas y hostname personales en la historia). El repositorio local no tiene remoto.
- **H-01 corregido:** `construirAdyacencias` devuelve `uniones` (todas las parejas, con todas sus aristas y segmentos) clasificadas `plegable` / `ambigua` (rectas paralelas) / `no-plegable` (no paralelas), con aritmética exacta y sin tolerancias nuevas; solo las plegables son `AdjacencyEdge` v1 y `FoldEdge`; diagnósticos `union-ambigua` / `union-no-plegable`; `componente-desconectado.unionesNoPlegablesEntreComponentes`.
- **H-02 corregido:** ciclos sobre el grafo completo de bisagras (árbol en la base, bosque en las demás componentes): `adyacenciasCiclo`, `adyacenciasNoAlcanzadas`, `numeroCiclomatico` (= m − n + c, comprobado); `ciclo` solo si ν > 0.
- **Pruebas:** `tests/experimental/f2a2r-hallazgos.test.mjs` (13: casos mínimos, estrés 600 con clasificación independiente exacta sobre el oráculo, controles negativos con el defecto reintroducido); 6 pruebas de F2A-2 sustituidas con comentario porque exigían el comportamiento defectuoso (tabla en `docs/fase2/F2A2R_INFORME.md` §4.2). Ayudantes: `clasificarUnionesOraculo`, `componentesYCiclomatico` (`tests/lib/f2/plegado.mjs`); casos `CASOS_F2A2R` (`tests/lib/f2/casos-plegado.mjs`). Total experimental: 322.
- **Antes/después** (`tools/f2/comparar-f2a2r.mjs`, evidencia `f2a2r-antes-despues.*`): 33 de 42 casos idénticos; cambian solo los de H-01 (incluido A-7 fuera de dominio) y H-02. Caja Botánica sin cambios (12 bisagras plegables).
- **Rendimiento (sin cambios deliberados):** la corrección añade ≤ 0,12 ms y +6–19 % de heap retenido; el criterio 5 pasa de 3/10 a **4/10** (nuevo: rejilla 3×3 de líneas completas). No optimizado por instrucción.
- **Pendiente:** D-F2A2R-1…4 (`F2A2R_INFORME.md` §10) y las heredadas D-F2A2-1…10. **F2A-3, F2B e integración NO autorizadas.**
- **Cierre (usuario, 2026-10-27):** segunda auditoría independiente: H-01 y H-02 corregidos; cierre técnico aprobado con condiciones. **D-F2A2R-1** ambiguas bloqueadas por defecto (sin unificar ejes ni tramo más largo) · **D-F2A2R-2** no plegables de A-7 conservadas y diagnosticadas, sin tolerancias nuevas (interfaz: fase posterior) · **D-F2A2R-3** F2A-2P autorizada (optimizar el coste de H-01/H-02 sin cambiar resultados) · **D-F2A2R-4** pruebas explícitas de islas y creases cerradas se conservan. El repositorio `tdotp/tesseract-v3-audit` vuelve a ser **privado** (rama `audit/f2a2` = `d8b4bef`).

## 23. F2A-2P — estado exacto (2026-10-27)
- **Autorización:** cierre de F2A-2R (D-F2A2R-1…4 aprobadas, commit `13a2d99`) y F2A-2P: optimizar el coste de H-01/H-02 solo en `experimental/plegado/arbol.js`, sin cambiar resultados, predicados, tolerancias ni información conservada; sin cachés globales; sin tocar núcleo, adaptador ni producción. El repositorio de auditoría `tdotp/tesseract-v3-audit` se devolvió a **privado** en el preflight.
- **Commits:** `13a2d99fe349f25deff6ea0b7c032084886438e0` (cierre de F2A-2R) · `57c8c2bd6eaf1beb8c64384f2e40ea9581f234fb` (perfilado, `tools/f2/perfil-plegado.mjs`) · `ff2642613e201354a28f4aca85adc6daff8e5f14` (optimización + juez `tools/f2/comparar-f2a2p.mjs`) · commit de cierre (`git log -1`). **Punto de recuperación del código: `ff26426`**; deshacer la optimización: `git revert ff26426`.
- **Cuellos de botella (perfil por líneas):** en `construirAdyacencias`, clasificación y conservación de uniones 63 % (cadenas de segmento reconstruidas en cada agregado; agregados triplicados en uniones plegables) y agrupación 20 %; en el árbol, BFS 38 % y componentes/partición 37 %.
- **Resultados:** equivalencia byte a byte **788/788** frente a `d8b4bef` (42 antes/después, 600 de estrés, Caja Botánica con todas las bases, creases cerradas y huecos, permutaciones, transformaciones); adyacencias + árbol 0,45–0,61× de F2A-2R y 0,63–0,94× de F2A-2 (≈ 1 en los dos casos diminutos multicomponente); heap retenido −20–30 % frente a F2A-2R (sigue por encima de F2A-2 por `uniones`); cadena completa: **criterio 5 de 4/10 a 3/10** (histórico ×0,75 con ajuste, caja simple, rejilla 2×2: núcleo); el criterio 5 original sigue sin cumplirse. `run-all.sh` en verde y después `run-experimental.sh` 322/322; comparación con el legacy idéntica a F2A-2R.
- **Representación interna:** en uniones plegables, unión, recta y detalle comparten los mismos arreglos de `creases`/`segmentos` (antes copias iguales): la salida es de solo lectura (I4); D-F2A2P-2 decide si se exige copia defensiva al integrar.
- **Gotchas:** el control negativo de H-02 de `f2a2r-hallazgos` usa como ancla la línea de la partición en una pasada (si se reescribe, actualizar el ancla manteniendo el mismo defecto); `perfil-plegado.mjs` localiza las etapas por marcas de texto de `arbol.js`; `comparar-f2a2p.mjs --base <sha>` sale con 1 si hay diferencias (frente a `2a00433` es lo esperado: allí no existe `uniones`).
- **Pendiente:** D-F2A2P-1…3 (`F2A2P_INFORME.md` §12) y las heredadas. **F2A-3, F2B e integración NO autorizadas.**
- **Cierre (usuario, 2026-10-28):** auditoría independiente aprobada. **D-F2A2P-1** criterio 5 sin cambiar umbrales; pendiente 3/10 atribuido al núcleo; intervención solo documentada · **D-F2A2P-2** referencias compartidas aceptadas bajo contrato de solo lectura, con verificación de consumidores antes de integrar · **D-F2A2P-3** `uniones` completas se conservan. Repositorio de auditoría `tdotp/tesseract-v3-audit` **público por decisión expresa del usuario** (rama `audit/f2a2` = `63db9fa`): no cambiar su visibilidad.

## 24. F2A-3 — preparación de la integración (propuesta; NO implementada)
- **Autorización (usuario, 2026-10-28):** cierre documental de F2A-2P + solo diseño técnico y pruebas de contrato aisladas para F2A-3. **No autoriza** conectar el núcleo a la aplicación, cambiar la firma pública, implementar el selector, cambiar el motor activo, tocar `src/`/`panel/`/`reference/`/goldens/huellas, instalar, push ni deploy. Repositorio `tdotp/tesseract-v3-audit` **público** por decisión expresa del usuario: no cambiar su visibilidad.
- **Commits:** `1ed4d60288cb16350b1e2595998462bf91c664a4` (cierre F2A-2P, D-F2A2P-1…3) · `99544147c1779fff9bb744273ff9a65ec2f2f298` (pruebas de contrato) · commit de la propuesta (`git log -1`). Baterías sobre `9954414`: `run-all.sh` TODO EN VERDE y después `run-experimental.sh` 343/343 (`docs/fase2/evidencia/run-all-F2A-3-propuesta.txt`).
- **Propuesta:** `docs/fase2/F2A3_PROPUESTA.md`. Recomendaciones: bundle experimental aparte (otro ID) que resuelve `./core/engine.js` a un selector sin cambiar `src/` (bundle normal = `dist-a9`); modo sombra por defecto, activo solo por acción explícita, visible y no persistente; `buildAdjacency` con la **alternativa B** (adyacencias exactas adjuntas a `panels` con clave Symbol no enumerable, identidad comprobada, error `modelo-ajeno` con copias); inmutabilidad explícita con controles automáticos; plan de bloques I-1…I-7 (solo I-6 toca `src/ui/`).
- **Pruebas nuevas:** `tests/experimental/f2a3-contratos.test.mjs` (21) con `tests/lib/f2/consumidores.mjs` (consumidores reales de producción en Node con three r132: escena, plegado, puentes, GLB) y `tests/lib/f2/motor-v1-prototipo.mjs` (prototipo de pruebas de la alternativa B). Resultado: ninguna mutación con modelos congelados de los dos motores; alias compartidos solo dentro de `uniones`/`detalle`; prototipo = API experimental; legacy sin cambios. Total experimental: 343.
- **Decisiones pendientes:** D-F2A3-1…10 (`F2A3_PROPUESTA.md` §11). **F2A-3 NO se implementa sin autorización nueva.**

## 25. F2A-3 — resultado de la auditoría de la propuesta y handoff (2026-10-28)
- **Auditoría (GPT-6):** la propuesta F2A-3 es **viable con condiciones**. Aprobadas: bundle experimental independiente; legacy intacto y predeterminado; modo sombra por defecto; modo activo solo por acción explícita, visible y no persistente; `validate()` del legacy y diagnósticos experimentales aparte; ε = 0,05 mm solo en el entorno experimental; reinicio de base al cambiar de documento o motor; congelación profunda opcional para depuración; interfaz de diagnósticos como intervención aparte; presupuesto de rendimiento/memoria pendiente de CEP; manejo explícito de `ErrorPanelModel`.
- **Condiciones:** **C-01** alternativa B aprobada condicionalmente (símbolo privado del adaptador; identidad de `panels`, `creaseEdges` y adyacencias verificada; sin mezclas entre construcciones ni documentos) · **C-02** fallback atómico (operación completa con legacy; nunca paneles experimentales con adyacencias o árboles legacy; explícito, visible, trazable, probado con fallos inyectados en cada etapa) · **C-03** sombra aislada (sin mutar estado, salida legacy, escena, plegado, arte ni GLB; legacy siempre termina; sin efectos persistentes; pruebas adversariales).
- **Alcance siguiente (preparado, NO autorizado):** solo I-1 e I-2; plan y pruebas mínimas en `docs/fase2/F2A3_HANDOFF.md` §8–§9.
- **Repositorio de auditoría:** `tdotp/tesseract-v3-audit`, rama `audit/f2a2` = `8cda001`; **privado** al cerrar este handoff (petición del usuario en el chat; no se modificó durante el handoff). El commit del handoff no está publicado.
- **Pruebas al cerrar:** `run-all.sh` TODO EN VERDE y después `run-experimental.sh` 343/343 (`docs/fase2/evidencia/run-all-F2A-3-handoff.txt`).

## 26. F2A-3 · Entrega 1 — estado exacto (2026-10-28)
- **Autorización (usuario, 2026-10-28):** I-1…I-4 de principio a fin sin paradas intermedias; código nuevo solo en `experimental/integracion/`, `tools/build/` (constructor experimental), `tests/experimental/` y documentación de F2A-3; árbol solo para la base pedida; si un fallo posterior a `buildPanels` no puede resolverse atómicamente, detener la construcción con error explícito. **No autoriza** tocar `src/`/`panel/`/`reference/`/legacy/núcleo/plegado experimental, instalar V3 ni el bundle experimental, I-5…I-7, F2B ni cambiar la visibilidad de `tdotp/tesseract-v3-audit`.
- **Commits:** `772b360def4f87ada0e9d5a220eff73b938c1b4b` (I-1) · `a01233bcc4659d9b11f1a5627f245c87bcae4bdd` (I-2) · `9ce5c1fccb6b3823f69300b72e651eba188fa417` (I-3) · `be93f636118fdc7b639365350524797f7919a279` (aviso de modo activo en cada construcción) · `71804913e7c3685a56438e9c4aa6071ff2288996` (I-4) · commit de cierre documental (`git log -1`). Punto de recuperación previo: `5c08e11`.
- **Código:** `experimental/integracion/motor-v1.js` (fachada v1, Symbol privado, identidad estricta, árbol solo para la base pedida, `congelar` opcional) · `selector.js` (`createLegacyEngine`: sombra por defecto = legacy exacto + comparación diferida; activo con confirmación `ACTIVAR-EXPERIMENTAL`; despacho por origen del modelo; fallback atómico en `buildPanels`; `construccion-detenida` después) · `entrada-cep.js` (sustituye a `./core/engine.js` solo en el bundle experimental; `setTimeout(0)` para la sombra; punto de control `__tessMotorExperimental` no enumerable) · `tools/build/build-experimental.mjs` (`--verify`, `--debug-port`; nunca escribe en `dist/`) · `.gitignore` + `dist-experimental*/`.
- **Pruebas:** `tests/experimental/f2a3-{motor,selector,bundle,navegador}.test.mjs` = 18 + 57 + 10 + 6 = 91. Baterías en secuencia: evidencia `docs/fase2/evidencia/run-all-F2A-3-entrega1.txt` (resumen en `F2A3_ENTREGA1_INFORME.md` §4.2).
- **Límite conocido:** un fallo experimental posterior a `buildPanels` (árbol, base) detiene la construcción (no hay fallback atómico posible con la API v1); solución propuesta: contrato v2 transaccional (`F2A3_ENTREGA1_INFORME.md` §3).
- **Gotchas:** «Continue to 3D» limpia el log del panel (`controller.js:157`), por eso el modo activo se anuncia en cada construcción; la base inicial de la interfaz es 0 (no −1) y persiste entre documentos (KI-30), el selector solo avisa; `f2a3-navegador` construye ambos bundles en un temporal (no usa `dist/` ni `dist-experimental/`); la sombra es asíncrona en el bundle: el registro se llena después de la operación.
- **Pendiente (no autorizado):** I-5 (instalación con otro ID, autorización fechada), I-6 (interfaz de diagnósticos, indicador permanente, reinicio de la base, `try/catch` en el cambio de base: toca `src/ui`), I-7 (CEP real), contrato v2, presupuesto de rendimiento y memoria en CEP, F2B.

## 27. F2A-3 · Entrega 2 — estado exacto (2026-10-28)
- **Autorización (usuario, 2026-10-28):** I-5, I-6 e I-7 de una vez: instalación local aislada del bundle experimental (solo `com.tato.tesseract.v3.experimental.panel`, sin tocar TesserArt_Validator ni el plugin original), cambios mínimos de interfaz (se permitía `src/ui`, pero **no hizo falta tocar `src/`**) y validación real en Illustrator. No autoriza producción, publicación estable, F2B, push ni cambios en el repositorio público antiguo.
- **Commits:** `65eb807be249f5e04436ae5a927fe774f61692ce` (I-6) · `a00bfe4704fd29bb56830d97716119cfde7e5dad` (I-5) · `3ba72a3befe097649ae3b16224fbd11a51bc58f0` (I-7 + correcciones encontradas en real + evidencia) · commit de cierre documental (`git log -1`). Punto de recuperación previo: `0eb339f`.
- **Código:** `experimental/integracion/{interfaz-cep,fold-controls-cep,controller-cep}.js` (barra SOMBRA/ACTIVO con activación en dos pasos, motor de la construcción actual, diagnósticos legibles, KI-30 al cambiar documento o motor, cambio de base transaccional, detención sin restos) · selector con `suscribir`, `diagnosticos`, `simularFallo` (depuración) y `avisarCambioDeOrigen` · `tools/build/build-experimental.mjs` con 3 sustituciones solo para imports de `src/main.js` (motor, controles de plegado, controlador) · `tools/a4/a4-experimental.sh` (preflight/install/verify/diagnose/uninstall, autorización con fecha) · `tools/verify-isolation.sh --experimental-instalado` (el modo estricto por defecto no cambia) · `tools/a4/f2a3-cep.mjs` (conductor CDP de la validación real).
- **Real (Illustrator 30.8.2, CEP 12.1.1, Chromium 99):** sombra = legacy con GLB `737bcd23…` y `b4973a54…` byte a byte; activo: Caja Botánica 13 paneles / 12 pliegues; bases, plegado, materiales, espesor, arte, PNG y GLB; recuperación (base transaccional, detención, fallback); recarga ⇒ sombra; desinstalación y reinstalación con reinicio. Evidencia `docs/fase2/evidencia/f2a3-cep/`, fijada por `tests/experimental/f2a3-cep-evidencia.test.mjs`.
- **Pruebas:** `run-all.sh` TODO EN VERDE y después `run-experimental.sh` 455/455, con el experimental desinstalado (`docs/fase2/evidencia/run-all-F2A-3-entrega2.txt`).
- **Estado al cerrar:** experimental **INSTALADO** (`tesseract-v3-experimental`, `.debug` en el puerto 8089, `main.js` `3b1106ab…`). Mientras está instalado, `tools/verify-isolation.sh` estricto (paso 1 de `run-all.sh`) lo marca: para ejecutar las baterías hay que desinstalarlo antes (`tools/a4/a4-experimental.sh uninstall --autorizado-por-usuario=AAAA-MM-DD`) o usar `--experimental-instalado`. Plugin original y TesserArt_Validator intactos. Quedan abiertos en el espacio de trabajo los paneles «Tesseract» y «Validador editorial» (comprobación de convivencia), y existe la caché propia de CEP `ILST_30.8.2_com.tato.tesseract.v3.experimental.panel`.
- **Gotchas:** `run-nivel0.mjs a4-open` exige 0 documentos (protege los documentos del usuario); para comparar GLB con las referencias de A4–A9 hay que partir de un panel recién cargado (la base y el estado de la sesión cambian el GLB); «Continue to 3D» limpia el log; Illustrator puede rechazar la orden de salir («Cancelado por el usuario», −128): no forzarla.
- **Pendiente (no autorizado):** promoción a producción (criterio 5, presupuesto en CEP, corpus real); KI-30, base transaccional e indicador en el producto normal; Shift/Alt+clic y el diálogo «Save GLB» reales con el experimental; firma del paquete; contrato v2; F2B.

## 28. Release candidate 3.0.0-rc.1 — estado exacto (2026-10-28; punto de recuperación final)
- **Autorización (usuario, 2026-10-28):** estabilizar, validar las últimas interacciones en Illustrator real y preparar un release candidate reproducible. **No autoriza** publicación estable, distribución, reemplazo del original, desinstalar TesserArt_Validator, repositorios ajenos, preferencias de seguridad (`PlayerDebugMode` no se tocó) ni F2B.
- **Commits:** `217b23349c43d8cd2329a2886b5a239ce6551e26` (tiempos del motor y diagnósticos agrupados) · `7258524024aa20a0f987c6c72d6228849917a368` (build-rc, conductor de la validación final, evidencia, pruebas `f2a3-rc`) · commit del informe (`git log -1`). Punto de recuperación previo: `ec5f5d8`.
- **RC:** `node tools/build/build-rc.mjs --commit 7258524 [--verify]` ⇒ `release/tesseract-v3-3.0.0-rc.1.zip` sha256 `8f4edc7d288ac12f01913a73d92e54965494b5ccf8d4b2b0485cffaa9dd08d75`; `main.js` `b36f3d89…`; identidad `com.tato.tesseract.v3.experimental.panel`; `/release/` fuera de git.
- **Real (Illustrator 30.8.2):** Shift+clic y Alt+clic (entrada CDP escalada por `devicePixelRatio` 1,25) en los dos modos y después de plegar; diálogo nativo «Save GLB» (teclado con Eventos del Sistema; Cmd+punto cancela, Escape no llega) con y sin arte: en sombra `737bcd23…` y `b4973a54…` byte a byte; cambio de documento; recarga ⇒ sombra; rendimiento (activo frente a sombra: 3D 72 frente a 67 ms, `buildPanels` 16,2 frente a 12,7 ms, heap 5,4 frente a 4,8 MB). Evidencia: `docs/release/evidencia/`, fijada por `tests/experimental/f2a3-rc.test.mjs`.
- **Pruebas:** con el experimental retirado temporalmente, `run-all.sh` TODO EN VERDE y después `run-experimental.sh` 464/464; después se reinstaló y se verificó.
- **Estado al cerrar:** experimental INSTALADO (`b36f3d89…`); `dist/` = `dist-a9`; `src/` sin cambios desde F1; plugin original y TesserArt_Validator intactos; sin push (`tdotp/tesseract-v3-audit` privado, en `0eb339f`).
- **Gotchas:** el diálogo nativo bloquea el renderizador del panel (lanzar el clic sin esperar la respuesta de CDP); las coordenadas de CDP en CEP van escaladas por `devicePixelRatio`; `release/` debe ignorarse anclado (`/release/`) para no ocultar `docs/release/`; el RC se construye con `cwd` en el árbol archivado, porque esbuild escribe rutas relativas al `cwd`.
- **Pendiente (decisión del usuario):** firma (certificado y `ZXPSignCmd`) y canal de distribución; corpus real más amplio antes de hacer predeterminado el experimental; KI-30 y el indicador en el bundle normal, si se mantiene; push al repositorio de auditoría.

## 29. Handoff integral para auditoría (2026-10-28)
- `docs/release/TESSERACT_V3_HANDOFF_AUDITORIA.md` es el **punto principal de recuperación** y la guía de la auditoría independiente (GPT-6). Commit documental `docs(release): handoff integral para auditoria Tesseract V3 RC1` (`git log -1`). Sin cambios de código ni de artefactos.
- Estado verificado antes del commit: HEAD `2a55610` limpio; `dist-a9` íntegro; experimental instalado e íntegro (`b36f3d89…`); RC reproducible (`8f4edc7d…` desde `7258524`); original idéntico al baseline; TesserArt_Validator sin cambios; última batería `run-all` en verde y después `run-experimental` 464/464 (no se volvió a ejecutar: la evidencia es del mismo código).

## 30. Línea de producto 3.0.1-dev.1 — maduración: robustez y exportación (2026-11-01)
- **D-0 (usuario, 2026-11-01):** el RC es la línea de desarrollo; `dist-a9` queda congelado (fuente `4312554`, `HIST_COMMIT` en `tests/lib/d0.mjs`); se permiten cambios justificados en `src/`; legacy por defecto y experimental explícito sin cambios; original y TesserArt_Validator intocables.
- **Corregido en `src/`:** H-02/KI-21 (`finally` de la mesa activa), H-03/KI-35 (número de solicitud y liberación de texturas del arte), H-05/KI-36 (identidad del documento en la misma llamada: `src/host/doc-identity.js`), KI-24 (`buildChildrenOfMap`), H-07/KI-28 (sin `Math.max.apply`), KI-02 (sin triángulos de área nula; normales reparadas), H-06/KI-03 (GLB en metros, ×0,001 una vez).
- **Versión:** `3.0.1-dev.1` (manifiesto `3.0.1`, misma identidad CEP experimental). Huellas nuevas: `tests/golden/producto-3.0.1-dev.1.SHA256SUMS` (`main.js` `e69e4ba8…`; primer candidato validado con panel: `5f4ce999…`) y `dist-3.0.1-dev.1.SHA256SUMS` (`78513c59…`). `dist-a9` y los goldens históricos no cambiaron.
- **Baterías (en secuencia y sin el experimental instalado):** `tests/run-all.sh` TODO EN VERDE (Node 663 + 1 omitida, navegador 148, producto 91 con KI-37) → `tests/run-experimental.sh` 465/465 → `tests/run-historico.sh` TODO EN VERDE (F1 sin cambios sobre `4312554`).
- **Cómo se adaptaron las pruebas de F1:** listas EXACTAS de diferencias en `tests/lib/d0.mjs`; las comparaciones de GLB del bundle pasan a ser semánticas (×0,001) con `tests/lib/glb-conformidad.mjs`, comprobador independiente calibrado con la medición oficial de la Fase 0.
- **Real (Illustrator 30.8.2):** `tools/a4/v301-real.mjs todo`. H-05 rechaza construir y aplicar arte de otro documento; H-03 con doble refresco; KI-24; 5 GLB con 0 errores y en metros, equivalentes a los reales de A7 y del RC. **H-02: el camino de excepción no se puede provocar en real**, porque entonces `exportFile` fallaba en silencio (KI-37, ya corregido; ver el cierre abajo).
- **Pendiente:**
  - visibilidad del mensaje de KI-37: solo en la pestaña Artwork (informe §15.5);
  - huecos 3D y curvas Bézier; auditoría y rediseño UX/UI;
  - validador oficial de Khronos (no instalado; nada descargado);
  - Dimension (no scriptable) y Cinema 4D (`c4dpy` pide licencia interactiva);
  - interacciones manuales del usuario;
  - firma.
- **Estado al cerrar:** instalado el **RC 3.0.0-rc.1** (`b36f3d89…`), byte a byte igual que antes del lote; **Illustrator abierto con 0 documentos** y el panel experimental visible, recargado con el RC. Con el RC instalado, el aislamiento se verifica con `TESS_DIST_EXP_DIR=release/tesseract-v3-3.0.0-rc.1/extension tools/verify-isolation.sh --experimental-instalado`.
- **Gotchas:**
  - `run-historico.sh` clona en `.scratch/`, no en el temporal del sistema (las pruebas de F1 tratan el temporal como zona permitida);
  - para reinstalar el RC hay que construir desde un `git archive 7258524` (el `BUILD_INFO.json` lleva el commit del repositorio que lo envuelve; no está en `SHA256SUMS`);
  - `exportFile` de Illustrator no lanza al no poder escribir: tras exportar hay que comprobar el archivo;
  - con la pantalla bloqueada, ExtendScript responde pero los menús están deshabilitados: el panel CEP no se abre y `quit` da −128;
  - elegir el panel en el menú no descarga su motor: tras cambiar la instalación hay que recargarlo (`Page.reload`) y comprobar el código en ejecución; el `mainJs` del conductor se lee del disco.
- **Cierre definitivo (2026-11-01): KI-37 corregido** (`src/host/art.js`, `src/app/actions.js`; informe §15). Pruebas en rojo antes y en verde después; baterías finales: producto en verde, experimental 465/465, histórica en verde. GLB byte a byte igual que el candidato anterior. Real, por script y en el panel CEP (`e69e4ba8…`): mensaje exacto en capas y mesas, mesa activa restaurada, GLB con arte idéntico antes y después del fallo y 0 errores de consola. **Commits:** `42446bb`, `1c03c18`, `5954144`, `556986d` y el commit `fix(artwork): detectar fallos silenciosos de exportacion PNG en Illustrator`, publicados por fast-forward en `tdotp/tesseract-v3-audit` · `audit/f2a2`. **La siguiente etapa la define dirección de arte y producto; no iniciar UX/UI, visor, materiales, huecos, curvas, F2B ni distribución sin encargo.**

## 31. Ebony UI: A0-A2 (punto de parada)

Capa `ui/` superpuesta en el bundle de producto (`3.0.1-dev.2`), sin cambios en `panel/`, `src/` ni goldens históricos. Detenido para validación visual; B-G no iniciadas, sin push ni instalación. Punto de entrada: `docs/ui/EBONY_A2_INFORME.md`; evidencia en `docs/ui/evidencia/a2-capturas/`. Generar capturas: `node tests/tools/ebony-capturas.mjs --out <carpeta> [--kit <carpeta del kit>]`.

## 32. Ebony A2: validación CEP y corrección del menú (punto de parada)

Validación real de `3.0.1-dev.2` hecha y revertida: resultados funcionales aprobados; A2 **sin aprobación visual** (`docs/ui/EBONY_A2_VALIDACION_CEP.md`). F-1 y F-2 corregidos en `3.0.1-dev.3` y probados con ratón real en Chrome headless, **sin validar en CEP real** (`docs/ui/EBONY_A2_CORRECCION_MENU.md`). Escape registrado como KI-38. RC instalado. Sin push. B-G no autorizadas.

## 33. Ebony A2: COMPLETADA (2026-11-09)

La validación de `3.0.1-dev.5` en CEP real quedó aprobada dentro del alcance probado (`docs/ui/EBONY_A2_DEV5_VALIDACION_CEP.md`), y el usuario cerró A2.

**Baseline de interfaz congelado:**
- versión `3.0.1-dev.5`, código `046e082`
- `main.js` `15b3606c…`, huella `tests/golden/producto-3.0.1-dev.5.SHA256SUMS`
- GLB de control `cd799b59…`
- evidencias en `docs/ui/evidencia/a2-dev5/` (banco) y `a2-dev5-cep/` (CEP real)

Todo cambio posterior en `ui/` o en el bundle de producto exige una versión nueva con su propia huella.

**Instalación:** el RC `b36f3d89…` está restaurado y confirmado en memoria; `dev.5` no está instalada. El plugin original y `TesserArt_Validator` no cambiaron. No hubo push.

**Reservas que se trasladan:** KI-38, KI-39, el caso límite del mensaje breve y los puntos de B a G. La lista completa está en `docs/ui/EBONY_A2_CIERRE.md` §3.

**Siguiente:** el diagnóstico de KI-05/KI-06 (huecos y ventanas) y el plan de las etapas B y C están preparados, sin implementar. Nada de eso se inicia sin autorización expresa.

## 34. 3.0.1-dev.6 y H0 (2026-11-10, en banco; sin instalar)

Autorización del 2026-11-09, registrada en `docs/ui/PLAN_KI05_KI06_ETAPAS_B_C.md` §7.

**`dev.6` corrige, con cambios mínimos en `src/ui` y `ui/` registrados en `tests/lib/d0.mjs`:**
- Shift+clic ya no salta a Material.
- El material se aplica sin reconstruir.
- El espesor reconstruye y restaura el plegado del mismo modelo.
- Ninguno de los dos reencuadra la cámara.
- KI-39: el mensaje va bajo las herramientas del visor.
- Hay aviso de cambio de base.
- El plegado general muestra «Mixto» cuando los pliegues difieren.

**Documentos:**
- Informe: `docs/ui/EBONY_DEV6_INFORME.md`
- Procedimiento CEP (sin ejecutar): `docs/ui/EBONY_DEV6_PROCEDIMIENTO_CEP.md`
- Comparativa antes y después: `docs/ui/evidencia/dev6-comparativa/`

**Huellas nuevas:** `producto-3.0.1-dev.6` y `dist-3.0.1-dev.6`. Las de `dev.5` y `dist-3.0.1-dev.1` se conservan.

**H0 (huecos y ventanas), en lectura y con un prototipo aislado:**
- Informe: `docs/fase2/H0_HUECOS_INFORME.md`; herramienta `tests/h0/h0-huecos.mjs`.
- Resultado: three.js r132 construye bien la geometría, el arte y el GLB perforados.
- Interpretación: `hueco` vacío = perforación; `crease` y `mixto` = región de otro panel.

**Propuesta de `dev.7`:** `docs/fase2/DEV7_PROPUESTA_HUECOS.md`, con las decisiones D7-1…D7-5 pendientes.

**Reservado, sin autorizar:** contrato v1, motor predeterminado, política de base, KI-05 y KI-06 en el producto, `dev.7`, B4, B5, B6 e instalación.

## 35. Handoff de dev.6, H0 y dev.7 (2026-11-10)

Documento autocontenido: `docs/HANDOFF_DEV6_H0_DEV7.md`.

**Estado:**
- **A2:** completada, aprobada y congelada (baseline dev.5).
- **dev.6:** implementada y validada en banco; **pendiente de validación CEP real**.
- **H0:** prototipo aislado completado, no integrado.

**Decisiones de dirección D1–D5 para dev.7:** en `docs/fase2/DEV7_PROPUESTA_HUECOS.md` §2 bis y §2 ter. **No autorizan la implementación.**

**Corrección:** el legacy difiere del experimental en **11 de los 12** casos de H0, no en 7.

**Siguiente tarea recomendada:** la validación CEP de dev.6, previa autorización con fecha.

## 36. Preparación CEP de dev.6: reservas R1–R6 resueltas (2026-11-10)

La auditoría de solo lectura de una sesión nueva confirmó el estado del handoff (HEAD `11e799d`, bundle `d8bcceb9…` = golden, RC, original, validador y tres respaldos intactos) con veredicto **APTO CON RESERVAS**. Las reservas se resolvieron sin tocar el producto, la versión, el bundle, los motores, la interfaz ni los goldens, y sin instalar nada.

- **Procedimiento definitivo:** `docs/ui/EBONY_DEV6_PROCEDIMIENTO_CEP.md`, revisión 2, con las huellas de los scripts locales, las diferencias con dev.5 y los ensayos.
- **Scripts locales nuevos** (`.scratch/ebony/`, no versionados): `cep-dev6-comun.sh`, `cep-dev6-paso1.sh`, `cep-dev6-retirar.sh`, `restaurar-rc-dev6.sh` y `baterias-vacio-dev6.sh`. `restaurar-rc.sh` y `tools/a4/a4-experimental.sh` no cambian; invocar el instalador directamente no está autorizado en esta validación.
- **Conductor** (`tools/a4/ebony-cep.mjs`): `estado` con cambio de base real (R5), medida de cámara con controles de sensibilidad y veredicto NO CONCLUYENTE (R6), y comando nuevo `material` para el GLB tras Kraft → Blanco sin reconstruir (R4). `glb` se niega si el destino existe.
- **Hallazgos:** `baterias-vacio.sh` (dev.5) informaba siempre `salida=0`; `tests/run-all.sh`, línea 8, no propaga el fallo del dry-run (lo cubre la prueba Node); la silueta por brillo cambia 1 px entre Kraft y Blanco sin mover la cámara, así que la cámara se compara con el mismo material.
- **H0:** corregido el error de área máximo (3,9e-4 mm², no 6,6e-5) en un commit documental aparte.

**Siguiente:** la validación CEP real de dev.6, que requiere la autorización con fecha del usuario y seguir el procedimiento desde su paso 1.

## 37. Validación CEP real de dev.6 (2026-11-10)

Informe: `docs/ui/EBONY_DEV6_VALIDACION_CEP.md`; evidencia CEP real en `docs/ui/evidencia/dev6-cep/`.

- **Ejecución:** autorizada el 2026-11-10, tras la confirmación del usuario de documentos guardados e Illustrator cerrado. Procedimiento de la revisión 2.
- **Código en memoria:** dev.6 (`d8bcceb9…`).
- **Resultado:** los 11 puntos aprueban en Illustrator 30.8.2 / CEP 12.1.1, ninguno como no concluyente. Los dos GLB (control y R4 tras Blanco → Kraft → Blanco sin reconstruir) dan `cd799b59…` byte a byte, con 0 errores.
- **Baterías con el slot vacío:** ESTADO GLOBAL CORRECTO (Node 663 + 1 omitida, navegador 148, producto 153, experimental 465/465, histórica en verde).
- **Estado final:** RC restaurado y confirmado en memoria (`b36f3d89…`); original y validador intactos; respaldo en `.scratch/ebony/cep-rollback-dev6`.
- **Veredicto: APROBADA CON RESERVAS de evidencia.** En CEP no se pudieron medir los recursos GPU ni el GLB a 1,50 mm (evidencia de banco), y N0-A no tiene artwork. Incidencias de herramienta, sin efecto en el producto, en §9 del informe.
- **Siguiente:** el usuario decide el cierre oficial de dev.6. dev.7, B4–B6 y D–G siguen sin autorizar.

## 38. dev.6 CERRADA; dev.7 autorizada (2026-11-11)

- **Cierre:** el usuario cerró `3.0.1-dev.6`, aprobada con reservas documentadas (`docs/ui/EBONY_DEV6_CIERRE.md`). Se conservan el bundle `d8bcceb9…`, el GLB `cd799b59…`, la validación CEP (`4d7ebe9`) y su evidencia (`7da9ab4`).
- **Reservas de cobertura abiertas** (no son defectos ni bloqueos):
  - R-a: recursos GPU en CEP.
  - R-b: GLB a 1,50 mm en CEP.
  - R-c: material con artwork en CEP.
- **dev.7 (geometría perforada) autorizada:** contrato `holes` (7.0), pruebas previas (7.1), mallas (7.2), artwork y GLB (7.3) y etiquetas y selección (7.4), sobre el motor experimental y solo en banco.
- **Prohibido:** tocar `src/core/legacy/`, cambiar el motor predeterminado, tocar el RC, el original o el validador, sobrescribir goldens históricos, hacer push, merge o deploy, e instalar dev.7.

## 39. 3.0.1-dev.7: geometría perforada, en banco (2026-11-11)

Informe: `docs/fase2/DEV7_INFORME.md` · contrato: `docs/fase2/DEV7_CONTRATO_HUECOS.md` · procedimiento CEP (propuesto, sin ejecutar): `docs/fase2/DEV7_PROCEDIMIENTO_CEP.md`.

- **Contrato `PanelModel v1.1`:** `holes` por panel, con contenido explícito y nivel (islas anidadas, regiones ocupadas por otros paneles y pinzamientos). Solo se produce con `contrato: '1.1'`: sin la opción, v1 exacta, y las pruebas de F2A-2 y F2A-3 no cambian. Solo lo pide el bundle de producto y solo en modo activo (D1).
- **Escena:** `shapeFromVerts` con anillos, mallas y arte perforados, y etiqueta en `puntoEtiqueta` (D4), todo en `scene/three-utils.js`. El legacy (predeterminado) no cambia: KI-05 y KI-06 preservados.
- **Commits:** `28b9ad7` (contrato), `0b53fd4` (pruebas en rojo), `9a19bcb` (adaptador), `ba30f91` y `fc9c742` (escena y corrección de arquitectura), `5ad7d29` y `1319d68` (pruebas y huellas), `36e6abf` (referencias y comparativa), `3aa2f68` (GLB sin anillos byte a byte) y la documentación.
- **Baterías:** producto 168/168, experimental 518/519, Node 660/3/1, navegador 148, histórica sin cambios. Los únicos fallos son los 4 E1 del RC instalado, con su causa comprobada. Banco de dev.7: 7/7.
- **Huellas nuevas:** producto `main.js` `6dfcd1a4…` y dist `a60a37d8…`. Las de dev.6 y anteriores se conservan. Hay 4 referencias GLB perforadas en `docs/fase2/evidencia/dev7/glb/`.
- **Nuevo KI-40:** uniones en T de earcut con vértices colineales. Preexistente y sin corregir.
- **Siguiente:** solicitar la autorización de la validación CEP de dev.7, con la preparación previa de herramientas que describe el procedimiento propuesto. No instalar; no promover el motor experimental.

## 40. dev.7: candidata de banco y preparación CEP (2026-11-11)

El usuario aprobó `3.0.1-dev.7` como **candidata de banco**, pendiente de Illustrator real. No autorizó instalar ni promover el motor experimental.

- **Candidata congelada:** un clon limpio de `f130fc8` reproduce el producto (`6dfcd1a4…`) y el build normal (`a60a37d8…`). Las 4 referencias GLB perforadas verifican. Las huellas de dev.6 y anteriores no cambian.
- **KI-40** (`docs/fase2/DEV7_KI40_INFORME.md`):
  - Las uniones en T solo están en las caras, nunca en paredes de anillos. Ningún borde abierto, ningún triángulo duplicado ni normales invertidas. Plegado rígido. 0 grietas de rasterizado en banco. GLB conforme.
  - Un caso de dev.7; ya estaba en el motor experimental del RC.
  - **Corrección:** el legacy no tenía uniones en T, sino otro defecto, **KI-41** (paredes duplicadas y enfrentadas).
  - No bloquea la validación CEP; es una reserva para la promoción del motor. Dimension y Khronos: no verificado.
- **N0-H:** documento desechable reproducible (KI-05), en un conjunto aparte del Nivel 0 (`tools/illustrator/docs-dev7*`), con el resultado esperado recalculado por prueba.
- **Herramientas:**
  - Scripts `cep-dev7-*` derivados de los de dev.6, sin cambiar estos. Ensayos: 26/26 de rechazos y 12/12 de baterías simuladas.
  - Conductor: `huecos`, `glb-huecos` y `preparar --activo`. Ensayado en banco con N0-H y N0-B: APRUEBA.
  - Analizador de GLB `tools/a4/glb-huecos.mjs`.
- **Procedimiento:** `docs/fase2/DEV7_PROCEDIMIENTO_CEP.md`, revisión 2, con la matriz A–G, la secuencia abortable y el rollback.
- **Siguiente:** autorización independiente, con fecha, para la instalación temporal y la validación CEP real.

## 41. Handoff antes de la validación CEP de dev.7 (2026-11-11)

Nuevo punto de recuperación: [`docs/HANDOFF_DEV7_PRE_CEP.md`](docs/HANDOFF_DEV7_PRE_CEP.md). Verificado: `main` @ `d17f128`, árbol limpio, sin remotos; huellas de dev.7 `6dfcd1a4…` y `a60a37d8…`; RC `ecf2b3d4…` en el slot; original y validador intactos; 9 scripts locales con sus huellas; sin `cep-rollback-dev7`. Illustrator estaba abierto por el usuario al cerrar la sesión; no se tocó nada. **Siguiente:** autorización fechada para la validación CEP real de dev.7.

## 42. Validación CEP real de dev.7: ejecutada; dev.7 NO aprobada, pendiente de F2 (2026-11-11)

Informe: [`docs/fase2/DEV7_VALIDACION_CEP.md`](docs/fase2/DEV7_VALIDACION_CEP.md) · evidencia: `docs/fase2/evidencia/dev7-cep/`.

- **Autorización** fechada del usuario (2026-11-11) y **excepción controlada** limitada a F2. Instalación temporal desde `cep-dev7-paso1.sh` con respaldo nuevo `cep-rollback-dev7`; dev.7 en memoria `6dfcd1a4…`.
- **A. F2: FALLA** de la comparación binaria: GLB activo de N0-A `a41b81d2…` ≠ `e873a319…`. Mismo tamaño y JSON; 60 componentes de `mesh_6.NORMAL` difieren en el último bit de float32 (ángulo máx. 0,0098°, 0 NaN, normales unitarias, geometría idéntica). Hipótesis no demostrada: precisión numérica entre Chromium 99 de CEP y el banco. Sombra `cd799b59…` byte a byte.
- **B. KI-05 y KI-06 en Illustrator real: aprueban.** N0-H 9/9 y GLB 2400 + 3200 mm²; N0-B con arte 10/10 y GLB 2900 + 3000 mm²; estancos, 0 uniones en T. Plegado, base, selección, material, espesor, reconstrucciones, fallback, regresión de dev.6 (13/13) y ventanas flotantes, correctos.
- **C. Pendiente:** resolución formal de F2; F3 sobre los GLB de N0-A NO CONCLUYENTE (bordes abiertos en las tiras `foldBridge*`, idénticos a las referencias de banco; fuera del alcance del analizador); confirmación visual del usuario de B2 y D1; observaciones O-1 (base por defecto P0 en N0-H real), O-2 (automatización del diálogo frágil, espacio inicial en el nombre), O-3, O-4.
- **Cierre:** dev.7 retirada; baterías con el slot vacío `ESTADO GLOBAL: CORRECTO` (producto 177/177, experimental 521/521); RC restaurado desde `cep-rollback-dev7` (`ecf2b3d4…`, `b36f3d89…`, `drwx------`) y confirmado en memoria; original y validador intactos; 5 respaldos idénticos.
- **Sin cambios** de producto, legacy, herramientas ni goldens. Experimental no promovido. Sin push, merge ni deploy.
- **Siguiente:** decisión del usuario sobre F2 y F3-N0A. No abrir fases nuevas sin autorización.

## 43. dev.7: resolución de F2/F3, revisión visual B2/D1 y base P0/P1 (2026-11-11)

Informe: [`docs/fase2/DEV7_RESOLUCION_F2_F3.md`](docs/fase2/DEV7_RESOLUCION_F2_F3.md). Solo herramientas de análisis, pruebas y documentación; Illustrator no se abrió; producto, motores, exportador, goldens e instalación sin cambios.

- **F2:** binario **FALLA** (se conserva); nuevo comparador geométrico multiplataforma `tools/a4/glb-equivalencia.mjs` (JSON y BIN fuera de NORMAL byte a byte; normales con umbrales float32: componente ≤ 2⁻²⁴, unitaria ≤ √3·2⁻²⁵, ángulo ≤ 2√3·2⁻²⁴ rad; orientación por triángulo) → **EQUIVALENTE**; 60 componentes de `mesh_6.NORMAL`, |Δ| máx. 5,55e-17. Causa no demostrada. Fe de erratas: el ángulo de 0,0098° del informe CEP era un artefacto de acos.
- **F3:** clasificador funcional `tools/a4/glb-clasificar.mjs` (panel, pared interior, arte, puente, otra; soldadura exacta). Experimental: paneles OK con reserva KI-40; paredes interiores, arte y puentes OK; los puentes `foldBridge*` son cintas DoubleSide con 6 aristas abiertas por diseño. **Los 18 bordes abiertos de N0-A = 3 puentes que `glb-huecos` tomaba por paneles**; sus «aristas repetidas», artefacto de cuantizar a 1e-4 mm. Legacy: KI-41 y 4 puentes con un carril fuera del material (0,16 y 0,41 mm), preexistentes.
- **B2/D1:** hojas de revisión en `docs/fase2/evidencia/dev7-cep/revision-visual/`; **pendientes de la aprobación visual del usuario**.
- **P0/P1:** `baseDefecto` es determinista, pero un empate nominal de área bruta se decide por los últimos bits: P1 con mm exactos o float64, P0 si las coordenadas pasan por float32 (hipótesis para CEP, no demostrada). Política sin cambios.
- **Pruebas nuevas:** 37 (18 + 15 + 4); suite de producto **214/214**.
- **Recomendación:** aprobar dev.7 **con reservas**, tras la revisión visual de B2/D1 y la aceptación del criterio geométrico de F2. **Siguiente:** decisión del usuario. Sin push, merge ni deploy.

## 44. dev.7 CERRADA, aprobada con reservas (2026-11-11)

Cierre: [`docs/fase2/DEV7_CIERRE.md`](docs/fase2/DEV7_CIERRE.md).

- **Decisiones del usuario:** B2 (etiqueta de N0-H) y D1 (artwork y perforación de N0-B) **aprobados visualmente**; criterio de **equivalencia geométrica multiplataforma** de F2 **aceptado**, con el resultado histórico **binario FALLA conservado**; **dev.7 cerrada, APROBADA CON RESERVAS**.
- **Se conserva:** bundle `6dfcd1a4…` (golden congelado), validación CEP (`65db6d5`, evidencia `3790540`), resolución F2/F3 (`8b0fa93`, `61433e9`, `317a411`) y las referencias GLB de CEP.
- **Reservas R7-1…R7-6:** F2 binario entre entornos (causa no demostrada); KI-40 (bloquea la promoción del experimental); empates nominales de la base por defecto; legacy con KI-05, KI-06, KI-41 y puentes con un carril fuera del material; fragilidad del instrumento; GPU en CEP sin medir. R-c de dev.6, cubierta.
- **Estado:** RC `3.0.0-rc.1` instalado; dev.7 no instalada; motor predeterminado legacy; experimental no promovido. Sin push, merge ni deploy.
- **Siguiente:** nada autorizado. Una versión de producto nueva, la promoción del experimental o una validación CEP necesitan autorización expresa.

## 45. 3.0.1-dev.8: cartones texturizados, en banco (2026-11-19)

Informe: [`docs/fase2/DEV8_MATERIALES_INFORME.md`](docs/fase2/DEV8_MATERIALES_INFORME.md) · evidencia de banco: `docs/fase2/evidencia/dev8-banco/`.

- **Encargo del usuario:** integrar su biblioteca de texturas (`Archivo 2.zip`: blanco cálido, gris reciclado, kraft corrugado, sección corrugada) en el selector de materiales, con espesor, cantos y GLB, sin tocar geometría, perforaciones, arte ni plegado. Sin Holospot, sin B3, sin actualizar three.
- **Materiales:** Paperboard 320/425/520/620 µm (blanco / gris / gris) y Corrugated F/E/B/C/A (kraft / kraft / sección), con su espesor aplicado por el sistema de siempre. Los presets lisos white, kraft y gray no cambian.
- **Técnica:** capa en `src/scene/materials.js`: grupos frente, dorso y canto sobre la misma `ExtrudeGeometry`; UV de material en el atributo `uv`, restaurados al volver a liso; arte en sus overlays, intacto. Canto corrugado con u = posición·normal al canal / (51,054·e), v = z/e. **Dirección del canal vertical u horizontal: resuelta** (`S.currentFluteDirection`, fila «Canal»). Texturas 1024² y 2048×64, generadas por `tools/materiales/generar-texturas.py`; originales intactos y verificados.
- **GLB:** modo liso byte a byte igual; los paneles de cartón dan una primitiva por superficie con su textura. El contrato de las demás mallas no cambia.
- **Pruebas:** `dev8-materiales.test.mjs` 11/11; producto 226/226; baterías completas sin fallos salvo los 4 E1 del RC instalado. Banco Chrome: 0 errores, arte conservado y del mismo color, texturas liberadas.
- **Huellas nuevas:** producto `9cfd48a9…`, dist `247302208…`. Las de dev.7 y anteriores, conservadas y comprobadas.
- **Pendiente:** validación en Illustrator CEP real (scripts `cep-dev8-*` preparados en `.scratch/ebony/`, respaldo `cep-rollback-dev8`) con autorización fechada; F0 (gestión de color) sigue como dependencia separada (texturas de cartón en `LinearEncoding` a propósito).

## 46. 3.0.1-dev.8: validación en Illustrator CEP real, APRUEBA con reservas (2026-11-19)

Informe: [`docs/fase2/DEV8_VALIDACION_CEP.md`](docs/fase2/DEV8_VALIDACION_CEP.md) · evidencia: `docs/fase2/evidencia/dev8-cep/`.

- **Autorización:** del usuario, fechada el 2026-11-19: instalación temporal, validación y rollback; sin cambios de arquitectura, color ni motores; sin promoción ni push.
- **Entorno:** Illustrator **31.0.0** (actualizado desde 30.8.2), CEP 12.1.1, Chromium 99. Identidad `9cfd48a9…` en memoria.
- **Resultados:** 9/9 materiales en N0-A y en N0-B con arte real y experimental activo (espesores, fila Canal y dirección, plegado 0/60/90°, Front/Back, ventana); 0 errores. GLB Paperboard 425 (`38a0fba9…`) y Corrugated B (`11147b65…`) conformes, espesores 0,4250 y 3,2000 mm medidos, y correctos en three.js 0.170 `GLTFLoader`.
- **Frente a dev.7:** `estado` 13/13 y `huecos` N0-B 10/10 idénticos; GLB sombra `cd799b59…` byte a byte. Sin regresión.
- **Reservas:** D8-1 (campo de espesor visible 0,42 con 0,425 aplicado; redondeo de `syncMaterialInputs`), abierto sin corregir. Observaciones: GLB de cartón de 1,5–2,5 MB; `glb-clasificar.mjs` no reconoce paneles texturizados (limitación de herramienta); F0 sigue como dependencia.
- **Rollback:** dev.8 retirada; baterías con slot vacío `ESTADO GLOBAL: CORRECTO`; RC restaurado (36 OK) y confirmado en memoria (`b36f3d89…`). Respaldos `cep-rollback-dev7` y `cep-rollback-dev8` conservados.
- **Siguiente:** decisión del usuario sobre la promoción de dev.8 (y, si procede, sobre D8-1). Nada más autorizado.

## 47. 3.0.1-dev.8.1: D8-1 corregido y revalidado en Illustrator CEP real (2026-11-19)

Informe: [`docs/fase2/DEV8_D81_CORRECCION.md`](docs/fase2/DEV8_D81_CORRECCION.md) · evidencia: `docs/fase2/evidencia/dev8-d81/`.

- **Autorización:** del usuario, 2026-11-19: exclusivamente la corrección puntual de la precisión del espesor; sin refactorizar módulos ajenos, sin color, sin B3, sin push y sin promover.
- **Causa:** `syncMaterialInputs` (`src/ui/views.js`) escribía `#thickness-input` con `toFixed(2)`: 0,425 → «0.42». El campo visible mostraba 0,42; «Aplicar» sin editar dejaba 0,42 mm; las flechas daban 0,47; la muestra reaplicaba sin necesidad. De los nueve cartones, solo Paperboard 425 (3 decimales).
- **Corrección (commit `1f83f82`):** el control conserva el valor exacto cuando 2 decimales lo redondearían (los de 2 decimales se escriben como siempre); flechas redondeadas a 0,001 mm (`ui/scripts/shell.js`). Geometría, Artwork, perforaciones, plegado, GLB y color sin cambios.
- **Versión y huellas:** `3.0.1-dev.8.1`, producto `955a3b9a…`, dist `e52c37ea…`; huellas de dev.8 (`9cfd48a9…`, `24730220…`) conservadas y comprobadas por una prueba nueva.
- **Pruebas:** `dev8-d81-espesor.test.mjs` 4/4 (4/4 fallaban antes); producto 231/231; baterías con el RC instalado sin fallos salvo los 4 E1; con el slot vacío, `ESTADO GLOBAL: CORRECTO` sin E1.
- **CEP real:** identidad `955a3b9a…`; conductor D8-1 **APRUEBA** (9/9 cartones exactos en control y campo visible, aplicar sin editar sin cambios, flechas 0,425 ↔ 0,475, 0 errores); GLB Paperboard 425 tras «Aplicar» sin editar (`de06d53e…`) con 11/11 paneles a 0,425 mm.
- **Rollback:** dev.8.1 retirada; RC restaurado (36 OK) y confirmado en memoria (`b36f3d89…`). Respaldos `cep-rollback-dev7`, `cep-rollback-dev8` y `cep-rollback-dev81` conservados.
- **Siguiente:** decisión del usuario sobre la promoción de dev.8.1. Nada más autorizado.

## 48. Promoción de 3.0.1-dev.8.1 a RC: 3.0.1-rc.1 (2026-11-19)

Documento: [`docs/release/TESSERACT_V3_RC_3.0.1-rc.1.md`](docs/release/TESSERACT_V3_RC_3.0.1-rc.1.md) · evidencia: `docs/release/evidencia/rc-3.0.1/` · registro: [`docs/release/REGISTRO_DE_VERSIONES.md`](docs/release/REGISTRO_DE_VERSIONES.md).

- **Autorización:** del usuario, 2026-11-19: promoción controlada de dev.8.1 a RC; sin código funcional, F0, B3 ni push.
- **RC vigente:** **3.0.1-rc.1**, desde `1f83f82`, `main.js` **`955a3b9a…`**, zip `251f8593…` (`build-rc.mjs --verify` reproducible). **Instalado** en `tesseract-v3-experimental` (árbol `6628de5b…`) con el instalador oficial a través de `.scratch/ebony/cep-promo301-paso1.sh`. Antes, ensayo de rechazos 26/26.
- **Illustrator 31.0.0:** fingerprint en memoria correcto, 0 errores de consola. Nueve cartones con su espesor exacto (aplicar sin editar no lo cambia). Fila Canal y dirección horizontal/vertical correctas. Idéntico a la validación de dev.8 salvo la corrección D8-1.
- **RC anterior (3.0.0-rc.1, `b36f3d89…`):** sustituido; respaldo verificado en `.scratch/ebony/cep-rollback-promo301`. Rollback ensayado: `cep-promo301-retirar.sh` + `restaurar-rc-promo301.sh` (documento, §6).
- **Ojo para las baterías:** con 3.0.1-rc.1 en el slot siguen apareciendo los **4 fallos E1 esperados** (aislamiento: «V3 no instalado»), igual que con el RC anterior. Con el slot vacío deben ser 0.
- **Siguiente:** nada autorizado. Reservas en el documento, §7: sin firma, F0, D8-2, KI-40.

## 49. Handoff para chat nuevo, propuesta B3 y etiquetas de los RC (2026-11-19)

- **Handoff transferible:** [`docs/HANDOFF_TESSERACT_V3_NUEVO_CHAT.md`](docs/HANDOFF_TESSERACT_V3_NUEVO_CHAT.md). Empezar por ahí en un chat nuevo.
- **B3 / Tesseract Studio:** [`docs/propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md`](docs/propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md). Es **PROPUESTA, NO APROBADO**: síntesis del handoff del usuario, pendiente del documento de visión original. B3 no se ha iniciado.
- **Etiquetas anotadas:** `v3.0.0-rc.1` → `7258524` y `v3.0.1-rc.1` → `1f83f82`, las fuentes de los paquetes, verificadas con `build-rc --verify`. Detalle en [`docs/release/REGISTRO_DE_VERSIONES.md`](docs/release/REGISTRO_DE_VERSIONES.md) §3.
- **Auditoría previa a la publicación:**
  - Sin secretos, tokens, claves ni certificados en el historial.
  - Sin `.scratch/`, `release/`, ZIPs, `.zxp` ni respaldos de extensiones versionados.
  - La ruta personal del usuario aparece en 133 archivos; 132 ya son públicos en `audit/f2a2` y 1 es nuevo (`docs/HANDOFF_DEV7_PRE_CEP.md`).
  - El correo de autor es el correo local que genera macOS (`usuario@nombre-del-equipo.local`), no un buzón real.
  - El `LICENSE` es propietario y confidencial, y el repositorio destino es **público**. El usuario decidió publicar y mantenerlo público.
- **Publicado en GitHub (2026-11-19):** `tdotp/tesseract-v3-audit`, rama nueva `main` = `7ca287f` (sin `--force`), más las etiquetas `v3.0.0-rc.1` y `v3.0.1-rc.1`. `audit/f2a2` = `e246cee` sin cambios y sigue como rama predeterminada. Sin Releases. El repositorio del plugin anterior no se tocó.

## 50. Cierre de GitHub, B3 ampliado y handoff definitivo (2026-11-20)

- **GitHub:** `tdotp/tesseract-v3-audit`, público por decisión del usuario. **Rama predeterminada cambiada a `main`** (verificado con la API); `audit/f2a2` = `e246cee` sin cambios; etiquetas `v3.0.0-rc.1` → `7258524` y `v3.0.1-rc.1` → `1f83f82` intactas; 0 Releases. El commit de este cierre se publicó con push normal a `origin/main`.
- **Auditoría de privacidad:** sin bloqueos.
  - 0 credenciales, claves, tokens o certificados en todo el historial.
  - Rutas locales con el usuario de macOS en 133 archivos (riesgo bajo; 132 ya eran públicas).
  - Nombre y correo local de macOS en los metadatos de los commits (riesgo bajo).
  - Los diagnósticos de procesos de `docs/fase1/a4–a9-real/` incluyen identificadores de telemetría de Adobe por sesión (no son credenciales; ya eran públicos).
  - Capturas solo del panel; texturas sin EXIF.
  - El informe detallado queda **fuera del repositorio** (`.scratch/privacidad/`). Recomendaciones: correo `noreply` de GitHub para commits futuros, seguir anonimizando `$HOME` → `~`, y no versionar líneas de comando completas de procesos. No se reescribió el historial.
- **B3:** [`docs/propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md`](docs/propuestas/B3_STUDIO_VISION_Y_ARQUITECTURA.md), versión 2, con los apartados A–G.
  - Es una **reconstrucción**: el documento de visión original no se encontró.
  - El desglose B3.0–B3.8 es una propuesta pendiente de confirmar.
  - **B3 NO iniciado.**
- **Handoff definitivo:** [`docs/HANDOFF_TESSERACT_V3_NUEVO_CHAT.md`](docs/HANDOFF_TESSERACT_V3_NUEVO_CHAT.md), con la sección «Lee esto primero».
- **Sin cambios:** código funcional, pruebas, goldens, RC instalado (`main.js` `955a3b9a…`) y su rollback.

## 51. Consolidación de repositorios (2026-11-20)

Informe completo: [`docs/CONSOLIDACION_REPOSITORIOS.md`](docs/CONSOLIDACION_REPOSITORIOS.md).

- **Repositorio oficial:** `tdotp/-tesseract-illustrator-plugin` (público, MIT).
- **Respaldos:** completos y verificados de ambos repositorios y del clon local, en `~/Documents/Antigravity/Tesseract/respaldos-git/2026-11-20/`.
- **Versión original: v0.9.0-beta** (etiqueta existente → `c14540e`; Release con ZIP; manifiesto `0.1.0`).
  - El `main.js` del ZIP distribuido (`719942d1…`, = `reference/legacy-baseline/`) **no** coincide con el del commit (`ba741b03…`): añade arte a 4K y mipmaps.
  - Se creó la rama `legacy/v0.9` → `c14540e` en el oficial; las descargas desde GitHub coinciden con `c14540e`. Nada se modificó retroactivamente.
- **Integración preparada:** rama local `integracion/consolidacion-oficial`, un commit de dos padres (`c14540e` y `main` de V3).
  - Árbol: V3, más `historico/tesseract-v0.9.0-beta/` (= árbol de `c14540e`).
  - Sería un avance rápido del `main` oficial; sin reescritura.
  - Funcionales idénticos a `1f83f82`; bundle reconstruido `955a3b9a…`.
- **Licencias:** ninguna dependencia de terceros impide abrir V3; el obstáculo es su licencia propietaria. **El push al oficial se detuvo**, como indica el encargo, hasta que el titular decida.
- **`tesseract-v3-audit` → PRIVADO** (verificado con la API); contenido intacto. `origin` sigue apuntando a él; el oficial está como remoto `oficial`.
- **Sin cambios:** código funcional, motores, RC instalado (`6628de5b…`, `main.js` `955a3b9a…`). B3 no iniciado.

## 52. Decisión de licencia: PolyForm Shield 1.0.0 (2026-11-20) — SUSTITUIDA por MIT (§54)

- **Decisión del usuario:** que se pueda usar, también en trabajos pagados, y modificar, pero no vender ni comercializar Tesseract. Licencia elegida: **PolyForm Shield 1.0.0**.
- **Aplicado en local, sin publicar:**
  - `LICENSE` con el texto oficial sin modificar, más `Required Notice` y `Licensor Line of Business`;
  - `package.json` (`SEE LICENSE IN LICENSE`);
  - `third_party/THIRD_PARTY_NOTICES.md` y README §5.
- **Detalle y pendientes:** [`docs/CONSOLIDACION_REPOSITORIOS.md`](docs/CONSOLIDACION_REPOSITORIOS.md) §5.1. Pendientes: autorización del push, titularidad, texturas, guarda de git, baterías completas y revisión legal recomendada.
- **Baterías:** repetidas sobre la integración `bccdb94` (con la licencia) y sin regresiones funcionales. Producto 231/231, experimental 520/521 (E1), navegador en verde. Solo fallan los E1 conocidos y la guarda de git (detalle en el §6.1 de la consolidación). La ejecución anterior se colgó unas 17 h por el reposo del equipo.
- **Sin cambios:** código funcional, motores, RC instalado. B3 no iniciado.

## 53. Revisión previa a la publicación (2026-12-26)

- **Publicación detenida por el titular** antes de subir nada. El push se había autorizado ese mismo día y se retiró. Oficial, `v0.9.0-beta` y su Release: sin cambios.
- **Confirmado por el titular:** «Tatto_Posada», «Gerardo Calambas - Tatto» y «TesserArt» son la misma persona.
- **Guarda de git** (`tests/node/isolation.test.mjs`): actualizada con autorización. Acepta solo los dos nombres del titular y los dos repositorios de `tdotp`.
- **Licencias y derechos:** [`docs/LICENCIAS_Y_DERECHOS.md`](docs/LICENCIAS_Y_DERECHOS.md). **Corregido en el §54:** licencia, procedencia de las texturas y troquel.
- **Baterías repetidas** sobre `16e55ae` y clasificadas ([`docs/CONSOLIDACION_REPOSITORIOS.md`](docs/CONSOLIDACION_REPOSITORIOS.md) §6.2): 0 fallos de producto, 7 de aislamiento y 3 de entorno. Sin tocar goldens ni criterios.
- **README:** nueve materiales a partir de cuatro imágenes, los dos motores, requisitos y limitaciones reales.
- **Añadido:** texto MIT de three.js r132 en `third_party/licenses/`.
- **Sin cambios:** código funcional, motores, dependencias y RC instalado. B3 no iniciado.

## 54. Licencia MIT y publicación detenida (2026-12-26) — detención RESUELTA en el §55

- **Decisión definitiva del titular:** el código propio de V3 es **MIT**. PolyForm Shield queda descartada; nunca se publicó. La declaración cubre los commits y las etiquetas anteriores ([`docs/LICENCIAS_Y_DERECHOS.md`](docs/LICENCIAS_Y_DERECHOS.md) §4).
- **Texturas:** generadas con ChatGPT (GPT Image) y editadas en Photoshop. No parten de fotografías.
- **«Caja Botánica»:** en ese momento, procedencia sin establecer; retirada de la galería del README. (Aclarado en el §55.)
- **Publicación autorizada y detenida antes del push.** El troquel está en casi todo el historial de V3 y en las dos etiquetas RC. Excluirlo, conservar los commits y no reescribir la historia son condiciones incompatibles. Detalle en [`docs/CONSOLIDACION_REPOSITORIOS.md`](docs/CONSOLIDACION_REPOSITORIOS.md) §5.2.
- **Preparado:** notas de `v3.0.1-rc.2` ([`docs/release/NOTAS_v3.0.1-rc.2.md`](docs/release/NOTAS_v3.0.1-rc.2.md)). La etiqueta no se ha creado.
- **Sin cambios:** código funcional, motores, pruebas, goldens, RC instalado, repositorio oficial y `origin`. B3 no iniciado.

## 55. V3 publicada en el repositorio oficial (2026-12-26)

- **Autoría de la «Caja Botánica»:** confirmada expresamente por el titular, que la diseñó y autorizó incluirla en todo el historial. Asunto cerrado.
- **Publicado** en [`tdotp/-tesseract-illustrator-plugin`](https://github.com/tdotp/-tesseract-illustrator-plugin), por fast-forward (`c14540e` → `60d1608`) y sin `--force`: historial completo de V3 y de v0.9.0-beta, bajo MIT.
- **Etiquetas:** `v3.0.0-rc.1` y `v3.0.1-rc.1`, sin modificar, y la nueva `v3.0.1-rc.2` → `60d1608`, con [pre-release](https://github.com/tdotp/-tesseract-illustrator-plugin/releases/tag/v3.0.1-rc.2) sin instalador.
- **Remotos:** `origin` es el repositorio oficial; el respaldo privado queda como `auditoria`.
- **Sin cambios:** código funcional, motores, goldens, RC instalado y v0.9.0-beta con su Release. B3 no iniciado.
- **Detalle y verificación:** [`docs/CONSOLIDACION_REPOSITORIOS.md`](docs/CONSOLIDACION_REPOSITORIOS.md) §9.
