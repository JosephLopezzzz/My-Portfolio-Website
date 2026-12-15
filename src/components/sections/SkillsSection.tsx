import React, { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { FaChartBar, FaFileExcel } from 'react-icons/fa';
import { SiDatabricks, SiSqlite } from 'react-icons/si';
import type { IconType } from 'react-icons';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { LayoutGrid } from 'lucide-react';
import { usePortfolioSound } from "@/lib/portfolioSounds";
import SpotlightCard from '@/components/ui/SpotlightCard';

type Skill = { name: string; icon?: string; component?: IconType; iconClassName?: string; invertDark?: boolean };
type SkillGroup = { category: string; skills: Skill[] };

const fullTechStack: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', invertDark: true },
      { name: 'React Native', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'Bootstrap', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
      { name: 'Expo', icon: '/expo-go-app-logo-png_seeklogo-457073.png' },
    ]
  },
  {
    category: 'Backend & Database',
    skills: [
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
      { name: 'C', icon: '/c-logo.svg' },
      { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    ]
  },
  {
    category: 'Data & Analytics',
    skills: [
      { name: 'Excel', component: FaFileExcel, iconClassName: 'text-[#217346]' },
      { name: 'Power BI', component: FaChartBar, iconClassName: 'text-[#F2C811]' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'SQLite', component: SiSqlite, iconClassName: 'text-[#003B57]' },
      { name: 'Databricks', component: SiDatabricks, iconClassName: 'text-[#FF3621]' },
    ]
  },
  {
    category: 'Tools & Version Control',
    skills: [
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', invertDark: true },
      { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
      { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
      { name: 'Obsidian', icon: '/obsidian-color.svg' }
    ]
  },
  {
    category: 'AI Tools',
    skills: [
      { name: 'Claude', icon: '/claude-color.svg' },
      { name: 'OpenAI Codex', icon: '/codex-color.svg' },
      { name: 'DeepSeek', icon: '/deepseek-color.svg' },
      { name: 'Gemini', icon: '/gemini-color.svg' },
    ]
  }
];

const allSkills = fullTechStack.flatMap(cat => cat.skills);

const SkillBadge = ({ skill, animated = false }: { skill: Skill; animated?: boolean }) => {
  const Icon = skill.component;

  return (
    <SpotlightCard
      data-sound-hover={animated ? undefined : ""}
      className="mx-2 inline-flex items-center !p-0 !rounded-lg border border-border bg-card shadow-lg transition-all duration-300 cursor-default hover:border-primary/50 hover:z-10 hover:scale-[1.02] hover:shadow-2xl motion-reduce:hover:scale-100"
      spotlightColor="rgba(255, 255, 255, 0.08)"
    >
      <span className="relative z-[2] inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground whitespace-nowrap">
        {Icon ? (
          <Icon aria-hidden="true" className={`w-5 h-5 shrink-0 ${skill.iconClassName ?? ''}`} />
        ) : (
          <img
            src={skill.icon}
            alt=""
            className={`w-5 h-5 object-contain ${skill.invertDark ? 'dark:invert' : ''}`}
          />
        )}
        {skill.name}
      </span>
    </SpotlightCard>
  );
};

const SkillsSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const prefersReducedMotion = useReducedMotion();
  const [isExpanded, setIsExpanded] = useState(false);
  const { playCue } = usePortfolioSound();

  // Split into 3 rows for marquee
  const row1 = allSkills.slice(0, Math.ceil(allSkills.length / 3));
  const row2 = allSkills.slice(Math.ceil(allSkills.length / 3), Math.ceil(allSkills.length * 2 / 3));
  const row3 = allSkills.slice(Math.ceil(allSkills.length * 2 / 3));

  return (
    <section id="skills" className="w-full relative py-2" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className={`max-w-3xl mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-display font-medium text-foreground mb-2">
              {isExpanded ? 'Full Tech Stack' : 'Technologies'}
            </h2>
            {isExpanded && (
              <p className="text-muted-foreground text-sm">More tools and technologies from my projects and learning.</p>
            )}
          </div>

          <button
            data-sound-hover
            onClick={() => {
              setIsExpanded(!isExpanded);
              playCue(isExpanded ? "close" : "open");
            }}
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            aria-expanded={isExpanded}
            aria-controls="skills-content"
          >
            <LayoutGrid size={16} />
            {isExpanded ? 'Show Less' : 'View All >'}
          </button>
        </div>

        {/* Content */}
        {!isExpanded && prefersReducedMotion ? (
          <div id="skills-content" className="flex flex-wrap gap-2">
            {allSkills.map((skill) => <SkillBadge key={skill.name} skill={skill} />)}
          </div>
        ) : !isExpanded ? (
          <div id="skills-content" data-sound-hover className="flex flex-col gap-4 overflow-hidden relative w-full [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)] pb-4">

            <div className="flex w-max animate-marquee">
              {[...row1, ...row1].map((skill, idx) => (
                <SkillBadge key={`${skill.name}-${idx}`} skill={skill} animated />
              ))}
            </div>

            <div className="flex w-max animate-marquee-reverse">
              {[...row2, ...row2].map((skill, idx) => (
                <SkillBadge key={`${skill.name}-${idx}`} skill={skill} animated />
              ))}
            </div>

            <div className="flex w-max animate-marquee">
              {[...row3, ...row3].map((skill, idx) => (
                <SkillBadge key={`${skill.name}-${idx}`} skill={skill} animated />
              ))}
            </div>

          </div>
        ) : (
          <div id="skills-content" className="space-y-12 animate-fade-in">
            {fullTechStack.map((category) => (
              <div key={category.category} className="border-b border-border/10 pb-8 last:border-0">
                <h3 className="text-lg font-semibold text-foreground mb-6">{category.category}</h3>
                <div className="flex flex-wrap gap-4">
                  {category.skills.map((skill) => (
                    <SkillBadge key={skill.name} skill={skill} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default SkillsSection;
