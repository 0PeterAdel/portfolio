// Create an isolated export so a Pages build never changes the running Next server.
import { spawnSync } from 'node:child_process'
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  writeFileSync,
  renameSync,
  existsSync,
} from 'node:fs'
import path from 'node:path'
mkdirSync('.pages-build', { recursive: true })
const cwd = mkdtempSync(path.resolve('.pages-build/run-'))
for (const name of [
  'app',
  'public',
  'utils',
  'next.config.js',
  'tailwind.config.js',
  'postcss.config.js',
  'package.json',
  'jsconfig.json',
]) {
  cpSync(name, path.join(cwd, name), {
    recursive: true,
    filter: (src) =>
      src !== path.join('app', 'api') &&
      src !== path.join('public', 'profile.png'),
  })
}
const build = spawnSync(
  process.execPath,
  [path.resolve('node_modules/next/dist/bin/next'), 'build'],
  { cwd, stdio: 'inherit', env: { ...process.env, PAGES_BUILD: '1' } },
)
if (build.status !== 0) process.exit(build.status ?? 1)
writeFileSync(path.join(cwd, 'out/.nojekyll'), '')
if (existsSync('.pages-build/out'))
  renameSync('.pages-build/out', path.join(cwd, 'previous'))
renameSync(path.join(cwd, 'out'), '.pages-build/out')
