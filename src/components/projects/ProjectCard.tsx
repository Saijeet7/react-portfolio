import styled from "styled-components";
import { Link } from "react-router-dom";
import type { ProjectItem } from "@/types";

const Card = styled(Link)`
  display: grid;
  gap: 16px;
  text-decoration: none;
  color: inherit;

  img {
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    object-position: top;
    border-radius: 6px;
    border: 1px solid ${({ theme }) => theme.cardBorder};
    background: ${({ theme }) => theme.surfaceElevated};
  }

  h3 {
    font-size: 1.15rem;
    letter-spacing: -0.02em;
    transition: color 0.15s ease;
  }

  &:hover h3 {
    color: ${({ theme }) => theme.accent};
  }
`;

const Meta = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 4px;
`;

const Summary = styled.p`
  margin-top: 6px;
  font-size: 0.95rem;
  line-height: 1.55;
  color: ${({ theme }) => theme.fontColorLight};
`;

interface ProjectCardProps {
  project: ProjectItem;
}

export const ProjectCard = ({ project }: ProjectCardProps) => (
  <Card to={`/project/${project.slug}`}>
    <img
      src={project.image}
      alt=""
      loading="lazy"
      width={640}
      height={400}
    />
    <div>
      <Meta>
        {project.sector} · {project.year}
      </Meta>
      <h3>{project.title}</h3>
      <Summary>{project.summary}</Summary>
    </div>
  </Card>
);
