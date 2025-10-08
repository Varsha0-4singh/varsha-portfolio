import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import Homepage from './components/HomePage';
import AboutPage from './components/AboutPage';
import ServicePage from './components/ServicePage';
import PortfolioPage from './components/PortfolioPage';
import ContactPage from './components/ContactPage';


function App() {
  return (
    <div style={{ backgroundColor: '#0f0c0c', color: 'white' }}>
      <Navbar />
      <Homepage />
     <AboutPage />
     <ServicePage />
     <PortfolioPage />
     <ContactPage />
    </div>
  );
}

export default App;