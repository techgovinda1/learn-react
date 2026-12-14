# JSX

[All cheatsheets](README.md) · [Day 1](../lessons/day-01-react-fundamentals.md)

## Render variables, conditions and lists

| Task | Pattern |
| --- | --- |
| HTML class | `className` |
| Label association | `<label htmlFor="title">` paired with `id="title"` |
| Dynamic attribute | `src={photo}` |
| Inline style | `style={{ marginTop: 12 }}` |
| Group siblings | `<>...</>` |
| Choose between views | `ready ? <List /> : <Loader />` |

## Example

```jsx
export default function Facts({ title = "React", facts = [] }) {
  return <>
    <h1 className="heading">{title}</h1>
    {facts.length > 0 ? (
      <ul>{facts.map(fact => (
        <li key={fact.id}>{fact.text}</li>
      ))}</ul>
    ) : <p>No facts yet.</p>}
  </>
}
```

## Quick checks

If a zero appears on screen, check for `facts.length && ...`. Compare the length with zero first. If a list is blank, a map callback with a block body needs an explicit `return`.
