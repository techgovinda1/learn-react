import React from "react"

export default function Facts() {
  // Exercise 1: change the topic and add your name as a variable.
  const topic = "React Developer"

  return (
    <div>
      <p className="label">React fundamentals</p>
      <h1>{topic}</h1>
      <ul className="facts">
        <li>React components are JavaScript functions that return UI.</li>
        <li>Component names start with a capital letter.</li>
        <li>JSX evaluates expressions. For example, 2 + 3 = <b>{2 + 3}</b>.</li>
        <li>React best suite for dynamic dom manipulation</li>
      </ul>
    </div>
  )
}