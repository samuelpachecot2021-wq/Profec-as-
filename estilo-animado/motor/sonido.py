"""Música y efectos originales, mezclados debajo de la voz -> salida/<video>/mezcla.wav.  Uso: sonido.py <video>"""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf

RAIZ = Path(__file__).resolve().parent.parent
video = sys.argv[1]
sal = RAIZ / "salida" / video
g = json.loads((RAIZ / "videos" / video / "guion.json").read_text("utf8"))
S = json.loads((sal / "tiempos.json").read_text("utf8"))
D = S["d"]; X = np.cumsum([0] + D[:-1]); T = sum(D); R = 44100; N = int(T * R)
rg = np.random.default_rng(2)
m = np.zeros(N + R * 8); f = np.zeros(N + R * 8)
tt = lambda l: np.arange(int(l * R)) / R
hz = lambda n: 440 * 2 ** ((n - 69) / 12)


def add(b, t, s, vol):
    i = int(max(t, 0) * R); s = s[:len(b) - i]; b[i:i + len(s)] += s * vol


def lp(x, a):
    F = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / R)
    return np.fft.irfft(F / (1 + (q / a) ** 4), len(x))


def cuando(escena, frase=None):
    return X[escena] + (S["p"][escena][frase][0] if frase is not None else 0)


# --- música: acordes largos; se oscurece en "tension" y se abre en "esperanza"
tension, esperanza = cuando(g["musica"]["tension"]), cuando(*g["musica"]["esperanza"])
ACORDES = {"base": [(45, 57, 60, 64), (41, 53, 57, 60), (48, 55, 60, 64), (43, 55, 59, 62)],
           "tension": [(38, 50, 53, 57), (45, 52, 57, 60), (34, 50, 53, 58), (45, 52, 56, 59)],
           "esperanza": [(48, 55, 60, 64), (43, 55, 59, 62), (45, 57, 60, 64), (41, 53, 57, 60)]}
q = k = 0; Lc = 5.0
while q < T:
    t = tt(Lc + 1.2); env = np.minimum(1, t / 1.2) * np.minimum(1, (Lc + 1.2 - t) / 1.2)
    ch = ACORDES["esperanza" if q >= esperanza else "tension" if q >= tension else "base"][k % 4]
    for n in ch:
        for de in (-.5, 0, .5):
            p = (hz(n) + de) * t
            add(m, q, (np.sin(2 * np.pi * p) + .35 * np.sin(4 * np.pi * p) + .15 * np.sin(6 * np.pi * p)) * env, .03)
    for j in range(8):
        n = ch[[1, 2, 3, 2, 1, 3, 2, 3][j]] + 12; t2 = tt(1.6)
        add(m, q + j * Lc / 8, np.sin(2 * np.pi * hz(n) * t2 + .8 * np.sin(4 * np.pi * hz(n) * t2) * np.exp(-t2 / .1)) * np.exp(-t2 / .45), .05)
    if q >= tension - .1:
        for j in (0, .28, 2.5, 2.78):
            t2 = tt(.5); add(m, q + j, np.sin(2 * np.pi * (46 * t2 + 1.2 * (1 - np.exp(-t2 / .04)))) * np.exp(-t2 / .13), .22)
    q += Lc; k += 1


# --- efectos
def trompeta(n, l):
    t = tt(l); e = np.minimum(1, t / .07) * np.minimum(1, (l - t) / .35)
    v = hz(n) * t + .004 * np.sin(2 * np.pi * 5 * t) * np.minimum(1, t)
    return sum(np.sin(2 * np.pi * h * v) / h ** 1.1 * (1 - np.exp(-t * 30 / h)) for h in range(1, 9)) * e


t = tt(1.1); golpe = np.sin(2 * np.pi * (40 * t + 4 * (1 - np.exp(-t / .05)))) * np.exp(-t / .3)
t = tt(.5); n = rg.standard_normal(len(t)); viento = lp(n - lp(n, 500), 4000) * np.sin(np.pi * t / .5) ** 2
t = tt(2); trueno = lp(rg.standard_normal(len(t)), 170) * np.exp(-t / .55); trueno /= abs(trueno).max()
EFECTOS = {"golpe": golpe, "viento": viento, "trueno": trueno, "trompeta": trompeta(67, 1.7), "trompeta_corta": trompeta(60, .5)}
for x in X[1:]:
    add(f, x - .25, viento, .22)
for tipo, escena, frase, desfase, vol in g["sonidos"]:
    add(f, cuando(escena, frase) + desfase, EFECTOS[tipo], vol)

# --- mezcla: la música queda 17 dB por debajo de la voz
m, f = m[:N], f[:N]; db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()))
if (sal / "voz.wav").exists():
    v = np.pad(sf.read(sal / "voz.wav")[0], (0, N))[:N]
    a = np.clip(lp(np.abs(v), 4) / .05, 0, 1); m *= 1 - .5 * a; f *= 1 - .35 * a; habla = abs(v) > .02
    m *= 10 ** ((db(v[habla]) - 17 - db(m[habla])) / 20)
    o = v + m + f * .55
else:
    o = m / abs(m).max() * .5 + f * .6
fin = int(1.2 * R); o[-fin:] *= np.linspace(1, 0, fin); o = np.tanh(o * 1.1)
sf.write(sal / "mezcla.wav", o / abs(o).max() * .9, R)
