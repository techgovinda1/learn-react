# Props and callbacks

[All cheatsheets](README.md) · [Day 2](../lessons/day-02-data-driven-react.md)

## Pass data down and report actions to a parent

| Task | Pattern |
| --- | --- |
| String | `title="Manang"` |
| Number or boolean | `nights={3} featured={false}` |
| Object | `trip={trip}` |
| Spread fields | `<Entry {...trip} />` expects individual fields |
| Callback | `onSelect={handleSelect}` |
| Default value | `function Badge({ label = "New" })` applies when omitted or undefined |

## Example

```jsx
function Entry({ trip, onSelect }) {
  return <button onClick={() => onSelect(trip.id)}>
    {trip.place} · {trip.nights} nights
  </button>
}

export default function Journal() {
  const trips = [{ id: 7, place: "Manang", nights: 3 }]
  function select(id) {
    console.log("Selected trip", id)
  }
  return trips.map(trip =>
    <Entry key={trip.id} trip={trip} onSelect={select} />
  )
}
```

## Quick checks

`key` belongs to React. Read `trip.id` inside the child. If the callback fires before a click, wrap the call in an arrow function. For `featured`, the string `"false"` is truthy.
