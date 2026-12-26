// Renders the Cubidraw ad: drives the real app in headless Chrome, one frame at a time,
// and pipes the frames to ffmpeg. Everything on screen is the actual app being used with
// real mouse and keyboard input; only the cursor, captions and title cards are overlaid.
//
//   node ad/make-ad.mjs                 full 1080p render to ad/cubidraw-ad.mp4
//   node ad/make-ad.mjs --preview       quick half-size render to ad/.preview.mp4
//   node ad/make-ad.mjs --part 2        only one part (1, 2 or 3)
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import { chromium } from 'playwright-core';

const FPS = 30;
const W = 1280, H = 720;
const argv = process.argv.slice(2);
const PREVIEW = argv.includes('--preview');
const PART = argv.includes('--part') ? Number(argv[argv.indexOf('--part') + 1]) : 0;
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const site = resolve(root, 'ad/.site');
const cache = resolve(root, 'ad/.site/part2-scene.json');
const out = resolve(root, PREVIEW || PART ? `ad/.preview${PART || ''}.mp4` : 'ad/cubidraw-ad.mp4');

// ---------- build and serve the app ----------

mkdirSync(resolve(site, 'assets'), { recursive: true });
copyFileSync(resolve(root, 'index.html'), resolve(site, 'index.html'));
await esbuild.build({
  entryPoints: { app: resolve(root, 'src/main.tsx') },
  bundle: true,
  outdir: resolve(site, 'assets'),
  entryNames: '[name]',
  assetNames: '[name]',
  format: 'iife',
  target: 'es2020',
  jsx: 'automatic',
  loader: { '.woff2': 'file' },
  define: { 'process.env.NODE_ENV': '"production"' },
  minify: true,
  logLevel: 'warning',
});
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const path = req.url.split('?')[0];
  const file = resolve(site, '.' + (path === '/' ? '/index.html' : path));
  if (!file.startsWith(site) || !existsSync(file)) { res.writeHead(204); res.end(); return; }
  res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));

const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars'],
});
const context = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: PREVIEW ? 0.75 : 1.5 });
const page = await context.newPage();
page.on('pageerror', (e) => console.log('page error:', e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/`);
await page.waitForFunction(() => window.cubidraw?.renderer && window.cubidraw.ix);
await page.evaluate(() => document.fonts.ready);
const cdp = await context.newCDPSession(page);
/** The drawing style the app starts with, so each run begins the same way. */
const STYLE0 = await page.evaluate(() => JSON.parse(JSON.stringify(window.cubidraw.state.style)));

// ---------- overlay: cursor, captions, cards ----------

await page.evaluate(() => {
  const css = document.createElement('style');
  css.textContent = `
    #ad { position: fixed; inset: 0; z-index: 99999; pointer-events: none; font-family: 'Shantell Sans', cursive; }
    #ad-cursor { position: absolute; left: 0; top: 0; width: 30px; height: 30px; }
    #ad-caption { position: absolute; left: 50%; bottom: 30px; background: #0c8599; color: #fff; padding: 8px 24px 11px;
      border-radius: 16px; font-size: 26px; white-space: nowrap; box-shadow: 0 8px 26px rgba(0,0,0,.2); opacity: 0; }
    #ad-chip { position: absolute; right: 16px; top: 62px; background: #1b1b1f; color: #fff; font: 700 12px Nunito, sans-serif;
      letter-spacing: .8px; padding: 6px 11px; border-radius: 999px; opacity: 0; }
    #ad-card { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;
      text-align: center; opacity: 0; background-color: #fff; color: #1b1b1f;
      background-image: linear-gradient(rgba(0,0,0,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.05) 1px, transparent 1px);
      background-size: 26px 26px; }
    #ad-card.dark { background-color: #121212; color: #e7e7ea;
      background-image: linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px); }
    #ad-card h1 { font-size: 78px; font-weight: 400; margin: 10px 0 0; color: #0c8599; letter-spacing: 1px; }
    #ad-card.dark h1 { color: #3bc9db; }
    #ad-card h2 { font-size: 46px; font-weight: 400; margin: 0; }
    #ad-card p { font-size: 27px; margin: 14px 0 0; }
    #ad-card small { font: 400 17px Nunito, sans-serif; opacity: .6; margin-top: 26px; letter-spacing: .3px; }
    .ad-ripple { position: absolute; width: 40px; height: 40px; margin: -20px 0 0 -20px; border-radius: 50%; border: 3px solid #0c8599; }
    .cd-text-editor { caret-color: transparent !important; }
  `;
  document.head.appendChild(css);
  const layer = document.createElement('div');
  layer.id = 'ad';
  layer.innerHTML = '<div id="ad-card"></div><div id="ad-caption"></div><div id="ad-chip"></div><div id="ad-cursor"></div>';
  document.body.appendChild(layer);
  const $ = (id) => document.getElementById(id);
  const CURSORS = {
    arrow: ['<svg viewBox="0 0 30 30"><path d="M6 3v21l5.4-5 3.6 8.2 3.6-1.6-3.6-8.1h7.6z" fill="#16161a" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>', 6, 3],
    cross: ['<svg viewBox="0 0 30 30"><path d="M15 3v24M3 15h24" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M15 3v24M3 15h24" stroke="#16161a" stroke-width="2" stroke-linecap="round"/></svg>', 15, 15],
    text: ['<svg viewBox="0 0 30 30"><path d="M10 4h4.2a1 1 0 0 1 .8.8 1 1 0 0 1 .8-.8H20M10 26h4.2a1 1 0 0 0 .8-.8 1 1 0 0 0 .8.8H20M15 5v20" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><path d="M10 4h4.2a1 1 0 0 1 .8.8 1 1 0 0 1 .8-.8H20M10 26h4.2a1 1 0 0 0 .8-.8 1 1 0 0 0 .8.8H20M15 5v20" fill="none" stroke="#16161a" stroke-width="1.8" stroke-linecap="round"/></svg>', 15, 15],
  };
  const ad = {
    x: 640, y: 420, kind: '', ripples: [],
    cap: { cur: '', target: '', a: 0 },
    chip: { cur: '', target: '', a: 0 },
    card: { cur: '', target: '', a: 0, dark: false },
    fade(o, el, up, down) {
      if (o.cur !== o.target) {
        o.a = Math.max(0, o.a - down);
        if (o.a === 0) { o.cur = o.target; el.innerHTML = o.cur; }
      } else if (o.cur) o.a = Math.min(1, o.a + up);
      el.style.opacity = String(o.a * o.a * (3 - 2 * o.a));
    },
    tick() {
      ad.fade(ad.cap, $('ad-caption'), 0.2, 0.34);
      $('ad-caption').style.transform = `translateX(-50%) translateY(${(1 - ad.cap.a) * 12}px)`;
      ad.fade(ad.chip, $('ad-chip'), 0.2, 0.25);
      ad.fade(ad.card, $('ad-card'), 0.1, 0.1);
      $('ad-card').className = ad.card.dark ? 'dark' : '';
      for (const r of ad.ripples) {
        r.age++;
        r.el.style.transform = `scale(${0.25 + r.age * 0.13})`;
        r.el.style.opacity = String(Math.max(0, 1 - r.age / 9));
        if (r.age >= 9) r.el.remove();
      }
      ad.ripples = ad.ripples.filter((r) => r.age < 9);
      const under = document.elementFromPoint(ad.x, ad.y);
      const c = under ? getComputedStyle(under).cursor : 'default';
      const kind = c === 'crosshair' || c === 'cell' ? 'cross' : c === 'text' ? 'text' : 'arrow';
      const cur = $('ad-cursor');
      if (kind !== ad.kind) { ad.kind = kind; cur.innerHTML = CURSORS[kind][0]; }
      cur.style.transform = `translate(${ad.x - CURSORS[kind][1]}px, ${ad.y - CURSORS[kind][2]}px)`;
      cur.style.opacity = ad.card.a > 0.6 ? '0' : '1';
      return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    },
  };
  document.addEventListener('pointermove', (e) => { ad.x = e.clientX; ad.y = e.clientY; }, true);
  document.addEventListener('pointerdown', (e) => {
    const el = document.createElement('div');
    el.className = 'ad-ripple';
    el.style.left = `${e.clientX}px`;
    el.style.top = `${e.clientY}px`;
    el.style.transform = 'scale(.25)';
    layer.insertBefore(el, $('ad-cursor'));
    ad.ripples.push({ el, age: 0 });
  }, true);
  window.__ad = ad;
});

// ---------- frame output ----------

const ff = spawn('ffmpeg', [
  '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', 'pipe:0',
  '-vf', `scale=${PREVIEW ? '960:540' : '1920:1080'}:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p`,
  '-c:v', 'libx264', '-preset', PREVIEW ? 'veryfast' : 'slow', '-crf', PREVIEW ? '23' : '17',
  '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
  '-movflags', '+faststart', out,
], { stdio: ['pipe', 'inherit', 'inherit'] });

let frames = 0;
/** While true the app is driven as usual but no frames are recorded. */
let DRY = false;
const marks = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function frame() {
  await page.evaluate(() => window.__ad.tick());
  if (DRY) return;
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true });
  if (!ff.stdin.write(Buffer.from(data, 'base64'))) await once(ff.stdin, 'drain');
  frames++;
}
const mark = (name) => { if (!DRY) marks.push(`${(frames / FPS).toFixed(2)}s ${name}`); };
const hold = async (sec) => { for (let i = 0, n = Math.round(sec * FPS); i < n; i++) await frame(); };

// ---------- input helpers ----------

let mx = 640, my = 420, bend = 1;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
await page.mouse.move(mx, my);

/** Glide the cursor along a slight arc. */
async function move([x, y], sec = 0.45) {
  const n = Math.max(1, Math.round(sec * FPS));
  const x0 = mx, y0 = my, dx = x - x0, dy = y - y0, dist = Math.hypot(dx, dy) || 1;
  const arc = Math.min(46, dist * 0.13) * (bend = -bend);
  for (let i = 1; i <= n; i++) {
    const t = ease(i / n), k = Math.sin(Math.PI * t) * arc;
    mx = x0 + dx * t + (-dy / dist) * k;
    my = y0 + dy * t + (dx / dist) * k;
    await page.mouse.move(mx, my);
    await frame();
  }
}

/** Move in a straight line (used while a button is held). */
async function line([x, y], sec = 0.6) {
  const n = Math.max(2, Math.round(sec * FPS));
  const x0 = mx, y0 = my;
  for (let i = 1; i <= n; i++) {
    const t = ease(i / n);
    mx = x0 + (x - x0) * t;
    my = y0 + (y - y0) * t;
    await page.mouse.move(mx, my);
    await frame();
  }
}

async function click(p, sec = 0.45) {
  await move(p, sec);
  await page.mouse.down();
  await frame();
  await page.mouse.up();
  await frame();
}

async function drag(a, b, sec = 0.7, approach = 0.4, button = 'left') {
  await move(a, approach);
  await page.mouse.down({ button });
  await frame();
  await line(b, sec);
  await page.mouse.up({ button });
  await frame();
}

async function dblclick(p, sec = 0.4) {
  await move(p, sec);
  await page.mouse.dblclick(p[0], p[1]);
  await frame();
  await frame();
}

async function key(k) {
  await page.keyboard.press(k);
  await frame();
}

async function type(text, perFrame = 1) {
  for (let i = 0; i < text.length; i += perFrame) {
    await page.keyboard.type(text.slice(i, i + perFrame));
    await frame();
  }
}

const caption = (text) => page.evaluate((t) => { window.__ad.cap.target = t; }, text);
const chip = (text) => page.evaluate((t) => { window.__ad.chip.target = t; }, text);
const card = (html, dark = false) => page.evaluate(([h, d]) => { window.__ad.card.target = h; window.__ad.card.dark = d; }, [html, dark]);

/** Screen position of a point in the scene. */
const S = (p) => page.evaluate(([x, y, z]) => { const s = window.cubidraw.renderer.project({ x, y, z }); return [s.x, s.y]; }, p);
const at = (selector) => page.evaluate((sel) => {
  const el = document.querySelector(sel);
  if (!el) throw new Error(`nothing matches ${sel}`);
  const r = el.getBoundingClientRect();
  return [r.x + r.width / 2, r.y + r.height / 2];
}, selector);
const swatch = (hex) => at(`.cd-panel .cd-swatch[title="${hex}"]`);
const tool = (label) => at(`.cd-toolbar [aria-label="${label}"]`);
const els = () => page.evaluate(() => window.cubidraw.elements.map((e) => ({
  id: e.id, type: e.type, pos: e.pos, size: e.size, text: e.text, containerId: e.containerId,
  start: e.startBinding?.elementId ?? null, end: e.endBinding?.elementId ?? null, points: e.points,
})));
const last = async () => (await els()).at(-1);
function expect(ok, message) {
  if (!ok) throw new Error(`ad script: ${message}`);
}

const getCam = () => page.evaluate(() => window.cubidraw.renderer.getCamera());
const setCam = (c) => page.evaluate((cam) => window.cubidraw.renderer.setCamera(cam), c);
/** Fly the camera to a new pose. */
async function fly(to, sec, curve = ease) {
  const from = await getCam();
  const n = Math.max(1, Math.round(sec * FPS));
  for (let i = 1; i <= n; i++) {
    const t = curve(i / n), mix = (a, b) => a + (b - a) * t;
    await setCam({
      target: from.target.map((v, k) => mix(v, (to.target ?? from.target)[k])),
      theta: mix(from.theta, to.theta ?? from.theta),
      phi: mix(from.phi, to.phi ?? from.phi),
      zoom: mix(from.zoom, to.zoom ?? from.zoom),
    });
    await frame();
  }
}

/** Drag out a shape whose footprint on the ground runs between two corners (x, z). */
async function footprint([x0, z0], [x1, z1], sec, approach, y = 0) {
  await drag(await S([x0, y, z0]), await S([x1, y, z1]), sec, approach);
  return last();
}

/** Double-click something and type its label. */
async function label(worldPoint, text, perFrame = 1, approach = 0.4) {
  await dblclick(await S(worldPoint), approach);
  expect(await page.evaluate(() => !!window.cubidraw.state.editingTextId), `label editor did not open for "${text}"`);
  await type(text, perFrame);
  await key('Escape');
  const made = (await els()).find((e) => e.type === 'text' && e.text === text);
  expect(made, `label "${text}" was not created`);
  return made;
}

const arrowMid = (id) => page.evaluate((arrowId) => {
  const e = window.cubidraw.byId(arrowId), a = e.points[0], b = e.points[e.points.length - 1];
  return [e.pos[0] + (a[0] + b[0]) / 2, e.pos[1] + (a[1] + b[1]) / 2, e.pos[2] + (a[2] + b[2]) / 2];
}, id);

const LOGO = '<svg width="120" height="120" viewBox="0 0 74 74" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="color:#0c8599"><path d="M37 7c9 4 17 9 26 14-8 6-17 10-26 15-9-5-17-9-26-15 9-5 17-10 26-14z"/><path d="M11 22c1 10 0 20 1 30 8 5 16 10 25 15 0-10 1-20 0-30M63 21c1 11 0 21-1 31-8 5-16 9-25 15"/><path d="M17 31l14 8M17 39l14 8M17 47l14 8" stroke-width="1.3" opacity=".7"/></svg>';

const BUILD_CAM = { target: [-140, 20, 30], theta: 0.38, phi: 0.9, zoom: 0.95 };

// ---------- part 1: the basics ----------

async function part1() {
  await setCam({ target: [20, 45, 20], theta: 0.32, phi: 0.98, zoom: 1.22 });
  await caption('It starts like any whiteboard.');
  await hold(1.5);
  mark('box');

  await caption('Drag out a box.');
  await click(await tool('Box'), 0.7);
  const box = await footprint([-210, -70], [-70, 70], 0.95, 0.5);
  expect(box?.type === 'box', 'the box was not drawn');
  await hold(0.1);
  await click(await swatch('#ffec99'), 0.45);
  await click(await at('.cd-panel .cd-choice[title="Solid"]'), 0.35);
  await hold(0.25);

  mark('orbit');
  await caption('Walk around it.');
  await key('Escape');
  await move([930, 330], 0.4);
  await page.mouse.down({ button: 'right' });
  await frame();
  await line([730, 300], 1.15);
  await line([820, 318], 0.75);
  await page.mouse.up({ button: 'right' });
  await frame();
  await hold(0.2);

  mark('sphere');
  await caption('Add more. Connect them.');
  await click(await tool('Sphere'), 0.5);
  const ball = await footprint([70, -60], [190, 60], 0.8, 0.45);
  expect(ball?.type === 'ellipsoid', 'the sphere was not drawn');
  await click(await swatch('#a5d8ff'), 0.45);
  await click(await tool('Arrow'), 0.45);
  await drag(await S(box.pos), await S(ball.pos), 0.75, 0.45);
  const arrow = await last();
  expect(arrow.type === 'arrow' && arrow.start === box.id && arrow.end === ball.id, 'the arrow did not attach to both shapes');
  await hold(0.2);

  mark('move');
  await caption('Move one. The arrow follows.');
  await key('Escape');
  await drag(await S(ball.pos), await S([215, ball.pos[1], -125]), 0.95, 0.4);
  await hold(0.15);
  await caption("Lift it. It's really 3D.");
  const lift = await page.evaluate(() => { const h = window.cubidraw.ix.handles.find((x) => x.kind === 'lift'); return h ? [h.x, h.y] : null; });
  expect(lift, 'no lift handle on the selected sphere');
  await drag(lift, [lift[0], lift[1] - 130], 0.9, 0.4);
  await hold(0.25);

  mark('label');
  await caption('Double-click to label.');
  await label(box.pos, 'idea!', 1, 0.5);
  await key('Escape');
  await hold(0.6);
}

// ---------- part 2: time-lapse of a real diagram ----------

async function part2() {
  await page.evaluate(() => {
    const ed = window.cubidraw;
    ed.resetScene();
    ed.setState({ toolLocked: false, style: { ...ed.state.style, fillStyle: 'solid', backgroundColor: 'transparent' } });
  });
  await setCam(BUILD_CAM);
  const fast = 0.2, pull = 0.3;
  const draw = async (shortcut, color, a, b, type) => {
    await key(shortcut);
    if (color) await click(await swatch(color), fast);
    const el = await footprint(a, b, pull, fast);
    expect(el?.type === type, `expected a ${type}`);
    return el;
  };

  mark('timelapse');
  await chip('TIME-LAPSE');
  await caption('How does a web request travel?');
  const browserEl = await draw('r', '#a5d8ff', [-480, -10], [-360, 90], 'box');
  await label(browserEl.pos, 'Browser', 3, fast);
  const dns = await draw('d', '#ffc9c9', [-350, -350], [-250, -250], 'diamond');
  await label(dns.pos, 'DNS', 3, fast);
  const lb = await draw('r', '#b2f2bb', [-190, 0], [-110, 80], 'box');
  await label(lb.pos, 'LB', 2, fast);

  // three servers in a row, with the tool locked
  await key('q');
  await key('r');
  await click(await swatch('#ffec99'), fast);
  const servers = [];
  for (const z of [-180, -10, 160]) servers.push(await footprint([10, z], [110, z + 100], pull, fast));
  expect(servers.every((s) => s?.type === 'box'), 'the servers were not drawn');
  await key('q');
  await key('v');
  await label(servers[1].pos, 'Server', 3, fast);

  // a cache drawn straight onto the middle server's roof
  await caption('Draw straight onto other shapes.');
  await key('o');
  await click(await swatch('#a5d8ff'), fast);
  const top = servers[1].pos[1] + servers[1].size[1] / 2;
  const cacheEl = await footprint([32, servers[1].pos[2] - 28], [88, servers[1].pos[2] + 28], pull, fast, top);
  expect(cacheEl?.type === 'ellipsoid' && cacheEl.pos[1] > top, 'the cache did not land on the server');
  await label(cacheEl.pos, 'Cache', 3, fast);

  await key('c');
  await click(await swatch('#b2f2bb'), fast);
  await click(await at('.cd-panel .cd-choice[title="Hachure"]'), fast);
  const db = await footprint([270, -15], [380, 95], pull, fast);
  expect(db?.type === 'cylinder', 'expected a cylinder');
  await label(db.pos, 'Database', 3, fast);
  const replica = await draw('c', null, [280, -240], [370, -150], 'cylinder');
  await label(replica.pos, 'Replica', 3, fast);

  mark('arrows');
  await caption('Every hop gets an arrow.');
  await key('q');
  await key('a');
  const links = [[browserEl, dns], [browserEl, lb], [lb, servers[0]], [lb, servers[1]], [lb, servers[2]], [servers[1], db], [db, replica]];
  const arrows = [];
  for (const [from, to] of links) {
    await drag(await S(from.pos), await S(to.pos), 0.27, fast);
    const a = await last();
    expect(a.type === 'arrow' && a.start === from.id && a.end === to.id, `arrow ${from.type} to ${to.type} did not attach`);
    arrows.push(a);
  }
  await key('q');
  await key('v');

  mark('costs');
  await caption('...and a price tag.');
  await sleep(500); // the app ignores a double-click that lands right after a line is finished
  await label(await arrowMid(arrows[0].id), '20 ms', 3, fast);
  await label(await arrowMid(arrows[1].id), '60 ms', 3, fast);
  await label(await arrowMid(arrows[5].id), '15 ms', 3, fast);

  await key('t');
  await click(await S([-330, 0, 330]), 0.3);
  await type('130 of 155 ms is just travel', 2);
  await key('Escape');
  await click(await at('.cd-panel .cd-choice[title="Large"]'), 0.3);
  await key('Escape');
  await chip('');
  await hold(0.3);
  writeFileSync(cache, await page.evaluate(() => JSON.stringify(window.cubidraw.serialize())));
}

// ---------- part 3: fly around it ----------

const CENTER = [-40, 40, -10];

async function part3() {
  if (PART === 3) {
    const scene = JSON.parse(readFileSync(cache, 'utf8'));
    await page.evaluate((s) => window.cubidraw.loadScene(s), scene);
    await setCam(BUILD_CAM);
    await frame();
  }
  mark('flyaround');
  await caption('Most of the wait is the trip. Now you can see it.');
  await move([1175, 520], 0.4);
  const cam = await getCam();
  await fly({ target: [20, 30, -10], theta: cam.theta + 1.3, phi: 1.05, zoom: 0.78 }, 4.2);
  mark('dark');
  await caption('Dark mode, obviously.');
  await page.keyboard.press('Alt+Shift+KeyD');
  await fly({ target: CENTER, theta: cam.theta + 2.6, phi: 0.9, zoom: 0.9 }, 3.4);
  mark('end');
  await caption('');
  await card(`${LOGO.replace('#0c8599', '#3bc9db')}<h1>Cubidraw</h1><p>Sketch it. Walk around it.</p><small>Hand-drawn diagrams in 3D, in your browser and inside Cursor or VS Code</small>`, true);
  await fly({ theta: cam.theta + 3.0 }, 1.2);
  await hold(2.6);
}

// ---------- opening: the finished diagram, before showing how it was made ----------

async function teaser(scene) {
  await page.evaluate((s) => window.cubidraw.loadScene(s), scene);
  await setCam({ target: [-60, 30, 20], theta: 0.2, phi: 0.95, zoom: 0.88 });
  mx = 1175; my = 520;
  await page.mouse.move(mx, my);
  mark('teaser');
  await caption('A whiteboard you can walk around.');
  await fly({ theta: 0.95 }, 2.9, (t) => t);
  await caption('');
  await card(' ');
  await hold(0.4);
  await page.evaluate(() => window.cubidraw.resetScene());
  await setCam({ target: [20, 45, 20], theta: 0.32, phi: 0.98, zoom: 1.22 });
  await card('');
  await hold(0.2);
}

// ---------- run ----------

try {
  if (!PART) {
    // Build the diagram once off camera, so the opening shot can show the finished thing.
    DRY = true;
    await part2();
    DRY = false;
    await page.evaluate(() => {
      const a = window.__ad;
      for (const o of [a.cap, a.chip, a.card]) { o.cur = ''; o.target = ''; o.a = 0; }
      for (const id of ['ad-caption', 'ad-chip', 'ad-card']) document.getElementById(id).innerHTML = '';
    });
    await page.evaluate((style) => window.cubidraw.setState({ style, tool: 'selection', toolLocked: false }), STYLE0);
    await teaser(JSON.parse(readFileSync(cache, 'utf8')));
  }
  if (!PART || PART === 1) await part1();
  if (!PART) {
    mark('card');
    await caption('');
    await card('<h2>Now explain something real.</h2>');
    await hold(1.7);
    await page.evaluate(() => window.cubidraw.resetScene());
    await setCam(BUILD_CAM);
    await page.keyboard.press('r');
    await card('');
    await hold(0.4);
  }
  if (!PART || PART === 2) await part2();
  if (!PART || PART === 3) await part3();
} finally {
  ff.stdin.end();
  await once(ff, 'close');
  await browser.close();
  server.close();
}

console.log(`${out}\n${frames} frames, ${(frames / FPS).toFixed(1)} s`);
console.log(marks.join('\n'));
