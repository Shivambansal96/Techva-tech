
export default function About() {
  return (
    <main>
      {/* ABOUT HERO HEADER */}
      <section className="about-hero" style={{
        background: 'linear-gradient(135deg, #1a1778 0%, #673de6 100%)',
        color: '#fff',
        padding: '4.5rem 0 2.5rem 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 className="about-title">
            Exceptional Services for Customer Satisfaction
          </h1>
          <p style={{ maxWidth: 700, margin: '1rem auto 0 auto' }}>
            Discover exceptional services tailored to your needs. Our dedicated team is committed to excellence and innovation, ensuring that every learner enjoys a remarkable experience and complete satisfaction.
          </p>
        </div>
      </section>

      {/* ABOUT STORY/SECTION */}
      <section className="about-story" style={{ background: '#fff', padding: '4rem 0' }}>
        <div className="container" style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2>Who We Are</h2>
          <p>
            Techva is a leading educational institute in Bangalore, focused on bridging the gap between academic skills and industry requirements. Since our establishment, we've partnered with over 15+ colleges and trained 2000+ students, professionals, and corporate teams in 40+ trending skill-based courses.
          </p>
          <p>
            We believe in making technology accessible and practical for all. Our vision is to empower students and professionals with modern tech stacks, analytical tools, workplace readiness, and expert-level mentoring.
          </p>
        </div>
      </section>

      {/* HIGHLIGHT VALUES/FEATURES */}
      <section className="about-values" style={{ background: '#ede7fb', padding: '3rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center' }}>Our Core Values</h2>
          <div className="about-values-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '2rem',
            marginTop: '2rem'
          }}>
            <ValueCard icon="💡" label="Innovation" desc="Curriculum designed for real-world tools. Workshops on AI, analytics, automation, coding and cloud." />
            <ValueCard icon="🏫" label="College & Corporate" desc="Certified courses, TCS NQT, bootcamps, and on-campus events." />
            <ValueCard icon="😊" label="Mentorship" desc="Hands-on mentoring: upskilling for freshers, students and working teams." />
            <ValueCard icon="🤝" label="Partnerships" desc="Enabling partnerships with industry, startups, MNCs, and colleges across Bangalore." />
          </div>
        </div>
      </section>

      {/* AWARDS / ACCOMPLISHMENTS */}
      <section className="about-facts" style={{ background: '#fff', padding: '3.5rem 0' }}>
        <div className="container" style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '3.5rem'
        }}>
          <FactCard value="2000+" desc="Trained Students & Professionals" />
          <FactCard value="40+" desc="Industry-Relevant Courses" />
          <FactCard value="15+" desc="College Partners" />
        </div>
      </section>

      {/* MISSION */}
      <section className="about-mission" style={{
        background: 'linear-gradient(120deg,#ebe4ff 0,#ede7fb 100%)',
        padding: '3rem 0'
      }}>
        <div className="container" style={{ maxWidth: 850, margin: '0 auto', textAlign: 'center' }}>
          <h2>Our Mission</h2>
          <p>
            To empower students, colleges, and professionals with real-world, job-ready technology skills through hands-on project-based upskilling, certification programs, and industry partnerships.
          </p>
        </div>
      </section>
    </main>
  );
}

// Value feature card
function ValueCard({ icon, label, desc }) {
  return (
    <div className="about-value-card" style={{
      background: '#fff',
      borderRadius: '10px',
      padding: '2rem',
      textAlign: 'center',
      minHeight: 160
    }}>
      <div style={{ fontSize: 38, marginBottom: 10 }}>{icon}</div>
      <h4 style={{ color: '#1a1778', fontWeight: 600 }}>{label}</h4>
      <p style={{ color: '#727586', fontSize: 15, marginTop: 5 }}>{desc}</p>
    </div>
  );
}

// Fact highlight card
function FactCard({ value, desc }) {
  return (
    <div className="about-fact-card" style={{
      background: '#ede7fb',
      borderRadius: '10px',
      padding: '2.2rem',
      textAlign: 'center',
      minWidth: 220
    }}>
      <div style={{ color: '#5025d1', fontWeight: 800, fontSize: 38 }}>{value}</div>
      <div style={{ color: '#36344d', fontWeight: 500 }}>{desc}</div>
    </div>
  );
}
