import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const outputRoot = path.resolve('dist')
const sharedScript = path.join(outputRoot, 'shared-menu.js')

async function visit(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  for (const entry of entries) {
    const filePath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      await visit(filePath)
      continue
    }
    if (entry.name !== 'index.html' || filePath === path.join(outputRoot, 'index.html')) continue

    let html = await readFile(filePath, 'utf8')
    if (html.includes('shared-menu.js')) continue
    let relativeScript = path.relative(path.dirname(filePath), sharedScript).split(path.sep).join('/')
    if (!relativeScript.startsWith('.')) relativeScript = `./${relativeScript}`
    html = html.replace('</body>', `  <script src="${relativeScript}?v=20261130-menu-v1"></script>\n</body>`)
    await writeFile(filePath, html)
  }
}

await visit(outputRoot)
