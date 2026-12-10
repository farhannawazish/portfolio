import { useEffect, useState } from 'react';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import MilestonesSection from './components/MilestonesSection';
import Navbar from './components/Navbar';
import ProfilesSection from './components/ProfilesSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink dark:bg-charcoal dark:text-inkLight">
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <ProjectsSection />
        <SkillsSection />
        <ProfilesSection />
        <MilestonesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
