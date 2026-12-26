# Tesseract 3.0.1-rc.2 — notas de versión

> **Estado: BORRADOR (2026-12-26). La etiqueta y la pre-release de GitHub todavía no existen.** Motivo: [`../CONSOLIDACION_REPOSITORIOS.md`](../CONSOLIDACION_REPOSITORIOS.md) §5.2.

**Release candidate para evaluación.** No es una versión estable, no está firmada y no incluye instalador.

## Qué cambia respecto a `3.0.1-rc.1`

- **Licencia MIT** para el código propio y la documentación de V3 ([detalle](../LICENCIAS_Y_DERECHOS.md)).
- Repositorio unificado con el historial de v0.9.0-beta.
- README, procedencia y avisos de terceros actualizados.
- **El código del plugin es idéntico.** El panel y el manifiesto muestran `3.0.1`.

## Qué incluye

- Extracción del troquel desde capas de Illustrator y plegado 3D interactivo.
- Nueve materiales con textura, espesor y canto, y tres acabados lisos.
- Arte en las dos caras y exportación a GLB.

## Limitaciones del motor geométrico

- **El motor predeterminado puede perder paneles sin avisar.** En el troquel de referencia muestra 11 de 13. Compara siempre el número de paneles con tu troquel (KI-04, KI-22).
- **No recorta ventanas ni perforaciones** (KI-05, KI-06).
- El motor nuevo sí recupera los 13 paneles y recorta ventanas, pero es **experimental**: se activa a mano en cada sesión y se ha validado con pocos troqueles reales.
- **Las curvas se convierten en rectas** entre anclas, con los dos motores (KI-07).
- Los pliegues que no llegan al corte pueden perder material sin aviso (KI-17).

Lista completa en [`../KNOWN_ISSUES.md`](../KNOWN_ISSUES.md).

## Requisitos

- macOS. Windows no está probado.
- Illustrator 30.8.2 o 31.0.0, las versiones validadas, con CEP 12.
- Para construir: Node 22 o posterior y pnpm 9.

## Instalación desde el código (macOS)

El plugin no está firmado, así que Illustrator solo lo carga con el **modo de depuración de CEP**. Ese modo permite cargar cualquier extensión sin firmar: actívalo solo si lo entiendes y desactívalo al terminar.

1. Cierra Illustrator.
2. En la carpeta del repositorio, instala las herramientas y construye el plugin:

   ```bash
   pnpm install --frozen-lockfile
   ```

   ```bash
   node tools/build/build-experimental.mjs
   ```

3. Comprueba que no tengas ya una carpeta `tesseract-v3-experimental` en `~/Library/Application Support/Adobe/CEP/extensions/`. Si existe, muévela a otro sitio. Después copia el resultado:

   ```bash
   mkdir -p "$HOME/Library/Application Support/Adobe/CEP/extensions" && cp -R dist-experimental "$HOME/Library/Application Support/Adobe/CEP/extensions/tesseract-v3-experimental"
   ```

4. Activa el modo de depuración:

   ```bash
   defaults write com.adobe.CSXS.12 PlayerDebugMode 1
   ```

5. Abre Illustrator y elige **Ventana → Extensiones → Tesseract V3 (experimental)**.

**Para desinstalar:** cierra Illustrator, elimina esa carpeta y ejecuta `defaults write com.adobe.CSXS.12 PlayerDebugMode 0`.
