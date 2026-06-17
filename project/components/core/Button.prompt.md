Primary action button — warm brown by default; use it for the main action on any screen (Tomar pedido, Enviar a cocina, Cobrar).

```jsx
<Button variant="primary" size="lg" onClick={enviar}>Enviar a cocina</Button>
<Button variant="accent" iconLeft={<span>＋</span>}>Agregar plato</Button>
<Button variant="secondary">Cancelar</Button>
<Button variant="danger" size="sm">Eliminar</Button>
<Button variant="ghost">Ver más</Button>
```

Variants: `primary` (brown, default), `accent` (amber brasa — for "add / confirm" energy), `danger` (ají red), `secondary` (outline on white), `ghost` (text-only). Sizes `sm | md | lg`; `md` (44px) meets the comanda-app tap target. Use `fullWidth` for sticky bottom bars. Amber `accent` uses dark ink text — never white.
