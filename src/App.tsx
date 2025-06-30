import React, { useState } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './contexts/ThemeContext';
import { FirebaseProvider } from './contexts/FirebaseContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollObserver from './components/ScrollObserver'; // Create this below

const SECTION_IDS = ['home', 'about', 'projects', 'blog', 'contact'];

const getInitialSection = (): string => {
  const hash = window.location.hash.replace('#', '');
  return SECTION_IDS.includes(hash) ? hash : 'home';
};
const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState(getInitialSection);
  return (
    <HelmetProvider>
      <ThemeProvider>
        <FirebaseProvider>
          <ScrollObserver
            sectionIds={SECTION_IDS}
            onSectionChange={(id) => {
              setActiveSection(id);
              history.replaceState(null, '', `#${id}`);
            }}
          />
          <div className="min-h-screen bg-white dark:bg-secondary-900 text-secondary-900 dark:text-white transition-colors duration-300">
            <Header activeSection={activeSection}/>
            <main>
              <Hero isActive={activeSection=='home'}/>
              <About isActive={activeSection=='about'}/>
              <Projects isActive={activeSection=='projects'}/>
              <Blog isActive={activeSection=='blog'}/>
              <Contact isActive={activeSection=='contact'}/>
            </main>
            <Footer />
          </div>
        </FirebaseProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
};

export default App;
