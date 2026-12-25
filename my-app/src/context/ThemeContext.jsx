import { useState, useLayoutEffect } from 'react'
import { ThemeContext } from './theme'
export function ThemeProvider({ children }) {
  const [isDarkMode, set] = useState(
    () => localStorage.getItem('theme') === 'dark',
  )
  useLayoutEffect(() => {
    const value = isDarkMode ? 'dark' : 'light'
    document.documentElement.dataset.theme = value
    localStorage.setItem('theme', value)
  }, [isDarkMode])
  return (
    <ThemeContext.Provider
      value={{ isDarkMode, toggleTheme: () => set(!isDarkMode) }}
    >
      {children}
    </ThemeContext.Provider>
  )
}
