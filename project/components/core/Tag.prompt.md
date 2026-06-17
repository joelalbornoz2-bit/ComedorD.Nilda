Menu/category/filter chip — a category dot or removable filter token.

```jsx
<Tag tone="red" dotColor="var(--red-500)">Picante</Tag>
<Tag tone="olive">Sin TACC</Tag>
<Tag tone="amber" onRemove={() => clear('delDia')}>Del día</Tag>
```

Use `tone` for colour, `dotColor` for a category swatch, and `onRemove` to make it a dismissible filter chip. Taller (30px) and softer than `Badge` — Badge is for status, Tag is for taxonomy.
