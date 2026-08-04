import styled from "styled-components";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import type { ProjectItem } from "@/types";

const Back = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.muted};
  text-decoration: none;
  font-family: "Manrope", sans-serif;
  font-weight: 600;
  margin-bottom: 24px;

  &:hover {
    color: ${({ theme }) => theme.accent};
  }
`;

const HeroImage = styled.img`
  width: 100%;
  border-radius: 20px;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  margin-bottom: 28px;
`;

const Title = styled.h1`
  font-family: "Futura", sans-serif;
  font-size: clamp(1.8rem, 3vw, 2.6rem);
  font-weight: 700;
  margin-bottom: 8px;
`;

const Role = styled.p`
  color: ${({ theme }) => theme.accent};
  font-family: "Manrope", sans-serif;
  font-weight: 700;
  margin-bottom: 20px;
`;

const Block = styled.section`
  margin-bottom: 28px;
`;

const Heading = styled.h2`
  font-family: "Futura", sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 10px;
  text-transform: uppercase;
`;

const Text = styled.p`
  color: ${({ theme }) => theme.fontColorLight};
  font-family: "Manrope", sans-serif;
  line-height: 1.6;
`;

const List = styled.ul`
  display: grid;
  gap: 8px;
  padding-left: 18px;
  list-style: disc;

  li {
    color: ${({ theme }) => theme.fontColorLight};
    font-family: "Manrope", sans-serif;
    line-height: 1.5;
  }
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
`;

const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 30px;
  border-radius: 999px;
  padding: 0 14px;
  font-size: 0.85rem;
  line-height: 1;
  white-space: nowrap;
  font-family: "Manrope", sans-serif;
  font-weight: 600;
  background: ${({ theme }) => theme.surfaceElevated};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 8px;
`;

const Action = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #fff;
  background: ${({ theme }) => theme.accent};
  text-decoration: none;
  font-family: "Manrope", sans-serif;
  font-weight: 700;
  padding: 12px 20px;
  border-radius: 999px;
  transition: background 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.accentHover};
  }
`;

interface ProjectDetailViewProps {
  project: ProjectItem;
}

export const ProjectDetailView = ({ project }: ProjectDetailViewProps) => (
  <article>
    <Back to="/project">
      <FontAwesomeIcon icon={faArrowLeft} />
      Back to projects
    </Back>
    <HeroImage
      src={project.image}
      alt={project.imageAlt}
      width={960}
      height={540}
      fetchPriority="high"
    />
    <Title>{project.title}</Title>
    <Role>
      {project.role} · {project.year}
    </Role>

    <Block>
      <Heading>Overview</Heading>
      <Text>{project.overview}</Text>
    </Block>

    <Block>
      <Heading>Technology stack</Heading>
      <Chips>
        {project.stack.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </Chips>
    </Block>

    <Block>
      <Heading>Key features</Heading>
      <List>
        {project.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </List>
    </Block>

    <Block>
      <Heading>Challenges</Heading>
      <Text>{project.challenges}</Text>
    </Block>

    <Block>
      <Heading>Solutions</Heading>
      <Text>{project.solutions}</Text>
    </Block>

    <Actions>
      {project.live ? (
        <Action href={project.live} target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
          Live demo
        </Action>
      ) : null}
      {project.github ? (
        <Action href={project.github} target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faGithub} />
          GitHub
        </Action>
      ) : null}
    </Actions>
  </article>
);
