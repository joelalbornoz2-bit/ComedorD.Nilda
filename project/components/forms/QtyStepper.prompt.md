Quantity stepper for building a comanda — big −/＋ buttons, tabular number.

```jsx
const [n, setN] = React.useState(1);
<QtyStepper value={n} min={1} onChange={setN} size="lg" />
```

Clamps to `min`/`max`. Use `lg` on the menu/order screen where mozos tap fast; `sm` in dense line-item rows.
