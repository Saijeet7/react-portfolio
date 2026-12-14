import type { SkillGroup } from "@/types";
import { ResumeRow } from "./ExperienceTimeline";

interface SkillsGridProps {
  items: SkillGroup[];
}

export const SkillsGrid = ({ items }: SkillsGridProps) => (
  <div>
    {items.map((group) => (
      <ResumeRow key={group.label}>
        <div className="when">{group.label}</div>
        <p className="where" style={{ marginTop: 0 }}>
          {group.items.join(", ")}
        </p>
      </ResumeRow>
    ))}
  </div>
);
