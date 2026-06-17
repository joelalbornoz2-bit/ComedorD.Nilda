Labelled text field — search, table number, customer name, notes.

```jsx
<Input label="Nombre de mesa" placeholder="Ej. Mesa 7" />
<Input label="Buscar plato" leadingIcon={<span>🔍</span>} />
<Input label="Teléfono" error="Número inválido" />
```

Amber focus ring, 44px tall (tap target). Pass `error` to flag invalid; `hint` for help text; `leadingIcon` for search/affix.
