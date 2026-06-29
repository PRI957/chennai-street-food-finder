import "./Navbar.css";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar">

            <div className="logo">
                <h2>🍜 Chennai Street Food</h2>
            </div>

            <ul className={menuOpen ? "nav-links active" : "nav-links"}>

                <li>Home</li>
                <li>Explore</li>
                <li>Categories</li>
                <li>About</li>

            </ul>

            <button className="login-btn">
                Login / Sign Up
            </button>

            <div
                className="menu-icon"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? <FaTimes /> : <FaBars />}
            </div>

        </nav>
    );
}

export default Navbar;