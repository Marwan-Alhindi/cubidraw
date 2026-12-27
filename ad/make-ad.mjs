// Renders the Cubidraw ad: drives the real app in headless Chrome, one frame at a time,
// and pipes the frames to ffmpeg. Everything on screen is the actual app being used with
// real mouse and keyboard input; only the cursor, captions and title cards are overlaid.
//
//   node ad/make-ad.mjs                 full 1080p render to ad/cubidraw-ad.mp4
//   node ad/make-ad.mjs --preview       quick half-size render to ad/.preview.mp4
//   node ad/make-ad.mjs --part 2        only one part (1 to 6; 4 is the editor scene, 5 the AI assistant scene, 6 the notes scene; these end on the end card)
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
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
const FINAL = resolve(root, 'ad/cubidraw-ad.mp4');
// the full render is written beside the finished video and only takes its place once it is complete
const out = resolve(root, PREVIEW || PART ? `ad/.preview${PART || ''}.mp4` : 'ad/.preview-render.mp4');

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
const BASE = `http://127.0.0.1:${server.address().port}/`;
/** The page being driven and recorded. The editor scene near the end runs in a second page. */
let page = await context.newPage();
page.on('pageerror', (e) => console.log('page error:', e.message));
await page.goto(BASE);
await page.waitForFunction(() => window.cubidraw?.renderer && window.cubidraw.ix);
await page.evaluate(() => document.fonts.ready);
let cdp = await context.newCDPSession(page);
const mainPage = page;
const sessions = new Map([[page, cdp]]);
async function use(p) {
  page = p;
  await p.bringToFront();
  if (!sessions.has(p)) sessions.set(p, await context.newCDPSession(p));
  cdp = sessions.get(p);
}
/** The drawing style the app starts with, so each run begins the same way. */
const STYLE0 = await page.evaluate(() => JSON.parse(JSON.stringify(window.cubidraw.state.style)));

// ---------- overlay: cursor, captions, cards ----------

const OVERLAY = () => {
  const css = document.createElement('style');
  css.textContent = `
    #ad { position: fixed; inset: 0; z-index: 99999; pointer-events: none; font-family: 'Shantell Sans', cursive; }
    #ad-cursor { position: absolute; left: 0; top: 0; width: 30px; height: 30px; }
    #ad-caption { position: absolute; left: 50%; bottom: 30px; background: #0c8599; color: #fff; padding: 8px 24px 11px;
      border-radius: 16px; font-size: 26px; white-space: nowrap; box-shadow: 0 8px 26px rgba(0,0,0,.2); opacity: 0; }
    #ad-key { position: absolute; left: 0; top: 0; background: #1b1b1f; color: #fff; font: 700 15px -apple-system, 'Segoe UI', Nunito, sans-serif;
      padding: 3px 9px 4px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,.3); opacity: 0; white-space: nowrap; }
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
    .ad-cubes path { fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; animation: ad-draw .45s ease-out both; }
    .ad-intro { display: flex; flex-direction: column; align-items: center; }
    .ad-intro h1 { opacity: 0; animation: ad-rise .45s ease-out .6s both; }
    .ad-intro .t { font-size: 58px; line-height: 1.2; margin-top: 8px; white-space: nowrap; }
    .ad-intro .t u { text-decoration: none; visibility: hidden; }
    .ad-intro .t i { display: inline-block; width: 4px; height: .92em; margin: 0 0 0 5px; vertical-align: -.13em; border-radius: 2px; background: #0c8599; visibility: hidden; }
    .ad-intro .t.on i { visibility: visible; }
    .ad-intro .t.idle i { animation: ad-blink .9s steps(1) infinite; }
    .ad-intro .s { font-size: 26px; margin-top: 14px; opacity: 0; }
    .ad-intro .s.on { animation: ad-rise .45s ease-out both; }
    @keyframes ad-draw { to { stroke-dashoffset: 0; } }
    @keyframes ad-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
    @keyframes ad-blink { 50% { opacity: 0; } }
    .ad-ripple { position: absolute; width: 40px; height: 40px; margin: -20px 0 0 -20px; border-radius: 50%; border: 3px solid #0c8599; }
    .cd-text-editor { caret-color: transparent !important; }
    /* the app's own pop-up notes would sit on top of the captions, which already say the same thing */
    .cd-toast { display: none !important; }
  `;
  document.head.appendChild(css);
  const layer = document.createElement('div');
  layer.id = 'ad';
  layer.innerHTML = '<div id="ad-card"></div><div id="ad-caption"></div><div id="ad-chip"></div><div id="ad-key"></div><div id="ad-cursor"></div>';
  document.body.appendChild(layer);
  const $ = (id) => document.getElementById(id);
  const CURSORS = {
    arrow: ['<svg viewBox="0 0 30 30"><path d="M6 3v21l5.4-5 3.6 8.2 3.6-1.6-3.6-8.1h7.6z" fill="#16161a" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>', 6, 3],
    cross: ['<svg viewBox="0 0 30 30"><path d="M15 3v24M3 15h24" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M15 3v24M3 15h24" stroke="#16161a" stroke-width="2" stroke-linecap="round"/></svg>', 15, 15],
    text: ['<svg viewBox="0 0 30 30"><path d="M10 4h4.2a1 1 0 0 1 .8.8 1 1 0 0 1 .8-.8H20M10 26h4.2a1 1 0 0 0 .8-.8 1 1 0 0 0 .8.8H20M15 5v20" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><path d="M10 4h4.2a1 1 0 0 1 .8.8 1 1 0 0 1 .8-.8H20M10 26h4.2a1 1 0 0 0 .8-.8 1 1 0 0 0 .8.8H20M15 5v20" fill="none" stroke="#16161a" stroke-width="1.8" stroke-linecap="round"/></svg>', 15, 15],
  };
  const ad = {
    x: 640, y: 420, kind: '', ripples: [],
    /** A key held down while clicking, shown beside the pointer. */
    key: '',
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
    ripple(x, y) {
      const el = document.createElement('div');
      el.className = 'ad-ripple';
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.transform = 'scale(.25)';
      layer.insertBefore(el, $('ad-cursor'));
      ad.ripples.push({ el, age: 0 });
    },
    /** Clicks inside an embedded frame should ripple too. */
    watch(iframe) {
      iframe.contentDocument.addEventListener('pointerdown', (e) => {
        const r = iframe.getBoundingClientRect(), k = r.width / iframe.offsetWidth;
        ad.ripple(e.clientX * k + r.left, e.clientY * k + r.top);
      }, true);
    },
    tick(x, y) {
      if (typeof x === 'number') { ad.x = x; ad.y = y; }
      // The app's zoom between drawings is a timed CSS animation. Frames are not captured in real time,
      // so advance it by exactly one video frame per tick to keep its real speed.
      const docs = [document, ...[...document.querySelectorAll('iframe')].map((f) => f.contentDocument).filter(Boolean)];
      for (const a of docs.flatMap((d) => d.getAnimations())) {
        if (!a.__ad) { a.__ad = true; a.pause(); a.currentTime = 0; }
        const end = Number(a.effect.getComputedTiming().endTime) || 0;
        const t = Number(a.currentTime || 0) + 1000 / 30;
        if (t >= end) a.finish(); else a.currentTime = t;
      }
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
      let under = document.elementFromPoint(ad.x, ad.y);
      if (under && under.tagName === 'IFRAME') {
        const r = under.getBoundingClientRect(), k = r.width / under.offsetWidth;
        under = under.contentDocument.elementFromPoint((ad.x - r.left) / k, (ad.y - r.top) / k);
      }
      const c = under ? under.ownerDocument.defaultView.getComputedStyle(under).cursor : 'default';
      const kind = c === 'crosshair' || c === 'cell' ? 'cross' : c === 'text' ? 'text' : 'arrow';
      const cur = $('ad-cursor');
      if (kind !== ad.kind) { ad.kind = kind; cur.innerHTML = CURSORS[kind][0]; }
      cur.style.transform = `translate(${ad.x - CURSORS[kind][1]}px, ${ad.y - CURSORS[kind][2]}px)`;
      cur.style.opacity = ad.card.a > 0.6 ? '0' : '1';
      const held = $('ad-key');
      held.textContent = ad.key;
      held.style.opacity = ad.key ? '1' : '0';
      held.style.transform = `translate(${ad.x + 20}px, ${ad.y + 24}px)`;
      return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    },
  };
  document.addEventListener('pointerdown', (e) => ad.ripple(e.clientX, e.clientY), true);
  window.__ad = ad;
};
await page.evaluate(OVERLAY);

// ---------- frame output ----------

const ff = spawn('ffmpeg', [
  '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', 'pipe:0',
  '-vf', `scale=${PREVIEW ? '960:540' : '1920:1080'}:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p`,
  '-c:v', 'libx264', '-preset', PREVIEW ? 'veryfast' : 'slow', '-crf', PREVIEW ? '23' : '20',
  '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
  '-movflags', '+faststart', out,
], { stdio: ['pipe', 'inherit', 'inherit'] });

let mx = 640, my = 420, bend = 1;
let frames = 0;
/** While true the app is driven as usual but no frames are recorded. */
let DRY = false;
/** Record one frame in this many: at 2 the app is driven as usual and the video runs twice as fast. */
let EVERY = 1, ticks = 0;
/** Stretches every timed pointer move and pause: below 1 a part plays faster, and stays smooth. */
let PACE = 1;
const marks = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function frame() {
  await page.evaluate(([x, y]) => window.__ad.tick(x, y), [mx, my]);
  if (DRY || ++ticks % EVERY) return;
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true });
  if (!ff.stdin.write(Buffer.from(data, 'base64'))) await once(ff.stdin, 'drain');
  frames++;
}
const mark = (name) => { if (!DRY) marks.push(`${(frames / FPS).toFixed(2)}s ${name}`); };
const hold = async (sec) => { for (let i = 0, n = Math.round(sec * FPS * PACE); i < n; i++) await frame(); };

// ---------- input helpers ----------

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
await page.mouse.move(mx, my);

/** Glide the cursor along a slight arc. */
async function move([x, y], sec = 0.45) {
  const n = Math.max(1, Math.round(sec * FPS * PACE));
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
  const n = Math.max(2, Math.round(sec * FPS * PACE));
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

/** How long a caption needs on screen to be read: about 15 characters a second, and never less than 1.6 s. */
const readTime = (text) => Math.max(1.6, 0.6 + text.length / 15);
let shown = { text: '', at: 0 };
const captions = [];
/** Show a caption (or clear it, with ''). The one on screen is first given the time it needs to be read. */
async function caption(text) {
  if (!DRY) {
    if (shown.text) {
      const left = readTime(shown.text) - (frames - shown.at) / FPS;
      for (let i = 0, n = Math.round(left * FPS * EVERY); i < n; i++) await frame();
      captions.push(`${((frames - shown.at) / FPS).toFixed(1)}s (needs ${readTime(shown.text).toFixed(1)}) ${shown.text}`);
    }
    shown = { text, at: frames };
  }
  await page.evaluate((t) => { window.__ad.cap.target = t; }, text);
}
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

/** The logo: a cube inside a cube inside a cube, drawn stroke by stroke. */
const CUBES = (size, color) => {
  const top = 'M37 7c9 4 17 9 26 14-8 6-17 10-26 15-9-5-17-9-26-15 9-5 17-10 26-14z';
  const sides = 'M11 22c1 10 0 20 1 30 8 5 16 10 25 15 0-10 1-20 0-30M63 21c1 11 0 21-1 31-8 5-16 9-25 15';
  const cube = (k, delay, extra = '') => `<g transform="translate(37 39) scale(${k}) translate(-37 -37)" stroke-width="${(1.9 / k).toFixed(2)}">`
    + [top, sides].map((d, i) => `<path pathLength="1" d="${d}" style="animation-delay:${(delay + i * 0.12).toFixed(2)}s"/>`).join('') + extra + '</g>';
  const hatch = '<path pathLength="1" d="M17 31l14 8M17 39l14 8M17 47l14 8" opacity=".7" style="animation-delay:.75s"/>';
  return `<svg class="ad-cubes" width="${size}" height="${size}" viewBox="0 0 74 78" style="color:${color}">${cube(1, 0)}${cube(0.6, 0.22)}${cube(0.3, 0.44, hatch)}</svg>`;
};

/** The opening card: the logo, the name under it, then a word that gets typed. */
const INTRO_WORD = 'Abstractions';
const INTRO = `<div class="ad-intro">${CUBES(200, '#0c8599')}<h1>Cubidraw</h1>`
  + `<div class="t"><span></span><i></i><u>${INTRO_WORD}</u></div>`
  + '<div class="s">Zoom out for the big picture. Zoom in for the details.</div></div>';

const BUILD_CAM = { target: [-140, 20, 30], theta: 0.38, phi: 0.9, zoom: 0.95 };

// ---------- part 1: the basics ----------

async function part1() {
  await setCam({ target: [20, 45, 20], theta: 0.32, phi: 0.98, zoom: 1.22 });
  PACE = 0.65; // the basics go by briskly
  await caption('Start like on any whiteboard.');
  await hold(0.6);
  mark('box');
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
  await caption("Move it. Lift it. It's really 3D.");
  await key('Escape');
  await drag(await S(ball.pos), await S([215, ball.pos[1], -125]), 0.95, 0.4);
  await hold(0.15);
  const lift = await page.evaluate(() => { const h = window.cubidraw.ix.handles.find((x) => x.kind === 'lift'); return h ? [h.x, h.y] : null; });
  expect(lift, 'no lift handle on the selected sphere');
  await drag(lift, [lift[0], lift[1] - 130], 0.9, 0.4);
  await hold(0.25);

  mark('label');
  await caption('Double-click to label.');
  await label(box.pos, 'idea!', 1, 0.5);
  await key('Escape');
  await hold(0.6);
  PACE = 1;
}

// ---------- part 2: time-lapse of a real diagram ----------

async function part2() {
  await page.evaluate(() => {
    const ed = window.cubidraw;
    ed.resetScene();
    ed.renameScene(ed.doc.rootId, 'backend');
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
  EVERY = 2; // the build is shown at double speed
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
  EVERY = 1;
  writeFileSync(cache, await page.evaluate(() => JSON.stringify(window.cubidraw.serialize())));
}

// ---------- part 3: fly around it ----------

const CENTER = [-40, 40, -10];

async function part3() {
  if (PART === 3) {
    const scene = JSON.parse(readFileSync(cache, 'utf8'));
    await page.evaluate((s) => { window.cubidraw.loadScene(s); window.cubidraw.renameScene(window.cubidraw.doc.rootId, 'backend'); }, scene);
    await setCam(BUILD_CAM);
    await frame();
  }
  mark('flyaround');
  await caption('Most of the wait is the trip. Now you can see it.');
  await move([1175, 520], 0.4);
  const cam = await getCam();
  await fly({ target: [20, 30, -10], theta: cam.theta + 1.3, phi: 1.05, zoom: 0.78 }, 3.6);
  await nested();
  mark('dark');
  await caption('Dark mode, obviously.');
  await page.keyboard.press('Alt+Shift+KeyD');
  const here = await getCam();
  await fly({ target: CENTER, theta: here.theta + 1.3, phi: 0.9, zoom: 0.9 }, 3.0);
}

/** Drawings inside drawings: shrink the whole diagram into a cube, build around it, dive back in. */
async function nested() {
  const fast = 0.2, pull = 0.3;
  mark('nested');
  await caption('Too much for one picture? Shrink it into a cube.');
  const innerId = await page.evaluate(() => window.cubidraw.currentId);
  await click(await at('.cd-nav .cd-up'), 0.7);
  await hold(0.6);
  const cube = (await els()).find((e) => e.type === 'box');
  expect(cube && (await page.evaluate(() => window.cubidraw.isTop && window.cubidraw.elements.length === 1)), 'the drawing did not shrink into a cube');
  await key('Escape');
  // a slow turn around the cube, ending pulled back far enough to build around it
  await fly({ target: [-100, 90, 10], theta: 0.42, phi: 1.02, zoom: 1.15 }, 1.7);

  await caption('Now it is one piece of a bigger picture.');
  await key('o');
  await click(await swatch('#ffec99'), fast);
  await click(await at('.cd-panel .cd-choice[title="Solid"]'), fast);
  const users = await footprint([-335, -45], [-245, 45], pull, fast);
  expect(users?.type === 'ellipsoid', 'expected a sphere');
  await label(users.pos, 'Users', 3, fast);
  await key('r');
  await click(await swatch('#ffc9c9'), fast);
  const pay = await footprint([240, -110], [340, -10], pull, fast);
  expect(pay?.type === 'box', 'expected a box');
  await label(pay.pos, 'Payments', 3, fast);
  await key('q');
  await key('a');
  for (const [from, to] of [[users, cube], [cube, pay]]) {
    await drag(await S(from.pos), await S(to.pos), 0.3, fast);
    const a = await last();
    expect(a.type === 'arrow' && a.start === from.id && a.end === to.id, 'an arrow did not attach to the cube');
  }
  await key('q');
  await key('v');
  await hold(0.5);

  await caption('Double-click a cube to dive back in.');
  await sleep(500);
  await dblclick(await S(cube.pos), 0.5);
  expect((await page.evaluate(() => window.cubidraw.currentId)) === innerId, 'double-clicking the cube did not open it');
  await hold(1.35);

  // the list of every drawing in the file: click one to jump there
  mark('tree');
  await caption('Every drawing is in the tree. Click one to jump there.');
  const treeButton = '.cd-nav .cd-btn[title="All drawings in this file"]';
  await click(await at(treeButton), 0.6);
  expect(await page.evaluate(() => window.cubidraw.state.treeOpen), 'the list of drawings did not open');
  await hold(0.6);
  await click(await at('.cd-tree-row[title="root"]'), 0.5);
  expect(await page.evaluate(() => window.cubidraw.isTop), 'the tree did not jump to the top drawing');
  await hold(1.0);
  await click(await at('.cd-tree-row[title="backend"]'), 0.5);
  expect((await page.evaluate(() => window.cubidraw.currentId)) === innerId, 'the tree did not jump back into the cube');
  await hold(0.9);
  await click(await at(treeButton), 0.5);
  expect(await page.evaluate(() => !window.cubidraw.state.treeOpen), 'the list of drawings did not close');
  await hold(0.2);
}

// ---------- part 4: the same app inside a code editor, then the end card ----------

const CODE = [
  '<b>import</b> express <b>from</b> <u>"express"</u>;',
  '<b>import</b> { cache } <b>from</b> <u>"./cache"</u>;',
  '<b>import</b> { db } <b>from</b> <u>"./db"</u>;',
  '',
  '<b>const</b> app = <em>express</em>();',
  '',
  '<s>// GET /products: cache first, database second</s>',
  'app.<em>get</em>(<u>"/products"</u>, <b>async</b> (req, res) =&gt; {',
  '  <b>const</b> hit = <b>await</b> cache.<em>get</em>(<u>"products"</u>);',
  '  <b>if</b> (hit) <b>return</b> res.<em>json</em>(hit);',
  '',
  '  <b>const</b> rows = <b>await</b> db.<em>query</em>(<u>"select * from products"</u>);',
  '  <b>await</b> cache.<em>set</em>(<u>"products"</u>, rows, { ttl: 60 });',
  '  res.<em>json</em>(rows);',
  '});',
  '',
  'app.<em>listen</em>(3000);',
];
const X = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 10 10"><path d="M1 1l8 8M9 1l-8 8" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/></svg>`;
const ICON = (d) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

/**
 * An editor window drawn for the video (a file tree, tabs and a code file). The drawing tab is
 * the real app, loaded the way the extension loads it: as a custom editor fed the file's text.
 */
const IDE_HTML = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>editor</title>
<style>
@font-face { font-family: 'Shantell Sans'; src: url(./assets/shantell-sans-latin-400-normal.woff2) format('woff2'); }
@font-face { font-family: 'Nunito'; font-weight: 400; src: url(./assets/nunito-latin-400-normal.woff2) format('woff2'); }
@font-face { font-family: 'Nunito'; font-weight: 700; src: url(./assets/nunito-latin-700-normal.woff2) format('woff2'); }
@font-face { font-family: 'JetBrains Mono'; src: url(./assets/jetbrains-mono-latin-400-normal.woff2) format('woff2'); }
html, body { margin: 0; height: 100%; overflow: hidden; background: #17181b; color: #c5c8d0; font: 13px -apple-system, 'Segoe UI', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.ide { display: grid; grid-template-columns: 252px 1fr; grid-template-rows: 1fr 24px; height: 100%; }
.side { background: #1e1f23; border-right: 1px solid #2b2c32; overflow: hidden; }
.icons { display: flex; gap: 17px; padding: 13px 16px 10px; color: #7d808a; }
.icons svg:first-child { color: #e6e7ea; }
.side h4 { font-size: 11px; letter-spacing: .7px; margin: 8px 16px 7px; color: #9a9da7; font-weight: 600; }
.tree div { height: 27px; display: flex; align-items: center; gap: 8px; padding-left: calc(14px + var(--d, 0) * 15px); white-space: nowrap; cursor: pointer; }
.tree div:hover { background: #26272c; }
.tree div.sel { background: #2c3340; color: #fff; }
.tw { width: 10px; color: #8b8e98; font-size: 15px; line-height: 1; }
.ic { width: 18px; font: 700 9.5px 'JetBrains Mono', monospace; text-align: center; }
.ts { color: #4d9de0; } .js { color: #d9b44a; } .md { color: #6aa9d8; }
.main { display: grid; grid-template-rows: 38px 1fr; min-width: 0; }
.tabs { display: flex; background: #1e1f23; border-bottom: 1px solid #2b2c32; }
.tab { display: flex; align-items: center; gap: 8px; padding: 0 16px; border-right: 1px solid #2b2c32; color: #8b8e98; }
.tab.active { background: #17181b; color: #e9eaed; box-shadow: inset 0 2px 0 #3bc9db; }
.tab .x { margin-left: 6px; font-size: 15px; opacity: .7; }
.view { position: relative; background: #17181b; }
.code { position: absolute; inset: 0; padding: 14px 0; font: 14px/1.7 'JetBrains Mono', monospace; color: #c9ccd3; }
.l { white-space: pre; height: 24px; }
.l i { display: inline-block; width: 50px; padding-right: 20px; text-align: right; color: #4a4d57; font-style: normal; }
.l b { color: #c58af9; font-weight: 400; } .l u { color: #9bd28a; text-decoration: none; }
.l em { color: #6cb6ff; font-style: normal; } .l s { color: #6a6e79; text-decoration: none; }
iframe { position: absolute; left: 0; top: 0; width: 113.637%; height: 113.637%; transform: scale(.88); transform-origin: 0 0; border: 0; visibility: hidden; background: #fff; }
.status { grid-column: 1 / -1; background: #1e1f23; border-top: 1px solid #2b2c32; display: flex; align-items: center; gap: 18px; padding: 0 12px; font-size: 12px; color: #9a9da7; }
.status svg { width: 13px; height: 13px; vertical-align: -2px; margin-right: 4px; }

/* The assistant scene: the same window at 80%, an AI assistant panel on the left, a new drawing on the right. */
.ai { display: none; position: relative; background: #1e2021; border-right: 1px solid #3c3836; overflow: hidden; color: #e8dcb7;
  font: 14px/1.45 -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; }
.ai svg { display: block; flex: none; }
.ide.ai-on { width: 1600px; height: 900px; transform: scale(.8); transform-origin: 0 0; grid-template-columns: 640px 1fr; grid-template-rows: 1fr 21px; background: #1e2021; }
.ide.ai-on .side, .ide.ai-on .code { display: none; }
.ide.ai-on .ai { display: block; }
.ide.ai-on .main { grid-template-rows: 35px 1fr; }
.ide.ai-on .tabs { background: #1e2021; border-bottom: 1px solid #3c3836; }
.ide.ai-on .tab { border-right: 0; color: #a69a87; padding: 0 15px; }
.ide.ai-on .tab.active { background: #3c3836; color: #e8dcb7; box-shadow: inset 0 1px 0 #749c6f; }
.ide.ai-on .view { background: #1e2021; }
.ide.ai-on .view iframe:first-of-type { visibility: hidden !important; }
.ide.ai-on .status { background: #1e2021; border-top: 1px solid #3c3836; color: #e8dcb7; }
#hr-frame { width: 1397px; height: 1228px; transform: scale(.6875); }
.ide.ai-on #hr-frame { visibility: visible; }
.ai-tabs { height: 34px; display: flex; align-items: stretch; border-bottom: 1px solid #3c3836; font-size: 13px; white-space: nowrap; }
.ai-tab { display: flex; align-items: center; padding: 0 17px; color: #a69a87; }
.ai-tab.on { background: #3c3836; color: #e8dcb7; box-shadow: inset 0 1px 0 #749c6f; gap: 14px; padding-right: 13px; }
.ai-tabs .more { margin-left: auto; display: flex; align-items: center; gap: 13px; padding-right: 9px; color: #e3d8b3; letter-spacing: 1px; }
.ai-hint { position: absolute; left: 0; right: 0; top: 386px; margin: 0; text-align: center; color: #aca48a; font-size: 13px; }
.ai-promo { position: absolute; left: 50%; top: 424px; width: 306px; margin-left: -154px; border: 1px solid #37393a; border-radius: 9px; font-size: 13px; }
.ai-promo .pt { height: 55px; display: flex; align-items: center; padding: 0 15px 0 12px; color: #cc7c5e; font-weight: 600; border-bottom: 1px solid #37393a; }
.ai-promo .pt svg { margin-left: auto; color: #aca48a; }
.ai-promo .pb { height: 44px; display: flex; align-items: center; padding: 0 12px; gap: 5px; }
.ai-promo code { font: 12px 'JetBrains Mono', monospace; background: #353738; color: #d2bb85; padding: 2px 5px; border-radius: 4px; }
.ai-chat { position: absolute; left: 0; right: 0; top: 35px; bottom: 112px; overflow: hidden; padding: 20px 32px 0; }
.ai-chat .u { border: 1px solid #3c3836; background: #282a2b; border-radius: 7px; padding: 7px 12px; margin: 0 0 14px; }
.ai-chat .u.again { margin-top: 22px; }
.ai-chat .a { margin: 0 0 12px; min-height: 20px; }
.ai-chat .t { display: flex; align-items: center; gap: 9px; margin: 0 0 9px; }
.ai-chat .t i { width: 7px; height: 7px; border-radius: 50%; background: #e85841; flex: none; }
.ai-chat .t.done i { background: #749c6f; }
.ai-chat .t b { font-weight: 600; }
.ai-chat .t code { font: 12.5px 'JetBrains Mono', monospace; color: #aca48a; }
.ai-chat .s { color: #aca48a; margin: 0 0 6px 16px; font-size: 13px; }
.ai-chat .s::before { content: '\\2713'; color: #749c6f; margin-right: 9px; }
.ai-chat .t + .a, .ai-chat .s + .a { margin-top: 12px; }
.ai-box { position: absolute; left: 32px; right: 32px; bottom: 17px; height: 77px; border: 1px solid #e85841; border-radius: 8px; box-shadow: 0 0 0 2.5px rgba(232, 88, 65, .2); }
.ai-box input { position: absolute; left: 0; top: 0; width: calc(100% - 44px); height: 40px; box-sizing: border-box; padding: 0 0 1px 15px; margin: 0; border: 0; outline: 0;
  background: transparent; color: #e8dcb7; caret-color: transparent; font: 14px -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; }
.ai-box .mic { position: absolute; right: 13px; top: 12px; color: #aca48a; }
.ai-row { position: absolute; left: 0; right: 0; bottom: 0; height: 36px; border-top: 1px solid #3c3836; display: flex; align-items: center; padding: 0 5px 0 12px; font-size: 12px; white-space: nowrap; }
.ai-row .pill { height: 18px; border-radius: 9px; padding: 0 8.5px; display: flex; align-items: center; gap: 5px; }
.ai-row .rc { background: #4f63aa; color: #faf9f6; font-weight: 500; margin-left: 8px; }
.ai-row .model { background: #323330; margin-left: 8px; } .ai-row .model span { color: #b2a98e; }
.ai-row .bar { width: 1px; height: 17px; background: #3c3836; margin: 0 13px 0 7px; }
.ai-row .file { color: #aca48a; display: flex; align-items: center; gap: 7px; } .ai-row .file svg:last-child { margin-left: 2px; }
.ai-row .auto { margin-left: auto; display: flex; align-items: center; gap: 7px; font-weight: 500; }
.ai-send { width: 26px; height: 26px; border-radius: 5px; background: #e85841; display: flex; align-items: center; justify-content: center; margin-left: 12px; cursor: pointer; }

/* The notes scene: the explorer of a workspace with a Dendron vault, the drawing, and a note beside it once one is opened. */
.yml { color: #c58af9; }
.tree .nm { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; padding-right: 8px; }
.tree.vault { display: none; }
.ide.notes-on { grid-template-columns: 280px 1fr; }
.ide.notes-on.split { grid-template-columns: 280px 845px 1fr; }
.ide.notes-on .ai { display: none; }
.ide.notes-on .side { display: block; background: #1e2021; border-right: 1px solid #3c3836; color: #e8dcb7; }
.ide.notes-on .side h4, .ide.notes-on .icons { color: #a69a87; }
.ide.notes-on .icons svg:first-child { color: #e8dcb7; }
.ide.notes-on .tree { display: none; }
.ide.notes-on .tree.vault { display: block; }
.ide.notes-on .tree div:hover { background: #282a2b; }
.ide.notes-on .tree div.sel { background: #3c3836; color: #e8dcb7; }
.ide.notes-on .view { overflow: hidden; }
.ide.notes-on #tab-server, .ide.notes-on #tab-cubidraw { display: none !important; }
.note { display: none; grid-template-rows: 35px 25px 1fr; min-width: 0; background: #1e2021; border-left: 1px solid #3c3836; color: #e8dcb7; }
.ide.split .note { display: grid; }
.note .crumbs { display: flex; align-items: center; gap: 7px; padding: 0 16px; font-size: 12px; color: #a69a87; white-space: nowrap; overflow: hidden; }
.note .pad { display: grid; grid-template-columns: 50px 1fr; padding-top: 6px; font: 13px/22px 'JetBrains Mono', monospace; overflow: hidden; cursor: text; }
#note-gutter { text-align: right; padding-right: 18px; color: #665c54; white-space: pre; }
#note-head { white-space: pre; }
#note-head b { font-weight: 700; } #note-head u { color: #b8bb26; text-decoration: none; } #note-head em { color: #d3869b; font-style: normal; } #note-head s { color: #928374; text-decoration: none; }
#note-body { display: block; width: 100%; height: 420px; margin: 0; padding: 0; border: 0; outline: 0; resize: none; overflow: hidden;
  background: transparent; color: #e8dcb7; caret-color: #e8dcb7; font: inherit; white-space: pre; }
</style></head>
<body><div class="ide">
  <div class="side">
    <div class="icons">${ICON('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>')}${ICON('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>')}${ICON('<circle cx="7" cy="6" r="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="9" r="2"/><path d="M7 8v8M17 11c0 3-4 3-8 5"/>')}${ICON('<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/><path d="M16.5 4.5v6M13.5 7.5h6"/>')}</div>
    <h4>EXPLORER</h4>
    <div class="tree vault">
      <div style="--d:0"><span class="tw">&#9662;</span>acme</div>
      <div style="--d:1"><span class="tw">&#9662;</span>drawings</div>
      <div style="--d:2" class="sel" id="row-drawing"><span class="ic js">{}</span>hr-agents.cubidraw</div>
      <div style="--d:2"><span class="ic js">{}</span>org-chart.cubidraw</div>
      <div style="--d:2"><span class="ic js">{}</span>organisation.cubidraw</div>
      <div style="--d:1"><span class="tw">&#9662;</span>notes</div>
      <div style="--d:2; display:none" id="note-file"><span class="ic md">&darr;</span><span class="nm"></span></div>
      <div style="--d:2"><span class="ic md">&darr;</span>root.md</div>
      <div style="--d:2"><span class="ic yml">!</span>root.schema.yml</div>
      <div style="--d:1"><span class="ic yml">!</span>dendron.yml</div>
    </div>
    <div class="tree">
      <div style="--d:0"><span class="tw">&#9662;</span>shop-api</div>
      <div style="--d:1"><span class="tw">&#9656;</span>docs</div>
      <div style="--d:1"><span class="tw">&#9662;</span>src</div>
      <div style="--d:2"><span class="ic ts">TS</span>cache.ts</div>
      <div style="--d:2"><span class="ic ts">TS</span>db.ts</div>
      <div style="--d:2" class="sel" id="file-server"><span class="ic ts">TS</span>server.ts</div>
      <div style="--d:1" id="file-cubidraw"><span class="ic js">{}</span>architecture.cubidraw</div>
      <div style="--d:1"><span class="ic js">{}</span>package.json</div>
      <div style="--d:1"><span class="ic md">i</span>README.md</div>
    </div>
  </div>
  <div class="ai">
    <div class="ai-tabs">
      <div class="ai-tab">Cubidraw HR AI agent des...</div>
      <div class="ai-tab on">AI Assistant${X(11)}</div>
      <div class="more"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.1"><rect x="1" y="1.6" width="12" height="10.8" rx="1.3"/><path d="M7 1.6v10.8"/></svg>&middot;&middot;&middot;</div>
    </div>
    <div class="ai-empty">
      <p class="ai-hint">Type /model to pick the right tool for the job.</p>
      <div class="ai-promo">
        <div class="pt">New models are available${X(11)}</div>
        <div class="pb">Try them out. <code>/model</code> to switch</div>
      </div>
    </div>
    <div class="ai-chat"></div>
    <div class="ai-box">
      <input type="text" spellcheck="false" autocomplete="off">
      <svg class="mic" width="12" height="16" viewBox="0 0 12 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><rect x="3.6" y=".8" width="4.8" height="8.6" rx="2.4"/><path d="M1.2 7.4a4.8 4.8 0 0 0 9.6 0M6 12.2v2.6M3.6 14.8h4.8"/></svg>
      <div class="ai-row">
        <svg width="15" height="15" viewBox="0 0 15 15"><path d="M7.5 1v13M1 7.5h13" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>
        <svg style="margin-left:13px" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><rect x=".8" y=".8" width="12.4" height="12.4" rx="2"/><path d="M8.6 3.6l-3.2 6.8"/></svg>
        <div class="pill rc">Remote Control</div>
        <div class="pill model">Default <span>Extra high</span></div>
        <div class="bar"></div>
        <div class="file"><svg width="11" height="13" viewBox="0 0 11 13" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"><path d="M1 2a1 1 0 0 1 1-1h4.2L10 4.8V11a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1z"/><path d="M6.2 1v3.8H10"/></svg><span id="ai-file">hr-agents.cubidraw</span>${X(9)}</div>
        <div class="auto"><svg width="12" height="14" viewBox="0 0 12 14" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"><path d="M7.4 1L1.6 7.8h3.6L4.4 13l6-7H6.8z"/></svg>Auto</div>
        <div class="ai-send"><svg width="12" height="13" viewBox="0 0 12 13" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12V1.4M1.6 5.6L6 1.2l4.4 4.4"/></svg></div>
      </div>
    </div>
  </div>
  <div class="main">
    <div class="tabs">
      <div class="tab active" id="tab-server"><span class="ic ts">TS</span>server.ts</div>
      <div class="tab" id="tab-cubidraw" style="display:none"><span class="ic js">{}</span>architecture.cubidraw<span class="x">&times;</span></div>
      <div class="tab active" id="tab-hr" data-file="hr-agents.cubidraw" style="display:none"><span class="ic js">{}</span>hr-agents.cubidraw<span class="x">&times;</span></div>
      <div class="tab" data-file="org-chart.cubidraw" style="display:none"><span class="ic js">{}</span>org-chart.cubidraw<span class="x">&times;</span></div>
      <div class="tab" data-file="organisation.cubidraw" style="display:none"><span class="ic js">{}</span>organisation.cubidraw<span class="x">&times;</span></div>
    </div>
    <div class="view">
      <div class="code">${CODE.map((l, i) => `<div class="l"><i>${i + 1}</i>${l}</div>`).join('')}</div>
      <iframe src="./ide-app.html" title="drawing"></iframe>
      <iframe id="hr-frame" src="./hr-app.html" title="new drawing"></iframe>
    </div>
  </div>
  <div class="note">
    <div class="tabs"><div class="tab active"><span class="ic md">&darr;</span><span id="note-tab"></span><span class="x">&times;</span></div></div>
    <div class="crumbs">acme<span>&rsaquo;</span>notes<span>&rsaquo;</span><span id="note-crumb"></span></div>
    <div class="pad"><div id="note-gutter"></div><div><div id="note-head"></div><textarea id="note-body" spellcheck="false" wrap="off" autocomplete="off"></textarea></div></div>
  </div>
  <div class="status"><span>${ICON('<circle cx="7" cy="6" r="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="9" r="2"/><path d="M7 8v8M17 11c0 3-4 3-8 5"/>')}main</span><span style="margin-left:auto">Spaces: 2</span><span>UTF-8</span><span id="lang">TypeScript</span></div>
</div>
<script>
document.getElementById('file-cubidraw').addEventListener('click', () => {
  document.getElementById('file-server').classList.remove('sel');
  document.getElementById('file-cubidraw').classList.add('sel');
  document.getElementById('tab-server').classList.remove('active');
  const tab = document.getElementById('tab-cubidraw');
  tab.style.display = 'flex';
  tab.classList.add('active');
  document.querySelector('.code').style.display = 'none';
  document.querySelector('iframe').style.visibility = 'visible';
  document.getElementById('lang').textContent = 'Cubidraw';
});
</script>
</body></html>`;

/** Open the editor window in a second page, with the finished drawing as the file's contents. */
async function openIde() {
  const doc = JSON.stringify(readFileSync(cache, 'utf8')).replace(/</g, '\\u003c');
  writeFileSync(resolve(site, 'ide-app.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>drawing</title><link rel="stylesheet" href="./assets/app.css"></head>
<body><div id="root"></div>
<script>
// stands in for the editor's side of the extension: hands the app the file's text when it asks
window.acquireVsCodeApi = () => ({
  postMessage(m) {
    if (m.type === 'ready') setTimeout(() => window.postMessage({ type: 'init', text: ${doc}, theme: 'light', library: [] }, '*'), 0);
  },
});
</script>
<script src="./assets/app.js"></script></body></html>`);
  // the drawing the assistant makes: the same app, opened on a file that is still empty
  writeFileSync(resolve(site, 'hr-app.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>new drawing</title><link rel="stylesheet" href="./assets/app.css"></head>
<body><div id="root"></div>
<script>
window.acquireVsCodeApi = () => ({
  postMessage(m) {
    if (m.type === 'ready') setTimeout(() => window.postMessage({ type: 'init', text: '', theme: 'light', library: [], file: 'hr-agents' }, '*'), 0);
    // a shape asked for its note: the editor window around the drawing opens it
    else if (m.type === 'open-note') parent.postMessage(m, '*');
  },
});
</script>
<script src="./assets/app.js"></script></body></html>`);
  writeFileSync(resolve(site, 'ide.html'), IDE_HTML);
  const p = await context.newPage();
  p.on('pageerror', (e) => console.log('page error (editor scene):', e.message));
  await p.goto(`${BASE}ide.html`);
  await p.waitForFunction(() => document.querySelector('iframe').contentWindow.cubidraw?.elements?.length > 0);
  await p.waitForFunction(() => !!document.getElementById('hr-frame').contentWindow.cubidraw?.renderer);
  await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.querySelectorAll('iframe')].map((f) => f.contentDocument.fonts.ready)]));
  await p.evaluate(OVERLAY);
  await p.evaluate(ASSISTANT);
  await p.evaluate(NOTES);
  await p.evaluate(() => {
    const frameEl = document.querySelector('iframe');
    window.__ad.watch(frameEl);
    window.__ad.watch(document.getElementById('hr-frame'));
    // this drawing is shown small, so its list of drawings is enlarged to stay readable at video size
    const style = document.createElement('style');
    style.textContent = '.cd-tree { transform: scale(1.35); transform-origin: 0 0; } .cd-toast { display: none !important; }';
    document.getElementById('hr-frame').contentDocument.head.appendChild(style);
    // centre captions over the editor area, clear of the drawing's own corner controls
    document.getElementById('ad-caption').style.left = '818px';
    frameEl.contentWindow.cubidraw.renderer.setCamera({ target: [-95, 30, 25], theta: 0.38, phi: 0.92, zoom: 0.86 });
  });
  return p;
}

/** Dip to black on the page in use and come back up on the editor window. */
async function enterIde(idePage) {
  await caption('');
  await card(' ', true);
  await hold(0.4);
  await use(idePage);
  await page.evaluate(() => {
    const c = window.__ad.card;
    c.cur = ' '; c.target = ' '; c.a = 1; c.dark = true;
    document.getElementById('ad-card').innerHTML = ' ';
  });
  mx = 760; my = 430;
  await page.mouse.move(mx, my);
}

async function part4() {
  mark('cursor');
  await card('', true);
  await caption('It also runs inside your code editor.');
  await hold(1.25);
  await click(await at('#file-cubidraw'), 0.65);
  expect(await page.evaluate(() => document.querySelector('iframe').style.visibility === 'visible'), 'the drawing tab did not open');
  await hold(0.55);
  await caption('Diagrams are just files, next to your code.');
  await move([860, 420], 0.5);
  await page.mouse.down({ button: 'right' });
  await frame();
  await line([675, 394], 1.3);
  await line([735, 404], 0.7);
  await page.mouse.up({ button: 'right' });
  await frame();
  await hold(0.5);
}

async function endCard() {
  mark('end');
  await chip('');
  await caption('');
  await card(`${CUBES(170, '#3bc9db')}<h1>Cubidraw</h1><p>Sketch it. Walk around it.</p><small>Hand-drawn diagrams in 3D, in your browser and in VS Code compatible editors</small>`, true);
  await hold(4.5);
}

// ---------- part 5: an AI assistant writes a drawing, then changes it ----------

const PROMPT_1 = 'Build me a system design for an AI agent for HR system';
const PROMPT_2 = "I don't like agents changing HR data on their own. Add a human approval step.";
const PROMPT_3 = 'Now one for management: our org chart, from the CEO down to every team.';
const PROMPT_4 = 'Put both of them in one box called organisation.';

/**
 * The page's side of the assistant scene. The panel is drawn for the video; the drawing beside it is the
 * real app, and it changes the way it does in an editor when something else rewrites the file:
 * the new text arrives as an "update" message.
 */
const ASSISTANT = () => {
  const ide = document.querySelector('.ide');
  const chat = document.querySelector('.ai-chat'), input = document.querySelector('.ai-box input');
  const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  window.ai = {
    sent: 0,
    on() {
      ide.classList.add('ai-on');
      document.getElementById('tab-server').classList.remove('active');
      const arch = document.getElementById('tab-cubidraw');
      arch.style.display = 'flex';
      arch.classList.remove('active');
      document.getElementById('tab-hr').style.display = 'flex';
      document.getElementById('lang').textContent = 'Cubidraw';
      // captions sit under the drawing, clear of the panel
      document.getElementById('ad-caption').style.left = '896px';
    },
    add(cls, html) {
      const d = document.createElement('div');
      d.className = cls;
      d.innerHTML = html;
      chat.appendChild(d);
      chat.scrollTop = chat.scrollHeight;
    },
    /** Replace the text of the newest block (an answer as it is written). */
    write(text) { chat.lastElementChild.textContent = text; chat.scrollTop = chat.scrollHeight; },
    done() { for (const t of chat.querySelectorAll('.t')) t.classList.add('done'); },
    /** Another new file opens beside the chat. */
    file(name) {
      for (const t of document.querySelectorAll('.tabs .tab')) t.classList.remove('active');
      const tab = document.querySelector(`.tabs .tab[data-file="${name}"]`);
      tab.style.display = 'flex';
      tab.classList.add('active');
      document.getElementById('ai-file').textContent = name;
      document.getElementById('hr-frame').contentWindow.cubidraw.noteRoot = name.replace(/\.cubidraw$/, '');
    },
    send() {
      const text = input.value.trim();
      if (!text) return;
      document.querySelector('.ai-empty').style.display = 'none';
      window.ai.add(window.ai.sent ? 'u again' : 'u', esc(text));
      window.ai.sent++;
      input.value = '';
    },
  };
  document.querySelector('.ai-send').addEventListener('click', () => window.ai.send());

  const win = () => document.getElementById('hr-frame').contentWindow;
  window.hr = {
    file: null,
    ed: () => win().cubidraw,
    /** Rewrite the file so that it holds just these elements of the finished drawing. */
    show(ids) {
      const keep = new Set(ids), f = window.hr.file;
      const text = JSON.stringify({ ...f, elements: f.elements.filter((e) => keep.has(e.id)), cameras: {}, currentId: f.rootId });
      win().postMessage({ type: 'update', text }, '*');
    },
    /** The camera that frames the given elements (or all of them) in the free part of the view. */
    fit({ ids, theta, phi, maxZoom = 1, pad = [44, 108, 44, 152] }) {
      const w = win(), ed = w.cubidraw, r = ed.renderer;
      const want = ids ? new Set(ids) : null;
      const els = ed.elements.filter((e) => !want || want.has(e.id));
      const box = () => {
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        for (const el of els) {
          const pose = r.pose(el);
          let lo, hi;
          if (el.points) {
            lo = [Infinity, Infinity, Infinity]; hi = [-Infinity, -Infinity, -Infinity];
            for (const p of el.points) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], p[k]); hi[k] = Math.max(hi[k], p[k]); }
          } else {
            lo = el.size.map((v) => -v / 2); hi = el.size.map((v) => v / 2);
            if (el.sceneId) hi[1] += 40; // the name plate above a cube
          }
          for (const x of [lo[0], hi[0]]) for (const y of [lo[1], hi[1]]) for (const z of [lo[2], hi[2]]) {
            const s = r.project(pose.pos.clone().set(x, y, z).applyQuaternion(pose.quat).add(pose.pos));
            x0 = Math.min(x0, s.x); x1 = Math.max(x1, s.x); y0 = Math.min(y0, s.y); y1 = Math.max(y1, s.y);
          }
        }
        return { x0, y0, x1, y1 };
      };
      const area = { x0: pad[0], y0: pad[1], x1: w.innerWidth - pad[2], y1: w.innerHeight - pad[3] };
      const c = [0, 0, 0];
      for (const el of els) for (let k = 0; k < 3; k++) c[k] += el.pos[k] / Math.max(1, els.length);
      r.setCamera({ target: c, theta, phi, zoom: 0.5 });
      for (let i = 0; i < 8; i++) {
        const b = box();
        const k = Math.min((area.x1 - area.x0) / (b.x1 - b.x0), (area.y1 - area.y0) / (b.y1 - b.y0));
        const cam = r.getCamera();
        r.setCamera({ ...cam, zoom: Math.min(maxZoom, cam.zoom * k) });
        const now = box();
        r.pan((area.x0 + area.x1) / 2 - (now.x0 + now.x1) / 2, (area.y0 + area.y1) / 2 - (now.y0 + now.y1) / 2);
      }
      return r.getCamera();
    },
  };
};

/**
 * An example drawing cut into the order it appears in. Each step lists everything on show by then:
 * an arrow joins as soon as both its ends are there, a label with whatever it belongs to.
 * `titles` are free notes that are there from the start; a group's `arrows` wait for that group.
 */
function storyOf(name, titles, groups) {
  // the video's own copies (ad/drawings), so that using the files in examples/ never changes or breaks it
  const file = JSON.parse(readFileSync(resolve(root, 'ad/drawings', name), 'utf8'));
  // it starts from a drawing nobody has made notes for yet
  for (const els of [file.elements, ...(file.scenes ?? []).map((sc) => sc.elements)]) for (const el of els) delete el.note;
  const all = file.elements;
  const notes = (start) => all.filter((e) => e.type === 'text' && !e.containerId && e.text.startsWith(start)).map((e) => e.id);
  const arrowCalled = (text) => all.find((e) => e.type === 'text' && e.containerId && e.text === text)?.containerId;
  const held = new Map(); // arrows that wait for a step of their own
  groups.forEach((g, k) => (g.arrows ?? []).forEach((text) => {
    const id = arrowCalled(text);
    expect(id, `${name} has no arrow labelled "${text}"`);
    held.set(id, k);
  }));
  const shown = new Set(titles.flatMap(notes));
  const title = [...shown];
  const steps = groups.map((g, k) => {
    const before = new Set(shown);
    for (const shape of g.shapes ?? []) shown.add(`root-${shape}`);
    for (const start of g.notes ?? []) for (const id of notes(start)) shown.add(id);
    for (const e of all) if (e.type === 'arrow' && shown.has(e.startBinding?.elementId) && shown.has(e.endBinding?.elementId) && (held.get(e.id) ?? -1) <= k) shown.add(e.id);
    for (const e of all) if (e.type === 'text' && e.containerId && shown.has(e.containerId)) shown.add(e.id);
    const added = [...shown].filter((id) => !before.has(id));
    expect(added.length > 0 && added.every((id) => all.some((e) => e.id === id)), `nothing to draw at step "${g.key}" of ${name}`);
    return { key: g.key, line: g.line, visible: [...shown], added };
  });
  return { file, steps, title };
}

const hrStory = () => {
  const story = storyOf('hr-agents.cubidraw', ['HR agent system', 'double-click'], [
    { key: 'people', shapes: ['emp', 'mgr', 'hr', 'cand'], notes: ['People'] },
    { key: 'channels', shapes: ['channels'], notes: ['Slack'], line: 'People and the channels they use' },
    { key: 'gateway', shapes: ['gateway'], notes: ['SSO'], line: 'Gateway: sign-in, role and scope' },
    { key: 'orchestrator', shapes: ['orch'], notes: ['supervisor'] },
    { key: 'agents', shapes: ['agents'], notes: ['one per'], line: 'A supervisor with six specialist agents' },
    { key: 'tools', shapes: ['tools'], notes: ['calls HR'] },
    { key: 'systems', shapes: ['zone', 'hris', 'ats', 'pay', 'cal'], notes: ['HR systems'], line: 'A tool gateway into the HR systems' },
    { key: 'data', shapes: ['data'], notes: ['threads'] },
    { key: 'llm', shapes: ['llm'], notes: ['model routing'] },
    { key: 'knowledge', shapes: ['knowledge'], notes: ['policies'] },
    { key: 'observability', shapes: ['obs'], notes: ['traces, evals'], line: 'Knowledge, model gateway, state and traces' },
    { key: 'guardrails', shapes: ['guard'], notes: ['PII'] },
    { key: 'jobs', shapes: ['jobs'], notes: ['events, queue'], line: 'Guardrails and background jobs' },
    // what the second prompt asks for
    { key: 'approvals', shapes: ['appr'], notes: ['a human signs'] },
    { key: 'writes wait', arrows: ['7 writes wait'] },
    { key: 'approved', arrows: ['8 approved'] },
  ]);
  return { ...story, first: story.steps.findIndex((step) => step.key === 'approvals') };
};

/** The org chart: one level at a time, from the top. */
const ORG_TEAM = 'dept-eng'; // the department that gets opened at the end
const orgStory = () => storyOf('org-chart.cubidraw', ['Org chart'], [
  { key: 'ceo', shapes: ['ceo'], notes: ['Company'], line: 'The CEO at the top' },
  { key: 'coo', shapes: ['c-ops'], notes: ['Leadership'] },
  { key: 'cto', shapes: ['c-eng'] },
  { key: 'cfo', shapes: ['c-fin'] },
  { key: 'cpo', shapes: ['c-ppl'], line: 'Four chiefs on the level below' },
  { key: 'operations', shapes: ['ops'], notes: ['Operations', 'Departments'] },
  { key: 'engineering', shapes: ['eng'], notes: ['Engineering'] },
  { key: 'finance', shapes: ['fin'], notes: ['Finance'] },
  { key: 'people', shapes: ['ppl'], notes: ['People', 'double-click'], line: 'Every department is a cube with its teams inside' },
]);

/** Both drawings under one: each lands as a cube in a new top drawing. */
const ALL_INSIDE = { 'org-chart': 'org.root', 'hr-agents': 'hr.root' }; // name in the tree -> the drawing it opens
const allStory = () => storyOf('organisation.cubidraw', ['Organisation'], [
  { key: 'hr', shapes: ['hr'], notes: ['HR agent system'], line: 'hr-agents, as one cube' },
  { key: 'org', shapes: ['org'], notes: ['Org chart', 'double-click'], line: 'org-chart, as the other' },
]);

const TRACK = 7; // the first steps are followed up close, along the request path
let hr = null, org = null, all = null;

/** Rewrite the drawing's file and wait until the app has taken it in. */
async function hrShow(p, ids) {
  await p.evaluate((list) => window.hr.show(list), ids);
  await p.waitForFunction((n) => window.hr.ed().elements.length === n, ids.length);
}

/** Off camera: run through each build once to work out where the camera should be at each step. */
async function prepareStories(p) {
  const fit = (o) => p.evaluate((opts) => window.hr.fit(opts), o);
  const open = (story) => p.evaluate((file) => { window.hr.file = file; }, story.file);

  // the notes scene shows the HR drawing in a frame of its own: wide at first, narrower once a note is open
  // beside it. "gateway" is framed for the narrow one, and the app remembers that view for when its cube is opened.
  const whole = hrStory();
  await open(whole);
  await hrShow(p, whole.steps.at(-1).visible);
  await p.evaluate(() => window.notes.frame('split'));
  await hrSized(p);
  expect(await p.evaluate((id) => !!window.hr.ed().doc.scenes[id], NOTE_IN), `the HR drawing has no drawing "${NOTE_IN}"`);
  await p.evaluate((id) => window.hr.ed().go(id), NOTE_IN);
  await fit({ theta: 0.15, phi: 0.82, maxZoom: 1.25, pad: [276, 108, 44, 152] }); // clear of the style panel a selected shape brings up
  await p.evaluate(() => window.hr.ed().go(window.hr.ed().doc.rootId));
  await p.evaluate(() => window.notes.frame('wide'));
  await hrSized(p);
  noteCams = { top: await fit({ theta: 0.34, phi: 0.9 }) };
  await p.evaluate(() => window.notes.frame(null));
  await hrSized(p);
  await hrShow(p, []);

  // both drawings under one roof
  const both = allStory();
  await open(both);
  await hrShow(p, both.steps.at(-1).visible);
  both.top = await fit({ theta: 0.3, phi: 0.98, maxZoom: 1.25 });
  // the same views with room on the left for the list of drawings; the app remembers each drawing's
  // view for when the list jumps there
  const beside = [370, 108, 44, 152];
  both.topBeside = await fit({ theta: 0.42, phi: 0.98, maxZoom: 1.25, pad: beside });
  for (const [id, view] of [['org.root', { theta: 0.34, phi: 1.12 }], ['hr.root', { theta: 0.4, phi: 0.9 }]]) {
    expect(await p.evaluate((i) => !!window.hr.ed().doc.scenes[i], id), `organisation.cubidraw has no drawing "${id}"`);
    await p.evaluate((i) => window.hr.ed().go(i), id);
    await fit({ ...view, pad: beside });
    await p.evaluate(() => window.hr.ed().go(window.hr.ed().doc.rootId));
  }
  await hrShow(p, []);
  all = both;

  // the org chart, seen from lower down so its levels stack up on screen
  const chart = orgStory();
  await open(chart);
  chart.cams = [];
  for (let k = 0; k < chart.steps.length; k++) {
    await hrShow(p, chart.steps[k].visible);
    chart.cams.push(await fit({ ids: chart.steps[k].visible, theta: 0.16 + k * 0.035, phi: 1.14, maxZoom: 1.15 }));
  }
  chart.wide = await fit({ theta: 0.16 + chart.steps.length * 0.035 + 0.14, phi: 1.12 });
  // frame one department from inside; the app remembers the view for when its cube is opened
  expect(await p.evaluate((id) => !!window.hr.ed().doc.scenes[id], ORG_TEAM), `the org chart has no drawing "${ORG_TEAM}"`);
  await p.evaluate((id) => window.hr.ed().go(id), ORG_TEAM);
  await fit({ theta: 0.15, phi: 0.82, maxZoom: 1.3 });
  await p.evaluate(() => window.hr.ed().go(window.hr.ed().doc.rootId));
  await hrShow(p, []);
  org = chart;

  // the HR system
  const story = hrStory();
  await open(story);
  const { steps, first, title } = story;
  const cams = { track: [] };
  for (let k = 0; k < steps.length; k++) {
    await hrShow(p, steps[k].visible);
    if (k < TRACK) cams.track.push(await fit({ ids: steps.slice(Math.max(0, k - 2), k + 1).flatMap((s) => s.added), theta: 0.14 + k * 0.025, phi: 0.86, maxZoom: 0.98 }));
    if (k === first - 1) cams.wide = await fit({ theta: 0.4, phi: 0.9 });
  }
  const near = ['agents', 'tools', 'approvals', 'writes wait', 'approved'];
  cams.change = await fit({ ids: steps.filter((s) => near.includes(s.key)).flatMap((s) => s.added), theta: 0.3, phi: 0.86, maxZoom: 1.08 });
  cams.end = await fit({ ids: steps.at(-1).visible.filter((id) => !title.includes(id)), theta: 0.62, phi: 0.92 });
  await hrShow(p, []);
  await p.evaluate((cam) => window.hr.ed().renderer.setCamera(cam), cams.track[0]);
  hr = { ...story, cams };
}

const ai = (cls, html) => page.evaluate(([c, h]) => window.ai.add(c, h), [cls, html]);
/** The assistant writes a line, a few words per frame. */
async function say(text, perFrame = 3) {
  await ai('a', '');
  const words = text.split(' ');
  for (let i = perFrame; i < words.length + perFrame; i += perFrame) {
    await page.evaluate((t) => window.ai.write(t), words.slice(0, i).join(' '));
    await frame();
  }
}
const hrCam = () => page.evaluate(() => window.hr.ed().renderer.getCamera());
/** Fly the camera of the assistant's drawing; `midway` runs once, halfway there. */
async function hrFly(to, sec, midway) {
  const from = await hrCam();
  const n = Math.max(2, Math.round(sec * FPS));
  for (let i = 1; i <= n; i++) {
    if (midway && i === Math.ceil(n / 2)) await midway();
    const t = ease(i / n), mix = (a, b) => a + (b - a) * t;
    await page.evaluate((cam) => window.hr.ed().renderer.setCamera(cam), {
      target: from.target.map((v, k) => mix(v, to.target[k])), theta: mix(from.theta, to.theta), phi: mix(from.phi, to.phi), zoom: mix(from.zoom, to.zoom),
    });
    await frame();
  }
}
/** One step of a build lands, with its line in the assistant's list. */
async function land(story, k) {
  await hrShow(page, story.steps[k].visible);
  if (story.steps[k].line) await ai('s', story.steps[k].line);
}
/** Where a shape of the assistant's drawing is on the page. */
const hrPoint = (id) => page.evaluate((elId) => {
  const f = document.getElementById('hr-frame'), ed = f.contentWindow.cubidraw;
  const el = ed.byId(elId);
  const s = ed.renderer.project({ x: el.pos[0], y: el.pos[1], z: el.pos[2] });
  const r = f.getBoundingClientRect(), k = r.width / f.offsetWidth;
  return [r.left + s.x * k, r.top + s.y * k];
}, id);
/** Where something in that drawing's own interface is on the page. */
const hrAt = (selector) => page.evaluate((sel) => {
  const f = document.getElementById('hr-frame');
  const el = f.contentDocument.querySelector(sel);
  if (!el) throw new Error(`nothing in the drawing matches ${sel}`);
  const r = f.getBoundingClientRect(), k = r.width / f.offsetWidth, b = el.getBoundingClientRect();
  return [r.left + (b.x + b.width / 2) * k, r.top + (b.y + b.height / 2) * k];
}, selector);
async function prompt(text, perFrame) {
  await click(await at('.ai-box input'), 0.6);
  await type(text, perFrame);
  await hold(0.5);
  const sent = await page.evaluate(() => window.ai.sent);
  await click(await at('.ai-send'), 0.35);
  expect((await page.evaluate(() => window.ai.sent)) === sent + 1, 'the prompt was not sent');
  await hold(0.25);
  // park the pointer in the empty part of the panel, clear of the conversation
  await move([396, 548], 0.4);
}

async function part5() {
  mark('assistant');
  // dip to black, come back up with the assistant panel open beside a new, empty drawing
  await caption('');
  await card(' ', true);
  await hold(0.4);
  await page.evaluate(() => window.ai.on());
  mx = 300; my = 470;
  await page.mouse.move(mx, my);
  await card('', true);
  await caption('So your AI assistant can draw them.');
  await hold(0.9);
  await prompt(PROMPT_1, 1);
  await say("I'll draw it as one request path, with the services it leans on behind it and the safety checks in front.");
  await ai('t', '<i></i><b>Write</b><code>hr-agents.cubidraw</code>');

  mark('build');
  await caption('Ask for a system. Watch it appear.');
  await chip('TIME-LAPSE');
  const { cams, steps, first } = hr;
  for (let k = 0; k < TRACK; k++) await hrFly(cams.track[k], k ? 0.46 : 0.3, () => land(hr, k));
  // pull back: the pieces it leans on land around the path, while the camera drifts round
  for (let k = TRACK; k < first; k++) {
    const turn = (k - TRACK) * 0.03;
    await hrFly({ ...cams.wide, theta: cams.wide.theta + turn }, k === TRACK ? 1.0 : 0.34, () => land(hr, k));
  }
  await page.evaluate(() => window.ai.done());
  await say('Done. Double-click any cube to go inside it.');
  await chip('');
  await hrFly({ ...cams.wide, theta: cams.wide.theta + 0.3 }, 1.3);

  mark('change');
  await caption("Don't like a part? Say so.");
  await prompt(PROMPT_2, 2);
  await say('Adding an approval step between the agents and the tool gateway.');
  await ai('t', '<i></i><b>Edit</b><code>hr-agents.cubidraw</code>');
  await hrFly(cams.change, 1.0);
  await caption('It redraws just that part.');
  for (let k = first; k < steps.length; k++) {
    await land(hr, k);
    await hold(k === first ? 0.45 : 0.3);
  }
  expect(await page.evaluate(() => window.hr.ed().elements.some((e) => e.id === 'root-appr')), 'the approvals cube is not in the drawing');
  await ai('s', 'Approvals, with every write routed through it');
  await page.evaluate(() => window.ai.done());
  await say('Done. Every write now waits for a person.');
  await hold(0.5);
  await hrFly(cams.end, 1.7);
  await hold(0.3);

  // a second drawing, this time for the people who run the company
  mark('org chart');
  await caption('Not only for engineers.');
  await prompt(PROMPT_3, 2);
  await say('Three levels, top down. Each department is a cube that opens into its teams.');
  await ai('t', '<i></i><b>Write</b><code>org-chart.cubidraw</code>');
  // the new file opens beside the chat, still empty
  await page.evaluate((file) => { window.hr.file = file; window.ai.file('org-chart.cubidraw'); }, org.file);
  await hrShow(page, []);
  await page.evaluate((cam) => window.hr.ed().renderer.setCamera(cam), org.cams[0]);
  await caption('An org chart with real levels.');
  await chip('TIME-LAPSE');
  await hold(0.3);
  for (let k = 0; k < org.steps.length; k++) await hrFly(org.cams[k], k ? 0.42 : 0.3, () => land(org, k));
  await page.evaluate(() => window.ai.done());
  await say('Done. Open a department to see its teams.');
  await chip('');
  await hrFly(org.wide, 1.2);

  mark('teams');
  await caption('Open a department. See its teams.');
  await sleep(500); // the app ignores a double-click that lands right after the drawing changed
  await dblclick(await hrPoint('root-eng'), 0.8);
  expect((await page.evaluate(() => window.hr.ed().currentId)) === ORG_TEAM, 'double-clicking the department did not open it');
  await move([1180, 250], 0.6);
  await hold(1.2);

  // both drawings go under one roof
  mark('organisation');
  await caption('Two drawings. One organisation.');
  await prompt(PROMPT_4, 2);
  await say('One drawing on top. Each of the two becomes a cube inside it.');
  await ai('t', '<i></i><b>Write</b><code>organisation.cubidraw</code>');
  await page.evaluate((file) => { window.hr.file = file; window.ai.file('organisation.cubidraw'); }, all.file);
  await hrShow(page, []);
  await page.evaluate((cam) => window.hr.ed().renderer.setCamera(cam), all.top);
  await caption('Each one becomes a cube.');
  await hold(0.35);
  for (let k = 0; k < all.steps.length; k++) {
    await land(all, k);
    await hold(0.6);
  }
  expect(await page.evaluate(() => window.hr.ed().isTop && window.hr.ed().elements.filter((e) => e.sceneId).length === 2), 'the organisation drawing does not hold two cubes');
  await page.evaluate(() => window.ai.done());
  await say('Done. One file now, with both inside.');
  await hold(0.3);

  // the list of drawings shows every level; a click jumps to any of them
  mark('levels');
  await page.evaluate(() => { document.getElementById('ad-caption').style.left = '990px'; });
  await caption('Every level, one click away.');
  await hrFly(all.topBeside, 0.9);
  await click(await hrAt('.cd-nav .cd-btn[title="All drawings in this file"]'), 0.6);
  expect(await page.evaluate(() => window.hr.ed().state.treeOpen), 'the list of drawings did not open');
  await hold(1.0);
  for (const [name, id] of Object.entries(ALL_INSIDE)) {
    await click(await hrAt(`.cd-tree-row[title="${name}"]`), 0.5);
    expect((await page.evaluate(() => window.hr.ed().currentId)) === id, `the list did not jump to ${name}`);
    await hold(1.3);
  }
  await click(await hrAt('.cd-tree-row[title="organisation"]'), 0.5);
  expect(await page.evaluate(() => window.hr.ed().isTop), 'the list did not jump back to the top drawing');
  await hold(1.3);
}

// ---------- part 6: a shape opens its note, kept the way Dendron keeps notes ----------

const NOTE_IN = 'gateway', NOTE_SHAPE = 'gateway-sso', NOTE_NAME = 'hr-agents.gateway.sso-login-oidc-saml';
const NOTE_TEXT = 'Staff sign in with their company account.\nNo separate HR password.\n\n- [ ] Ask IT for the SAML metadata';

/**
 * The page's side of the notes scene: what the editor does around the drawing. The request for a note comes
 * from the real app (Cmd + click on a shape); here the window answers it the way the extension does, with
 * a new note in the workspace's Dendron vault, opened beside the drawing.
 */
const NOTES = () => {
  const ide = document.querySelector('.ide');
  const frameEl = document.getElementById('hr-frame');
  const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const body = document.getElementById('note-body');
  const HEAD = 7; // lines of the header Dendron gives every note
  const gutter = () => {
    const n = Math.max(HEAD + 2, HEAD + body.value.split('\n').length);
    document.getElementById('note-gutter').textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n');
  };
  body.addEventListener('input', gutter);
  body.addEventListener('focus', () => { document.getElementById('lang').textContent = 'Markdown'; });
  window.notes = {
    opened: null,
    /** Size the drawing for this scene: on its own, with a note beside it, or (null) as it is beside the assistant. */
    frame(mode) {
      if (!mode) { frameEl.style.width = frameEl.style.height = frameEl.style.transform = ''; return; }
      const k = 0.65;
      frameEl.style.transform = `scale(${k})`;
      frameEl.style.width = `${Math.round((mode === 'split' ? 845 : 1320) / k)}px`;
      frameEl.style.height = `${Math.ceil(844 / k)}px`;
    },
    /** The assistant is closed and the explorer is open: a workspace with drawings and a Dendron vault. */
    on(file) {
      window.ai.on();
      ide.classList.add('notes-on');
      ide.classList.remove('split');
      window.ai.file(file);
      window.notes.frame('wide');
      window.notes.opened = null;
      document.getElementById('ad-caption').style.left = '752px';
    },
    /** A note is asked for: make it if it is not there, the way Dendron writes one, and open it beside the drawing. */
    open(name, title) {
      const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
      const id = Array.from({ length: 23 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
      const plain = /^[A-Za-z0-9][A-Za-z0-9 .,()&+_-]*$/.test(title) && !/\s$/.test(title);
      const now = Date.now();
      document.getElementById('note-head').innerHTML = [
        '<s>---</s>', `<b>id:</b> <u>${id}</u>`, `<b>title:</b> <u>${esc(plain ? title : JSON.stringify(title))}</u>`, "<b>desc:</b> <u>''</u>",
        `<b>updated:</b> <em>${now}</em>`, `<b>created:</b> <em>${now}</em>`, '<s>---</s>',
      ].join('\n');
      body.value = '';
      gutter();
      const fileName = `${name}.md`;
      document.getElementById('note-tab').textContent = fileName;
      document.getElementById('note-crumb').textContent = fileName;
      const row = document.getElementById('note-file');
      row.querySelector('.nm').textContent = fileName;
      row.style.display = 'flex';
      // the explorer follows the editor that has the focus
      document.getElementById('row-drawing').classList.remove('sel');
      row.classList.add('sel');
      ide.classList.add('split');
      window.notes.frame('split');
      window.notes.opened = name;
    },
  };
  window.addEventListener('message', (ev) => {
    const m = ev.data;
    if (m && m.type === 'open-note' && typeof m.note === 'string') window.notes.open(m.note, typeof m.title === 'string' ? m.title : m.note);
  });
};

let noteCams = null;
/** Wait until the drawing has taken up the size its frame was given. */
const hrSized = (p) => p.waitForFunction(() => {
  const w = document.getElementById('hr-frame').contentWindow;
  return Math.abs(w.cubidraw.renderer.width - w.innerWidth) < 2;
});

async function part6() {
  mark('notes');
  // dip to black; come back up with the explorer open in place of the assistant
  await caption('');
  await chip('');
  await card(' ', true);
  await hold(0.4);
  await page.evaluate((file) => {
    window.hr.file = file;
    window.notes.on('hr-agents.cubidraw');
    window.hr.ed().setState({ treeOpen: false });
  }, hr.file);
  await hrSized(page);
  await hrShow(page, hr.steps.at(-1).visible);
  await page.evaluate(() => { const ed = window.hr.ed(); if (!ed.isTop) ed.go(ed.doc.rootId); });
  await page.evaluate((cam) => window.hr.ed().renderer.setCamera(cam), noteCams.top);
  mx = 820; my = 300;
  await page.mouse.move(mx, my);
  await card('', true);
  await caption('Every shape can have a note.');
  await hold(1.0);
  await sleep(500); // the app ignores a double-click that lands right after the drawing changed
  await dblclick(await hrPoint('root-gateway'), 0.8);
  expect((await page.evaluate(() => window.hr.ed().currentId)) === NOTE_IN, 'double-clicking the gateway cube did not open it');
  await hold(0.9);

  await caption('Cmd + click it. Its note opens beside it.');
  await move(await hrPoint(NOTE_SHAPE), 0.7);
  await page.keyboard.down('Meta');
  await page.evaluate(() => { window.__ad.key = '\u2318'; });
  await hold(0.35);
  await page.mouse.down();
  await frame();
  await page.mouse.up();
  await frame();
  await page.keyboard.up('Meta');
  // the app asks its editor for the note; the window opens it beside the drawing
  await page.waitForFunction(() => !!window.notes.opened);
  const opened = await page.evaluate(() => window.notes.opened);
  expect(opened === NOTE_NAME, `the shape asked for the note "${opened}", not "${NOTE_NAME}"`);
  expect(await page.evaluate((id) => !!window.hr.ed().byId(id).note, NOTE_SHAPE), 'the shape did not keep its note');
  await hrSized(page);
  await hold(0.2);
  await page.evaluate(() => { window.__ad.key = ''; });
  await hold(0.9);

  mark('dendron');
  await caption('Named file.drawing.shape, the Dendron way.');
  await click(await at('#note-body'), 0.7);
  await type(NOTE_TEXT, 2);
  expect((await page.evaluate(() => document.getElementById('note-body').value)) === NOTE_TEXT, 'the note was not typed');
  await hold(0.9);
  await caption('It lands in your Dendron vault.');
  await move(await at('#note-file'), 0.8);
  await hold(1.9);
}

// ---------- opening: the finished diagram, before showing how it was made ----------

async function teaser(scene) {
  await page.evaluate((s) => window.cubidraw.loadScene(s), scene);
  await setCam({ target: [-60, 30, 20], theta: 0.2, phi: 0.95, zoom: 0.88 });
  mx = 1175; my = 520;
  await page.mouse.move(mx, my);
  // the title card is already up on the very first frame
  mark('intro');
  await page.evaluate((html) => {
    const c = window.__ad.card;
    c.cur = html; c.target = html; c.a = 1; c.dark = false;
    document.getElementById('ad-card').innerHTML = html;
  }, INTRO);
  await hold(1.1);
  await page.evaluate(() => document.querySelector('.ad-intro .t').classList.add('on'));
  for (let i = 1; i <= INTRO_WORD.length; i++) {
    await page.evaluate(([typed, rest]) => {
      const t = document.querySelector('.ad-intro .t');
      t.firstChild.textContent = typed;
      t.lastChild.textContent = rest;
    }, [INTRO_WORD.slice(0, i), INTRO_WORD.slice(i)]);
    await hold(0.1);
  }
  await page.evaluate(() => {
    document.querySelector('.ad-intro .t').classList.add('idle');
    document.querySelector('.ad-intro .s').classList.add('on');
  });
  await hold(2.8);
  await card('');
  mark('teaser');
  await caption('A whiteboard you can walk around.');
  await fly({ theta: 0.95 }, 2.9, (t) => t);
  await caption('');
  await card(' ');
  await hold(0.4);
  await page.evaluate(() => { window.cubidraw.resetScene(); window.cubidraw.renameScene(window.cubidraw.doc.rootId, 'root'); });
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
    await hold(2.1);
    await page.evaluate(() => window.cubidraw.resetScene());
    await setCam(BUILD_CAM);
    await page.keyboard.press('r');
    await card('');
    await hold(0.4);
  }
  if (!PART || PART === 2) await part2();
  if (!PART || PART === 3) await part3();
  if (!PART || PART >= 4) {
    const ide = await openIde();
    if (PART !== 4) await prepareStories(ide);
    await use(mainPage);
    await enterIde(ide);
    if (!PART || PART === 4) await part4();
    if (!PART || PART === 5) await part5();
    if (!PART || PART === 6) await part6();
    await endCard();
  }
} finally {
  ff.stdin.end();
  await once(ff, 'close');
  await browser.close();
  server.close();
}

const made = PREVIEW || PART ? out : FINAL;
if (made !== out) renameSync(out, made);
console.log(`${made}\n${frames} frames, ${(frames / FPS).toFixed(1)} s`);
console.log(marks.join('\n'));
console.log(`captions, time on screen:\n  ${captions.join('\n  ')}`);
