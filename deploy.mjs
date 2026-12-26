// Publish the built site to GitHub Pages: builds dist/ and pushes it as the gh-pages branch of `origin`.
// Nothing is checked out or switched; the commit is assembled from dist/ directly.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const git = (args, env = {}) =>
  execFileSync('git', args, { cwd: root, env: { ...process.env, ...env }, encoding: 'utf8' }).trim();

execFileSync(process.execPath, [resolve(root, 'build.mjs')], { cwd: root, stdio: 'inherit' });
// tell GitHub Pages to serve the files as they are
writeFileSync(resolve(root, 'dist/.nojekyll'), '');

const index = { GIT_INDEX_FILE: resolve(root, '.git/pages-index') };
git(['--work-tree', resolve(root, 'dist'), 'read-tree', '--empty'], index);
git(['--work-tree', resolve(root, 'dist'), 'add', '-A', '-f', '.'], index);
const tree = git(['write-tree'], index);
const commit = git(['commit-tree', tree, '-m', 'Deploy site']);
git(['push', '--force', 'origin', `${commit}:refs/heads/gh-pages`]);
console.log(`Deployed ${commit.slice(0, 7)} to the gh-pages branch.`);
