
import { useState } from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <Container
      fluid
      className="py-3 px-4"
      style={{
        backgroundColor: '#0f0c0c',
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1030,
        boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
        transition: 'all 0.3s ease',
      }}
    >
      <Row className="align-items-center justify-content-between">
        <Col xs={6} md={3} className="d-flex align-items-center">
          <a
            href="#home"
            style={{
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '1.8rem',
              letterSpacing: '1px',
              color: 'white',
              cursor: 'pointer',
              transition: 'color 0.3s ease',
              display: 'flex',
              alignItems: 'center',
            }}
            onMouseEnter={(e) => (e.target.style.color = '#ff4081')}
            onMouseLeave={(e) => (e.target.style.color = 'white')}
          >
            <span style={{ 
              background: 'linear-gradient(45deg, #ff4081, #ff6ec7)', 
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginRight: '5px'
            }}>Varsha</span>
          </a>
        </Col>

        {/* Desktop Navigation */}
        <Col md={6} className="d-none d-md-block">
          <Nav className="justify-content-end">
            {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
              <Nav.Link
                key={item}
                href={`#${item.toLowerCase().replace(' ', '')}`}
                style={{
                  color: 'white',
                  marginRight: '1.5rem',
                  fontWeight: '500',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                }}
                className="nav-link-custom"
              >
                {item}
              </Nav.Link>
            ))}
          </Nav>
        </Col>

        {/* Mobile Menu Button */}
        <Col xs={6} className="d-md-none text-end">
          <button
            onClick={toggleMenu}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: '1.5rem',
              cursor: 'pointer',
              padding: '5px',
              outline: 'none',
              transition: 'transform 0.3s ease',
            }}
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </Col>
      </Row>

      {/* Mobile Navigation */}
      <div
        className={`d-md-none ${isMenuOpen ? 'show' : ''}`}
        style={{
          maxHeight: isMenuOpen ? '500px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.5s ease-in-out, opacity 0.3s ease',
          opacity: isMenuOpen ? 1 : 0,
        }}
      >
        <Nav className="flex-column mt-3">
          {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
            <Nav.Link
              key={item}
              href={`#${item.toLowerCase().replace(' ', '')}`}
              onClick={closeMenu}
              style={{
                color: 'white',
                fontWeight: '500',
                padding: '10px 0',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                transition: 'all 0.3s ease',
              }}
              className="mobile-nav-link"
            >
              {item}
            </Nav.Link>
          ))}
        </Nav>
      </div>

      {/* Custom styles */}
      <style jsx>{`
        .nav-link-custom::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #ff4081, #ff6ec7);
          transition: width 0.3s ease;
        }
        .nav-link-custom:hover::after {
          width: 100%;
        }
        .nav-link-custom:hover {
          color: #ff6ec7 !important;
        }
        .mobile-nav-link:hover {
          color: #ff6ec7 !important;
          padding-left: 10px !important;
        }
        @media (max-width: 767px) {
          .mobile-nav-link {
            animation: slideIn 0.3s ease forwards;
            opacity: 0;
          }
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        }
      `}</style>
    </Container>
  );
};

export default Navbar;