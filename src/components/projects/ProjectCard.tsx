import styled from "styled-components";
import { Link } from "react-router-dom";
import type { ProjectItem } from "@/types";
import { ArrowIcon } from "@/components/ui/Icons";
import { srcSet } from "@/utils/images";

const Card = styled(Link)`
  display: grid;
  gap: 20px;
  align-content: start;
  text-decoration: none;
  color: inherit;

  &:focus-visible {
    border-radius: 16px;
  }
`;

const Picture = styled.div<{ $large: boolean }>`
  overflow: hidden;
  aspect-ratio: ${({ $large }) => ($large ? "16 / 9" : "16 / 10")};
  border-radius: 16px;
  background: ${({ theme }) => theme.surfaceElevated};
  /* Keeps pale screenshots from melting into the page. */
  box-shadow: 0 0 0 1px ${({ theme }) => theme.cardBorder};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  ${Card}:hover & img {
    transform: scale(1.025);
  }

  /* The picture settles into its frame as it scrolls into view. */
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      img {
        animation: settle linear both;
        animation-timeline: view();
        animation-range: entry 0% cover 45%;
      }
    }
  }

  @keyframes settle {
    from {
      scale: 1.14;
    }
    to {
      scale: 1;
    }
  }

  @media (max-width: 720px) {
    aspect-ratio: 16 / 10;
    border-radius: 12px;
  }
`;

const Title = styled.div<{ $large: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  h3 {
    font-size: ${({ $large }) => ($large ? "clamp(1.4rem, 2.4vw, 2rem)" : "1.375rem")};
    letter-spacing: -0.03em;
  }

  svg {
    flex: none;
    width: 22px;
    height: 22px;
    transition: transform 0.3s ease;
  }

  ${Card}:hover & svg {
    transform: translateX(6px);
  }
`;

const Summary = styled.p`
  margin-top: 8px;
  max-width: 560px;
  line-height: 1.6;
  color: ${({ theme }) => theme.fontColorLight};
`;

const Meta = styled.p`
  margin-top: 10px;
  font-size: 0.925rem;
  color: ${({ theme }) => theme.muted};
`;

interface ProjectCardProps {
  project: ProjectItem;
  /** Near the top of the page: load the picture straight away. */
  priority?: boolean;
  /** Takes the full width of the page. */
  large?: boolean;
  /** Width of the picture on a wide screen. */
  width?: number;
}

export const ProjectCard = ({
  project,
  priority = false,
  large = false,
  width = large ? 1224 : 592,
}: ProjectCardProps) => (
  <Card to={`/project/${project.slug}`} viewTransition>
    <Picture $large={large}>
      <img
        src={project.image}
        srcSet={srcSet(large ? "wide" : "thumbs", project.imageName)}
        sizes={`(max-width: 720px) calc(100vw - 40px), (max-width: 1288px) calc(${large ? "100vw - 64px" : "50vw - 52px"}), ${width}px`}
        alt=""
        loading={priority ? "eager" : "lazy"}
        {...(priority ? { fetchpriority: "high" } : {})}
        width={640}
        height={400}
      />
    </Picture>
    <div>
      <Title $large={large}>
        <h3>{project.title}</h3>
        <ArrowIcon />
      </Title>
      <Summary>{project.summary}</Summary>
      <Meta>
        {project.role}, {project.year.replace(/^Since/, "since")}
      </Meta>
    </div>
  </Card>
);
