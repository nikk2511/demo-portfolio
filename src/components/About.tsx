import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

const About: React.FC = () => {
  return (
    <section id="about" className="py-5">
      <Container>
        <h2 className="text-center mb-4">About Me</h2>
        <Row className="align-items-center">
          <Col md={4} className="text-center mb-4 mb-md-0">
            <Image src="https://picsum.photos/seed/profile/200/200" roundedCircle fluid />
          </Col>
          <Col md={8}>
            <p>
              Hello! I'm Nikhil Singh, a passionate software developer with a love for creating elegant and efficient solutions. My journey in programming started with a fascination for how technology can solve real-world problems. I specialize in front-end development with React and have experience in building full-stack applications.
            </p>
            <p>
              I am a quick learner and always eager to expand my knowledge and skills. In my free time, I enjoy contributing to open-source projects, exploring new technologies, and working on personal projects that challenge me to grow as a developer.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;