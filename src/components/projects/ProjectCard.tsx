import styled from "styled-components";
import { Link } from "react-router-dom";
import type { ProjectItem } from "@/types";
import { srcSet } from "@/utils/images";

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
  /** Near the top of the page: load the picture straight away. */
  priority?: boolean;
  /** Width of the picture on a wide screen. */
  width?: number;
}

export const ProjectCard = ({
  project,
  priority = false,
  width = 500,
}: ProjectCardProps) => (
  <Card to={`/project/${project.slug}`}>
    <img
      src={project.image}
      srcSet={srcSet("thumbs", project.imageName)}
      sizes={`(max-width: 600px) calc(100vw - 40px), (max-width: 900px) calc(50vw - 36px), ${width}px`}
      alt=""
      loading={priority ? "eager" : "lazy"}
      {...(priority ? { fetchpriority: "high" } : {})}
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
