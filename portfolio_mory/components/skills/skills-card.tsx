import type { CSSProperties } from "react";

import { skillsInterface } from "@/config/skills";

const skillBrandColors: Record<string, string> = {
  "HTML 5": "#e34f26",
  "CSS 3": "#1572b6",
  Javascript: "#f7df1e",
  "Vue.js": "#42b883",
  Typescript: "#3178c6",
  React: "#61dafb",
  "Next.js": "#f5f5f5",
  "Tailwind CSS": "#06b6d4",
  Laravel: "#ff2d20",
  "Nest.js": "#e0234e",
  Flask: "#f5f5f5",
  "React Native": "#61dafb",
  MySQL: "#4479a1",
  Git: "#f05032",
  Prisma: "#5a67d8",
  Firebase: "#ffca28",
};

interface SkillsCardProps {
  skills: skillsInterface[];
}

export default function SkillsCard({ skills }: SkillsCardProps) {
  return (
    <div className="skills-grid">
      {skills.map((skill, id) => (
        <article
          className="skill-card"
          key={skill.name}
          style={{ "--skill-brand": skillBrandColors[skill.name] ?? "#b0f5e0" } as CSSProperties}
        >
          <div className="skill-card-top">
            <span className="skill-card-index">{String(id + 1).padStart(2, "0")}</span>
            <span className="skill-card-rating" aria-label={`Niveau ${skill.rating} sur 5`}>
              {skill.rating}/5
            </span>
          </div>
          <div className="skill-card-icon"><skill.icon size={38} /></div>
          <div className="skill-card-copy">
            <h2>{skill.name}</h2>
            <p>{skill.description}</p>
          </div>
          <div className="skill-card-meter" aria-hidden="true">
            <span style={{ width: `${(skill.rating / 5) * 100}%` }} />
          </div>
        </article>
      ))}
    </div>
  );
}
