
import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 8rem 10%;
  background: ${props => props.isDark ? '#1e293b' : '#f8fafc'};
`;

const Form = styled.form`
  max-width: 600px;
  margin: 2rem auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Input = styled.input`
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
`;

const Contact = ({ darkMode }) => (
  <Section id="contact" isDark={darkMode}>
    <div style={{ textAlign: 'center' }}>
      <h2 style={{ color: '#D4AF37' }}>GET IN TOUCH</h2>
      <h1 style={{ color: '#6A6767', fontSize: '2.5rem' }}>Contact Us</h1>
    </div>
    <Form>
      <Input type="text" placeholder="Name" />
      <Input type="email" placeholder="Email" />
      <textarea style={{ padding: '1rem', borderRadius: '12px', minHeight: '150px' }} placeholder="Message" />
      <button style={{ padding: '1rem', background: '#D4AF37', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
        SEND MESSAGE
      </button>
    </Form>
  </Section>
);

export default Contact;