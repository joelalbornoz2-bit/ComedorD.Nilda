# UI Kit — Sitio web (marketing)

Public marketing landing for the comedor. Single scrolling page inside a browser frame.

## Files
- `index.html` — mount point; wraps the site in `ChromeWindow`
- `browser-window.jsx` — browser chrome starter (`window.ChromeWindow`)
- `site.jsx` — the full page (IIFE-scoped, `window.DonaWeb`)

## Sections
1. **TopNav** — wordmark, nav, "Reservar mesa".
2. **Hero** — eyebrow + display headline "Sabores de nuestra tierra", copy, CTAs, hours/location tags, hero photo with a "¡Riquísimo!" badge.
3. **HoursStrip** — olive band: family message + days/hours/location.
4. **Carta** — category `Tabs` + 3-up `DishCard` grid (photo or scripted-name placeholder, price, tag).
5. **Nosotros** — patio photo + story.
6. **Visitá** — horario / dónde / reservas cards.
7. **Footer** — brown, badge, tagline.

## Composition
Uses `Button`, `Tag`, `Card`, `Badge`, `Tabs` from the bundle. Imagery is cropped from the brand's own promo material in `assets/`. Dishes without a photo fall back to a warm scripted-name tile (no invented images).

> Recreation/marketing concept — no production codebase. Phone for reservations is a placeholder.
