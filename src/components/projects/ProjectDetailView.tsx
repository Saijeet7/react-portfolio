import styled from "styled-components";
import { Link } from "react-router-dom";
import type { ProjectItem } from "@/types";
import { srcSet } from "@/utils/images";
import {
  ButtonRow,
  MetaList,
  PrimaryAnchor,
  SecondaryAnchor,
} from "@/components/ui/Primitives";

const Back = styled(Link)`
  display: inline-block;
  margin-top: 40px;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.muted};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.fontColor};
  }
`;

const Header = styled.header`
  padding: 32px 0 40px;
  max-width: 760px;

  p.sector {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.muted};
    margin-bottom: 12px;
  }

  h1 {
    font-size: clamp(2rem, 4.4vw, 3rem);
    letter-spacing: -0.03em;
  }

  p.summary {
    margin-top: 16px;
    font-size: 1.125rem;
    line-height: 1.65;
    color: ${({ theme }) => theme.fontColorLight};
  }
`;

const Hero = styled.img`
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: top;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surfaceElevated};
`;

const Body = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 72px;
  margin-top: 56px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 48px;
  }
`;

const Content = styled.div`
  display: grid;
  gap: 40px;
  max-width: 640px;

  h2 {
    font-size: 1.05rem;
    margin-bottom: 12px;
  }

  p,
  li {
    font-size: 1.0625rem;
    line-height: 1.75;
    color: ${({ theme }) => theme.fontColorLight};
  }

  ul {
    display: grid;
    gap: 8px;
    padding-left: 20px;
    list-style: disc;
  }

  li::marker {
    color: ${({ theme }) => theme.muted};
  }
`;

const Aside = styled.aside`
  align-self: start;
  position: sticky;
  top: 96px;

  ${MetaList} > div {
    grid-template-columns: 1fr;
    gap: 4px;
  }

  @media (max-width: 860px) {
    position: static;
    order: -1;
  }
`;

const Actions = styled(ButtonRow)`
  margin-top: 24px;
`;

interface ProjectDetailViewProps {
  project: ProjectItem;
}

export const ProjectDetailView = ({ project }: ProjectDetailViewProps) => (
  <article>
    <Back to="/project">← All projects</Back>

    <Header>
      <p className="sector">{project.sector}</p>
      <h1>{project.title}</h1>
      <p className="summary">{project.summary}</p>
    </Header>

    <Hero
      src={project.image}
      srcSet={srcSet("wide", project.imageName)}
      sizes="(max-width: 1080px) calc(100vw - 40px), 1032px"
      alt={project.imageAlt}
      width={1280}
      height={720}
      {...{ fetchpriority: "high" }}
    />

    <Body>
      <Content>
        <section>
          <h2>Overview</h2>
          <p>{project.overview}</p>
        </section>

        <section>
          <h2>What I did</h2>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>The challenge</h2>
          <p>{project.challenges}</p>
        </section>

        <section>
          <h2>How I approached it</h2>
          <p>{project.solutions}</p>
        </section>
      </Content>

      <Aside>
        <MetaList>
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
        </MetaList>
        {project.live || project.github ? (
          <Actions>
            {project.live ? (
              <PrimaryAnchor
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit site ↗
              </PrimaryAnchor>
            ) : null}
            {project.github ? (
              <SecondaryAnchor
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source code
              </SecondaryAnchor>
            ) : null}
          </Actions>
        ) : null}
      </Aside>
    </Body>
  </article>
);
