export default {
  entries: [
    {
      builder: 'mkdist',
      input: './src/runtime/',
      outDir: './dist/runtime',
      format: 'esm',
      ext: 'mjs'
    }
  ],
  externals: [
    '@nuxt/kit',
    '@nuxt/schema',
    '@erlihs/pinia-plugin-storage',
    'pinia'
  ]
}