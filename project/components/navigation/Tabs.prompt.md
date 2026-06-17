Segmented control for switching menu categories or order views.

```jsx
<Tabs
  defaultValue="regionales"
  onChange={setCat}
  items={[
    { value: 'regionales', label: 'Regionales', count: 8 },
    { value: 'parrilla', label: 'Parrilla', count: 5 },
    { value: 'pizzas', label: 'Pizzas', count: 6 },
    { value: 'bebidas', label: 'Bebidas' },
  ]}
/>
```

Controlled (`value`) or uncontrolled (`defaultValue`). Optional per-tab `count` chip. Brown active pill on cream track.
