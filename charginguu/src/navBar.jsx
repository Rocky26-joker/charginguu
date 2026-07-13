import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <header className="navbar">
      <div className="brand">Charginguu</div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/#features">Features</Link>
        <Link to="/#login">Login</Link>
        <Link to="/Contact">Contact</Link>
      </nav>
      <Link className="button nav-cta" to="/register">Register Now</Link>
    </header>
  )
}

export default NavBar;
