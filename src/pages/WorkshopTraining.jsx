
const WORKSHOPS = [
  {
    title: 'Campus Workshops',
    desc: 'Technology bootcamps, coding events, and career-readiness programs delivered at colleges, on campus.'
  },
  {
    title: 'Corporate Upskilling',
    desc: 'Custom upskilling for companies: analytics, automation, Excel/Power BI, cloud, and more. Flexible teams/batches.'
  },
  {
    title: 'Mentorship & Certification',
    desc: 'Face-to-face mentoring, resume review, interview readiness, and TCS NQT-focused sessions.'
  },
  {
    title: 'AI & Analytics Trainings',
    desc: 'Hands-on workshops in GenAI, prompt engineering, ChatGPT, ML, and cloud integration.'
  },
  {
    title: 'Custom Bootcamps',
    desc: 'Job-based intensive tracks: Python, Excel, SQL, Power BI. 2-week, 4-week, or custom duration.'
  },
  {
    title: 'Industry Collaboration',
    desc: 'Events with partner companies, experts, and startup founders. Hackathons, tech talks, project demo days.'
  },
];

const UPCOMING_EVENTS = [
  {
    date: 'Dec 14–15, 2025',
    title: 'Full Stack Web Bootcamp (Devanahalli)',
    desc: '2-day campus event. Industry mentors, hands-on web build, certification. All CS/IT branches welcome!',
    fee: 'Free (College Partners) / ₹600 for external attendees'
  },
  {
    date: 'Jan 5–6, 2026',
    title: 'Power BI + Analytics Workshop (Corporate Batches)',
    desc: 'Intensive analytics and reporting skill upgrade for organizations.',
    fee: 'Custom – Teams only'
  },
  {
    date: 'Jan 18–19, 2026',
    title: 'GenAI & Prompt Engineering Hackathon',
    desc: 'Rapid project build, prompt design, AI/ML hands-on. Open to all.',
    fee: '₹450 (Early bird) / ₹600 (Regular)'
  },
];

export default function WorkshopTraining() {
  return (
    <main>
      {/* HEADER / INTRO */}
      <section className="workshop-hero" style={{
        background: 'linear-gradient(135deg, #5025d1 0%, #8c85ff 100%)',
        color: '#fff',
        padding: '3.5rem 0 2rem 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1>Interactive Workshops for Practical Learning</h1>
          <p style={{ maxWidth: 700, margin: '1rem auto 0 auto' }}>
            Discover our interactive workshops and upskilling programs designed for practical learning. Gain hands-on training and expert mentoring in college and corporate settings. Explore upcoming sessions, topics, and registration details to enhance your skills and career readiness.
          </p>
        </div>
      </section>

      {/* WORKSHOPS GRID */}
      <section className="workshop-types" style={{ background: '#fff', padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Our Workshop & Training Programs</h2>
          <div className="workshop-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            marginTop: '2rem'
          }}>
            {WORKSHOPS.map(w => (
              <WorkshopCard key={w.title} title={w.title} desc={w.desc} />
            ))}
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="workshop-events" style={{
        background: '#ede7fb',
        padding: '3.5rem 0',
      }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Upcoming Events & Bootcamps</h2>
          <div className="events-list" style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '2rem',
            justifyContent: 'center'
          }}>
            {UPCOMING_EVENTS.map(e => (
              <EventCard key={e.title} {...e} />
            ))}
          </div>
        </div>
      </section>

      {/* REGISTER CTA */}
      <section className="workshop-cta" style={{
        background: 'linear-gradient(120deg,#ede7fb 0,#ebe4ff 100%)',
        textAlign: 'center',
        padding: '2.6rem 0'
      }}>
        <div className="container">
          <h2>Want Campus Training, Corporate Upskilling, or Hosting a Workshop?</h2>
          <p>
            Contact us for custom workshops, corporate batch pricing, college partnerships, or event registration details.
          </p>
          <a href="/contact" className="cta primary">Contact Techva</a>
        </div>
      </section>
    </main>
  );
}

function WorkshopCard({ title, desc }) {
  return (
    <div className="workshop-card" style={{
      background: '#fff',
      borderRadius: '12px',
      boxShadow: '0 4px 16px rgba(80, 37, 209,0.08)',
      border: '1.5px solid #ede7fb',
      padding: '2rem 1.5rem',
      textAlign: 'left',
      minHeight: 160,
    }}>
      <h3 style={{ color: '#5025d1', marginBottom: 12 }}>{title}</h3>
      <p style={{ color: '#727586', fontSize: 15 }}>{desc}</p>
    </div>
  );
}

function EventCard({ date, title, desc, fee }) {
  return (
    <div className="event-card" style={{
      background: '#fff',
      borderRadius: '10px',
      boxShadow: '0 2px 10px rgba(103,61,230,0.08)',
      border: '1px solid #ede7fb',
      padding: '1.5rem',
      minWidth: 260,
      maxWidth: 350,
    }}>
      <h4 style={{ color: '#5025d1', marginBottom: 7 }}>{title}</h4>
      <div style={{ color: '#36344d', fontWeight: 500 }}>{date}</div>
      <p style={{ color: '#727586', margin: '0.5rem 0' }}>{desc}</p>
      <div style={{ color: '#673de6', fontWeight: 600 }}>{fee}</div>
    </div>
  );
}
