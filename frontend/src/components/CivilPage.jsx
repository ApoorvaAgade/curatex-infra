import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiUser } from 'react-icons/fi';
import { HiOutlineHand } from 'react-icons/hi';
import ContactSection from '../components/ContactSection';

// Reusing your established assets
import civilImg from '../assets/CivilDashboard.png';


const PageContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  background: ${props => props.isDark ? '#020617' : '#ffffff'};
  color: #ffffff; 
  overflow-x: hidden;
`;

const HeroSection = styled.section`
  position: relative;
  min-height: 90vh;
  width: 100%;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding: 3rem 0;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: url(${civilImg}) center/cover no-repeat;
    clip-path: polygon(0 0, 100% 0, 65% 100%, 0% 100%);
    z-index: 1;
    filter: brightness(0.5);
  }

  &::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    height: 100%;
    background:
      linear-gradient(to right, rgba(2, 6, 23, 0.8), transparent),
      url(${civilImg}) center/cover no-repeat;
    z-index: 2;
  }

  @media (max-width: 1024px) {
    min-height: 78vh;
    padding: 2.5rem 0;
  }

  @media (max-width: 768px) {
    min-height: auto;
    padding: 2rem 0 3rem;

    &::before {
      clip-path: none;
      filter: brightness(0.45);
    }

    &::after {
      width: 100%;
      background:
        linear-gradient(to bottom, rgba(2, 6, 23, 0.72), rgba(2, 6, 23, 0.58)),
        url(${civilImg}) center/cover no-repeat;
    }
  }
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 10;
  padding: 0 10%;
  max-width: 1400px;
  width: 100%;

  @media (max-width: 1024px) {
    padding: 0 7%;
  }

  @media (max-width: 768px) {
    padding: 0 1.25rem;
  }
`;

const MainTitle = styled.h1`
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(1.5rem, 3vw, 3.2rem);
  font-weight: 800;
  text-transform: uppercase;
  margin-bottom: 0.75rem;
  letter-spacing: -0.03em;
  line-height: 1.02;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  margin-left: -5.75rem;

  span {
    color: #D4AF37;
    font-weight: 600;
    margin-left: 15px;
  }

  @media (max-width: 768px) {
    font-size: clamp(2rem, 9vw, 3.2rem);
    flex-direction: column;
    align-items: flex-start;
    line-height: 1.05;

    span {
      margin-left: 0;
      margin-top: 0.2rem;
    }
  }
`;

const Description = styled.p`
  font-size: 1.1rem;
  font-weight: 400;
  line-height: 1.6;
  max-width: 600px;
  color: #e2e8f0;
  margin-bottom: 2.5rem;
  opacity: 0.9;
  margin-left: -5.75rem;

  @media (max-width: 1024px) {
    max-width: 540px;
  }

  @media (max-width: 768px) {
    font-size: 1rem;
    line-height: 1.55;
    max-width: 100%;
    margin-bottom: 1.75rem;
  }

  @media (max-width: 480px) {
    font-size: 0.98rem;
    line-height: 1.5;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    gap: 1rem;
  }
`;

const ContactButton = styled.button`
  padding: 1rem 2.5rem;
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  background: white;
  color: black;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-left: -5.75rem;

  &:hover {
    background: #D4AF37;
    color: white;
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    padding: 0.95rem 2rem;
  }

  @media (max-width: 480px) {
    padding: 0.9rem 1.4rem;
    font-size: 0.95rem;
  }
`;

const PlayButton = styled.button`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: white;
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  cursor: pointer;
  flex-shrink: 0;
  
  &::after {
    content: '';
    border-left: 15px solid black;
    border-top: 10px solid transparent;
    border-bottom: 10px solid transparent;
    margin-left: 5px;
  }

  @media (max-width: 480px) {
    width: 54px;
    height: 54px;

    &::after {
      border-left: 13px solid black;
      border-top: 8px solid transparent;
      border-bottom: 8px solid transparent;
    }
  }
`;

const ConsultationSection = styled.div`
  padding: 5rem 10%;
  text-align: center;
  background: ${props => props.isDark ? '#020617' : '#f8fafc'};

  h2 {
    font-family: 'Montserrat', sans-serif;
    font-size: clamp(2.1rem, 6vw, 3rem);
    font-weight: 800;
    color: #D4AF37;
    text-transform: uppercase;
    margin-bottom: 1rem;
  }

  @media (max-width: 768px) {
    padding: 3.5rem 1.25rem;
  }
`;

const PlanningContainer = styled.section`
  padding: 2rem 5% 6rem 5%;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  background: ${props => props.isDark ? '#020617' : '#ffffff'};

  @media (max-width: 768px) {
    padding: 1.5rem 1rem 4rem 1rem;
    gap: 1.5rem;
  }
`;
const PlanningRow = styled.div`
  position: relative;
  min-height: 420px;
  border-radius: 36px;
  overflow: hidden;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.18);
  background: url(${civilImg}) center/cover no-repeat;
  display: flex;
  align-items: stretch;

  @media (max-width: 1024px) {
    min-height: auto;
    flex-direction: column;
  }

  @media (max-width: 768px) {
    border-radius: 24px;
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      linear-gradient(
        90deg,
        rgba(0, 0, 0, 0.08) 0%,
        rgba(8, 15, 30, 0.58) 38%,
        rgba(8, 15, 30, 0.72) 100%
      );
    z-index: 1;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(8, 15, 30, 0.18);
    z-index: 1;
  }
`;

const ImageSide = styled.div`
  position: relative;
  z-index: 2;
  width: 38%;
  min-height: 420px;
  background: url(${civilImg}) center/cover no-repeat;
  clip-path: polygon(0 0, 90% 0, 90% 100%, 0% 100%);

  @media (max-width: 1024px) {
    width: 100%;
    min-height: 240px;
    clip-path: polygon(0 0, 100% 0, 100% 72%, 0 100%);
  }

  @media (max-width: 640px) {
    min-height: 190px;
    clip-path: none;
  }
`;

const ContentSide = styled.div`
  position: relative;
  z-index: 3;
  width: 62%;
  padding: 2.5rem 3.2rem 2.8rem 1.8rem;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 1024px) {
    width: 100%;
    padding: 2rem 1.5rem 2.2rem 1.5rem;
    margin-top: -10px;
  }

  @media (max-width: 640px) {
    padding: 1.5rem 1rem 1.75rem 1rem;
    margin-top: 0;
  }
`;

const SectionLabel = styled.span`
  color: #d4af37;
  font-weight: 700;
  font-size: 1.5rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 0.20rem;
`;

const SectionHeading = styled.h3`
  max-width: 720px;
  font-size: clamp(1.5rem, 2.4vw, 1.85rem);
  font-weight: 600;
  line-height: 0.9;
  color: #ffffff;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    font-size: 1.3  rem;
    margin-bottom: 1.25rem;
  }

  @media (max-width: 480px) {
    font-size: 1.15rem;
    line-height: 1.3;
  }
`;

const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(240px, 1fr));
  gap: 2rem;
  align-items: stretch;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 1.2rem;
  }
`;

const StepCard = styled.div`
  background: rgba(255, 255, 255, 0.96);
  color: #111827;
  padding: 1.8rem 1.6rem 1.6rem 1.6rem;
  border-radius: 10px;
  border: 1.5px solid rgba(212, 175, 55, 0.9);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.16);
  min-height: 180px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  min-width: 0;

  @media (max-width: 640px) {
    padding: 1.2rem 1rem;
    min-height: auto;
  }
`;
const StepHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  color: #d4af37;
  font-weight: 500;
  font-size: 1.9rem;
  text-transform: uppercase;
  margin-bottom: 1rem;
  letter-spacing: 0.03em;
  flex-wrap: wrap;

  svg {
    width: 26px;
    height: 26px;
    color: #111111;
    flex-shrink: 0;
  }

  span {
    font-size: 1rem;
    font-weight: 500;
    letter-spacing: 0.08em;
  }

  @media (max-width: 640px) {
    gap: 0.6rem;
    margin-bottom: 0.75rem;

    svg {
      width: 22px;
      height: 22px;
    }

    span {
      font-size: 0.95rem;
    }
  }
`;

const StepText = styled.p`
  font-size: 1rem;
  color: #2f2f2f;
  line-height: 1.4;
  max-width: 260px;
  margin: 0;

  @media (max-width: 900px) {
    max-width: 100%;
  }

  @media (max-width: 640px) {
    font-size: 0.95rem;
    line-height: 1.5;
  }
`;

const ProjectsSection = styled.section`
  padding: 1rem 5% 6rem 5%;
  background: ${props => (props.isDark ? '#020617' : '#f5f5f5')};

  @media (max-width: 768px) {
    padding: 0.5rem 1rem 4rem 1rem;
  }
`;

const ProjectsHeading = styled.h2`
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(2rem, 4vw, 2.0rem);
  font-weight: 700;
  color: ${props => (props.isDark ? '#ffffff' : '#000000')};
  text-transform: uppercase;
  margin: 0 0 2.5rem 0;
  letter-spacing: -0.03em;

  @media (max-width: 768px) {
    margin-bottom: 1.5rem;
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2.5rem;

  @media (max-width: 1024px) {
    gap: 1.5rem;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled.div`
  background: ${props => (props.isDark ? '#0f172a' : '#f7f7f7')};
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 2.25rem;
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    border-radius: 1.75rem;
  }
`;

const ProjectImage = styled.div`
  width: 100%;
  height: 370px;
  background: url(${civilImg}) center/cover no-repeat;

  @media (max-width: 1024px) {
    height: 300px;
  }

  @media (max-width: 768px) {
    height: 240px;
  }

  @media (max-width: 480px) {
    height: 200px;
  }
`;

const ProjectContent = styled.div`
  padding: 2rem 2.2rem 2.1rem 2.2rem;
  color: ${props => (props.isDark ? '#e5e7eb' : '#1f2937')};

  @media (max-width: 768px) {
    padding: 1.4rem 1.2rem 1.5rem 1.2rem;
  }
`;

const ProjectMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;

  @media (max-width: 480px) {
    gap: 1rem;
    margin-bottom: 1.1rem;
  }
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.95rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #d4af37;

  svg {
    font-size: 1.2rem;
    color: ${props => (props.isDark ? '#ffffff' : '#111111')};
    flex-shrink: 0;
  }

  @media (max-width: 480px) {
    font-size: 0.88rem;

    svg {
      font-size: 1.05rem;
    }
  }
`;

const ProjectDescription = styled.p`
  margin: 0 0 2rem 0;
  font-size: 1rem;
  line-height: 1.35;
  font-weight: 600;
  color: ${props => (props.isDark ? '#d1d5db' : '#5b5b5b')};
  max-width: 420px;

  @media (max-width: 768px) {
    font-size: 0.98rem;
    max-width: 100%;
    margin-bottom: 1.5rem;
  }
`;

const ProjectButton = styled.button`
  padding: 1rem 1.9rem;
  min-width: 190px;
  background: #3a3a3a;
  color: #ffffff;
  border: 1px solid #111111;
  border-radius: 0.7rem;
  font-family: 'Montserrat', sans-serif;
  font-size: 1rem;
  font-weight: 800;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #d4af37;
    border-color: #d4af37;
    transform: translateY(-2px);
  }

  @media (max-width: 480px) {
    width: 100%;
    min-width: unset;
    padding: 0.95rem 1.2rem;
  }
`;

const ShowcaseSection = styled.section`
  padding: 0 5% 4rem 5%;
  background: ${props => (props.isDark ? '#020617' : '#ffffff')};

  @media (max-width: 768px) {
    padding: 0 1rem 3rem 1rem;
  }
`;

const ShowcaseCard = styled.div`
  position: relative;
  min-height: 340px;
  border-radius: 2.25rem;
  overflow: hidden;
  background: url(${civilImg}) center/cover no-repeat;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.16);
  display: flex;
  align-items: center;
  justify-content: center;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(10, 16, 28, 0.42);
    z-index: 1;
  }

  @media (max-width: 768px) {
    min-height: 280px;
    border-radius: 1.5rem;
  }

  @media (max-width: 480px) {
    min-height: 240px;
  }
`;

const ShowcaseInner = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 2rem 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;

  @media (max-width: 768px) {
    padding: 1.5rem 1.25rem;
  }
`;

const ShowcasePlayButton = styled.button`
  width: 74px;
  height: 74px;
  border-radius: 50%;
  background: #ffffff;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  margin-bottom: 1rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &::after {
    content: '';
    border-left: 18px solid #111111;
    border-top: 12px solid transparent;
    border-bottom: 12px solid transparent;
    margin-left: 5px;
  }

  &:hover {
    transform: scale(1.08);
    box-shadow: 0 12px 28px rgba(255, 255, 255, 0.2);
  }

  @media (max-width: 768px) {
    width: 64px;
    height: 64px;

    &::after {
      border-left: 16px solid #111111;
      border-top: 10px solid transparent;
      border-bottom: 10px solid transparent;
    }
  }

  @media (max-width: 480px) {
    width: 58px;
    height: 58px;
    margin-bottom: 0.85rem;

    &::after {
      border-left: 14px solid #111111;
      border-top: 9px solid transparent;
      border-bottom: 9px solid transparent;
    }
  }
`;

const ShowcaseTitle = styled.h3`
  margin: 0 0 0.7rem 0;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  font-weight: 800;
  color: #d4af37;
  text-transform: uppercase;
  line-height: 1.1;

  @media (max-width: 480px) {
    font-size: 1.25rem;
  }
`;

const ShowcaseText = styled.p`
  margin: 0;
  max-width: 1000px;
  font-size: clamp(1rem, 2vw, 1.15rem);
  line-height: 1.45;
  font-weight: 600;
  color: #ffffff;

  @media (max-width: 768px) {
    max-width: 100%;
  }

  @media (max-width: 480px) {
    font-size: 0.95rem;
    line-height: 1.5;
  }
`;

const CivilPage = ({ darkMode }) => {
  return (
    <PageContainer isDark={darkMode}>
      <HeroSection isDark={darkMode}>
        <ContentWrapper>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <MainTitle>
              CIVIL <span>INFRASTRUCTURE</span>
            </MainTitle>
            <Description>
              Delivering world-class civil solutions with precision and innovation. 
              Our infrastructure projects redefine urban landscapes and stand as 
              benchmarks of architectural excellence.
            </Description>
            <ButtonGroup>
              <ContactButton>Contact</ContactButton>
              <PlayButton />
            </ButtonGroup>
          </motion.div>
        </ContentWrapper>
      </HeroSection>

      <ConsultationSection isDark={darkMode}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Consultation
        </motion.h2>
        <Description style={{ margin: '0 auto', color: darkMode ? '#cbd5e1' : '#4b5563' }}>
          Partner with CurateX Infra for expert civil consultation. We bring your 
          vision to life through structural integrity and forward-thinking design.
        </Description>
      </ConsultationSection>

      <PlanningContainer isDark={darkMode}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
         <PlanningRow>
  <ImageSide />
  <ContentSide>
    <SectionLabel>PLANING</SectionLabel>

    <SectionHeading>
      Skils helps transform the world's most important.Skils helps transform the world's most important.
    </SectionHeading>

    <StepsGrid>
      <StepCard>
        <StepHeader>
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.2} stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6.5h2.5M4 12h2.5M4 17.5h2.5M9 6.5h11M9 12h11M9 17.5h11"
            />
          </svg>
          <span>STEP 1</span>
        </StepHeader>
        <StepText>
          Skils helps transform the world's most important businesses into vigorous, agile organizations that anticipate.
        </StepText>
      </StepCard>

      <StepCard>
        <StepHeader>
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.2} stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6.5h2.5M4 12h2.5M4 17.5h2.5M9 6.5h11M9 12h11M9 17.5h11"
            />
          </svg>
          <span>STEP 2</span>
        </StepHeader>
        <StepText>
          Skils helps transform the world's most important businesses into vigorous, agile organizations that anticipate.
        </StepText>
      </StepCard>
    </StepsGrid>
  </ContentSide>
</PlanningRow>
</motion.div>


        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
           <PlanningRow>
  <ImageSide />
  <ContentSide>
    <SectionLabel>PLANING</SectionLabel>

    <SectionHeading>
      Skils helps transform the world's most important.Skils helps transform the world's most important.
    </SectionHeading>

    <StepsGrid>
      <StepCard>
        <StepHeader>
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.2} stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6.5h2.5M4 12h2.5M4 17.5h2.5M9 6.5h11M9 12h11M9 17.5h11"
            />
          </svg>
          <span>STEP 1</span>
        </StepHeader>
        <StepText>
          Skils helps transform the world's most important businesses into vigorous, agile organizations that anticipate.
        </StepText>
      </StepCard>

      <StepCard>
        <StepHeader>
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.2} stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6.5h2.5M4 12h2.5M4 17.5h2.5M9 6.5h11M9 12h11M9 17.5h11"
            />
          </svg>
          <span>STEP 2</span>
        </StepHeader>
        <StepText>
          Skils helps transform the world's most important businesses into vigorous, agile organizations that anticipate.
        </StepText>
      </StepCard>
    </StepsGrid>
  </ContentSide>
</PlanningRow>
        </motion.div>
      </PlanningContainer>


      <ProjectsSection isDark={darkMode}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <ProjectsHeading isDark={darkMode}>ONGOING PROJECTS</ProjectsHeading>

          <ProjectsGrid>
            <ProjectCard isDark={darkMode}>
              <ProjectImage />
              <ProjectContent isDark={darkMode}>
                <ProjectMeta>
                  <MetaItem isDark={darkMode}>
                    <FiUser />
                    <span>USER</span>
                  </MetaItem>

                  <MetaItem isDark={darkMode}>
                    <HiOutlineHand />
                    <span>CONSULTATION</span>
                  </MetaItem>
                </ProjectMeta>

                <ProjectDescription isDark={darkMode}>
                  Lorem ipsum dolor sit amet, ctetur adipiscing elit. Morbi urna lacus.Lorem ipsum dolor sit amet, ctetur adipiscing elit. Morbi urna lacus.
                </ProjectDescription>

                <ProjectButton>CONTACT</ProjectButton>
              </ProjectContent>
            </ProjectCard>

            <ProjectCard isDark={darkMode}>
              <ProjectImage />
              <ProjectContent isDark={darkMode}>
                <ProjectMeta>
                  <MetaItem isDark={darkMode}>
                    <FiUser />
                    <span>USER</span>
                  </MetaItem>

                  <MetaItem isDark={darkMode}>
                    <HiOutlineHand />
                    <span>CONSULTATION</span>
                  </MetaItem>
                </ProjectMeta>

                <ProjectDescription isDark={darkMode}>
                  Lorem ipsum dolor sit amet, ctetur adipiscing elit. Morbi urna lacus.Lorem ipsum dolor sit amet, ctetur adipiscing elit. Morbi urna lacus.
                </ProjectDescription>

                <ProjectButton>CONTACT</ProjectButton>
              </ProjectContent>
            </ProjectCard>
          </ProjectsGrid>
        </motion.div>
      </ProjectsSection>

            <ShowcaseSection isDark={darkMode}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <ShowcaseCard>
            <ShowcaseInner>
              <ShowcasePlayButton />
              <ShowcaseTitle>PLAY</ShowcaseTitle>
              <ShowcaseText>
                Skils helps transform the world's most important.Skils helps transform the world's most important.
              </ShowcaseText>
            </ShowcaseInner>
          </ShowcaseCard>
        </motion.div>
      </ShowcaseSection>
      <ContactSection isDark={darkMode} />
    </PageContainer>

    
  );
};

export default CivilPage;