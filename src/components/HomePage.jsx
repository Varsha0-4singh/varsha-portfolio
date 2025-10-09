import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';
import varsha from '../assets/varsha.jpg';

const Homepage = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleConnect = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResume = () => {
    window.open('/VarshaResume.pdf', '_blank');
  };

  return (
    <>
      <Container 
        id='home'
        fluid
        className={`d-flex align-items-center justify-content-center ${isLoaded ? 'fade-in' : ''}`}
        style={{
          backgroundColor: '#0f0c0c',
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          marginTop: '70px', // Adjust if navbar height changes
          minHeight: 'calc(100vh - 100px)', 
          paddingBottom: '1rem'
        }}
      >
        <Row className="w-100 justify-content-center">
          <Col xs={11} sm={10} md={9} lg={8} xl={7} className="text-center">
            
            {/* Profile Image */}
            <div className="position-relative d-inline-block mt-4 md-4">
              <Image
                src={varsha}
                roundedCircle
                alt="Varsha Singh"
                className="profile-img"
                style={{
                  width: 'clamp(140px, 20vw, 200px)',
                  height: 'clamp(140px, 20vw, 200px)',
                  objectFit: 'cover',
                  border: '4px solid white',
                  boxShadow: '0 0 25px rgba(47, 46, 46, 0.6)',
                  animation: 'fadeInUp 1s ease-out',
                  transition: 'transform 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              />
              <div 
                className="position-absolute top-0 start-0 w-100 h-100 rounded-circle"
                style={{
                  background: 'radial-gradient(circle, rgba(255, 64, 129, 0.3) 0%, rgba(103, 58, 183, 0.1) 70%, transparent 100%)',
                  animation: 'pulse 2s infinite',
                  zIndex: -1
                }}
              />
            </div>

            {/* Main Title */}
            <h1 
              className="mb-4 mb-md-5 fw-bold"
              style={{
                fontSize: 'clamp(1.5rem, 5vw, 2.6rem)',
                lineHeight: '1.3',
                animation: 'fadeInDown 1s ease-out',
                color: 'white'
              }}
            >
              I'm <span style={{
                background: 'linear-gradient(90deg, #ff4081, #673ab7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>VARSHA SINGH</span>, 
              <br className="d-none d-sm-block" />
              <span className="d-block d-sm-inline"> Full-Stack Web Developer based in India.</span>
            </h1>

            {/* Description */}
            <p 
              className="mx-auto mb-4 mb-md-5"
              style={{
                fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
                color: '#ccc',
                maxWidth: '700px',
                lineHeight: '1.6',
                animation: 'fadeIn 1s ease-out 0.3s both',
                padding: '0 1rem'
              }}
            >
              I am a Full-Stack Developer from Indore, India, with hands-on experience in developing end-to-end web applications using React.js, Node.js, and MongoDB for diverse clients and projects.
            </p>

            {/* Buttons */}
            <div 
              className="d-flex flex-column flex-sm-row justify-content-center align-items-center gap-3 gap-md-4"
              style={{ animation: 'fadeInUp 1s ease-out 0.6s both' }}
            >
              <Button
                variant="primary"
                className="connect-btn px-4 px-md-5 py-2 py-md-3"
                onClick={handleConnect}
                onMouseEnter={() => setIsHovered('connect')}
                onMouseLeave={() => setIsHovered(null)}
                style={{
                  background: 'linear-gradient(90deg, #9c27b0, #ff9800)',
                  border: 'none',
                  borderRadius: '30px',
                  fontWeight: 'bold',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  transition: 'all 0.3s ease',
                  transform: isHovered === 'connect' ? 'translateY(-3px)' : 'translateY(0)',
                  boxShadow: isHovered === 'connect' ? '0 6px 20px rgba(255, 152, 0, 0.5)' : 'none',
                  minWidth: 'clamp(150px, 30vw, 200px)'
                }}
              >
                Connect with me
              </Button>

              <Button
                variant="outline-light"
                className="resume-btn px-4 px-md-5 py-2 py-md-3"
                onClick={handleResume}
                onMouseEnter={() => setIsHovered('resume')}
                onMouseLeave={() => setIsHovered(null)}
                style={{
                  borderRadius: '30px',
                  fontWeight: 'bold',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  transition: 'all 0.3s ease',
                  background: isHovered === 'resume' ? 'white' : 'transparent',
                  color: isHovered === 'resume' ? '#0f0c0c' : 'white',
                  transform: isHovered === 'resume' ? 'translateY(-3px)' : 'translateY(0)',
                  boxShadow: isHovered === 'resume' ? '0 6px 15px rgba(255, 255, 255, 0.2)' : 'none',
                  minWidth: 'clamp(150px, 30vw, 200px)'
                }}
              >
                My resume
              </Button>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Global Styles */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.05); opacity: 0.9; }
          100% { transform: scale(1); opacity: 0.7; }
        }
        
        .fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }
        
        /* Smooth scrolling for all browsers */
        html {
          scroll-behavior: smooth;
        }
        
        /* Button focus states for accessibility */
        .connect-btn:focus,
        .resume-btn:focus {
          outline: 2px solid #ff4081;
          outline-offset: 2px;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }
        
        ::-webkit-scrollbar-track {
          background: #0f0c0c;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(90deg, #ff4081, #673ab7);
          border-radius: 5px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(90deg, #ff6091, #7750b7);
        }
      `}</style>
    </>
  );
};

export default Homepage;