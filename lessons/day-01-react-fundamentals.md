# Day 1 · JSX, Vite and components

[Setup and overview](overview.md) · [Topic summary](react-topic-summary.md)

**Practice project** — ReactFacts in `practice/day-01`  
**Time** — 2 hours 30 minutes

## Plan · 15 minutes

Sketch a header and a facts panel. Mark each piece that could be reused. In a PHP template you might echo a variable into HTML. In JSX, braces insert a JavaScript expression into a description of the UI.

## Build the first version · 40 minutes

Follow the [setup instructions](overview.md) for day-01. Type the example into `src/App.jsx` in small sections. Predict what will appear before saving.

```jsx
function Header({ children }) {
  return <header><strong>ReactFacts</strong> · {children}</header>
}

function Facts() {
  const topic = "Components"
  return (
    <main>
      <h1>{topic}</h1>
      <ul className="facts">
        <li>Components are functions.</li>
        <li>JSX can contain expressions such as {2 + 3}.</li>
      </ul>
    </main>
  )
}

export default function App() {
  return <>
    <Header>Day 1</Header>
    <Facts />
  </>
}
```

## Trace the code · 20 minutes

Trace index.html → src/main.jsx → App → Facts. The entry file uses createRoot to attach React to a DOM node. JSX describes elements. For example, <h1>Hi</h1> corresponds to createElement("h1", null, "Hi"). Capitalization distinguishes your functions from HTML tags. The fragment groups siblings without adding a wrapper.

## Practice · 50 minutes

1. Move Header to src/Header.jsx, add export default before its function and import Header from "./Header.jsx" in App.jsx.
2. Add .facts li::marker { color: teal } to src/index.css. Put a logo in public/logo.svg and reference it with src="/logo.svg". Give it empty alt text if adjacent text repeats its meaning.
3. Build a digital business card with a photo, role and a working email link. Reuse Header and pass different children.

## Verify · 15 minutes

Inspect the DOM for a single main and no fragment element. Change topic and confirm the heading updates. If the screen is blank, compare the root ID with main.jsx and check the export.

## Recall · 10 minutes

Why does {2 + 3} work while an if statement inside braces fails?

<details>
<summary>Check your answer</summary>

Braces expect an expression. Compute a value before returning JSX or use a ternary.

</details>

[Overview](overview.md) · [Day 2](day-02-data-driven-react.md)
