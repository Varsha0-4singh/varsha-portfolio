import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';
import varsha from '../assets/varsha1.jpeg';

// ✨ Animated Skill Bar Component (Inline)
const AnimatedSkillBar = ({ label, percentage, delay = 0 }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(percentage);
    }, 300 + delay * 200);
    return () => clearTimeout(timer);
  }, [percentage, delay]);

  return (
    <div
      style={{
        marginBottom: '1.5rem',
        opacity: 0,
        animation: `fadeInUpSkill 0.8s ease-out ${delay * 0.2}s forwards`
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span style={{ fontWeight: 'bold', color: '#fff', fontSize: '1.1rem' }}>{label}</span>
        <span style={{ color: '#ff9800', fontWeight: 'bold' }}>{percentage}%</span>
      </div>
      <div
        style={{
          height: '10px',
          backgroundColor: '#2d2a2a',
          borderRadius: '10px',
          overflow: 'hidden',
          boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.3)'
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${width}%`,
            background: 'linear-gradient(90deg, #ff4081, #673ab7, #9c27b0, #ff9800)',
            backgroundSize: '300% 300%',
            borderRadius: '10px',
            transition: 'width 1.2s cubic-bezier(0.2, 0.8, 0.4, 1)',
            animation: 'gradientShift 2s ease infinite'
          }}
        />
      </div>
    </div>
  );
};

const AboutPage = () => {
  return (
    <Container
      id="about"
      className=""
      style={{
        backgroundColor: '#0f0c0c',
        color: 'white',
        padding: '1rem 2rem ', 
        minHeight: 'calc(100vh - 150px)', 
      }}
    >
      {/* ========== Centered Intro Section ========== */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}> {/* Reduced from 4rem to 3rem */}
        <h2
          style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
            position: 'relative',
            display: 'inline-block'
          }}
        >
          About me
          <span
            style={{
              position: 'absolute',
              bottom: '-10px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '120px',
              height: '8px',
              background: 'linear-gradient(90deg, #ff4081, #673ab7)',
              borderRadius: '4px',
              zIndex: -1
            }}
          ></span>
        </h2>

        <p
          style={{
            fontSize: '1.1rem',
            lineHeight: '1.6',
            color: '#ccc',
            marginBottom: '1.5rem',
            maxWidth: '900px',
            margin: '0 auto',
            animation: 'fadeIn 1s ease-out'
          }}
        >
          I'm a passionate Full-Stack Web Developer based in Indore, India, I specialize in building responsive, user-friendly web applications using the <strong>MERN stack</strong> (MongoDB, Express, React, Node.js).
        </p>

        <p
          style={{
            fontSize: '1.1rem',
            lineHeight: '1.6',
            color: '#ccc',
            maxWidth: '900px',
            margin: '0 auto',
            animation: 'fadeIn 1s ease-out 0.2s',
            opacity: 0,
            animationFillMode: 'forwards'
          }}
        >
          With a strong foundation in modern JavaScript and a keen eye for UI/UX design, I transform ideas into functional, scalable, and visually appealing digital experiences.
        </p>
      </div>

      {/* ========== Image + Skills Section (Two Columns) ========== */}
      <Row className="align-items-center g-4">
        {/* Left Side - Profile Image */}
        <Col md={5} className="text-center mb-4 mb-md-0">
          <Image
            src={varsha}
            rounded
            alt="Varsha Singh"
            style={{
              width: '280px',
              height: '400px',
              objectFit: 'cover',
              border: '5px solid #fff',
              boxShadow: '0 0 20px rgba(255, 64, 129, 0.5)',
              animation: 'fadeInLeft 1s ease-out'
            }}
          />
        </Col>

        {/* Right Side - Skills & Stats */}
        <Col md={7}>
          {/* ✨ Skill Bars ✨ */}
          <div style={{ marginBottom: '2.5rem' }}>
            <AnimatedSkillBar label="React.js" percentage={90} delay={0} />
            <AnimatedSkillBar label="Node.js & Express" percentage={85} delay={1} />
            <AnimatedSkillBar label="JavaScript / ES6+" percentage={90} delay={2} />
            <AnimatedSkillBar label="MongoDB" percentage={80} delay={3} />
            <AnimatedSkillBar label="HTML5 & CSS3" percentage={95} delay={4} />
            <AnimatedSkillBar label="Git/GitHub" percentage={80} delay={5} />
          </div>

          {/* Stats Section */}
          <Row className="text-center" style={{ animation: 'fadeInUp 1s ease-out' }}>
            <Col xs={4} md={4} className="mb-3 mb-md-0">
              <div style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#ff9800' }}>10+</div>
              <div style={{ fontSize: '0.9rem', color: '#ccc' }}>Projects Delivered</div>
            </Col>
            <Col xs={4} md={4} className="mb-3 mb-md-0" style={{ borderLeft: '1px solid #444', borderRight: '1px solid #444' }}>
              <div style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#ff4081' }}> 5 Months</div>
              <div style={{ fontSize: '0.9rem', color: '#ccc' }}>Experience</div>
            </Col>
            <Col xs={4} md={4}>
              <div style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#673ab7' }}>5+</div>
              <div style={{ fontSize: '0.9rem', color: '#ccc' }}>Happy Clients</div>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUpSkill {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @media (max-width: 768px) {
          h2 {
            font-size: 2.4rem !important;
          }
        }

        @media (max-width: 576px) {
          h2 {
            font-size: 2rem !important;
          }
          .stats-col {
            margin-bottom: 1rem;
          }
        }
      `}</style>
    </Container>
  );
};

export default AboutPage;