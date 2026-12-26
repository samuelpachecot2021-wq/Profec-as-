"""Narra guion.json y calcula los tiempos -> salida/<video>/{voz.wav,tiempos.json}.  Uso: voz.py <video>"""
import json, re, sys
from pathlib import Path
import numpy as np, soundfile as sf

RAIZ = Path(__file__).resolve().parent.parent
MODELO = RAIZ / ".modelo"


def motor():
    import sherpa_onnx as s
    if not (MODELO / "voice.bin").exists():
        sys.exit("Falta el modelo de voz: ejecute primero  python3 motor/descargar_voz.py")
    a = [str(MODELO / n) for n in ("duration_predictor.onnx", "text_encoder.onnx", "vector_estimator.onnx",
                                   "vocoder.onnx", "tts.json", "unicode_indexer.bin", "voice.bin")]
    m = s.OfflineTtsModelConfig()
    m.supertonic = s.OfflineTtsSupertonicModelConfig(*a)
    m.num_threads = 4
    tts = s.OfflineTts(s.OfflineTtsConfig(model=m))

    def decir(texto, locutor, velocidad):
        g = s.GenerationConfig()
        g.sid, g.speed, g.num_steps, g.extra = locutor, velocidad, 16, {"lang": "es"}
        r = tts.generate(texto, g)
        return np.array(r.samples, dtype=np.float32), r.sample_rate
    return decir


UNI = ("cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete "
       "dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete "
       "veintiocho veintinueve").split()
DEC = "treinta cuarenta cincuenta sesenta setenta ochenta noventa".split()
CEN = "ciento doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos".split()


def en_letras(n):
    if n < 30:
        return UNI[n]
    if n < 100:
        return DEC[n // 10 - 3] + (f" y {UNI[n % 10]}" if n % 10 else "")
    if n < 1000:
        return "cien" if n == 100 else CEN[n // 100 - 1] + (f" {en_letras(n % 100)}" if n % 100 else "")
    if n < 10000:
        return ("mil" if n < 2000 else UNI[n // 1000] + " mil") + (f" {en_letras(n % 1000)}" if n % 1000 else "")
    return str(n)


def pronunciar(texto):
    """Quita comillas y pasa cifras a palabras: «Daniel 5:27» -> «Daniel cinco, veintisiete»."""
    texto = re.sub(r"[«»]", "", texto)
    texto = re.sub(r"(\d+):(\d+)", r"\1, \2", texto)
    return re.sub(r"\d+", lambda m: en_letras(int(m[0])), texto)


def limpiar(x):
    """Recorta silencios e iguala el volumen de cada frase."""
    k = np.where(np.convolve(abs(x), np.ones(441) / 441, "same") > .008)[0]
    x = x[max(0, k[0] - 900):k[-1] + 2500]
    x = x / np.sqrt((x[abs(x) > .02] ** 2).mean()) * .14
    x[:300] *= np.linspace(0, 1, 300)
    x[-1500:] *= np.linspace(1, 0, 1500)
    return x


def main(video):
    guion = json.loads((RAIZ / "videos" / video / "guion.json").read_text("utf8"))
    sal = RAIZ / "salida" / video
    sal.mkdir(parents=True, exist_ok=True)
    (sal / "voz.wav").unlink(missing_ok=True)
    decir = motor() if guion["voz"] else None
    d, p, pistas, total, sr = [], [], [], 0, 44100
    for e in guion["escenas"]:
        if "dura" in e:  # escena sin narración
            d.append(e["dura"]); p.append(None); total += e["dura"]
            continue
        u, frases = .15, []
        for texto, pausa in e["frases"]:
            hablado = pronunciar(texto)
            x, sr = decir(hablado, guion["voz"]["locutor"], guion["voz"]["velocidad"])
            x = limpiar(x)
            frases.append([round(u, 3), round(len(x) / sr, 3), texto])
            pistas.append((total + u, x))
            u += len(x) / sr + pausa
        u = round(u * 30) / 30
        d.append(u); p.append(frases); total += u
    if pistas:
        v = np.zeros(int(total * sr) + sr)
        for t, x in pistas:
            i = int(t * sr); v[i:i + len(x)] += x
        sf.write(sal / "voz.wav", v, sr)
    (sal / "tiempos.json").write_text(json.dumps({"d": d, "p": p}, ensure_ascii=False), "utf8")
    print(f"Duración: {total:.1f} s")


main(sys.argv[1])
