
import React from 'react';
import { Container, Nav } from 'react-bootstrap';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white text-center py-3">
      <Container>
        <p>&copy; 2025 Nikhil Singh. All Rights Reserved.</p>
        <Nav className="justify-content-center">
          <Nav.Link href="#" className="text-white">LinkedIn</Nav.Link>
          <Nav.Link href="#" className="text-white">GitHub</Nav.Link>
          <Nav.Link href="#" className="text-white">Twitter</Nav.Link>
        </Nav>
      </Container>
    </footer>
  );
};

export default Footer;
