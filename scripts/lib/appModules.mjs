// Lets Node scripts import the reader's own modules (src/**), which are
// written for Vite: they import JSON without `with { type: 'json' }` and use
// extensionless relative paths. Import this file before importing src/.
import { register } from 'node:module'

const hooks = `
export async function resolve(specifier, context, next) {
  try {
    return await next(specifier, context)
  } catch (error) {
    if (/^\\.\\.?\\//.test(specifier) && !/\\.[a-z]+$/i.test(specifier)) return next(specifier + '.js', context)
    throw error
  }
}
export async function load(url, context, next) {
  if (url.startsWith('file:') && url.endsWith('.json') && !context.importAttributes?.type) {
    const { readFile } = await import('node:fs/promises')
    const source = await readFile(new URL(url), 'utf8')
    return { format: 'module', source: 'export default ' + source + ';', shortCircuit: true }
  }
  return next(url, context)
}
`

register(`data:text/javascript,${encodeURIComponent(hooks)}`)
