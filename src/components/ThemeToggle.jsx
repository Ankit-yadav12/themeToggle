import React from 'react'

const ThemeToggle = ({theme, onToggle}) => {
    return (
        <button
            onClick={onToggle}
            className = "fixed top-4 right-4 rounded-full px-3 py-2 text-sm font-medium bg-[var--(surface)] text-[--var(text)] shadow cursor-pointer hover:scale-105 transition "
        >
            {theme === "light" ? "🌙 dark" : "☀️ light"}
        </button>
    )
}

export default ThemeToggle
