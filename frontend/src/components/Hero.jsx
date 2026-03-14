import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

// Import your new sections
import About from './About';
import Contact from './Contact';

// Local Image Imports
import sportsImg from '../assets/Sports.jpg';
import interiorImg from '../assets/Interior.png';
import civilImg from '../assets/Civil.png';
import projectImg from '../assets/Project.png';

const FullPage = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const HeroGrid = styled.section`
  padding: 7rem 15%;
  display: flex;
  gap: 1.5rem;
  height: 400px;
  overflow: visible;

  @media (max-width: 1200px) {
    padding: 3rem 8%;
    gap: 1rem;
  }

  @media (max-width: 1024px) {
    padding: 2rem 5%;
    height: auto;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    overflow: visible;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    padding: 1.5rem 1rem;
    gap: 1.25rem;
  }
`;

/* --- STYLED COMPONENTS FOR THE CARDS --- */
const Card = styled.div`
  position: relative;
  border-radius: 60px;
  overflow: hidden;
  cursor: pointer;
  height: 120%;
  width: 290px;
  margin-left: -70px;
  z-index: ${props => props.index};
  transition: all 0.5s cubic-bezier(0, 0, 0, 0);

  &:first-child {
    margin-left: 50px;
  }

  box-shadow: ${props => props.isDark 
    ? '0 0 20px rgba(212, 175, 55, 0.3)' 
    : '0 10px 20px rgba(0,0,0,0.1)'};

  &:hover { 
    transform: scale(1.10);
    z-index: 100;
    box-shadow: ${props => props.isDark 
      ? '0 25px 50px rgba(212, 175, 55, 0.4)' 
      : '0 25px 50px rgba(0,0,0,0.2)'};
  }

  @media (max-width: 1200px) {
    width: 240px;
    margin-left: -55px;
  }

  @media (max-width: 1024px) {
    width: 100%;
    height: 320px;
    margin-left: 0;
    border-radius: 36px;

    &:hover {
      transform: scale(1.03);
    }
  }

  @media (max-width: 640px) {
    height: 280px;
    border-radius: 28px;
  }

  @media (max-width: 480px) {
    height: 240px;
    border-radius: 24px;
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1.0s ease;
  ${Card}:hover & { transform: scale(1.2); }
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.45) 20%, transparent 70%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 2rem;

  @media (max-width: 640px) {
    padding: 1.25rem;
  }
`;

/* --- STYLED COMPONENTS FOR THE CARDS --- */

const Title = styled.h3`
  color: white;
  font-family: 'Montserrat', sans-serif;
  font-size: 1.5rem; 
  font-weight: 600;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: -0.02em;
  line-height: 1.1;

  @media (max-width: 1024px) {
    font-size: 1.35rem;
  }

  @media (max-width: 640px) {
    font-size: 1.15rem;
  }
`;

const Subtitle = styled.p`
  color: #D4AF37;
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  letter-spacing: -0.02em; 
  font-size: 1.5rem;
  margin-top: 0.5rem;
  text-transform: uppercase;

  @media (max-width: 1024px) {
    font-size: 1.3rem;
  }

  @media (max-width: 640px) {
    font-size: 1.05rem;
    margin-top: 0.35rem;
  }
`;


const services = [
  { title: 'SPORTS', sub: 'INFRASTRUCTURE', img: sportsImg },
  { title: 'INTERIOR', sub: 'DESIGN', img: interiorImg },
  { title: 'CIVIL', sub: 'INFRASTRUCTURE', img: civilImg },
  { title: 'PROJECT', sub: 'MANAGEMENT', img: projectImg },
];

const Hero = ({ darkMode }) => {
  const navigate = useNavigate();

  const handleCardClick = (title) =>{
    if(title === 'CIVIL'){
      navigate('/civil');
    }
  };
  return (
    <FullPage>
      {/* Home Section */}
      <HeroGrid id="home">
        {services.map((s, i) => (
          <Card key={i} isDark={darkMode} index={i} onClick ={() => handleCardClick(s.title)}>
            <CardImage src={s.img} alt={s.title} />
            <Overlay>
              <Title>{s.title}</Title>
              <Subtitle>{s.sub}</Subtitle>
            </Overlay>
          </Card>
        ))}
      </HeroGrid>

      {/* Embedded Sections */}
      <About darkMode={darkMode} />
      <Contact darkMode={darkMode} />
      
      <footer id="support" style={{ 
        padding: '4rem', 
        textAlign: 'center', 
        background: darkMode ? '#020617' : '#0f172a', 
        color: 'white',
        transition: '0.3s'
      }}>
        <h2 style={{ color: '#D4AF37', marginBottom: '1rem' }}>CURATEX INFRA</h2>
        <p>© 2026 CurateX Infra. All Rights Reserved.</p>
      </footer>
    </FullPage>
  );
};

export default Hero;