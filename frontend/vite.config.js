import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        disponibilidad: 'pages/disponibilidad.html',
        municipios: 'pages/municipios.html',
        cursos: 'pages/cursos.html',
        asignacion: 'pages/asignacion.html',
        login: 'pages/login.html',
        equivalencias: 'docs/equivalencias.html'
      }
    }
  }
});
