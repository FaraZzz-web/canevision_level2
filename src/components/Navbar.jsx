import { Link, useLocation } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();

  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo">
          <Leaf className="logo-icon" /> CaneVision AI
        </Link>
        <nav>
          <ul className="nav-links">
            <li>
              <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Overview</Link>
            </li>
            <li>
              <Link to="/weather" className={location.pathname === '/weather' ? 'active' : ''}>Weather Dashboard</Link>
            </li>
            <li>
              <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
