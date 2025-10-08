import React from 'react';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';
import varsha from '../assets/varsha.jpg';

const Homepage = () => {
  return (
    <Container id='home'
      className="py-5 text-center"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0f0c0c',
        minHeight: '100vh',
        padding: '2rem 1rem'
      }}
    >
      <Row className="w-100">
        <Col md={12}>
          <Image
            src={varsha}
            roundedCircle
            alt="Varsha Singh"
            style={{
              width: '200px',
              height: '200px',
              objectFit: 'cover',
              border: '4px solid white',
              boxShadow: '0 0 25px rgba(255, 64, 129, 0.6)',
              animation: 'fadeInUp 1s ease-out',
              margin: '0 auto'
            }}
          />

          <h1
            style={{
              fontSize: '2.6rem',
              margin: '1.5rem auto',
              lineHeight: '1.3',
              maxWidth: '90%',
              background: 'linear-gradient(90deg, #ff4081, #673ab7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              position: 'relative',
              animation: 'fadeInDown 1s ease-out',
              fontWeight: '700'
            }}
          >
            I'm VARSHA SINGH, Full-Stack Web Developer based in India.
          </h1>

          <p
            style={{
              fontSize: '1.1rem',
              color: '#ccc',
              maxWidth: '700px',
              margin: '1.2rem auto',
              animation: 'fadeIn 1s ease-out',
              lineHeight: '1.6',
              padding: '0 1rem'
            }}
          >
            I am a Full-Stack Developer from Indore, India, with hands-on experience in developing end-to-end web applications using React.js, Node.js, and MongoDB for diverse clients and projects.
          </p>

          <div style={{ marginTop: '2rem', animation: 'fadeInUp 1s ease-out', display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Button
              variant="primary"
              style={{
                background: 'linear-gradient(90deg, #9c27b0, #ff9800)',
                border: 'none',
                padding: '0.85rem 2rem',
                borderRadius: '30px',
                fontWeight: 'bold',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 6px 20px rgba(255, 152, 0, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              Connect with me
            </Button>

            <Button
              variant="outline-light"
              style={{
                padding: '0.85rem 2rem',
                borderRadius: '30px',
                fontWeight: 'bold',
                transition: 'all 0.3s ease',
                fontSize: '1rem'
              }}
              onClick={() => {
                window.open('/VarshaResume.pdf', '_blank');
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'white';
                e.target.style.color = '#0f0c0c';
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 6px 15px rgba(255, 255, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.color = 'white';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              My resume
            </Button>
          </div>
        </Col>
      </Row>

      {/* Animations */}
      <style jsx>{`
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

        @media (max-width: 768px) {
          h1 {
            font-size: 2rem !important;
          }
          p {
            font-size: 1rem !important;
            padding: 0 0.5rem;
          }
        }

        @media (max-width: 576px) {
          h1 {
            font-size: 1.8rem !important;
          }
          .btn {
            width: 100%;
            max-width: 280px;
          }
        }
      `}</style>
    </Container>
  );
};

export default Homepage;