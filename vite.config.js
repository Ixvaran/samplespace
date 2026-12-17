import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig(({ mode }) => {
  const web = mode === 'web'
  return {
    plugins: web ? [react()] : [react(), viteSingleFile()],
    base: web ? '/' : './',
    build: web ? { outDir:'web-dist', rollupOptions:{output:{manualChunks:{math:['katex'],react:['react','react-dom/client']}}}} : {outDir:'dist'},
    resolve: { alias: web ? { './localPapers.js': './noPapers.js' } : {} },
  }
})
