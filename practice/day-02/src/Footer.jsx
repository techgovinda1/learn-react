import React from "react";

export default function Footer( { author } ) {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="site-footer">
            <p>© {currentYear} {author}. All rights reserved.</p>
            <small>Built with React and Vite</small>
        </footer>
    )
}