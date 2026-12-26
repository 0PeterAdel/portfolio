const pages = process.env.PAGES_BUILD === '1'
module.exports = {
  poweredByHeader: false,
  ...(pages && {
    output: 'export',
    basePath: '/portfolio',
    trailingSlash: true,
  }),
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE: pages ? '/portfolio' : '' },
  experimental: { cpus: 2 },
}
