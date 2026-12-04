import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ContactView } from './components/ContactView';
import { MessageView } from './components/MessageView';
import { ProjectModal } from './components/ProjectModal';
import { CourseworkProject, PageRoute } from './data/portfolioData';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedProject, setSelectedProject] = useState<CourseworkProject | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState('');

  const handleNavigate = useCallback((page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);

    if (page === 'home' && sectionId) {
      window.requestAnimationFrame(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const target = document.getElementById(sectionId);
          target?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleDiscussProject = useCallback(
    (projectTitle: string) => {
      setSelectedProject(null);
      setPrefilledSubject(`Question about ${projectTitle}`);
      handleNavigate('message');
    },
    [handleNavigate],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#fffef0] text-[#11120f]">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectProject={setSelectedProject}
          />
        )}
        {currentPage === 'contact' && <ContactView onNavigate={handleNavigate} />}
        {currentPage === 'message' && (
          <MessageView
            initialSubject={prefilledSubject}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDiscussProject={handleDiscussProject}
      />
    </div>
  );
}
