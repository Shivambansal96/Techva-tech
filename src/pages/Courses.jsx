
const COURSES = [
  {
    title: 'Power BI Mastery',
    desc: 'Business analytics, data modeling, reporting, visualization for actionable insights.',
    duration: '3 Weeks – 6 Weeks',
    price: 'Custom / On Request',
  },
  {
    title: 'Python Programming (Basic to Advanced)',
    desc: 'Programming, scripting, automation, OOP, web & app basics.',
    duration: '5 Weeks – 12 Weeks',
    price: 'Custom / On Request',
  },
  {
    title: 'Advanced Excel',
    desc: 'Professional Excel for financial modeling, dashboarding, analytics, & automation.',
    duration: '3 Weeks – 6 Weeks',
    price: 'Custom / On Request',
  },
  {
    title: 'SQL & Databases',
    desc: 'Hands-on SQL, database design, queries, joins, and logic for business applications.',
    duration: '5 Weeks – 10 Weeks',
    price: 'Custom / On Request',
  },
  {
    title: 'Machine Learning & Analytics',
    desc: 'Machine learning, statistics, model building, prediction, business intelligence.',
    duration: '8 Weeks – 16 Weeks',
    price: 'Custom / On Request',
  },
  {
    title: 'Prompt Engineering & AI Toolkits',
    desc: 'GenAI, prompt engineering, automation, chatbot deployment.',
    duration: '2 Weeks – 5 Weeks',
    price: 'Custom / On Request',
  },
  {
    title: 'Tally Prime with GST',
    desc: 'Accounting, ledgers, GST returns, business ERP modules.',
    duration: '3 Weeks – 8 Weeks',
    price: 'Custom / On Request',
  },
  {
    title: 'Custom Corporate Training',
    desc: 'Upskilling, analytics, cloud, automation, bootcamps – for any company/team.',
    duration: 'Flexible',
    price: 'Custom / On Request',
  },
];

export default function Courses() {
  return (
    <main>
      {/* COURSES HEADER */}
      <section className="courses-hero" style={{
        background: 'linear-gradient(135deg, #673de6 0%, #8c85ff 100%)',
        color: '#fff',
        padding: '3.5rem 0 2rem 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1>Skill-Based Training Programs for All Levels</h1>
          <p style={{ maxWidth: 600, margin: '1rem auto 0 auto' }}>
            Explore our extensive range of skill-based training programs designed for students, colleges, and professionals. From campus workshops to corporate upskilling, our courses offer hands-on learning, expert mentoring & real-world projects.
          </p>
        </div>
      </section>

      {/* COURSES LISTING */}
      <section className="courses-listing" style={{ background: '#fff', padding: '4rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Our Popular Courses</h2>
          <div className="courses-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2.5rem',
            marginTop: '2rem'
          }}>
            {COURSES.map(c => (
              <CourseCard
                key={c.title}
                title={c.title}
                desc={c.desc}
                duration={c.duration}
                price={c.price}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY CTA */}
      <section className="courses-cta" style={{
        background: '#ede7fb',
        padding: '3rem 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h2>Ready to Upskill?</h2>
          <p>
            Contact us for batch dates, in-campus options, or custom corporate training packages.
          </p>
          <a href="/contact" className="cta primary">Contact Techva</a>
        </div>
      </section>
    </main>
  );
}

function CourseCard({ title, desc, duration, price }) {
  return (
    <div className="course-list-card" style={{
      background: '#fff',
      borderRadius: '12px',
      boxShadow: '0 4px 16px rgba(103,61,230,0.09)',
      padding: '2rem 1.5rem',
      textAlign: 'left',
      border: '1.5px solid #ede7fb',
    }}>
      <h3 style={{ color: '#5025d1', marginBottom: 10 }}>{title}</h3>
      <p style={{ color: '#727586', fontSize: 15, marginBottom: 15 }}>{desc}</p>
      <div style={{ color: '#36344d', fontWeight: 500, marginBottom: 4 }}>
        <span>Duration: </span>{duration}
      </div>
      <div style={{ color: '#673de6', fontWeight: 600 }}>Fee: {price}</div>
    </div>
  );
}
