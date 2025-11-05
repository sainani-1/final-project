import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Career Guidance</h2>
      <ul>
        <li><NavLink to="/" end className={({isActive})=> isActive ? "active-link": ""}>Careers</NavLink></li>
        <li><NavLink to="/tests" className={({isActive})=> isActive ? "active-link": ""}>Tests</NavLink></li>
        <li><NavLink to="/recommendations" className={({isActive})=> isActive ? "active-link": ""}>Recommendations</NavLink></li>
        <li><NavLink to="/admin" className={({isActive})=> isActive ? "active-link": ""}>Admin</NavLink></li>
      </ul>
    </nav>
  );
}