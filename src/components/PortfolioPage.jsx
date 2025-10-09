import React, { useState } from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';
import varsha from '../assets/varsha1.jpeg';
import p1 from '../assets/p1.jpg';
import p2 from '../assets/p2.1.jpg';
import p3 from '../assets/p3.jpg';
import p4 from '../assets/p4.jpg';
import p5 from '../assets/p5.1.jpg';
import p6 from '../assets/p6.jpg';

const PortfolioPage = () => {
  const projects = [
    {
      id: 1,
      title: "QuickChat — Real-Time MERN Chat App",
      category: "Full-Stack Project",
      image: p6,
      gradient: 'linear-gradient(135deg, #9c27b0, #ff9800)',
      highlight: false,
      description: "Built with MongoDB, Express, React, Node.js & Socket.IO for instant messaging. Deployed live on GitHub — no reload needed, just chat! 💬"
    },
    {
      id: 2,
      title: "NewsApp — Modern News Aggregator",
      category: "Frontend Project",
      image: p5,
      gradient: 'linear-gradient(135deg, #ff4081, #673ab7)',
      highlight: false,
      description: "A sleek, responsive news dashboard that fetches real-time headlines across categories. Built with React for dynamic UI and Bootstrap for clean, mobile-friendly layouts."
    },
    {
      id: 5,
      title: "Tropicart —  Fruit E-Commerce App",
      category: "Frontend Project",
      image: p2,
      gradient: 'linear-gradient(135deg, #ff4081, #673ab7)',
      highlight: true,
      description: "A beautiful, user-friendly fruit store with category-based browsing, cart functionality, and checkout flow. Built entirely in React — smooth, responsive, and ready for real-world use."
    },
    {
      id: 4,
      title: "Shopping Mart ",
      category: "Frontend Project",
      image: p3,
      gradient: 'linear-gradient(135deg, #9c27b0, #ff9800)',
      highlight: false,
      description: "A complete shopping experience with product browsing, cart management, user authentication, and checkout flow — built with React for seamless performance and responsiveness."
    },
    {
      id: 6,
      title: "TodoList — Full-Stack Task Manager",
      category: "Full-Stack Project",
      image: p4,
      gradient: 'linear-gradient(135deg, #9c27b0, #ff9800)',
      highlight: false,
      description: "A simple yet powerful todo app with CRUD operations. Built with React frontend, Node.js + Express backend, and MongoDB for persistent storage. Deployed live for real-time task management."
    },
    {
      id: 3,
      title: "Mitcoin — Crypto Landing Page",
      category: "Freelance Project",
      image: p1, 
      gradient: 'linear-gradient(135deg, #ff4081, #673ab7)',
      highlight: true,
      description: "A responsive, interactive landing page built with HTML, CSS, and vanilla JavaScript. Features smooth animations, dynamic content, and mobile-first design — delivered for a crypto startup client."
    },
  ];

  const [hoveredId, setHoveredId] = useState(null);

  return (
    <Container
      id="portfolio"
      className=""
      style={{
        backgroundColor: '#0f0c0c',
        color: 'white',
        minHeight: 'calc(100vh - 100px)',
        padding: '2rem 1rem'
      }}
    >
      {/* ========== Heading ========== */}
      <h2
        style={{
          fontSize: '3rem',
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
        My Latest Work
        <span
          style={{
            position: 'absolute',
            bottom: '-12px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '150px',
            height: '6px',
            background: 'linear-gradient(90deg, #ff4081, #673ab7)',
            borderRadius: '3px',
            boxShadow: '0 0 10px rgba(255, 64, 129, 0.5)'
          }}
        ></span>
      </h2>

      {/* ========== Portfolio Grid (3 per row) ========== */}
      <Row className="g-4">
        {projects.map((project, index) => (
          <Col
            md={4}
            xs={12}
            key={project.id}
            style={{
              animation: `fadeInUp 0.8s ease-out ${index * 0.1}s forwards`,
              opacity: 0
            }}
          >
            <div
              className="portfolio-item"
              style={{
                backgroundColor: '#1a1616',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: hoveredId === project.id ? '0 15px 30px rgba(255, 64, 129, 0.25)' : '0 8px 20px rgba(0,0,0,0.3)',
                transition: 'all 0.4s cubic-bezier(0.2, 0.8, 0.4, 1)',
                cursor: 'pointer',
                transform: hoveredId === project.id ? 'translateY(-8px)' : 'translateY(0)',
                border: project.highlight ? '2px solid #ff4081' : '1px solid #444'
              }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image Container */}
              <div style={{ height: '250px', overflow: 'hidden' }}>
                <Image
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    transition: 'transform 0.5s ease',
                    transform: hoveredId === project.id ? 'scale(1.05)' : 'scale(1)'
                  }}
                />
              </div>

              {/* Content Section */}
              <div
                className="portfolio-content"
                style={{
                  padding: '1rem',
                  backgroundColor: project.highlight ? 'rgba(156, 39, 176, 0.08)' : 'transparent',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div
                  style={{
                    fontSize: '0.9rem',
                    color: '#ff9800',
                    fontWeight: 'bold',
                    marginBottom: '0.5rem'
                  }}
                >
                  {project.category}
                </div>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 'bold',
                    marginBottom: '0.5rem',
                    background: project.gradient,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    lineHeight: '1.3'
                  }}
                >
                  {project.title}
                </h3>
                <p
                  className="project-description"
                  style={{
                    fontSize: '0.9rem',
                    color: '#ccc',
                    lineHeight: '1.5',
                    margin: '0'
                  }}
                >
                  {project.description}
                </p>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      {/* Animations & Responsive Fixes */}
      <style jsx>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Mobile-first: allow full description */
        .project-description {
          display: -webkit-box;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .portfolio-content {
          min-height: 180px;
        }

        @media (max-width: 768px) {
          .portfolio-item {
            min-height: auto;
          }

          .portfolio-content {
            min-height: auto; /* Allow natural height */
            padding: 1.25rem;
          }

          .project-description {
            display: block;
            overflow: hidden;
          }

          /* Slightly increase image height on mobile for balance */
          .portfolio-item > div:first-child {
            height: 220px !important;
          }
        }
      `}</style>
    </Container>
  );
};

export default PortfolioPage;