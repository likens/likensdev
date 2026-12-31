// vite.config.js
import { resolve } from 'path'
import { defineConfig } from 'vite'
import { htmlPartials } from './partials.js'

export default defineConfig({
  plugins: [htmlPartials()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        resume: resolve(__dirname, 'resume.html'),
        portfolio: resolve(__dirname, 'portfolio.html'),
        notFound: resolve(__dirname, '404.html'),
      },
    },
  },
})
