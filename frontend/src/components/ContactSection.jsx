import React from 'react';
import styled from 'styled-components';

const Wrapper = styled.section`
  width: 100%;
  background: ${props => (props.isDark ? '#0f172a' : '#f3f3f3')};
  color: ${props => (props.isDark ? '#ffffff' : '#111111')};
  overflow-x: hidden;
`;

const TopSection = styled.div`
  padding: 2.5rem 1.25rem 0;
  text-align: center;

  @media (max-width: 768px) {
    padding: 2rem 1rem 0;
  }

  @media (max-width: 480px) {
    padding: 1.75rem 0.85rem 0;
  }
`;

const Heading = styled.h2`
  margin: 0;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(2rem, 5vw, 3.2rem);
  font-weight: 800;
  text-transform: uppercase;
  color: ${props => (props.isDark ? '#ffffff' : '#111111')};
  line-height: 1.1;
`;

const SubHeading = styled.p`
  margin: 0.35rem 0 0;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(1rem, 2vw, 1.5rem);
  text-transform: uppercase;
  color: ${props => (props.isDark ? '#d1d5db' : '#111111')};
  line-height: 1.3;
`;

const FormSection = styled.div`
  max-width: 1180px;
  margin: 1.8rem auto 0;
  padding: 0 1.25rem 2rem;

  @media (max-width: 768px) {
    padding: 0 1rem 1.5rem;
  }

  @media (max-width: 480px) {
    padding: 0 0.85rem 1.25rem;
  }
`;

const FormCard = styled.div`
  background: ${props => (props.isDark ? '#111827' : '#f7f7f7')};
  border-radius: 1rem;
  display: grid;
  grid-template-columns: 300px 1fr;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }

  @media (max-width: 480px) {
    border-radius: 0.8rem;
  }
`;

const InfoPanel = styled.div`
  background: #0d74b8;
  color: white;
  padding: 1.4rem 1.2rem;
  margin: 1.2rem;
  border-radius: 0.75rem;
  align-self: start;

  @media (max-width: 900px) {
    margin: 1rem 1rem 0;
  }

  @media (max-width: 480px) {
    margin: 0.85rem 0.85rem 0;
    padding: 1.15rem 1rem;
  }
`;

const InfoTitle = styled.h4`
  margin: 0 0 0.35rem;
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;

  @media (max-width: 480px) {
    font-size: 0.95rem;
  }
`;

const InfoText = styled.p`
  margin: 0 0 1.2rem;
  font-size: 0.86rem;
  line-height: 1.6;
  word-break: break-word;

  @media (max-width: 480px) {
    font-size: 0.82rem;
    line-height: 1.5;
  }
`;

const SocialRow = styled.div`
  display: flex;
  gap: 0.6rem;
  align-items: center;
  flex-wrap: wrap;
`;

const SocialIcon = styled.a`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: transparent;
  border: 1.5px solid #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-decoration: none;
  font-size: 0.72rem;
  font-weight: 700;
  transition: 0.25s ease;

  &:hover {
    background: white;
    color: #0d74b8;
  }
`;

const FormPanel = styled.div`
  padding: 2.2rem 2rem 1.5rem;
  min-width: 0;

  @media (max-width: 768px) {
    padding: 1.4rem 1rem 1.2rem;
  }

  @media (max-width: 480px) {
    padding: 1.1rem 0.85rem 1rem;
  }
`;

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.7rem;

  @media (max-width: 480px) {
    gap: 1.2rem;
  }
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  min-width: 0;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const Input = styled.input`
  border: none;
  border-bottom: 2px solid #49a6e9;
  background: transparent;
  padding: 0 0 0.55rem 0;
  color: ${props => (props.isDark ? '#ffffff' : '#111111')};
  font-size: 0.95rem;
  outline: none;
  width: 100%;
  min-width: 0;

  &::placeholder {
    color: #5f88a8;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
  }
`;

const TextArea = styled.textarea`
  border: none;
  border-bottom: 2px solid #49a6e9;
  background: transparent;
  padding: 0 0 0.55rem 0;
  color: ${props => (props.isDark ? '#ffffff' : '#111111')};
  font-size: 0.95rem;
  min-height: 90px;
  resize: vertical;
  outline: none;
  width: 100%;
  min-width: 0;

  &::placeholder {
    color: #5f88a8;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    min-height: 72px;
  }
`;

const SendButton = styled.button`
  width: fit-content;
  min-width: 120px;
  padding: 0.9rem 1.6rem;
  border: none;
  border-radius: 0.5rem;
  background: #0d74b8;
  color: white;
  font-weight: 700;
  text-transform: uppercase;
  cursor: pointer;
  transition: 0.25s ease;

  &:hover {
    background: #0a5d92;
    transform: translateY(-2px);
  }

  @media (max-width: 480px) {
    width: 100%;
    min-width: unset;
    padding: 0.9rem 1rem;
  }
`;

const MapSection = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 1.25rem 2.5rem;

  @media (max-width: 768px) {
    padding: 0 1rem 2rem;
  }

  @media (max-width: 480px) {
    padding: 0 0.85rem 1.75rem;
  }
`;

const MapCard = styled.div`
  overflow: hidden;
  border-radius: 0.45rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);

  iframe {
    width: 100%;
    height: 360px;
    border: 0;
    display: block;
  }

  @media (max-width: 768px) {
    iframe {
      height: 260px;
    }
  }

  @media (max-width: 480px) {
    iframe {
      height: 220px;
    }
  }
`;

const FooterTop = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  padding: 1rem 1.25rem 3rem;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 2rem;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2.25rem;
  }

  @media (max-width: 768px) {
    padding: 0.5rem 1rem 2.5rem;
  }

  @media (max-width: 480px) {
    padding: 0.5rem 0.85rem 2rem;
    gap: 2rem;
  }
`;

const FooterBlock = styled.div`
  min-width: 0;
`;

const FooterTitle = styled.h4`
  margin: 0 0 1rem;
  font-size: 1.5rem;
  font-weight: 500;
  text-transform: uppercase;
  color: ${props => (props.isDark ? '#ffffff' : '#111111')};

  @media (max-width: 480px) {
    font-size: 1.25rem;
  }
`;

const FooterList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
`;

const FooterLink = styled.a`
  color: ${props => (props.isDark ? '#d1d5db' : '#1f1f1f')};
  text-decoration: none;
  font-size: 1rem;
  transition: 0.2s ease;
  word-break: break-word;

  &:hover {
    color: #0d74b8;
  }

  @media (max-width: 480px) {
    font-size: 0.95rem;
  }
`;

const CenterArea = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const SocialBigRow = styled.div`
  display: flex;
  gap: 1.2rem;
  margin-bottom: 1.4rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const BigSocial = styled.a`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 2px solid ${props => (props.isDark ? '#ffffff' : '#111111')};
  color: ${props => (props.isDark ? '#ffffff' : '#111111')};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: 0.25s ease;
  font-weight: 700;
  font-size: 0.95rem;

  &:hover {
    background: #111111;
    color: #ffffff;
    border-color: #111111;
  }

  @media (max-width: 480px) {
    width: 42px;
    height: 42px;
    font-size: 0.88rem;
  }
`;

const NavRow = styled.div`
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  justify-content: center;

  @media (max-width: 480px) {
    gap: 1rem;
  }
`;

const SupportLogo = styled.div`
  width: 96px;
  height: 96px;
  border-radius: 50%;
  margin: 0.4rem auto 1rem;
  background: radial-gradient(circle at center, #d4af37 0%, #2d5f2f 58%, #193d19 100%);
  border: 4px solid #b9951d;

  @media (max-width: 480px) {
    width: 82px;
    height: 82px;
  }
`;

const SupportText = styled.p`
  margin: 0 auto 0.8rem;
  max-width: 220px;
  font-size: 0.82rem;
  line-height: 1.45;
  color: ${props => (props.isDark ? '#d1d5db' : '#444444')};

  @media (max-width: 480px) {
    font-size: 0.78rem;
  }
`;

const SupportCta = styled.a`
  color: #0d74b8;
  font-size: 0.88rem;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;

const CopyrightBar = styled.div`
  background: #3a3a3a;
  color: #ffffff;
  text-align: center;
  padding: 1.25rem 1rem;
  font-size: 0.95rem;
  line-height: 1.5;

  @media (max-width: 480px) {
    font-size: 0.85rem;
    padding: 1rem 0.8rem;
  }
`;

const ContactSection = ({
  isDark = false,
  title = 'CONTACT US',
  subtitle = 'NICE TO MEET YOU',
  address = 'PLOT NO 10 IN CTO LAYOUT, WARDHA ROAD, Samratha Nagar, Nagpur, Maharashtra, India, 440015',
  phone = '+91-9998882211',
  email = 'support@curatex-infra.com',
  services = ['SPORTS', 'CIVIL', 'INTERIOR', 'PROJECT MANAGMENT'],
  navLinks = [
    { label: 'HOME', href: '#' },
    { label: 'ABOUT', href: '#' },
    { label: 'CONTACT', href: '#' },
  ],
  socialLinks = {
    instagram: '#',
    facebook: '#',
    twitter: '#',
    youtube: '#',
  },
  mapEmbedUrl = 'https://www.google.com/maps?q=Nagpur%2C%20Maharashtra&z=13&output=embed',
  onSubmit,
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(e);
  };

  return (
    <Wrapper isDark={isDark}>
      <TopSection>
        <Heading isDark={isDark}>{title}</Heading>
        <SubHeading isDark={isDark}>{subtitle}</SubHeading>
      </TopSection>

      <FormSection>
        <FormCard isDark={isDark}>
          <InfoPanel>
            <InfoTitle>Address</InfoTitle>
            <InfoText>{address}</InfoText>

            <InfoTitle>Phone</InfoTitle>
            <InfoText>{phone}</InfoText>

            <InfoTitle>Email</InfoTitle>
            <InfoText>{email}</InfoText>

            <InfoTitle>Social</InfoTitle>
            <SocialRow>
              <SocialIcon href={socialLinks.facebook}>f</SocialIcon>
              <SocialIcon href={socialLinks.instagram}>ig</SocialIcon>
            </SocialRow>
          </InfoPanel>

          <FormPanel>
            <StyledForm onSubmit={handleSubmit}>
              <Row>
                <Field>
                  <Input isDark={isDark} type="text" placeholder="Your Name" />
                </Field>
                <Field>
                  <Input isDark={isDark} type="email" placeholder="Your Email" />
                </Field>
              </Row>

              <Field>
                <Input isDark={isDark} type="text" placeholder="Your Subject" />
              </Field>

              <Field>
                <TextArea isDark={isDark} placeholder="Write here your message" />
              </Field>

              <SendButton type="submit">Send</SendButton>
            </StyledForm>
          </FormPanel>
        </FormCard>
      </FormSection>

      <MapSection>
        <MapCard>
          <iframe
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="location-map"
            allowFullScreen
          />
        </MapCard>
      </MapSection>

      <FooterTop>
        <FooterBlock>
          <FooterTitle isDark={isDark}>Services</FooterTitle>
          <FooterList>
            {services.map((item, index) => (
              <FooterLink key={index} href="#" isDark={isDark}>
                {item}
              </FooterLink>
            ))}
          </FooterList>
        </FooterBlock>

        <CenterArea>
          <SocialBigRow>
            <BigSocial href={socialLinks.instagram} isDark={isDark}>IG</BigSocial>
            <BigSocial href={socialLinks.facebook} isDark={isDark}>f</BigSocial>
            <BigSocial href={socialLinks.twitter} isDark={isDark}>X</BigSocial>
            <BigSocial href={socialLinks.youtube} isDark={isDark}>▶</BigSocial>
          </SocialBigRow>

          <NavRow>
            {navLinks.map((link, index) => (
              <FooterLink key={index} href={link.href} isDark={isDark}>
                {link.label}
              </FooterLink>
            ))}
          </NavRow>
        </CenterArea>

        <FooterBlock>
          <FooterTitle isDark={isDark}>Software Support</FooterTitle>
          <SupportLogo />
          <SupportText isDark={isDark}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. neque tempus vel.
          </SupportText>
          <SupportCta href="#">CLICK HERE</SupportCta>
        </FooterBlock>
      </FooterTop>

      <CopyrightBar>
        Copyright © 2026 Curatex Infra. All Rights Reserved
      </CopyrightBar>
    </Wrapper>
  );
};

export default ContactSection;