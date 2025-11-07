
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import {
  DiJavascript1, DiReact, DiNodejs, DiMongodb, DiPython, DiGit, DiDocker
} from 'react-icons/di';
import { SiExpress, SiTypescript } from 'react-icons/si';
import { FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { IconType } from 'react-icons';

interface Skill {
  icon: IconType;
  name: string;
}

const skills: Skill[] = [
  { icon: DiJavascript1, name: 'JavaScript' },
  { icon: SiTypescript, name: 'TypeScript' },
  { icon: DiReact, name: 'React' },
  { icon: DiNodejs, name: 'Node.js' },
  { icon: SiExpress, name: 'Express' },
  { icon: DiMongodb, name: 'MongoDB' },
  { icon: FaHtml5, name: 'HTML5' },
  { icon: FaCss3Alt, name: 'CSS3' },
  { icon: DiGit, name: 'Git' },
  { icon: DiDocker, name: 'Docker' },
  { icon: DiPython, name: 'Python' },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5">Skills</h2>
        <Row className="text-center">
          {skills.map((skill, index) => {
            const Icon = skill.icon as any; // Type casting to bypass type error
            return (
              <Col xs={4} md={2} key={index} className="mb-4">
                <Icon className="skill-icon" />
                <h5>{skill.name}</h5>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
};

export default Skills;
