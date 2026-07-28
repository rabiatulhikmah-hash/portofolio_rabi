import { useState } from 'react';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';
import CursorGlow from './components/CursorGlow/CursorGlow';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Journey from './components/Journey/Journey';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Certificates from './components/Certificates/Certificates';
import Contact from './components/Contact/Contact';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <CursorGlow />
      {isLoading && <LoadingScreen onDone={() => setIsLoading(false)} />}
      <Navbar />
      <Hero />
      <About />
      <Journey />
      <Skills />
      <Projects />
      <Certificates />
      <Contact />
    </>
  );
}

export default App;