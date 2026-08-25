import { Link } from "react-router-dom";
import CartWidget from "./CartWidget/CartWidget";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg" style={{ backgroundColor: "rgb(75, 162, 206)" }}>
      <div className="container">
        <Link className="navbar-brand text-white" to="/">iPhone Shop</Link>
        <div className="navbar-nav d-flex flex-row gap-4">
          <Link className="nav-link text-white" to="/categoria/ofertas">ofertas</Link>
          <Link className="nav-link text-white" to="/categoria/usados">Usados</Link>
          <Link className="nav-link text-white" to="/categoria/sellados">sellados</Link>
          <CartWidget />
        </div>
      </div>
    </nav>
  )
}
export default Navbar