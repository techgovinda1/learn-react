# Day 5 · Effects, APIs and refs

[Setup and overview](overview.md) · [Topic summary](react-topic-summary.md)

**Practice project** — Meme Generator in `practice/day-05`  
**Time** — 2 hours 30 minutes

## Plan · 15 minutes

Create public/memes.json containing [{"id":1,"url":"/hill.jpg","alt":"A hill"},{"id":2,"url":"/lake.jpg","alt":"A lake"}]. Add matching photos to public. Open /memes.json on your Vite server and inspect the array before writing the component.

## Build the first version · 40 minutes

Follow the [setup instructions](overview.md) for day-05. Type the example into `src/App.jsx` in small sections. Predict what will appear before saving.

```jsx
import { useEffect, useRef, useState } from "react"

export default function App() {
  const [images, setImages] = useState([])
  const [caption, setCaption] = useState("")
  const [index, setIndex] = useState(0)
  const [status, setStatus] = useState("Loading")
  const [attempt, setAttempt] = useState(0)
  const preview = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const res = await fetch("/memes.json", { signal: controller.signal })
        if (!res.ok) throw new Error("HTTP " + res.status)
        const data = await res.json()
        if (!Array.isArray(data)) throw new Error("Expected an array")
        if (controller.signal.aborted) return
        setImages(data)
        setIndex(0)
        setStatus(data.length ? "Ready" : "No images")
      } catch (error) {
        if (!controller.signal.aborted) setStatus("Failed: " + error.message)
      }
    }
    load()
    return () => controller.abort()
  }, [attempt])

  if (status !== "Ready") return <main>
    <p role="status">{status}</p>
    {status !== "Loading" && <button onClick={() => {
      setStatus("Loading")
      setAttempt(n => n + 1)
    }}>Retry</button>}
  </main>

  const image = images[index]
  return <main>
    <label>Caption <input value={caption}
      onChange={e => setCaption(e.target.value)} /></label>
    <button onClick={() => {
      setIndex(Math.floor(Math.random() * images.length))
      preview.current?.scrollIntoView({ block: "nearest" })
    }}>Random image</button>
    <figure ref={preview}>
      <img width="300" src={image.url} alt={image.alt} />
      <figcaption>{caption}</figcaption>
    </figure>
  </main>
}
```

## Trace the code · 20 minutes

Fetching synchronizes the component with a resource outside React. The effect runs after mounting and when attempt changes. Cleanup aborts the previous request on retry or unmount. Development Strict Mode may run an extra setup and cleanup. Typing only updates the caption. The ref points to the existing figure and changing a ref does not trigger rendering.

## Practice · 50 minutes

1. Add separate top and bottom captions. Use relative positioning on figure and absolute positioning on both text overlays.
2. Prevent immediate repeats by choosing a random offset from 1 through images.length - 1 when there are at least two images. Handle a single image separately.
3. For Laravel practice, design GET /api/memes returning { data: [...] }. Change the URL and unpack the data property before validating the array. If the endpoint becomes a prop, include it in the dependencies and reset loading when the source changes.

## Verify · 15 minutes

Try invalid JSON and then an empty array. Restore valid data and retry. In Network, typing should cause no extra fetch. A missing photo is a separate image error even when the JSON succeeds.

## Recall · 10 minutes

Why keep random selection in the click handler?

<details>
<summary>Check your answer</summary>

Selection is caused by a user action. Randomizing during render would also change the image when the caption changes.

</details>

[Day 4](day-04-forms-and-communication.md) · [Day 6](day-06-tenzies.md)
