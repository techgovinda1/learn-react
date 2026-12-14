# API requests and Laravel

[All cheatsheets](README.md) · [Day 5](../lessons/day-05-effects-and-api.md)

## Fetch JSON and handle request failures

| Task | Pattern |
| --- | --- |
| Read records | `GET /api/tasks` |
| Create | `POST /api/tasks` |
| Update selected fields | `PATCH /api/tasks/7` |
| Remove | `DELETE /api/tasks/7` |
| Request JSON errors | `Accept: application/json` |
| Send JSON | Set `Content-Type` to `application/json` and use `JSON.stringify(payload)` |

## Example

```jsx
import { useEffect, useState } from "react"

export default function TaskList() {
  const [tasks, setTasks] = useState([])
  const [status, setStatus] = useState("Loading…")

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const response = await fetch("/api/tasks", {
          headers: { Accept: "application/json" },
          signal: controller.signal
        })
        if (!response.ok) throw new Error("HTTP " + response.status)
        const body = await response.json()
        const rows = Array.isArray(body) ? body : body.data
        if (!Array.isArray(rows)) throw new Error("Expected a task list")
        if (controller.signal.aborted) return
        setTasks(rows)
        setStatus(rows.length ? "" : "No tasks yet")
      } catch (error) {
        if (!controller.signal.aborted) setStatus(error.message)
      }
    }
    load()
    return () => controller.abort()
  }, [])

  if (status) return <p role="status">{status}</p>
  return <ul>{tasks.map(t => <li key={t.id}>{t.title}</li>)}</ul>
}
```

## Quick checks

This assumes a same-origin endpoint or Vite proxy returning `[{"id":1,"title":"Review"}]` or a `data` wrapper. For offline practice put that array in `public/tasks.json` and fetch `/tasks.json`. Fetch resolves on HTTP errors, so check `response.ok`. Skip JSON parsing for a 204 response. For Laravel validation errors, read the 422 JSON body and display `errors.title?.[0]` beside the field. Trigger writes from submit or click handlers.
