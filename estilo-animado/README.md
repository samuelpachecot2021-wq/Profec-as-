# Estilo animado (videos verticales para TikTok, Reels y Shorts)

Videos de 1080×1920 con dibujos animados, títulos blancos y rojos, subtítulos amarillos que siguen la voz, narrador en
español, música y efectos. Todo se genera aquí, sin servicios de pago. Es independiente de la aplicación principal:
todavía no aparece en su menú.

## Pedir un video nuevo a Claude

> «Haz un video con el estilo de `estilo-animado/` usando este guion: …»

## Crear un video a mano

Requiere Node, Python 3 y FFmpeg (Linux o Mac). Una sola vez, dentro de esta carpeta:

```bash
pip install -r requirements.txt
npm install && npx playwright install chromium
python3 motor/descargar_voz.py     # voz, ~145 MB
```

(En una sesión de Claude en la nube, Playwright ya viene instalado: omita esa línea.) Después:

```bash
./crear.sh mesias-no-fueron        # -> salida/mesias-no-fueron/mesias-no-fueron.mp4
./crear.sh mesias-no-fueron 3,20   # solo imágenes de esos segundos, para revisar
```

`salida/` no se sube al repositorio: guarde el MP4 en otro lugar.

## Archivos

| Archivo | Contenido |
|---|---|
| `videos/<nombre>/guion.json` | Escenas, frases `[texto, pausa en segundos]`, voz, música y efectos |
| `videos/<nombre>/escenas.js` | Un dibujo por escena, en el mismo orden que el guion |
| `motor/motor.js` | Fondos, personajes, títulos y subtítulos |
| `motor/voz.py` · `sonido.py` · `dibujar.cjs` | Narración y tiempos · música y mezcla · cuadros |

**Guion.** Una escena lleva `frases` (narrada) o `dura` (muda, en segundos; `"voz": null` si todo el video es mudo).
**Voz fija del canal: locutor 6** (narrador grave), `"voz": {"locutor": 6, "velocidad": 1.0}`. Úsela siempre en los videos
narrados, salvo que el dueño pida otra. Las cifras y citas (`2027`, `Daniel 5:27`)
se leen solas en palabras.
Cada sonido es `[tipo, escena, frase o null, desfase, volumen]`, contando desde 0; tipos: `golpe`, `viento`, `trueno`,
`trompeta`, `trompeta_corta`.

**Escenas.** Cada una es `(u, d, t) => {…}`: `u` segundos dentro de la escena, `d` su duración, `t` tiempo total.
`at(k)` da el segundo en que empieza la frase `k`, para sincronizar dibujos y títulos.

* Fondos: `night`, `land`, `city`, `grid`, `dune`, `town`, `star`, `rays`, `bolt`
* Personajes: `robe` (túnica; opciones `sit`, `kneel`, `up`, `point`, `scroll`, `phone`, `crown`…), `man`, `robot`, `camel`, `crowd`, `bike`
* Naciones y Babilonia: `bandera`, `capitolio`, `babilonia`, `balanza`, `biblia`, `mano`, `ejercito`
* Engaño y discernimiento: `encapuchado`, `mascara`, `oveja` (`lobo`), `iglesia`, `cruz`
* Textos: `head` (título), `scroll` (versículo en pergamino), `card`, `box`, `cap`, `pop`, `ref` (cita bíblica)

## Antes de publicar

* Compare cada versículo y su cita con su Biblia, y verifique lo que se atribuya a personas reales.
* No dibujar rostros realistas de personas reales ni afirmar que alguien «cumple» una profecía.
* Escuche el video completo.

## Licencias

* Letra Figtree: SIL OFL 1.1 (`fuentes/LICENSE-Figtree.txt`).
* Voz Supertonic 3: código MIT y modelo **BigScience Open RAIL-M** (`motor/LICENSE-voz-OpenRAIL-M.txt`). Es gratuita y sin
  regalías (§2), y el licenciante no reclama derechos sobre el audio generado (§6). A cambio, el Anexo A **obliga a avisar que
  el contenido es generado por máquina** (e) y prohíbe, entre otras cosas, suplantar a personas (g) y difundir falsedades para
  dañar (c). El dueño prefiere que el aviso no salga en la imagen, así que **siempre** debe ir
  «Voz generada con IA» en la descripción y activada la etiqueta de contenido con IA de cada red. Se descarga del paquete npm `@3sln/donki-lle-voice-multi`.
* Biblia: la Reina-Valera 1960 tiene derechos de autor (Sociedades Bíblicas Unidas). Para monetizar sin dudas, cite la
  **Reina-Valera 1909**, que es de dominio público. `prediccion-2036` cita la RVR1960.
* Música y efectos: sintetizados por `motor/sonido.py`.
