import styled from "styled-components";
import type { SkillItem } from "@/types";

const Wrap = styled.section`
  margin-bottom: 48px;
`;

const Heading = styled.h2`
  font-family: "Futura", sans-serif;
  font-size: clamp(1.4rem, 2vw, 1.8rem);
  font-weight: 700;
  margin-bottom: 24px;
  text-transform: uppercase;
`;

const Groups = styled.div`
  display: grid;
  gap: 22px;
`;

const Group = styled.div`
  display: grid;
  gap: 12px;
`;

const Category = styled.h3`
  font-family: "Manrope", sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.muted};
`;

const Chips = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const Chip = styled.li`
  list-style: none;
  font-family: "Manrope", sans-serif;
  font-size: 0.92rem;
  font-weight: 600;
  padding: 10px 16px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.cardBorder};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.fontColor};
  transition: border-color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.accent};
    background: ${({ theme }) => theme.accentSoft};
  }
`;

const categoryLabels: Record<SkillItem["category"], string> = {
  frontend: "Frontend",
  tools: "Tools",
  other: "Other",
};

interface SkillsGridProps {
  items: SkillItem[];
}

export const SkillsGrid = ({ items }: SkillsGridProps) => {
  const categories: SkillItem["category"][] = ["frontend", "tools", "other"];

  return (
    <Wrap aria-labelledby="skills-heading">
      <Heading id="skills-heading">Skills</Heading>
      <Groups>
        {categories.map((category) => {
          const group = items.filter((skill) => skill.category === category);
          if (group.length === 0) return null;

          return (
            <Group key={category}>
              <Category>{categoryLabels[category]}</Category>
              <Chips>
                {group.map((skill) => (
                  <Chip key={skill.name}>{skill.name}</Chip>
                ))}
              </Chips>
            </Group>
          );
        })}
      </Groups>
    </Wrap>
  );
};
