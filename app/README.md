# Doña Nilda — sitio + app de comandas

Vite + React. Dos superficies en un solo código:

- **Sitio de marketing** (`/`): página pública del comedor.
- **App de comandas** (`/comanda`): herramienta interna para mozos (login, mesas, pedido, comanda). Datos mock, sin backend.

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

El sitio se publica automáticamente en GitHub Pages (ver `.github/workflows/deploy-pages.yml`) en cada push a `main` que modifique `app/`.
