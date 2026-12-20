import { defineConfig } from 'vite'
import { resolve } from 'path'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
    base:'/filimo-web2/',
    build: {
      rollupOptions: {
        input: {
          main: resolve(__dirname,'index.html'),
          madrese: resolve(__dirname, 'madrese.html')
        }
      }
    },
    plugins: [
    tailwindcss(),
  ],
})
