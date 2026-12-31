import React from 'react';
import { HeroGateSection } from '../components/sections/HeroGateSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ToolsCoreSection } from '../components/sections/ToolsCoreSection';
import { ChapterTocSection } from '../components/sections/ChapterTocSection';
import { FlagshipSpotlightSection } from '../components/sections/FlagshipSpotlightSection';
import { ShowcaseDeckSection } from '../components/sections/ShowcaseDeckSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { EducationSection } from '../components/sections/EducationSection';
import { CertificationsSection } from '../components/sections/CertificationsSection';
import { ContactSection } from '../components/sections/ContactSection';

export const HomePage: React.FC = () => {
  return (
    <main>
      <HeroGateSection />
      <AboutSection />
      <ToolsCoreSection />
      <ChapterTocSection />
      <FlagshipSpotlightSection />
      <ShowcaseDeckSection />
      <ProjectsSection />
      <ExperienceSection />
      <EducationSection />
      <CertificationsSection />
      <ContactSection />
    </main>
  );
};
