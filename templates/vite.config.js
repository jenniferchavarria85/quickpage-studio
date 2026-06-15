import { resolve } from 'path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        restaurant: resolve(__dirname, 'restaurant.html'),
        contractor: resolve(__dirname, 'contractor.html'),
        professional: resolve(__dirname, 'professional.html'),
      },
    },
  },
})
