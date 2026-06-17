Status pill for comanda order state and generic labels — colour carries meaning, text is uppercase and short.

```jsx
<Badge status="nuevo" dot />        {/* amber · "Nuevo" */}
<Badge status="preparando" />       {/* red · "En cocina" */}
<Badge status="listo" dot />        {/* green · "Listo" */}
<Badge tone="olive">Sin TACC</Badge>
```

Pass `status` for the order lifecycle (nuevo · preparando · listo · entregado · pagado) — it sets both colour and default label. Otherwise pass `tone` (brand/amber/red/olive/neutral/solid) with your own children. `dot` adds a leading indicator.
