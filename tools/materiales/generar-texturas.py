#!/usr/bin/env python3
# dev.8 — Genera las texturas de ejecución de los cartones a partir de los ORIGINALES del usuario («Archivo 2.zip»), sin modificarlos.
# Uso: python3 tools/materiales/generar-texturas.py <carpeta-originales> [<salida=ui/materiales>]
# Reproducible: comprueba la huella SHA-256 de cada original antes de procesarlo y escribe tools/materiales/manifiesto.json con
# las huellas de entrada y salida, los recortes y las constantes físicas derivadas de las imágenes.
#   · Superficies (5016×5016 RGB): 1024×1024, LANCZOS, JPEG calidad 90 sin submuestreo de croma (4:4:4), sin metadatos.
#   · Sección corrugada (8688×181 RGBA): filas opacas 9–174 (166 px; las de fuera son el antialias del borde) y 23 periodos completos de onda
#     (8475 px desde x = 125: la costura izquierda/derecha difiere 7,7 frente a 10,7 entre columnas vecinas, así que repite sin salto), compuesta sobre
#     opaco y llevada a 2048×64 (potencia de dos). La proporción de la imagen no se deforma: el UV usa ancho = (8475/166)·espesor y alto = espesor.
#   · Kraft: 36 franjas verticales por tesela (pico de la FFT del perfil horizontal) = canales; el periodo de onda de la sección es 368,5 px
#     sobre 166 px de alto ⇒ paso = 2,2197·espesor. La tesela del kraft se escala para que sus franjas tengan ese mismo paso.
import hashlib, json, os, sys
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
ORIG = {
  'blanco':  ('Textura de cartón blanco cálido_.png',            'ccfea09dae73a9f852059eb769296ec9c68929b9302627753765b658f3beed72'),
  'gris':    ('Textura de cartón reciclado gris cálido.png',      '2ccf3b7c5149f859d281d5885edba5931b6d4cbf6073b3d213d02bae5a09e5b2'),
  'kraft':   ('Textura mate de cartón corrugado_F.png',           '7a91fdc1c7e150caf038ad6dde594cde3cb87c6e1279a28b5f26219c4a551641'),
  'seccion': ('Sección transversal de cartón corrugado_.png',     '060938d0d3072d07aefe1f9ec02cc9f649740aa394cea1913dbf35926be99057'),
}
SALIDA = {'blanco': 'carton-blanco-calido-1024.jpg', 'gris': 'carton-gris-reciclado-1024.jpg', 'kraft': 'carton-kraft-corrugado-1024.jpg', 'seccion': 'carton-corrugado-seccion-2048x64.jpg'}
SECCION = {'x0': 125, 'ancho': 8475, 'fila0': 9, 'fila1': 174, 'periodos': 23}
sha = lambda p: hashlib.sha256(open(p, 'rb').read()).hexdigest()
def main():
  src = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), '..', '..', 'ui', 'materiales')
  os.makedirs(out, exist_ok=True); man = {'entradas': {}, 'salidas': {}, 'seccion': SECCION, 'constantes': {}}
  for k, (f, h) in ORIG.items():
    p = os.path.join(src, f); hh = sha(p)
    if hh != h: raise SystemExit(f'ALTO: {f} no es el original esperado ({hh})')
    man['entradas'][k] = {'archivo': f, 'sha256': h, 'tamano': list(Image.open(p).size)}
  for k in ('blanco', 'gris', 'kraft'):
    im = Image.open(os.path.join(src, ORIG[k][0])).convert('RGB').resize((1024, 1024), Image.LANCZOS)
    im.save(os.path.join(out, SALIDA[k]), 'JPEG', quality=90, subsampling=0, optimize=True)
  s = SECCION; im = Image.open(os.path.join(src, ORIG['seccion'][0])).convert('RGBA').crop((s['x0'], s['fila0'], s['x0'] + s['ancho'], s['fila1'] + 1))
  fondo = Image.new('RGBA', im.size, (0, 0, 0, 255)); fondo.alpha_composite(im)
  fondo.convert('RGB').resize((2048, 64), Image.LANCZOS).save(os.path.join(out, SALIDA['seccion']), 'JPEG', quality=90, subsampling=0, optimize=True)
  alto = s['fila1'] - s['fila0'] + 1
  man['constantes'] = {'kraftCanalesPorTesela': 36, 'periodoPorEspesor': round(s['ancho'] / s['periodos'] / alto, 4), 'seccionAnchoPorEspesor': round(s['ancho'] / alto, 3)}
  for k, f in SALIDA.items(): man['salidas'][k] = {'archivo': f, 'sha256': sha(os.path.join(out, f)), 'tamano': list(Image.open(os.path.join(out, f)).size), 'bytes': os.path.getsize(os.path.join(out, f))}
  import PIL; man['pillow'] = PIL.__version__
  json.dump(man, open(os.path.join(os.path.dirname(__file__), 'manifiesto.json'), 'w'), indent=1, ensure_ascii=False); print(json.dumps(man['constantes']), {k: v['bytes'] for k, v in man['salidas'].items()})
if __name__ == '__main__': main()
