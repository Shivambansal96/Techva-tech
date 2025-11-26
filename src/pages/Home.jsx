import whyImg1 from '../assets/Home/expertTrainers/1.webp'; // Replace with real image
import { default as whyImg2, default as whyImg3 } from '../assets/Home/expertTrainers/2.avif';
import heroImg from '../assets/workshopAndTraining/1.avif'; // Replace with actual hero banner image

export default function Home() {
  return (
    <main>
      {/* HERO BANNER */}
      <section className="home-hero">
        <img src={heroImg} alt="Hero background" className="home-hero-bg" />
        <div className="home-hero-overlay">
          <div className="container">
            <h1 className="home-title">TECHVA</h1>
            <h2 className="home-subtitle">Where Learning Meets Technology</h2>
            <div className="home-features-grid">
              <FeatureCard
                heading="Corporate Training"
                desc="Empowering workforce through technical training."
              />
              <FeatureCard
                heading="Hands-on Technical Courses."
                desc="Practical, job-oriented learning."
              />
              <FeatureCard
                heading="Personalized learning pathways."
                desc="Shape your unique learning journey."
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="home-about">
        <div className="container home-about-row">
          <div className="home-about-text">
            <h2>About Techva</h2>
            <p>
              Techva Educational Institute is dedicated to empowering students, professionals, and organizations through innovative training solutions. By bridging the gap between academic learning and industry demands, we foster future-ready talent and drive organizational growth. Guided by our vision “Where Learning Meets Technologies”,
              we create impactful learning experiences that inspire excellence.
            </p>
          </div>
          <div className="home-about-img-wrap">
            <img src="IMAGE_PATH_ABOUT" alt="About Techva Group" className="home-about-img" />
            <div className="home-about-statbox">
              <div>
                <h3>2000+</h3>
                <p>Students Trained</p>
              </div>
              <div>
                <h3>15+</h3>
                <p>Trusted colleges</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE TECHVA */}
      <section className="home-why">
        <div className="container">
          <h2 className="home-why-title">
            Why Choose Techva?
          </h2>
          <p className="home-why-desc">
            Empowering skills for students and professionals through tailored training programs.
          </p>
          <div className="why-image-card-grid">
            <WhyCard
              src={whyImg1}
              heading="Expert Instructors"
              desc="Industry professionals with years of practical experience"
            />
            <WhyCard
              src={whyImg2}
              heading="Practical Approach"
              desc="Hands-on learning with real-world projects and case studies"
            />
            <WhyCard
              src={whyImg3}
              heading="Ongoing Support"
              desc="Continuous mentoring and career guidance beyond training"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ heading, desc }) {
  return (
    <div className="feature-card">
      <div className="feature-card-heading">{heading}</div>
      <div className="feature-card-desc">{desc}</div>
    </div>
  );
}

function WhyCard({ src, heading, desc }) {
  return (
    <div className="why-image-card">
      <img src={src} alt={heading} className="why-image-card-img" />
      <div className="why-image-card-text">
        <h4>{heading}</h4>
        <p>{desc}</p>
      </div>
    </div>
  );
}
