import { name } from '../profile'
export default function Footer() {
  return (
    <footer className="wrap">
      © {new Date().getFullYear()} {name}
      <a href="/#home">Back to top ↑</a>
    </footer>
  )
}
