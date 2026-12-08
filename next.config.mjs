// Static export for GitHub Pages. The site lives at /endemik on github.io.
const base = process.env.BASE_PATH ?? '/endemik';

export default {
  output: 'export',
  basePath: base,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE: base },
};
