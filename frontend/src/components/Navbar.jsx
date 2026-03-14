import React from 'react';
import styled from 'styled-components';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0rem 1%;

 /* The Shadow Line Effect */
  background: ${props => props.theme === 'dark' ? '#0f172a' : '#ffffff'};
  
  border-bottom: 1px solid ${props => props.theme === 'dark' ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0,0,0,0.1)'};
  
   /* Updated shadow for dark mode to ensure depth is visible */
  box-shadow: ${props => props.theme === 'dark' 
    ? '0 4px 20px rgba(0, 0, 0, 0.5)' 
    : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'};
  
  /* Ensures the navbar stays on top while scrolling */
  position: sticky;
  top: 0;
  z-index: 1000;
  transition: all 0.3s ease;
`;

const NavLinks = styled.ul`
  display: flex;
  gap: 3rem;
  margin: 0;
  padding: 0;
  list-style: none;
  align-items: center;
`;

/* Styled List Item - Renamed from Link to NavItem to avoid conflict */
const NavItem = styled.li`
  font-weight: 500;
  font-size: 1.0rem; /* Increased font size as requested */
  color: ${props => props.theme === 'dark' ? '#cbd5e1' : '#4b5563'};
  cursor: pointer;
  transition: color 0.2s;
  &:hover { color: #D4AF37; }
`;

/* Dropdown Container */
const DropdownWrapper = styled.div`
  position: relative;
  display: inline-block;
`;

const DropdownMenu = styled.ul`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(10px);
  background: ${props => props.theme === 'dark' ? '#1e293b' : '#ffffff'};
  min-width: 220px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
  border-radius: 12px;
  padding: 1rem 0;
  list-style: none;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  border: 1px solid ${props => props.theme === 'dark' ? '#334155' : '#f1f5f9'};

  ${DropdownWrapper}:hover & {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) translateY(0px);
  }
`;

const DropdownItem = styled.li`
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: 600;
  color: ${props => props.theme === 'dark' ? '#cbd5e1' : '#4b5563'};
  &:hover {
    background: ${props => props.theme === 'dark' ? '#334155' : '#f8fafc'};
    color: #D4AF37;
  }
`;

const Navbar = ({ darkMode, setDarkMode }) => {
  const currentTheme = darkMode ? 'dark' : 'light';
  const servicesList = [
    'Sports Infrastructure',
    'Interior Design',
    'Civil Infrastructure',
    'Project Management'
  ];

  return (
    <Nav theme={currentTheme}>
      <Link to="/">
        <img src={logo} alt="CurateX" style={{ height: '60px', cursor: 'pointer' }} />
      </Link>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <NavLinks>
          {/* Home Link */}
          <a href="#home" style={{ textDecoration: 'none' }}>
            <NavItem theme={currentTheme}>Home</NavItem>
          </a>

          {/* About Link */}
          <a href="#about" style={{ textDecoration: 'none' }}>
            <NavItem theme={currentTheme}>About</NavItem>
          </a>

          {/* Services Dropdown */}
          <DropdownWrapper>
            <NavItem theme={currentTheme}>Services ▾</NavItem>
            <DropdownMenu theme={currentTheme}>
              {servicesList.map((item) => (
                <DropdownItem key={item} theme={currentTheme}>
                  {item}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </DropdownWrapper>

           {/* Contact Link */}
          <a href="#contact" style={{ textDecoration: 'none' }}>
            <NavItem theme={currentTheme}>Contact</NavItem>
          </a>

           {/* Support Link */}
          <a href="#support" style={{ textDecoration: 'none' }}>
            <NavItem theme={currentTheme}>Support</NavItem>
          </a>
        </NavLinks>

        <button 
          onClick={() => setDarkMode(!darkMode)} 
          style={{ cursor: 'pointer', border: 'none', background: 'none', fontSize: '1.5rem' }}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </Nav>
  );
};

export default Navbar;