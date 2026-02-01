import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Story from './components/Story';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Experience from './components/Experience';
import Preloader from './components/Preloader';

import VideoModal from './components/VideoModal';

const Home = () => (
  <main>
    <Hero />
    <Projects />
    <Experience />
    <Story />

    <Process />
    <Contact />
    <Footer />
  </main>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [loading, setLoading] = useState(true);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <AnimatePresence mode="wait">
          {loading ? (
            <Preloader key="preloader" onComplete={() => setLoading(false)} />
          ) : (
            <>
              <Header onHelloClick={() => setIsVideoOpen(true)} />
              <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
              <Routes>
                <Route path="/" element={<Home />} />
              </Routes>
            </>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;
