import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.avif'; // Use your logo file
import './Navbar.css'; // You’ll create this for palette/styles

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about3' },
  { name: 'Courses', path: '/courses' },
  { name: 'Workshop & Training', path: '/workshop-and-training' },
  { name: 'Contact', path: '/contact' },
];

const SOCIALS = [
  { href: 'https://www.facebook.com/profile.php?id=61579590444402', icon: 'facebook' },
  { href: 'https://www.instagram.com/techva_tech/', icon: 'instagram' },
  { href: 'https://www.linkedin.com/in/techva-educational-foundation-78b74937a', icon: 'linkedin-in' },
  { href: 'https://x.com/Techvatech', icon: 'twitter' },
];

export default function Navbar() {
  const location = useLocation();
  return (
    <header className="navbar">
      <div className="navbar-wrapper">
        <Link to="/">
          <img src={logo} alt="TechvaTech Logo" className="navbar-logo" />
        </Link>
        <nav>
          <ul className="navbar-links">
            {NAV_LINKS.map(link => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`nav-link${location.pathname === link.path ? ' active' : ''}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="navbar-socials">
          {SOCIALS.map(social => (
            <a
              key={social.icon}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-social-icon"
              aria-label={social.icon}
            >
              <i className={`icon-${social.icon}`} />
              {/* Or insert inline SVG if you want exact icons */}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
