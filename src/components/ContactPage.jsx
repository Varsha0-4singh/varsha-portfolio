import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const ContactPage = () => {
    return (
        <Container
            id="contact"
            className=""
            style={{
                backgroundColor: '#0f0c0c',
                color: 'white',
                minHeight: 'calc(100vh - 120px)',
                padding: '0rem 2rem',
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
            }}
        >
            {/* ========== Header ========== */}
            <h1
                style={{
                    fontSize: '3.2rem',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    marginBottom: '1rem',
                    position: 'relative',
                    color: 'white',
                    textShadow: '0 2px 10px rgba(255, 64, 129, 0.3)',
                    animation: 'fadeInDown 1s ease-out'
                }}
            >
                Get in touch
                <span
                    style={{
                        position: 'absolute',
                        bottom: '-10px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '150px',
                        height: '8px',
                        background: 'linear-gradient(90deg, #ff4081, #673ab7)',
                        borderRadius: '4px',
                        boxShadow: '0 0 10px rgba(255, 64, 129, 0.5)'
                    }}
                ></span>
            </h1>

            <p
                style={{
                    textAlign: 'center',
                    fontSize: '1.1rem',
                    color: '#ccc',
                    marginBottom: '3rem',
                    maxWidth: '600px',
                    margin: '0 auto'
                }}
            >
                I’m currently available for freelance projects or full-time opportunities. Feel free to reach out — let’s build something amazing together.
            </p>

            {/* ========== Contact Info Section ========== */}
            <Row className="justify-content-center">
                <Col md={6} style={{ textAlign: 'center' }}>
                    <div
                        style={{
                            backgroundColor: '#1a1717',
                            marginTop: '2rem',
                            padding: '2.5rem',
                            borderRadius: '16px',
                            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                            transition: 'transform 0.3s ease',
                            cursor: 'default'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <h2
                            style={{
                                fontSize: '2rem',
                                fontWeight: 'bold',
                                marginBottom: '1.5rem',
                                background: 'linear-gradient(90deg, #ff4081, #673ab7)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                animation: 'fadeInUp 0.8s ease-out'
                            }}
                        >
                            Let's talk
                        </h2>

                        <p style={{ color: '#ccc', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                            I'm currently available to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'flex-start', margin: '0 auto', maxWidth: '300px' }}>
                            <a
                                href="mailto:varsha123singh.singrauli@gmail.com"
                                style={{
                                    textDecoration: 'none',
                                    color: 'inherit',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.8rem',
                                    cursor: 'pointer'
                                }}
                            >
                                <span style={{
                                    fontSize: '1.2rem',
                                    background: 'linear-gradient(90deg, #ff4081, #673ab7)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    fontWeight: 'bold'
                                }}>✉️</span>
                                <span style={{ color: '#ff9800', fontSize: '16px' }}>
                                    varsha123singh.singrauli@gmail.com
                                </span>
                            </a>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {/* WhatsApp */}
                                <a
                                    href="https://wa.me/919755329037"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.8rem',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <span style={{
                                        fontSize: '1.4rem',
                                        background: 'linear-gradient(90deg, #25D366, #128C7E)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        fontWeight: 'bold'
                                    }}>
                                        💬
                                    </span>
                                    <span style={{ color: '#25D366', fontSize: '16px', fontWeight: '500' }}>
                                        WhatsApp
                                    </span>
                                </a>

                                {/* Call */}
                                <a
                                    href="tel:+919755329037"
                                    style={{
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.8rem',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <span style={{
                                        fontSize: '16px',
                                        background: 'linear-gradient(90deg, #ff4081, #673ab7)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        fontWeight: 'bold'
                                    }}>
                                        📞
                                    </span>
                                    <span style={{ color: '#ff9800', fontSize: '16px', fontWeight: '500' }}>
                                        Call: 9755329037
                                    </span>
                                </a>
                            </div>

                            {/* <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <span style={{
                                    fontSize: '1.4rem',
                                    background: 'linear-gradient(90deg, #ff4081, #673ab7)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    fontWeight: 'bold'
                                }}>📍</span>
                                <span style={{ color: '#ff9800', fontSize: '1.1rem' }}>Mari Mata Square, Indore, India</span>
                            </div> */}

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <span style={{
                                    fontSize: '16px',
                                    background: 'linear-gradient(90deg, #ff4081, #673ab7)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    fontWeight: 'bold'
                                }}>🔗</span>
                                <a
                                    href="https://www.linkedin.com/in/varsha1804"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        color: '#ff9800',
                                        textDecoration: 'none',
                                        fontWeight: '500'
                                    }}
                                >
                                    LinkedIn
                                </a>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <span style={{
                                    fontSize: '1.4rem',
                                    background: 'linear-gradient(90deg, #ff4081, #673ab7)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    fontWeight: 'bold'
                                }}>💻</span>
                                <a href="https://github.com/Varsha0-4singh" target="_blank" rel="noopener noreferrer" style={{ color: '#ff9800', textDecoration: 'none', fontWeight: '500' }}>
                                    GitHub
                                </a>
                            </div>
                        </div>
                    </div>
                </Col>
            </Row>

            {/* ========== Footer ========== */}
            <div
                style={{
                    marginTop: '4rem',
                    paddingTop: '2rem',
                    paddingBottom: '2rem',
                    borderTop: '1px solid #444',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    textAlign: 'center'
                }}
            >
                <div style={{ flex: '1 1 300px' }}>
                    <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '0', color: 'white' }}>
                        Varsha Singh
                    </h3>
                    <p style={{ color: '#ccc', fontSize: '0.9rem', margin: '0.5rem 0' }}>
                        Full-Stack Web Developer | React.js, Node.js, MongoDB | 10+ Projects Delivered
                    </p>
                    <p style={{ color: '#ccc', fontSize: '0.9rem', margin: '0.5rem 0' }}>
                        Currently working at Kian Technology Pvt. Ltd., Indore
                    </p>
                </div>

                <div style={{ flex: '1 1 300px' }}>
                    <p style={{ color: '#ccc', fontSize: '0.9rem', margin: '0' }}>
                        © 2025 Varsha Singh. All rights reserved.
                    </p>
                    <p>"Seeking opportunities to learn, grow, and make an impact through code."</p>
                </div>
            </div>

            {/* Animations */}
            <style jsx>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </Container>
    );
};

export default ContactPage;