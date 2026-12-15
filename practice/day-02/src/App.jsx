import React from "react"
import { trips } from "./trips.js"
import Entry from "./Entry"


export default function App() {
      const featuredDestinations = trips.filter(
      trip => trip.featured
    )
    const totalNights = trips.reduce(
      (total, trip) => total + trip.nights, 0
    )
    const grandTotal = trips.reduce(
      (total, trip) => total + trip.nights*trip.pricePerNight, 0
    )
  return (
    <main>
      <small>Nepal · Day 02</small>
      <h1>Travel journal</h1>
      <p>Total Destinations: {trips.length}</p>
      <p>Total Featured Destinations: {featuredDestinations.length}</p>
      <p>Total Nights: {totalNights}</p>
      <p>Grand Total: ${grandTotal}</p>
      {trips.map(trip => <Entry key={trip.id} {...trip} />)}
    </main>
  )
}
