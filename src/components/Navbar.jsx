import React from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';

const Navbar = () => {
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
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
      }}
    >
      <Row className="align-items-center">
        <Col xs={6} md={3}>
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
            }}
            onMouseEnter={(e) => (e.target.style.color = '#ff4081')}
            onMouseLeave={(e) => (e.target.style.color = 'white')}
          >
            Varsha </a>
        </Col>

        <Col xs={6} md={6} className="d-none d-md-block">
          <Nav className="justify-content-end">
            <Nav.Link href="#home" style={{ color: 'white', marginRight: '1.5rem', fontWeight: '500' }}>Home</Nav.Link>
            <Nav.Link href="#about" style={{ color: 'white', marginRight: '1.5rem', fontWeight: '500' }}>About Me</Nav.Link>
            <Nav.Link href="#services" style={{ color: 'white', marginRight: '1.5rem', fontWeight: '500' }}>Services</Nav.Link>
            <Nav.Link href="#portfolio" style={{ color: 'white', marginRight: '1.5rem', fontWeight: '500' }}>Portfolio</Nav.Link>
            <Nav.Link href="#contact" style={{ color: 'white', fontWeight: '500' }}>Contact</Nav.Link>
          </Nav>
        </Col>

        {/* Optional: Mobile menu (uncomment if needed) */}
        {/* <Col xs={12} md={3} className="d-md-none text-center mt-3">
          <Nav className="d-flex flex-column align-items-center">
            <Nav.Link href="#home" style={{ color: 'white', fontWeight: '500' }}>Home</Nav.Link>
            <Nav.Link href="#about" style={{ color: 'white', fontWeight: '500' }}>About Me</Nav.Link>
            <Nav.Link href="#services" style={{ color: 'white', fontWeight: '500' }}>Services</Nav.Link>
            <Nav.Link href="#portfolio" style={{ color: 'white', fontWeight: '500' }}>Portfolio</Nav.Link>
            <Nav.Link href="#contact" style={{ color: 'white', fontWeight: '500' }}>Contact</Nav.Link>
          </Nav>
        </Col> */}
      </Row>
    </Container>
  );
};

export default Navbar;