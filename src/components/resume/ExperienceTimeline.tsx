import styled from "styled-components";
import { motion } from "framer-motion";
import type { ExperienceItem } from "@/types";

const Timeline = styled.div`
  display: grid;
  gap: 28px;
  margin-bottom: 48px;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    left: 8px;
    top: 6px;
    bottom: 6px;
    width: 2px;
    background: linear-gradient(
      180deg,
      ${({ theme }) => theme.accent},
      transparent
    );
  }
`;

const Item = styled(motion.article)`
  padding-left: 36px;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    left: 2px;
    top: 8px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: ${({ theme }) => theme.accent};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.surface};
  }
`;

const Eyebrow = styled.p`
  font-family: "Manrope", sans-serif;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 6px;
`;

const Title = styled.h3`
  font-family: "Futura", sans-serif;
  font-size: clamp(1.1rem, 2vw, 1.35rem);
  font-weight: 700;
  margin-bottom: 4px;
`;

const Meta = styled.p`
  color: ${({ theme }) => theme.accent};
  font-family: "Manrope", sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  margin-bottom: 10px;
`;

const Description = styled.p`
  color: ${({ theme }) => theme.fontColorLight};
  font-family: "Manrope", sans-serif;
  line-height: 1.55;
  margin-bottom: 10px;
`;

const List = styled.ul`
  display: grid;
  gap: 6px;
  padding-left: 18px;
  list-style: disc;

  li {
    color: ${({ theme }) => theme.fontColorLight};
    font-family: "Manrope", sans-serif;
    line-height: 1.45;
  }
`;

interface ExperienceTimelineProps {
  items: ExperienceItem[];
}

export const ExperienceTimeline = ({ items }: ExperienceTimelineProps) => (
  <section aria-labelledby="experience-heading">
    <SectionHeading id="experience-heading">Experience</SectionHeading>
    <Timeline>
      {items.map((item, index) => (
        <Item
          key={`${item.company}-${item.title}-${item.period}`}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, delay: index * 0.05 }}
        >
          <Eyebrow>
            {item.type} · {item.period}
          </Eyebrow>
          <Title>{item.title}</Title>
          <Meta>{item.company}</Meta>
          <Description>{item.description}</Description>
          {item.highlights ? (
            <List>
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </List>
          ) : null}
        </Item>
      ))}
    </Timeline>
  </section>
);

const SectionHeading = styled.h2`
  font-family: "Futura", sans-serif;
  font-size: clamp(1.4rem, 2vw, 1.8rem);
  font-weight: 700;
  margin-bottom: 24px;
  text-transform: uppercase;
`;
