import { useState } from 'react';
import logo from '../assets/logo.avif'; // Use your logo file
import './Footer.css'; // Optional, for extra styles

const SOCIALS = [
  { href: 'https://www.facebook.com/profile.php?id=61579590444402', icon: 'facebook' },
  { href: 'https://www.instagram.com/techva_tech/', icon: 'instagram' },
  { href: 'https://www.linkedin.com/in/techva-educational-foundation-78b74937a', icon: 'linkedin-in' },
  { href: 'https://x.com/Techvatech', icon: 'twitter' },
];

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  function handleNewsletterSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setEmail('');
    // Integrate email with backend/newsletter provider if needed
  }

  return (
    <footer className="footer" style={{ background: '#1a1778', color: '#fff', padding: '3rem 0 1.5rem 0' }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '2.5rem',
        marginBottom: '1.5rem'
      }}>
        {/* Brand & desc */}
        <div>
          <img src={logo} alt="TechvaTech Logo" style={{ width: 52, marginBottom: 10, borderRadius: 12 }} />
          <h3 style={{ color: '#fff', marginBottom: 7, fontWeight: 700 }}>TechvaTech</h3>
          <p style={{ color: '#e3ebf9', fontSize: 14 }}>
            Empowering students & professionals with hands-on, career-focused training in Bangalore.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: '#fff', marginBottom: 10 }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0, color: '#ede7fb' }}>
            <li><a href="/" style={linkStyle}>Home</a></li>
            <li><a href="/about3" style={linkStyle}>About</a></li>
            <li><a href="/courses" style={linkStyle}>Courses</a></li>
            <li><a href="/workshop-and-training" style={linkStyle}>Workshop & Training</a></li>
            <li><a href="/contact" style={linkStyle}>Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 style={{ color: '#fff', marginBottom: 10 }}>Contact</h4>
          <div style={{ color: '#ede7fb', fontSize: 14 }}>
            48, BB Rd, opp. Mini Vidhana Soudha<br />
            Devanahalli, Bangalore<br />
            Karnataka 562110<br />
            <b>Phone:</b> <a href="tel:+919916620099" style={linkStyle}>+91 99166 20099</a><br />
            <b>Email:</b> <a href="mailto:contact@techvatech.com" style={linkStyle}>contact@techvatech.com</a>
          </div>
        </div>

        {/* Newsletter form */}
        <div>
          <h4 style={{ color: '#fff', marginBottom: 10 }}>Subscribe for Updates</h4>
          <form style={{ display: 'flex', flexDirection: 'column', gap: 10 }} onSubmit={handleNewsletterSubmit}>
            <input
              type="email"
              required
              placeholder="Your email address"
              style={inputStyle}
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button type="submit" style={buttonStyle}>
              Subscribe
            </button>
            {submitted &&
              <div style={{ color: '#00b090', fontWeight: 500, marginTop: 7 }}>
                Thank you!
              </div>
            }
          </form>
          {/* Social icons */}
          <div style={{ display: 'flex', gap: 18, marginTop: 18 }}>
            {SOCIALS.map(social => (
              <a key={social.icon} href={social.href} target="_blank" rel="noopener noreferrer"
                style={{ color: '#ede7fb', fontSize: 22 }}
                aria-label={social.icon}>
                <i className={`icon-${social.icon}`} />
                {/* Use icon font or replace with SVG as in your HTML */}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', color: '#b39ef3', fontSize: 14, marginTop: 5 }}>
        &copy; {new Date().getFullYear()} TechvaTech. All rights reserved.
      </div>
    </footer>
  );
}

const linkStyle = {
  color: '#ede7fb',
  textDecoration: 'none',
  display: 'block',
  padding: '2px 0'
};

const inputStyle = {
  padding: '0.6rem 1rem',
  borderRadius: 8,
  border: '1px solid #b39ef3',
  fontSize: 15,
  background: '#fff',
  color: '#36344d'
};

const buttonStyle = {
  background: 'linear-gradient(95deg,#5025d1, #8c85ff 70%)',
  color: '#fff',
  fontWeight: 700,
  border: 'none',
  borderRadius: 10,
  fontSize: 16,
  padding: '0.55rem 1.5rem',
  marginTop: 3,
  cursor: 'pointer'
};
