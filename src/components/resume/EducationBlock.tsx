import type { EducationItem } from "@/types";
import { ResumeRow } from "./ExperienceTimeline";

interface EducationBlockProps {
  items: EducationItem[];
}

export const EducationBlock = ({ items }: EducationBlockProps) => (
  <div>
    {items.map((item) => (
      <ResumeRow key={item.school}>
        <div className="when">{item.period}</div>
        <div>
          <h3>{item.degree}</h3>
          <p className="where">
            {item.school} · {item.detail}
          </p>
        </div>
      </ResumeRow>
    ))}
  </div>
);
