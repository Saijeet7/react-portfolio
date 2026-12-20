import styled from "styled-components";
import { Link } from "react-router-dom";
import type { ProjectItem } from "@/types";
import { srcSet } from "@/utils/images";

const Row = styled(Link)`
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr) auto;
  gap: 28px;
  align-items: center;
  padding: 20px 0;
  border-bottom: 1px solid ${({ theme }) => theme.cardBorder};
  text-decoration: none;
  color: inherit;

  &:first-child {
    border-top: 1px solid ${({ theme }) => theme.cardBorder};
  }

  &:last-child {
    border-bottom: 0;
  }

  img {
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    object-position: top;
    border-radius: 4px;
    background: ${({ theme }) => theme.surfaceElevated};
    border: 1px solid ${({ theme }) => theme.cardBorder};
  }

  h3 {
    font-size: 1.2rem;
    letter-spacing: -0.02em;
    transition: color 0.15s ease;
  }

  &:hover h3 {
    color: ${({ theme }) => theme.accent};
  }

  @media (max-width: 720px) {
    grid-template-columns: 112px minmax(0, 1fr);
    gap: 18px;
    align-items: start;
  }
`;

const Summary = styled.p`
  margin-top: 6px;
  color: ${({ theme }) => theme.fontColorLight};
  font-size: 0.975rem;
  line-height: 1.55;
`;

const Meta = styled.p`
  color: ${({ theme }) => theme.muted};
  font-size: 0.875rem;
  text-align: right;
  white-space: nowrap;

  span {
    display: block;
  }

  @media (max-width: 720px) {
    grid-column: 2;
    text-align: left;
    white-space: normal;
    margin-top: -8px;

    span {
      display: inline;
    }

    span + span::before {
      content: " · ";
    }
  }
`;

interface ProjectRowProps {
  project: ProjectItem;
}

export const ProjectRow = ({ project }: ProjectRowProps) => (
  <Row to={`/project/${project.slug}`}>
    <img
      src={project.image}
      srcSet={srcSet("thumbs", project.imageName)}
      sizes="(max-width: 720px) 112px, 200px"
      alt=""
      loading="lazy"
      width={400}
      height={250}
    />
    <div>
      <h3>{project.title}</h3>
      <Summary>{project.summary}</Summary>
    </div>
    <Meta>
      <span>{project.role}</span>
      <span>{project.year}</span>
    </Meta>
  </Row>
);
