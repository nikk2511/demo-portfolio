import React from 'react';
import { Container, Button } from 'react-bootstrap';

const Hero: React.FC = () => {
  return (
    <div id="home" className="hero-section">
      <Container>
        <h1 className="display-4">Nikhil Singh</h1>
        <p className="lead">A Passionate Software Developer</p>
        <Button variant="primary" href="#projects">View My Work</Button>
      </Container>
    </div>
  );
};

export default Hero;