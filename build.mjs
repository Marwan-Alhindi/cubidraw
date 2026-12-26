// Build script: web app (dist/), dev server, and the VS Code / Cursor extension bundle.
import * as esbuild from 'esbuild';
import { cpSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const args = new Set(process.argv.slice(2));
const dev = args.has('--dev');
const ext = args.has('--ext');
const r = (...p) => resolve(root, ...p);

const web = {
  entryPoints: { app: r('src/main.tsx') },
  bundle: true,
  outdir: r('dist/assets'),
  entryNames: '[name]',
  assetNames: '[name]',
  format: 'iife',
  target: 'es2020',
  jsx: 'automatic',
  loader: { '.woff2': 'file' },
  define: { 'process.env.NODE_ENV': dev ? '"development"' : '"production"' },
  minify: !dev,
  sourcemap: dev,
  logLevel: 'info',
};

function copyStatic() {
  mkdirSync(r('dist'), { recursive: true });
  copyFileSync(r('index.html'), r('dist/index.html'));
}

if (dev) {
  copyStatic();
  const ctx = await esbuild.context(web);
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: r('dist'), port: 5173 });
  console.log(`Cubidraw dev server: http://localhost:${port}`);
} else {
  rmSync(r('dist'), { recursive: true, force: true });
  copyStatic();
  await esbuild.build(web);
  if (ext) {
    await esbuild.build({
      entryPoints: [r('extension/src/extension.ts')],
      bundle: true,
      outfile: r('extension/out/extension.js'),
      platform: 'node',
      format: 'cjs',
      target: 'node18',
      external: ['vscode'],
      minify: true,
      logLevel: 'info',
    });
    rmSync(r('extension/media'), { recursive: true, force: true });
    cpSync(r('dist/assets'), r('extension/media'), { recursive: true });
  }
}
