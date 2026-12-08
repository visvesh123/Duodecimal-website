import { Link } from "react-router-dom"

export function Logo() {
  return (
    <Link className="logo" to="/">
      <img src="/logo.png?v=2" alt="Duodecimal" />
    </Link>
  )
}
