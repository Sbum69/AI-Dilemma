import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' permite publicar em GitHub Pages sem depender do nome do repositório.
// O jogo é publicado em docs/jogo/ (a página de apresentação fica em docs/index.html).
export default defineConfig({
  plugins: [vue()],
  base: './',
  build: { outDir: 'docs/jogo', emptyOutDir: true }
})
