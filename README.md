# mi-portafolio

Portafolio personal de Ayrton Santos — AI Engineer & Backend Developer. SPA en React con enrutamiento por hash, i18n (es/en) y despliegue en GitHub Pages.

## Stack

- React 19 + react-router-dom v6 (HashRouter)
- i18next / react-i18next (detección de idioma y persistencia en localStorage)
- Vite + @vitejs/plugin-react
- Vitest + @testing-library/react para tests

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo en `http://localhost:3000/port/` |
| `npm start` | Alias de `vite` |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción localmente |
| `npm test` | Ejecuta los tests una vez (Vitest) |
| `npm run test:watch` | Tests en modo watch |
| `npm run deploy` | Build y despliegue a GitHub Pages (`gh-pages -d dist`) |

## Notas

- La app se sirve bajo el subpath `/port/` (configurado en `vite.config.js` con `base: '/port/'`) para coincidir con GitHub Pages.
- El idioma inicial se detecta del navegador; se puede cambiar desde la barra de navegación y se recuerda en `localStorage`.
