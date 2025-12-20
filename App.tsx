import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

// Pages
import Home from './pages/Home';
import Projects from './pages/Projects';
import CaseStudy from './pages/CaseStudy';
import Expertise from './pages/Expertise';
import About from './pages/About';
import Contact from './pages/Contact';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  return null;
};

// Component to handle the "Home on Reload" requirement
// const InitialRedirect = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   useEffect(() => {
//     // We use a simple window level variable to detect a fresh JS load (reload)
//     // If it's undefined, it's a fresh load.
//     if (!(window as any).__NERDTECH_INITIALIZED__) {
//       (window as any).__NERDTECH_INITIALIZED__ = true;
//       if (location.pathname !== '/') {
//         navigate('/', { replace: true });
//       }
//     }
//   }, [navigate, location]);

//   return null;
// };

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname} {...({} as any)}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<CaseStudy />} />
        <Route path="/expertise" element={<Expertise />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-[#0D0D0D] text-[#F5F5F5] selection:bg-blue-500 selection:text-white">
        {/* <InitialRedirect /> */}
        <ScrollToTop />
        <CustomCursor />
        <Navbar />
        
        <main>
          <AnimatedRoutes />
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
