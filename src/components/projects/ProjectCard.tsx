import styled from "styled-components";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import type { ProjectItem } from "@/types";

const Card = styled.article`
  display: grid;
  gap: 18px;
  padding: 22px;
  border-radius: 22px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surface};
  backdrop-filter: blur(10px);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.accent};
    box-shadow: ${({ theme }) => theme.shadow};
    background: ${({ theme }) => theme.surfaceElevated};
  }
`;

const Media = styled(Link)`
  display: block;
  overflow: hidden;
  border-radius: 16px;

  img {
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    transition: transform 0.45s ease;
  }

  &:hover img {
    transform: scale(1.04);
  }
`;

const Title = styled.h2`
  font-family: "Futura", sans-serif;
  font-size: clamp(1.2rem, 2vw, 1.5rem);
  font-weight: 700;
`;

const TitleLink = styled(Link)`
  text-decoration: none;
  color: inherit;

  &:hover {
    color: ${({ theme }) => theme.accent};
  }
`;

const Summary = styled.p`
  color: ${({ theme }) => theme.fontColorLight};
  font-family: "Manrope", sans-serif;
  line-height: 1.5;
`;

const Meta = styled.p`
  font-family: "Manrope", sans-serif;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.muted};
  text-transform: uppercase;
  letter-spacing: 0.06em;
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
  min-height: 28px;
  border-radius: 10px;
  padding: 0 11px;
  font-size: 0.75rem;
  line-height: 1;
  white-space: nowrap;
  font-family: "Manrope", sans-serif;
  font-weight: 700;
  letter-spacing: 0.02em;
  background: ${({ theme }) => theme.accentSoft};
  color: ${({ theme }) => theme.fontColor};
  border: 1px solid ${({ theme }) => theme.cardBorder};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
`;

const IconLink = styled.a`
  color: ${({ theme }) => theme.fontColor};
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.accent};
  }
`;

const Details = styled(Link)`
  margin-left: auto;
  color: ${({ theme }) => theme.accent};
  font-family: "Manrope", sans-serif;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.accentHover};
  }
`;

interface ProjectCardProps {
  project: ProjectItem;
}

export const ProjectCard = ({ project }: ProjectCardProps) => (
  <Card>
    <Media to={`/project/${project.slug}`}>
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        width={640}
        height={400}
      />
    </Media>
    <div>
      <Meta>
        {project.year}
        {project.featured ? " · Featured" : ""}
      </Meta>
      <Title>
        <TitleLink to={`/project/${project.slug}`}>{project.title}</TitleLink>
      </Title>
    </div>
    <Summary>{project.summary}</Summary>
    <Chips>
      {project.stack.slice(0, 5).map((tech) => (
        <Chip key={tech}>{tech}</Chip>
      ))}
    </Chips>
    <Actions>
      {project.github ? (
        <IconLink
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} GitHub repository`}
        >
          <FontAwesomeIcon icon={faGithub} size="lg" />
        </IconLink>
      ) : null}
      {project.live ? (
        <IconLink
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live site`}
        >
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="lg" />
        </IconLink>
      ) : null}
      <Details to={`/project/${project.slug}`}>View details</Details>
    </Actions>
  </Card>
);
