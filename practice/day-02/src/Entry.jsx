import React from "react"

// export default function Entry({ place, nights, featured, note, country, image, alt, pricePerNight }) {
export default function Entry({ trip }) {
    const {
         place,
         nights,
         featured,
         note,
         country,
         image,
         alt,
         pricePerNight 
    } = trip

    const totalCost = nights * pricePerNight

  return (
    <article>
        {image ? (
            <img src={image} alt={alt} />) : (
                <p>image unavailable</p>
            )
        }
        <div>
            <small>{nights} {nights === 1 ? "night" : "nights"}</small>
            <small>Country: {country}</small>
            <small>Price per night: {pricePerNight}</small>

            {pricePerNight > 100 ? "Premium" : "Standard"}
            <span className={ pricePerNight > 100 ? "premium" : "standard" }>{ pricePerNight > 100 ? "Premium" : "Standard" }</span>
            <p>Total Cost: ${totalCost}</p>
            <h2>{place} {featured && <span>Featured</span>}</h2>
            <p>{note}</p>
        </div>
    </article>
  )
}