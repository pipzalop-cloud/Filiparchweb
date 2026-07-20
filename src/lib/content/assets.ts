import fs from "node:fs";
import path from "node:path";

function existsInPublic(...segments: string[]): boolean {
  const full = path.join(process.cwd(), "public", ...segments);
  return fs.existsSync(full);
}

/** Elemento manual (linha, nota, diagrama, símbolo) produzido pela Filipa em assets-manuais/. */
export function manualAssetExists(relativePath?: string): boolean {
  if (!relativePath) return false;
  return existsInPublic("assets-manuais", relativePath);
}

/** Fotografia/render real de projeto em public/projects/. */
export function projectImageExists(relativePath?: string): boolean {
  if (!relativePath) return false;
  return existsInPublic("projects", relativePath);
}

/** Documento (ex. CV em PDF) referenciado por path absoluto a partir de public/. */
export function documentExists(publicPath?: string | null): boolean {
  if (!publicPath) return false;
  return existsInPublic(publicPath.replace(/^\//, ""));
}
