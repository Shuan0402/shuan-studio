/**
 * Resolve a file in `public/` against Vite's base path (`/shuan-studio/` in production).
 * Absolute http(s) URLs are returned unchanged.
 */
export function assetUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
