import React from "react"

export default function Profile({ name, profession, experience, email, location, isAvailable }) {

  return (
    <div>
      <p>My name is {name}</p>
      <p>My profession is {profession}</p>
      <p>I have {experience} years of experience.</p>
      <p>
        Next year: {experience + 1} years
      </p>
      <p>Email:<a href={`mailto:${email}`}>{email}</a></p>
      <p>Location: {location}</p>
      <p>{isAvailable ? "Available" : "Busy"}</p>
      <p>Multiple of two number 2 * 3 = {2 * 3}</p>
    </div>
  )
}