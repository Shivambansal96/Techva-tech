import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import '@fortawesome/fontawesome-svg-core/styles.css';

// Layout and navigation
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import WorkshopTraining from './pages/WorkshopTraining';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about3" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/workshop-and-training" element={<WorkshopTraining />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      {/* Uncomment after creating Footer.jsx */}
      <Footer />
    </Router>
  );
}

export default App;
