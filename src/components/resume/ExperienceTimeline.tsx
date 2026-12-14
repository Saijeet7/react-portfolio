import styled from "styled-components";
import type { ExperienceItem } from "@/types";

export const ResumeRow = styled.div`
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: 32px;
  padding: 28px 0;
  border-bottom: 1px solid ${({ theme }) => theme.cardBorder};

  &:first-child {
    border-top: 1px solid ${({ theme }) => theme.cardBorder};
  }

  &:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }

  .when {
    color: ${({ theme }) => theme.muted};
    font-size: 0.925rem;
    line-height: 1.5;
  }

  h3 {
    font-size: 1.1rem;
  }

  .where {
    margin-top: 4px;
    color: ${({ theme }) => theme.fontColorLight};
    font-size: 0.95rem;
  }

  p.desc {
    margin-top: 14px;
    color: ${({ theme }) => theme.fontColorLight};
    line-height: 1.7;
  }

  ul {
    margin-top: 14px;
    display: grid;
    gap: 6px;
    padding-left: 20px;
    list-style: disc;
  }

  li {
    color: ${({ theme }) => theme.fontColorLight};
    line-height: 1.6;
  }

  li::marker {
    color: ${({ theme }) => theme.muted};
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 8px;
  }
`;

interface ExperienceTimelineProps {
  items: ExperienceItem[];
}

export const ExperienceTimeline = ({ items }: ExperienceTimelineProps) => (
  <div>
    {items.map((item) => (
      <ResumeRow key={`${item.title}-${item.period}`}>
        <div className="when">
          {item.period}
          <br />
          {item.type}
        </div>
        <div>
          <h3>{item.title}</h3>
          <p className="where">
            {item.company}
            {item.location ? ` · ${item.location}` : ""}
          </p>
          <p className="desc">{item.description}</p>
          {item.highlights?.length ? (
            <ul>
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </ResumeRow>
    ))}
  </div>
);
