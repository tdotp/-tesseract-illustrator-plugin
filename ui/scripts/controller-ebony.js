// Ebony A2 — Sustituye a './ui/controller.js' en el bundle de producto (tools/build/build-experimental.mjs): crea el controlador de siempre
// (experimental/integracion/controller-cep.js → src/ui/controller.js, sin cambiar su texto) e instala la carcasa de presentación.
//   · KI-25: el éxito genérico posterior a exportar GLB no llega a la línea de estado; queda el resultado real de exportGLB (guardado con su ruta, cancelado o error).
//   · El visor recibe el fondo y las marcas de la paleta después de que init3D cree la escena.
import { createController as crearControlador } from '../../experimental/integracion/controller-cep.js';
import { instalarCarcasa, contextoEbony } from './shell.js';

const EXITO_GENERICO_GLB = 'GLB exported from current 3D pose';

export function createController(S, deps) {
  const carcasa = instalarCarcasa(S, deps);
  const setStatus = (m) => { if (m !== EXITO_GENERICO_GLB) deps.setStatus(m); };
  const init3D = () => { const ok = deps.init3D(); if (ok) carcasa.prepararEscena(); return ok; };
  return crearControlador(S, { ...deps, setStatus, init3D, ctx2d: contextoEbony(deps.ctx2d) });
}
