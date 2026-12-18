/**
 * Admin uploads are written after the build, and in GitHub mode they live on the repository's
 * raw host. Both bypass the Next image optimizer, which would otherwise 404 on a file it did
 * not know about at build time. Every surface that renders a project image uses this.
 */
export function isRuntimeImage(src: string) {
  return src.startsWith('/uploads/') || src.startsWith('https://raw.githubusercontent.com/');
}
