import React from 'react'
import { useTheme } from '../../config/theme'

export const ThemeToggle = ({ isDark: propIsDark, onToggle: propOnToggle, className = '' }) => {
    const [hookIsDark, hookToggle] = useTheme()
    const isDark = propIsDark !== undefined ? propIsDark : hookIsDark
    const onToggle = propOnToggle || hookToggle

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`st-theme-toggle ${isDark ? 'is-dark' : 'is-light'} ${className}`}
            onClick={onToggle}
        >
            <span className="st-theme-toggle__icon-wrap">
                {isDark ? (
                    <svg
                        className="st-theme-toggle__icon st-theme-toggle__icon--sun"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="12" cy="12" r="5" fill="currentColor" fillOpacity="0.25" />
                        <line x1="12" y1="1" x2="12" y2="3" />
                        <line x1="12" y1="21" x2="12" y2="23" />
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                        <line x1="1" y1="12" x2="3" y2="12" />
                        <line x1="21" y1="12" x2="23" y2="12" />
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                    </svg>
                ) : (
                    <svg
                        className="st-theme-toggle__icon st-theme-toggle__icon--moon"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        fillOpacity="0.2"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                )}
            </span>
        </button>
    )
}

export default ThemeToggle
