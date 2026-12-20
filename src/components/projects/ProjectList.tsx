import styled from "styled-components";
import type { ProjectItem } from "@/types";
import { ProjectCard } from "./ProjectCard";

const Grid = styled.div<{ $columns: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: 48px 32px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

interface ProjectListProps {
  projects: ProjectItem[];
  columns?: 2 | 3;
  /** The list opens the page, so its first pictures load straight away. */
  first?: boolean;
}

export const ProjectList = ({
  projects,
  columns = 2,
  first = false,
}: ProjectListProps) => (
  <Grid $columns={columns}>
    {projects.map((project, index) => (
      <ProjectCard
        key={project.id}
        project={project}
        priority={first && index < 2}
        width={columns === 3 ? 322 : 500}
      />
    ))}
  </Grid>
);
