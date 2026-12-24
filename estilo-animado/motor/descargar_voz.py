"""Descarga una vez el modelo de voz Supertonic 3 (~145 MB) desde npm a .modelo/ (no se sube al repositorio)."""
import base64, io, json, re, tarfile, urllib.request
from pathlib import Path

DEST = Path(__file__).resolve().parent.parent / ".modelo"
BASE, VER = "donki-lle-voice-multi", "0.1.1"
arch = {}
for suf in ("", "-2", "-3"):
    n = BASE + suf
    print("Descargando", n)
    with urllib.request.urlopen(f"https://registry.npmjs.org/@3sln/{n}/-/{n}-{VER}.tgz") as r:
        with tarfile.open(fileobj=io.BytesIO(r.read())) as t:
            for m in t:
                if m.isfile():
                    arch[n, m.name.removeprefix("package/")] = t.extractfile(m).read()
v = arch[BASE, "voice.js"].decode()
DEST.mkdir(exist_ok=True)
for nombre, f in json.loads(v[v.index("{"):v.rindex("}") + 1])["files"].items():
    b = b""
    for parte in f["parts"]:
        pq, ruta = re.match(r"@3sln/([^@]+)@[^/]+/(.*)", parte).groups()
        s = arch[pq, ruta]
        b += base64.b64decode(s[s.index(b'"') + 1:s.rindex(b'"')])
    assert len(b) == f["size"], f"descarga incompleta: {nombre}"
    (DEST / Path(nombre).name).write_bytes(b)
print("Voz lista en", DEST)
