import styled from "styled-components";
import type { ProjectItem } from "@/types";
import { ProjectCard } from "./ProjectCard";

const Grid = styled.div<{ $columns: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: 72px 40px;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 56px 24px;
  }

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
    gap: 44px;
  }

  /* With a lead project, the pairs below it take turns being the wider one. */
  &.lead {
    align-items: end;
  }

  @media (min-width: 721px) {
    &.lead {
      grid-template-columns: repeat(12, minmax(0, 1fr));
    }

    &.lead > div {
      grid-column: span 5;
    }

    &.lead > div:nth-child(4n + 2),
    &.lead > div:nth-child(4n + 5) {
      grid-column: span 7;
    }

    &.lead > div.large:nth-child(n) {
      grid-column: 1 / -1;
    }
  }
`;

interface ProjectListProps {
  projects: ProjectItem[];
  columns?: 2 | 3;
  /** The list opens the page, so its first picture loads straight away. */
  first?: boolean;
  /** Show the first project, and the last if it would stand alone, at full width. */
  lead?: boolean;
}

export const ProjectList = ({
  projects,
  columns = 2,
  first = false,
  lead = false,
}: ProjectListProps) => (
  <Grid $columns={columns} className={lead ? "lead" : undefined}>
    {projects.map((project, index) => {
      const alone = projects.length % 2 === 0 && index === projects.length - 1;
      const large = lead && (index === 0 || alone);
      return (
        <div key={project.id} className={large ? "large" : undefined}>
          <ProjectCard
            project={project}
            priority={first && index === 0}
            large={large}
            width={columns === 3 ? 381 : lead && !large ? 700 : undefined}
          />
        </div>
      );
    })}
  </Grid>
);
