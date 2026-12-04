import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Overview from './components/Overview';
import Streams from './components/Streams';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Curriculum from './components/Curriculum';
import Feedback from './components/Feedback';
import Footer from './components/Footer';

/**
 * Root application component.
 * Manages theme preference (with system-preference default),
 * project modal state, and stream-to-projects cross-filtering.
 */
export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    }
    return 'dark';
  });

  const [selectedProject, setSelectedProject] = useState(null);
  const [projectFilter, setProjectFilter] = useState('all');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleJumpToProjects = (streamId) => {
    setProjectFilter(streamId);
    const projectsEl = document.getElementById('projects');
    projectsEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-bg text-text">
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main id="main-content">
        <Hero />
        <Overview />
        <Streams
          onOpenProject={setSelectedProject}
          onJumpToProjects={handleJumpToProjects}
        />
        <Projects
          activeFilter={projectFilter}
          onFilterChange={setProjectFilter}
          onSelectProject={setSelectedProject}
        />
        <Curriculum />
        <Feedback />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
