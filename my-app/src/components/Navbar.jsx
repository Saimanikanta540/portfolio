import { useState, useContext } from 'react'
import { FiCode, FiDownload, FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi'
import resume from '../assets/myresume.pdf'
import { ThemeContext } from '../context/theme'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { isDarkMode, toggleTheme } = useContext(ThemeContext)
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <div className="wrap bar">
        <a href="/#home" className="brand" onClick={() => setOpen(false)}>
          <FiCode />
          Sai Manikanta<span>.</span>
        </a>
        <nav id="navigation" className={open ? 'open' : ''}>
          {['Home', 'About', 'Projects', 'Skills', 'Education', 'Contact'].map(
            (x) => (
              <a
                key={x}
                href={'/#' + x.toLowerCase()}
                onClick={() => setOpen(false)}
              >
                {x}
              </a>
            ),
          )}
        </nav>
        <button
          className="icon"
          onClick={toggleTheme}
          aria-label={isDarkMode ? 'Use light mode' : 'Use dark mode'}
        >
          {isDarkMode ? <FiSun /> : <FiMoon />}
        </button>
        <a
          className="button small"
          href={resume}
          download="Pasumarthi-Sai-Manikanta.pdf"
        >
          <FiDownload />
          Resume
        </a>
        <button
          className="icon menu"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label="Navigation menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  )
}
