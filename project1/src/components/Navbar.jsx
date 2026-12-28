import "./Navbar.css"
import { Link ,NavLink} from "react-router-dom"
function Navbar({cartCount}) {
    return (
        <nav className="navbar">
            <div className="logo">
                <h2>Brew Cafe<span>.</span></h2>
            </div>
            

            <ul className="nav-links">
                <li>
                    <Link
                        to="/"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    >
                        Home
                    </Link>
                </li>
                <li><NavLink to="/menu">Menu</NavLink></li>
                <li><Link to="/#about">About Us</Link></li>
                <li><Link to="/#contact">Contact</Link></li>
            </ul>

            <Link to="/cart" className="cart-btn">
                Cart ({cartCount})
            </Link>
        </nav>
    )
}

export default Navbar
