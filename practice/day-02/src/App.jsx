import React from "react"
import { trips } from "./trips.js"

function Entry({ place, nights, featured, note, country }) {

  return (
    <article>
      <small>{nights} {nights === 1 ? "night" : "nights"}</small><br />
      <small>Country: {country}</small>
      <h2>{place} {featured && <span>Featured</span>}</h2>
      <p>{note}</p>
    </article>
  )
}

export default function App() {
      const featuredDestinations = trips.filter(
      trip => trip.featured
    )
    const totalNights = trips.reduce(
      (total, trip) => total + trip.nights, 0
    )
  return (
    <main>
      <small>Nepal · Day 02</small>
      <h1>Travel journal</h1>
      {/* Exercise: display the number of trips here using trips.length. */}
      <p>Total Destinations: {trips.length}</p>
      <p>Total Featured Destinations: {featuredDestinations.length}</p>
      <p>Total Nights: {totalNights}</p>
      {trips.map(trip => <Entry key={trip.id} {...trip} />)}
    </main>
  )
}
