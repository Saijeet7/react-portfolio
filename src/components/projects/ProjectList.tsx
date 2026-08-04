import styled from "styled-components";
import type { ProjectItem } from "@/types";
import { ProjectCard } from "./ProjectCard";

const Section = styled.section`
  margin-bottom: 40px;
`;

const Heading = styled.h2`
  font-family: "Futura", sans-serif;
  font-size: clamp(1.3rem, 2vw, 1.6rem);
  font-weight: 700;
  margin-bottom: 20px;
  text-transform: uppercase;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

interface ProjectListProps {
  title: string;
  projects: ProjectItem[];
}

export const ProjectList = ({ title, projects }: ProjectListProps) => (
  <Section>
    <Heading>{title}</Heading>
    <Grid>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </Grid>
  </Section>
);
