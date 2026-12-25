import styled from "styled-components";
import { Link } from "react-router-dom";
import type { ProjectItem } from "@/types";
import { srcSet } from "@/utils/images";
import { ArrowIcon } from "@/components/ui/Icons";
import {
  ButtonRow,
  MetaList,
  PrimaryAnchor,
  SecondaryAnchor,
} from "@/components/ui/Primitives";

const Back = styled(Link)`
  display: inline-block;
  margin-top: 48px;
  color: ${({ theme }) => theme.muted};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.fontColor};
  }
`;

const Header = styled.header`
  padding: 40px 0 56px;

  p.sector {
    color: ${({ theme }) => theme.muted};
    margin-bottom: 16px;
  }

  h1 {
    font-size: clamp(2.5rem, 6.4vw, 5.25rem);
    letter-spacing: -0.04em;
    line-height: 1.02;
  }

  p.summary {
    margin-top: 24px;
    max-width: 620px;
    font-size: 1.1875rem;
    line-height: 1.65;
    color: ${({ theme }) => theme.fontColorLight};
  }
`;

const Hero = styled.img`
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: top;
  border-radius: 20px;
  box-shadow: 0 0 0 1px ${({ theme }) => theme.cardBorder};

  @media (max-width: 720px) {
    aspect-ratio: 16 / 10;
    border-radius: 12px;
  }

  background: ${({ theme }) => theme.surfaceElevated};
`;

const Body = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
  gap: 96px;
  margin-top: 80px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 48px;
  }
`;

const Content = styled.div`
  display: grid;
  gap: 56px;
  max-width: 720px;

  h2 {
    font-size: 1.625rem;
    margin-bottom: 16px;
  }

  p,
  li {
    font-size: 1.125rem;
    line-height: 1.7;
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

const Phones = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;

  img {
    width: 100%;
    height: auto;
    border-radius: 16px;
    box-shadow: 0 0 0 1px ${({ theme }) => theme.cardBorder};
  }

  figcaption {
    margin-top: 10px;
    font-size: 0.9375rem;
    color: ${({ theme }) => theme.muted};
  }

  @media (max-width: 560px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px 14px;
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

const Next = styled(Link)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px 24px;
  margin-top: 112px;
  padding: 40px 0;
  border-top: 1px solid ${({ theme }) => theme.fontColor};
  text-decoration: none;

  .label {
    grid-column: 1 / -1;
    color: ${({ theme }) => theme.muted};
  }

  .name {
    font-size: clamp(1.75rem, 4vw, 3.25rem);
    font-weight: 500;
    letter-spacing: -0.04em;
    line-height: 1.1;
  }

  svg {
    width: 32px;
    height: 32px;
    transition: transform 0.3s ease;
  }

  &:hover svg {
    transform: translateX(8px);
  }

  @media (max-width: 720px) {
    margin-top: 64px;
  }
`;

interface ProjectDetailViewProps {
  project: ProjectItem;
  /** Offered at the end of the page. */
  next: ProjectItem;
}

export const ProjectDetailView = ({ project, next }: ProjectDetailViewProps) => (
  <article>
    <Back to="/project" viewTransition>
      ← All projects
    </Back>

    <Header>
      <p className="sector">{project.sector}</p>
      <h1>{project.title}</h1>
      <p className="summary">{project.summary}</p>
    </Header>

    <Hero
      src={project.image}
      srcSet={srcSet("wide", project.imageName)}
      sizes="(max-width: 720px) calc(100vw - 40px), (max-width: 1288px) calc(100vw - 64px), 1224px"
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

        {project.phones ? (
          <section>
            <h2>On a phone</h2>
            <Phones>
              {project.phones.map((phone) => (
                <figure key={phone.imageName}>
                  <img
                    srcSet={srcSet("wide", phone.imageName)}
                    sizes="(max-width: 560px) 45vw, 227px"
                    alt={phone.alt}
                    width={393}
                    height={659}
                    loading="lazy"
                  />
                  <figcaption>{phone.caption}</figcaption>
                </figure>
              ))}
            </Phones>
          </section>
        ) : null}

        <section>
          <h2>What I did</h2>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        {project.details?.map((detail) => (
          <section key={detail.title}>
            <h2>{detail.title}</h2>
            <ul>
              {detail.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}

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

    <Next to={`/project/${next.slug}`} viewTransition>
      <span className="label">Next project</span>
      <span className="name">{next.title}</span>
      <ArrowIcon />
    </Next>
  </article>
);
