// Static export for GitHub Pages. The site is served from the root of endemik-mg.github.io.
// Set BASE_PATH (e.g. /endemik) only if it is ever served from a sub-path again.
const base = process.env.BASE_PATH ?? '';

export default {
  output: 'export',
  basePath: base,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE: base },
};
