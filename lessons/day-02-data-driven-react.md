# Day 2 · Props, lists and keys

[Setup and overview](overview.md) · [Topic summary](react-topic-summary.md)

**Practice project** — Travel Journal in `practice/day-02`  
**Time** — 2 hours 30 minutes

## Plan · 15 minutes

Write down the fields that differ between two trips. Use one object per trip and one component for the shared layout. Think of map as a PHP array_map that returns UI elements.

## Build the first version · 40 minutes

Follow the [setup instructions](overview.md) for day-02. Type the example into `src/App.jsx` in small sections. Predict what will appear before saving.

```jsx
const trips = [
  { id: "np-1", place: "Manang", nights: 3, featured: true },
  { id: "np-2", place: "Lumbini", nights: 1, featured: false }
]

function Entry({ place, nights, featured }) {
  return <article>
    <h2>{place} {featured && <small>Featured</small>}</h2>
    <p>{nights} {nights === 1 ? "night" : "nights"}</p>
  </article>
}

export default function App() {
  return <main>
    <h1>Travel Journal</h1>
    {trips.map(trip => <Entry key={trip.id} {...trip} />)}
  </main>
}
```

## Trace the code · 20 minutes

The parent owns the data. Destructuring names each prop in Entry. Spread passes the object fields individually. React uses key to match siblings across renders. If Entry needs the identifier, read id from the spread fields. The equivalent explicit prop for a number is nights={3}.

## Practice · 50 minutes

1. Move trips to src/trips.js as a named export and import { trips } from "./trips.js". Add a third record without touching Entry.
2. Import a local photo in trips.js with import photo from "./assets/manang.jpg". Store photo and alt on the matching record and render an image only when photo exists.
3. Use filter before map to show featured trips. Show a friendly message for an empty result. Then try passing trip={trip} and adjust Entry to read the nested object.

## Verify · 15 minutes

Reverse a copy with [...trips].reverse(). Check singular and plural labels, unique keys and missing images. Try featured="false" and explain why the badge still appears.

## Recall · 10 minutes

Why avoid the array index when trips can be reordered?

<details>
<summary>Check your answer</summary>

An index identifies a position. A stable ID keeps each component associated with the same trip when its position changes. The string "false" is truthy.

</details>

[Day 1](day-01-react-fundamentals.md) · [Day 3](day-03-state-management.md)
