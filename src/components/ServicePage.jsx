import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const ServicePage = () => {
    const services = [
        {
            id: 1,
            title: "Full-Stack Web Development",
            desc: "I build modern, responsive full-stack applications using the MERN stack (MongoDB, Express, React, Node.js). From concept to deployment — clean code, intuitive UI, and reliable performance.",
            gradient: 'linear-gradient(90deg, #ff4081, #673ab7)'
        },
         {
            id: 2,
            title: "RESTful API Development",
            desc: "Secure and scalable backend APIs using Node.js and Express. Integrated with MongoDB for seamless data handling, authentication, and third-party service connectivity.",
            gradient: 'linear-gradient(90deg, #ff4081, #673ab7)'
        },
         {
            id: 3,
            title: "React.js Development",
            desc: "Dynamic and interactive frontend applications with React.js, hooks, and context API. I ensure smooth user experiences with optimized components and responsive layouts.",
            gradient: 'linear-gradient(90deg, #ff4081, #673ab7)',
            highlight: true
        },
        {
            id: 4,
            title: "Frontend UI Development",
            desc: "I bring designs to life with pixel-perfect, responsive frontend code using React.js and modern CSS. Whether you have a Figma file or a concept, I build clean, interactive interfaces that work seamlessly across all devices.",
            gradient: 'linear-gradient(90deg, #9c27b0, #ff9800)'
        },
        {
            id: 5,
            title: "Responsive Web Design",
            desc: "Mobile-first websites that look perfect on all devices. Built with modern CSS (Flexbox, Grid), Bootstrap, and semantic HTML for maximum accessibility and performance.",
            gradient: 'linear-gradient(90deg, #9c27b0, #ff9800)'
        },
       
        {
            id: 6,
            title: "Web Performance Optimization",
            desc: "I optimize websites for speed and SEO using code splitting, lazy loading, image compression, and Lighthouse best practices — because every millisecond counts.",
            gradient: 'linear-gradient(90deg, #9c27b0, #ff9800)',
            highlight: true
        },
    ];

    const [hoveredId, setHoveredId] = useState(null);

    return (
        <Container
            id="services"
            className=""
            style={{
                backgroundColor: '#0f0c0c',
                color: 'white',
                minHeight: 'calc(100vh - 100px)',
                padding: '2rem 1.5rem'
            }}
        >
            {/* ========== Heading ========== */}
            <h2
                style={{
                    fontSize: '2.8rem',
                    fontWeight: 'bold',
                    marginBottom: '2.5rem',
                    textAlign: 'center',
                    position: 'relative',
                    color: 'white',
                    textShadow: '0 2px 10px rgba(255, 64, 129, 0.3)',
                    animation: 'fadeInDown 1s ease-out',
                    letterSpacing: '1px'
                }}
            >
                My Services
                <span
                    style={{
                        position: 'absolute',
                        bottom: '-12px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '120px',
                        height: '6px',
                        background: 'linear-gradient(90deg, #ff4081, #673ab7)',
                        borderRadius: '3px',
                        boxShadow: '0 0 10px rgba(255, 64, 129, 0.5)'
                    }}
                ></span>
            </h2>

            {/* ========== Services Grid ========== */}
            <Row className="g-4 justify-content-center">
                {services.map((service, index) => (
                    <Col
                        md={4}
                        sm={6}
                        xs={12}
                        key={service.id}
                        style={{
                            animation: `fadeInUp 0.8s ease-out ${index * 0.1}s forwards`,
                            opacity: 0,
                            textAlign: 'center',
                            display: 'flex',
                            alignItems: 'stretch'
                        }}
                    >
                        <div
                            className="service-card"
                            style={{
                                backgroundColor: '#1a1616',
                                borderRadius: '12px',
                                padding: '1.8rem 1.5rem',
                                border: service.highlight ? '2px solid #ff4081' : '1px solid #444',
                                boxShadow: hoveredId === service.id
                                    ? '0 12px 30px rgba(255, 64, 129, 0.35)'
                                    : '0 6px 20px rgba(0, 0, 0, 0.25)',
                                transition: 'all 0.4s cubic-bezier(0.2, 0.8, 0.4, 1)',
                                cursor: 'pointer',
                                transform: hoveredId === service.id ? 'translateY(-8px)' : 'translateY(0)',
                                position: 'relative',
                                overflow: 'hidden',
                                height: '100%'
                            }}
                            onMouseEnter={() => setHoveredId(service.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            {/* Box Number */}
                            <div
                                style={{
                                    fontSize: '1.6rem',
                                    fontWeight: 'bold',
                                    marginBottom: '0.8rem',
                                    color: '#ddd',
                                    opacity: 0.8
                                }}
                            >
                                0{service.id}
                            </div>

                            {/* Title with Gradient Text */}
                            <h3
                                style={{
                                    fontSize: '1.35rem',
                                    fontWeight: '700',
                                    marginBottom: '0.8rem',
                                    background: service.gradient,
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    lineHeight: '1.3'
                                }}
                            >
                                {service.title}
                            </h3>

                            {/* Description */}
                            <p
                                style={{
                                    fontSize: '0.95rem',
                                    color: '#bbb',
                                    lineHeight: '1.6',
                                    marginBottom: '1rem',
                                    minHeight: '80px'
                                }}
                            >
                                {service.desc}
                            </p>

                            {/* Read More Link
                            <div
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    color: service.highlight ? '#fff' : '#ff4081',
                                    fontWeight: '600',
                                    fontSize: '0.95rem',
                                    transition: 'color 0.25s ease, transform 0.2s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.color = '#ff9800';
                                    e.target.style.transform = 'translateX(4px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.color = service.highlight ? '#fff' : '#ff4081';
                                    e.target.style.transform = 'translateX(0)';
                                }}
                            >
                                Read More →
                            </div> */}

                            {/* Highlight Glow Effect (for 03 & 06) */}
                            {service.highlight && (
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        background: 'radial-gradient(circle at top right, #ff4081, transparent 60%), radial-gradient(circle at bottom left, #9c27b0, transparent 60%)',
                                        opacity: 0.08,
                                        zIndex: -1,
                                        borderRadius: '12px'
                                    }}
                                ></div>
                            )}
                        </div>
                    </Col>
                ))}
            </Row>

            {/* Animations */}
            <style jsx>{`
                @keyframes fadeInDown {
                    from { opacity: 0; transform: translateY(-30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                @media (max-width: 768px) {
                    h2 {
                        font-size: 2.2rem !important;
                    }
                }

                @media (max-width: 576px) {
                    h2 {
                        font-size: 2rem !important;
                    }
                    .service-card {
                        padding: 1.5rem 1.2rem !important;
                    }
                }
            `}</style>
        </Container>
    );
};

export default ServicePage;