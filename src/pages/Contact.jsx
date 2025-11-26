import { useState } from 'react';

const CONTACT_INFO = {
  address: "48, BB Rd, opp. Mini Vidhana Soudha, Devanahalli, Bangalore, Karnataka 562110",
  phone: "+91 99166 20099",
  email: "contact@techvatech.com",
  whatsapp: "https://wa.me/919916620099"
};

const SOCIALS = [
  { href: 'https://www.facebook.com/profile.php?id=61579590444402', icon: 'facebook' },
  { href: 'https://www.instagram.com/techva_tech/', icon: 'instagram' },
  { href: 'https://www.linkedin.com/in/techva-educational-foundation-78b74937a', icon: 'linkedin-in' },
  { href: 'https://x.com/Techvatech', icon: 'twitter' }
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleInput = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };
  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <main>
      {/* CONTACT HEADER */}
      <section className="contact-hero" style={{
        background: 'linear-gradient(135deg,#5025d1 0%,#8c85ff 100%)',
        color: '#fff',
        padding: '3.5rem 0 2rem 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1>Contact Techva for Course Inquiries & Support</h1>
          <p style={{ maxWidth: 650, margin: '1rem auto 0 auto' }}>
            Visit our contact page to easily reach Techva for course inquiries, workshop details, or partnership opportunities. Find our office address, phone number, and email to connect directly with our team. We're here to guide students, colleges, and corporate partners.
          </p>
        </div>
      </section>

      {/* CONTACT INFO GRID */}      
      <section className="contact-info-section" style={{
        background: '#fff',
        padding: '4rem 0'
      }}>
        <div className="container" style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '3rem',
          justifyContent: 'center',
          alignItems: 'flex-start'
        }}>
          {/* Address */}
          <div className="contact-info-block" style={{ minWidth: 250 }}>
            <h3 style={{ color: '#5025d1' }}>Address</h3>
            <p>{CONTACT_INFO.address}</p>
          </div>
          {/* Phone */}
          <div className="contact-info-block" style={{ minWidth: 220 }}>
            <h3 style={{ color: '#5025d1' }}>Phone</h3>
            <p>{CONTACT_INFO.phone}<br />Mon-Sat, 9am–6pm</p>
            <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noopener noreferrer" style={{
              color: '#00b090', fontWeight: 600, textDecoration: 'none'
            }}>WhatsApp</a>
          </div>
          {/* Email */}
          <div className="contact-info-block" style={{ minWidth: 210 }}>
            <h3 style={{ color: '#5025d1' }}>Email</h3>
            <p>
              <a href={`mailto:${CONTACT_INFO.email}`} style={{
                color: '#5025d1', textDecoration: 'none'
              }}>{CONTACT_INFO.email}</a>
            </p>
          </div>
          {/* Socials */}
          <div className="contact-info-block" style={{ minWidth: 200 }}>
            <h3 style={{ color: '#5025d1' }}>Social Media</h3>
            <div style={{ display: 'flex', gap: '1rem', marginTop: 10 }}>
              {SOCIALS.map(social => (
                <a key={social.icon} href={social.href} target="_blank" rel="noopener noreferrer"
                  className="contact-social-link" aria-label={social.icon} style={{
                    color: '#5025d1', fontSize: '22px'
                  }}>
                  <i className={`icon-${social.icon}`} />
                  {/* Inline SVG or replace with your own icon component */}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-form-section" style={{
        background: '#ede7fb',
        padding: '4rem 0'
      }}>
        <div className="container" style={{
          maxWidth: 600,
          margin: '0 auto'
        }}>
          <h3 style={{ color: '#36344d', textAlign: 'center' }}>Send Us a Message</h3>
          <form onSubmit={handleSubmit} className="contact-form" style={{
            marginTop: 26,
            display: 'flex',
            flexDirection: 'column',
            gap: '1.6rem'
          }}>
            <input
              name="name"
              type="text"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={handleInput}
              style={inputStyle}
            />
            <input
              name="email"
              type="email"
              placeholder="Your Email"
              required
              value={form.email}
              onChange={handleInput}
              style={inputStyle}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              required
              value={form.message}
              onChange={handleInput}
              style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }}
            />
            <button type="submit" className="cta primary" style={buttonStyle}>
              Send Message
            </button>
            {submitted && (
              <div style={{ color: '#00b090', fontWeight: 600, marginTop: 10 }}>
                Thank you! Our team will get back to you soon.
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}

const inputStyle = {
  padding: '0.8rem 1.2rem',
  borderRadius: 8,
  border: '1px solid #dadce0',
  fontSize: 16,
  background: '#fff',
  color: '#36344d'
};
const buttonStyle = {
  background: 'linear-gradient(95deg,#5025d1, #8c85ff 70%)',
  color: '#fff',
  fontWeight: 700,
  border: 'none',
  borderRadius: 10,
  fontSize: 17,
  padding: '0.8rem 2.6rem',
  cursor: 'pointer'
};
