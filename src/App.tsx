
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/custom.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Fade } from "react-awesome-reveal";

const App: React.FC = () => {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <Fade triggerOnce>
          <About />
        </Fade>
        <Fade triggerOnce>
          <Skills />
        </Fade>
        <Fade triggerOnce>
          <Projects />
        </Fade>
        <Fade triggerOnce>
          <Contact />
        </Fade>
      </main>
      <Footer />
    </div>
  );
};

export default App;
