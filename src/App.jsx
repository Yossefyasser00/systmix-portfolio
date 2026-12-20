import React, { useEffect, useState } from 'react';
import { CONTENT } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState('en');
  const [demoProject, setDemoProject] = useState('');
  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <>
      <Navbar t={t} lang={lang} onToggleLang={handleToggleLang} />
      <main>
        <Hero t={t} lang={lang} />
        <About t={t} />
        <Projects t={t} onRequestDemo={setDemoProject} />
        <Contact t={t} demoProject={demoProject} />
      </main>
      <Footer t={t} />
    </>
  );
}
