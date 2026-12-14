import React from "react"

const currentYear = new Date().getFullYear()

export default function Footer({ name }) {

    return (
        
        <footer>
            © { currentYear } {name}. All rights reserved.
        </footer>
    )
}

