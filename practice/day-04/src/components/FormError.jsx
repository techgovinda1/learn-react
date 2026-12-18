import React from "react";

export default function FormError({ message }) {
    if ( !message ) return null

    return (
        <p className="error" role="alert">
            {message}
        </p>
    )
}