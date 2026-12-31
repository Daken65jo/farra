/**
 * Resolves public asset paths safely under Vite `base: '/farra/'` and GitHub Pages.
 * Leaves absolute HTTP(S) and data URIs untouched.
 */
export function resolvePublicAssetUrl(path: string): string {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path;
  }

  const base = import.meta.env?.BASE_URL ?? './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^(\.\/|\/)+/, '');
  return `${normalizedBase}${cleanPath}`;
}
