import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const projects = [
  {
    title: 'Project One',
    description: 'A brief description of the first project. What it does, the technologies used, and the problems it solves.',
    image: 'https://picsum.photos/seed/project1/300/200',
    liveUrl: '#',
    sourceUrl: '#'
  },
  {
    title: 'Project Two',
    description: 'A brief description of the second project. What it does, the technologies used, and the problems it solves.',
    image: 'https://picsum.photos/seed/project2/300/200',
    liveUrl: '#',
    sourceUrl: '#'
  },
  {
    title: 'Project Three',
    description: 'A brief description of the third project. What it does, the technologies used, and the problems it solves.',
    image: 'https://picsum.photos/seed/project3/300/200',
    liveUrl: '#',
    sourceUrl: '#'
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-5">
      <Container>
        <h2 className="text-center mb-4">Projects</h2>
        <Row>
          {projects.map((project, index) => (
            <Col md={4} className="mb-4" key={index}>
              <Card>
                <Card.Img variant="top" src={project.image} />
                <Card.Body>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                  <Button variant="primary" href={project.liveUrl} target="_blank" className="me-2">Live Demo</Button>
                  <Button variant="secondary" href={project.sourceUrl} target="_blank">Source Code</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;