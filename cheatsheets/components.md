# Components

[All cheatsheets](README.md) · [Day 1](../lessons/day-01-react-fundamentals.md)

## Split a page into reusable pieces

| Task | Pattern |
| --- | --- |
| Define a component | `function Header() { return <header>Journal</header> }` |
| Render a component | `<Header />` |
| Default import | `import Header from "./Header.jsx"` |
| Named import | `import { Card } from "./Card.jsx"` |
| Pass nested markup | `<Card><p>Details</p></Card>` |

## Example

```jsx
export function Card({ title, children }) {
  return <article>
    <h2>{title}</h2>
    {children}
  </article>
}

export default function App() {
  return <main>
    <Card title="Manang"><p>Three nights</p></Card>
    <Card title="Lumbini"><a href="/trips/2">View trip</a></Card>
  </main>
}
```

## Quick checks

If an input loses focus on every keystroke, check whether its component is defined inside the parent. Move the definition to module scope so React sees the same component type on each render.
