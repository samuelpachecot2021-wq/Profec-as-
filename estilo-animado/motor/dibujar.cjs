// Dibuja los cuadros. Uso: node dibujar.cjs <video> [segundos,separados,por,coma]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const [video, momentos] = process.argv.slice(2), sal = path.join(__dirname, '..', 'salida', video), dir = path.join(sal, momentos ? 'prueba' : 'cuadros');
const tiempos = JSON.parse(fs.readFileSync(path.join(sal, 'tiempos.json'), 'utf8')), FPS = 30, PAGINAS = 4;
(async () => {
  const n = Math.round(tiempos.d.reduce((a, b) => a + b) * FPS);
  const lista = momentos ? momentos.split(',').map((x) => Math.round(x * FPS)) : [...Array(n).keys()];
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const nav = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  try {
    await Promise.all([...Array(PAGINAS).keys()].map(async (k) => {
      const p = await nav.newPage();
      let fallo; p.on('pageerror', (e) => { fallo = e; });
      await p.goto(`file://${path.join(__dirname, 'pagina.html')}#${video}`);
      if (fallo) throw fallo;
      await p.evaluate((o) => init(o), tiempos);
      for (let i = k; i < lista.length; i += PAGINAS) {
        const s = await p.evaluate((t) => shot(t), lista[i] / FPS);
        fs.writeFileSync(path.join(dir, String(i).padStart(5, '0') + '.jpg'), Buffer.from(s.slice(23), 'base64'));
      }
    }));
  } finally { await nav.close(); }
  console.log(`${lista.length} cuadros en ${dir}`);
})().catch((e) => { console.error(e); process.exit(1); });
