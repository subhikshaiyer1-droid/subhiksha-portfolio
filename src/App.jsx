import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import About from './components/About';
import BackToTop from './components/BackToTop';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import CurrentlyBuilding from './components/CurrentlyBuilding';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import Projects from './components/Projects';
import ResumePreviewModal from './components/ResumePreviewModal';
import ResumeSection from './components/ResumeSection';
import Skills from './components/Skills';

/* global __RESUME_AVAILABLE__ */
const HAS_RESUME_PDF = typeof __RESUME_AVAILABLE__ !== 'undefined' ? __RESUME_AVAILABLE__ : false;

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="paper-texture min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero
          hasResumePdf={HAS_RESUME_PDF}
          onOpenResumeModal={() => setResumeModalOpen(true)}
        />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects onSelectProject={setSelectedProject} />
        <CurrentlyBuilding />
        <Certifications />
        <ResumeSection
          hasResumePdf={HAS_RESUME_PDF}
          onOpenResumeModal={() => setResumeModalOpen(true)}
        />
        <Contact />
      </main>

      <Footer />
      <BackToTop />

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

      <ResumePreviewModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
