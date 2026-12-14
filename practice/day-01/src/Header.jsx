import React from "react"

export default function Header({ children }) {
  return (
    <header>
      <strong><img src="/logo.svg" alt="" />ReactFacts</strong>
      <span>{children}</span>
    </header>
  )
}