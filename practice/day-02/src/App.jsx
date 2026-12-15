import React from "react"
import { trips } from "./trips.js"
import Entry from "./Entry"
import SummaryCard from "./SummaryCard"
import Header from "./Header.jsx"
import Footer from "./Footer.jsx"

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
    const averageCost = totalNights > 0 ? grandTotal/totalNights : 0
    const premiumDestinations = trips.filter(
      trip => trip.pricePerNight > 100
    )
  return (
    <>
    <Header
      title="Travel Journal"
      subtitle="Nepal.Day 2"
    />
    <main>
      <small>Nepal · Day 02</small>
      <h1>Travel journal</h1>
      <div className="summary-container">
        <SummaryCard
          title="Total Destinations"
          value={trips.length}
        />

        <SummaryCard
          title="Featured Destinations"
          value={featuredDestinations.length}
        />

        <SummaryCard
          title="Total Nights"
          value={totalNights}
        />

        <SummaryCard
          title="Grand Total"
          value={`$${grandTotal}`}
        />
        <SummaryCard
          title="Average Cost/night"
          value={`$${averageCost.toFixed(2)}`}
        />
        <SummaryCard
          title="Premium Destinations"
          value={premiumDestinations.length}
        />
      </div>
      {trips.map(trip => (
        <Entry key={trip.id} trip={trip} />
      ))}
    </main>
    <Footer author="Govinda Dahal" />
    </>
    )
  }