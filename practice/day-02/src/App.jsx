import React from "react"
import { trips } from "./trips.js"

function Entry({ place, nights, featured, note }) {
  return (
    <article>
      <small>{nights} {nights === 1 ? "night" : "nights"}</small>
      <h2>{place} {featured && <span>Featured</span>}</h2>
      <p>{note}</p>
    </article>
  )
}

export default function App() {
  return (
    <main>
      <small>Nepal · Day 02</small>
      <h1>Travel journal</h1>
      {/* Exercise: display the number of trips here using trips.length. */}
      {trips.map(trip => <Entry key={trip.id} {...trip} />)}
    </main>
  )
}
