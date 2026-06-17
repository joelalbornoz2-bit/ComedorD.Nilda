Surface container for grouping content — menu items, comanda tickets, settings panels.

```jsx
<Card elevation="sm" padding="md">…</Card>
<Card interactive onClick={open}>Mesa 7 · 4 platos</Card>
```

`elevation` none→lg, `padding` none→lg, `interactive` for tappable cards (adds hover lift). 16px radius, warm white, 1px sand border. Compose Badges/Tags/Buttons inside — don't restyle the surface.
