import React from "react";

export default function Header({title, subtitle}) {
    return (
        <header className="site-header">
            <small>{subtitle}</small>
            <h1>{title}</h1>
            <p>Exploser the beautiful destinations of Nepal.</p>
        </header>
    )
}