/**
 * Crea las imágenes de noticias del día con el mismo diseño de public/imagenes-facebook.html.
 * Uso: node scripts/noticias-dia.cjs noticias.json carpeta-de-salida   (requiere playwright)
 *
 * noticias.json: [{ archivo, etiqueta, titular, etiqueta2, versiculo, cita, texto,
 *                   foto?, credito?, x?, y?, zoom?, fondo?, formato?, pagina? }]
 *   titular: *entre asteriscos* lo resaltado · texto: publicación con fecha y fuente
 *   formato: hoy (por defecto), rostro (retrato arriba sin tapar la cara; use y: 0), frase, lista…
 *   foto: ruta a un JPG/PNG; sin foto se usa el fondo dibujado (luna, tormenta, gloria, fuego, tierra, desierto)
 */
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

(async () => {
  const [entrada, salida] = process.argv.slice(2);
  if (!entrada || !salida) throw new Error("Uso: node scripts/noticias-dia.cjs noticias.json carpeta-de-salida");
  const noticias = JSON.parse(fs.readFileSync(entrada, "utf8"));
  fs.mkdirSync(salida, { recursive: true });
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    await p.goto(pathToFileURL(path.join(__dirname, "../public/imagenes-facebook.html")).href);
    await p.waitForFunction("window.__listo");
    for (const [i, n] of noticias.entries()) {
      for (const k of ["archivo", "etiqueta", "titular", "etiqueta2", "versiculo", "cita", "texto"]) if (!n[k]) throw new Error(`Noticia ${i + 1}: falta «${k}»`);
      const foto = n.foto ? `data:image/${/\.png$/i.test(n.foto) ? "png" : "jpeg"};base64,${fs.readFileSync(n.foto).toString("base64")}` : null;
      const png = await p.evaluate(async ([n, foto]) => {
        if (foto) { const im = new Image(); im.src = foto; await im.decode(); __api.PH[1] = im; }
        const c = document.createElement("canvas");
        __api.render(c, { y: n.formato || "hoy", s: n.fondo || "tormenta", n: 1, l: n.etiqueta, t: n.titular, l2: n.etiqueta2, b: n.versiculo, r: n.cita },
          { z: "4:5", h: "#ffd21f", b: n.pagina ?? "Samuel Pacheco", ph: foto ? 1 : false, cr: n.credito || "", pz: n.zoom || 1, px: n.x ?? 0.5, py: n.y ?? 0.5 }, 1080);
        return c.toDataURL("image/png");
      }, [n, foto]);
      fs.writeFileSync(path.join(salida, `${i + 1}-${n.archivo}.png`), Buffer.from(png.split(",")[1], "base64"));
    }
    fs.writeFileSync(path.join(salida, "textos.txt"), noticias.map((n, i) => `${i + 1}. ${n.titular.replace(/\*/g, "")}\n\n${n.texto}`).join("\n\n----------\n\n") + "\n");
  } finally {
    await b.close();
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
