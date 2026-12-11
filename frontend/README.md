# Portal de gestión de ambientes e instructores — Tailwind CSS 4

Este proyecto es la versión migrada del portal de gestión de ambientes e instructores del SENA Regional Putumayo.

## Requisitos
- Node.js compatible con Vite 8.
- npm o pnpm.

## Instalar y ejecutar
Desde esta carpeta `frontend`:

```bash
npm install
npm run dev
```

Abre la dirección local que muestra Vite en la terminal.

## Compilar para producción

```bash
npm run build
npm run preview
```

## Páginas
- `index.html`: inicio y accesos rápidos.
- `pages/cursos.html`: consulta y filtros de cursos.
- `pages/disponibilidad.html`: grilla semanal de siete columnas.
- `pages/municipios.html`: mapa SVG interactivo del Putumayo.
- `pages/asignacion.html`: formulario de asignación.
- `pages/login.html`: formulario de acceso de demostración.
- `docs/equivalencias.html`: tabla de diez equivalencias Tailwind/CSS.

## Decisiones técnicas de la evidencia
- Tailwind CSS 4 se integra con `@tailwindcss/vite`.
- `src/style.css` inicia con `@import "tailwindcss";`.
- Los tokens del tema se declaran en `@theme`.
- Los estilos reutilizables se declaran con `@apply` dentro de `@layer components`.
- Las vistas utilizan utilidades Tailwind y variantes responsive, hover, focus-visible, disabled e invalid.
- El mapa SVG aplica utilidades `fill-*`, `stroke-*` y `hover:fill-*`.

## Evidencias que debe generar el estudiante
1. Ejecutar `npm run dev` y tomar una captura de la terminal sin errores.
2. Abrir el portal y tomar capturas con el navegador en 320 px, 768 px y 1366 px. La página de disponibilidad tiene desplazamiento horizontal intencional para conservar legibles sus siete columnas; las demás vistas deben ajustarse al ancho.
3. Abrir `docs/tailwind-play-card.html`, copiar su fragmento en [Tailwind Play](https://play.tailwindcss.com/), pulsar Share y pegar aquí el enlace público generado: **pendiente de generar desde Tailwind Play**.

> Nota: los formularios son demostrativos; no guardan datos ni autentican usuarios porque el repositorio no contiene un backend.
