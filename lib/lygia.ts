import fs from "node:fs"
import path from "node:path"

/* Inlines LYGIA's `#include` lines on the server, so shaders reach the browser as one plain
   GLSL string and the bundler needs no GLSL loader. `lygia/...` resolves to the npm package;
   other paths resolve against the including file. Each file is inlined once. */
const root = path.join(process.cwd(), "node_modules", "lygia")
const cache = new Map<string, string>()

function inline(source: string, dir: string, seen: Set<string>): string {
  return source.replace(/^[ \t]*#include\s+"([^"]+)"[^\n]*$/gm, (_, inc: string) => {
    const file = inc.startsWith("lygia/") ? path.join(root, inc.slice(6)) : path.resolve(dir, inc)
    if (seen.has(file)) return ""
    seen.add(file)
    return inline(fs.readFileSync(file, "utf8"), path.dirname(file), seen)
  })
}

export function resolveLygia(key: string, source: string): string {
  // Keyed by the source too, so an edited shader is never served from a stale entry
  const id = key + "\n" + source
  let out = cache.get(id)
  if (!out) {
    // Drop comment blocks (licence headers, docs) to keep the payload small
    out = inline(source, root, new Set()).replace(/^\/\*[\s\S]*?\*\//gm, "").replace(/\n\s*\n+/g, "\n")
    cache.set(id, out)
  }
  return out
}
