import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 8rem 10%;
  text-align: center;
  background: transparent;
`;

const About = () => (
  <Section id="about">
    <h2 style={{ color: '#D4AF37', letterSpacing: '0.3em' }}>OUR STORY</h2>
    <h1 style={{ color: '#6A6767', fontSize: '3rem', fontWeight: '900' }}>Excellence in Infrastructure</h1>
    <p style={{ color: '#D4AF37', maxWidth: '800px', margin: '2rem auto', fontSize: '1.2rem', lineHeight: '1.8', opacity: 0.8 }}>
      CurateX Infra is dedicated to transforming ideas into reality. We combine 
      aesthetic brilliance with structural integrity to deliver world-class environments.
    </p>
  </Section>
);

export default About;