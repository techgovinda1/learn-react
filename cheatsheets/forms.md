# Forms and validation

[All cheatsheets](README.md) · [Day 4](../lessons/day-04-forms-and-communication.md)

## Read inputs, validate and submit

| Task | Pattern |
| --- | --- |
| Controlled text | `value={title} onChange={e => setTitle(e.target.value)}` |
| Controlled checkbox | `checked={done} onChange={e => setDone(e.target.checked)}` |
| Initial uncontrolled value | `defaultValue="Nepal"` |
| Single field | `data.get("title")` |
| Repeated checkbox names | `data.getAll("tags")` |
| Flat object | `Object.fromEntries(data)` keeps only the last value for each repeated name |

## Example

```jsx
import { useState } from "react"

export default function TaskForm() {
  const [message, setMessage] = useState("")
  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const title = String(data.get("title") ?? "").trim()
    if (!title) return setMessage("Enter a task title.")
    const tags = data.getAll("tags")
    console.log({ title, tags })
    setMessage("Preview ready for " + title)
    form.reset()
  }
  return <form onSubmit={submit}>
    <label>Title <input name="title" required /></label>
    <fieldset>
      <legend>Tags</legend>
      <label><input type="checkbox" name="tags" value="seo" />SEO</label>
      <label><input type="checkbox" name="tags" value="web" />Web</label>
    </fieldset>
    <button type="submit">Preview</button>
    <p role="status">{message}</p>
  </form>
}
```

## Quick checks

FormData skips unnamed and disabled controls and unchecked checkboxes. Controlled fields need a state reset. With React 19, `<form action={save}>` passes FormData directly to `save`. When posting to Laravel, keep the draft until success and show field errors from a 422 response.
