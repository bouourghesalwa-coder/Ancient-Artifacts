import { NavLink } from "react-router-dom"
export default function Nav() {
    return (
        <nav className="main-nav">
            <div className="nav-logo">
                ARCHAEO
            </div>
            <div className="nav-links">
                <NavLink to="/" end> Discover </NavLink>
                <NavLink to="/favorites"> My Collection </NavLink>
            </div>
            <div className="nav-decoration">
                HISTORY • ART • CULTURE
            </div>
        </nav>
    );
}