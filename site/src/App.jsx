import './App.css';
import React, { useState, useEffect } from 'react';
import About from './components/about/About';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';
import Home from './components/home/Home';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from './components/layout/Layout';
import Partners from './components/partners/Partners';
import Statement from './components/statement/Statement';
import News from './components/news/News';
import NewsDetails from './components/news/NewsDetails';

function App() {
  // Declare state for the scroll button inside the App component
  const [showScrollButton, setShowScrollButton] = useState(false);

  // Set up the scroll event listener inside useEffect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollButton(true);
      } else {
        setShowScrollButton(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll); // Clean up the event listener
  }, []); // Empty dependency array means this effect runs only once, like componentDidMount

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="partner" element={<Partners />} />
            <Route path="news" element={<News />} />
            <Route path="/news/:newsId" element={<NewsDetails />} />
            <Route path="statement" element={<Statement />} />
          </Route>
        </Routes>
      </BrowserRouter>

      <Footer />

      {/* Show scroll-to-top button if user has scrolled down more than 300px */}
      {showScrollButton && (
        <button
          onClick={scrollToTop}
          className="scroll-to-top"
        >
          🡡
        </button>
      )}
    </>
  );
}

export default App;
