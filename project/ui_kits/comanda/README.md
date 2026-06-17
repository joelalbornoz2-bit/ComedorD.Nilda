# UI Kit — App de Comandas (interno)

The primary product: a **mobile waiter app** for taking and sending digital orders (comandas) at Doña Nilda. Internal use, optimized for fast tapping at the table.

## Files
- `index.html` — interactive click-through (mount point + phone shell)
- `frame.jsx` — `PhoneShell` bezel (cream brand status strip) + `AppHeader`
- `data.js` — sample menu, tables, mozos, `money()` formatter (`window.ComandaData`)
- `app.jsx` — screens + state machine (`window.ComandaApp`)

## Flow (all fake/interactive)
1. **Login** — pick the mozo on shift (Nilda / Carla / José).
2. **Mesas** — floor overview grouped by salón (Patio / Salón / Mostrador). Free tables are dashed; occupied tables show a comanda status badge, item count, total and elapsed time. Filter tabs: Todas / En cocina / Listas.
3. **Tomar pedido** — search + category tabs (Regionales / Parrilla / Pizzas / Bebidas), dish rows with `QtyStepper`/Agregar, sticky "Ver comanda" bar with running total.
4. **Comanda** — line items with quantity steppers, kitchen note, total, **Enviar a cocina** → **Cobrar mesa**.

## Composition
Built entirely from the design-system primitives: `Button`, `Badge` (comanda statuses), `Tag`, `Card`, `Avatar`, `Input`, `QtyStepper`, `Tabs`. The phone shell and headers are kit-local. Tap targets ≥ 44px throughout.

> Note: this is a recreation of an internal tool concept — there is no production codebase. Data is fictional; prices are plausible Salta 2026 values in AR$.
