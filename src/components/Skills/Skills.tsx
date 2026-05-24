import React from 'react';
import { Cpu, Terminal, Cloud, Palette } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // percentage
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

export const Skills: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'AI / Machine Learning',
      icon: <Cpu className="text-amber-warm" size={20} />,
      skills: [
        { name: 'Python', level: 90 },
        { name: 'TensorFlow', level: 75 },
        { name: 'Scikit Learn', level: 80 },
        { name: 'Pandas', level: 85 },
        { name: 'NumPy', level: 85 },
        { name: 'OpenCV', level: 70 },
      ],
    },
    {
      title: 'Development',
      icon: <Terminal className="text-lavender-soft" size={20} />,
      skills: [
        { name: 'JavaScript / TypeScript', level: 85 },
        { name: 'React.js', level: 80 },
        { name: 'Node.js', level: 75 },
        { name: 'Java', level: 70 },
        { name: 'HTML5 & CSS3', level: 90 },
      ],
    },
    {
      title: 'Cloud & Tools',
      icon: <Cloud className="text-amber-warm" size={20} />,
      skills: [
        { name: 'Git & GitHub', level: 85 },
        { name: 'Docker', level: 65 },
        { name: 'Firebase', level: 75 },
        { name: 'Vercel', level: 80 },
      ],
    },
    {
      title: 'Design',
      icon: <Palette className="text-lavender-soft" size={20} />,
      skills: [
        { name: 'Figma', level: 75 },
        { name: 'Canva', level: 80 },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col justify-center py-24 md:py-32 relative px-6 md:px-12 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] rounded-full blob-gradient-1 pointer-events-none opacity-40" />

      <div className="flex flex-col items-start space-y-4 text-left mb-16">
        <div className="inline-flex items-center space-x-2">
          <span className="h-[1px] w-8 bg-amber-warm" />
          <span className="font-jakarta text-xs tracking-[0.3em] font-semibold text-amber-warm uppercase">
            Expertise
          </span>
        </div>

        <h2 className="font-sora font-extrabold text-4xl md:text-5xl text-white-off leading-tight tracking-tight">
          Stack I work <span className="text-gradient-lavender">with</span>
        </h2>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {skillCategories.map((category, catIndex) => (
          <div
            key={catIndex}
            className="p-8 rounded-2xl bg-navy-surface/30 backdrop-blur-md border border-white-off/5 hover:border-white-off/10 hover:shadow-2xl transition-all duration-300 flex flex-col"
          >
            {/* Category Header */}
            <div className="flex items-center space-x-3 mb-8 pb-4 border-b border-white-off/5">
              <div className="p-2.5 rounded-xl bg-navy-deep border border-white-off/5">
                {category.icon}
              </div>
              <h3 className="font-sora text-lg font-bold text-white-off">
                {category.title}
              </h3>
            </div>

            {/* Skills List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-grow">
              {category.skills.map((skill, skillIndex) => (
                <div
                  key={skillIndex}
                  className="flex flex-col space-y-2 p-3.5 rounded-xl bg-navy-deep/40 border border-white-off/5 hover:border-amber-warm/20 hover:bg-navy-deep/60 transition-all duration-300 group"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-jakarta text-sm font-medium text-gray-muted group-hover:text-white-off transition-colors">
                      {skill.name}
                    </span>
                    <span className="font-jakarta text-[10px] text-amber-warm/80 font-semibold uppercase tracking-wider">
                      {skill.level}%
                    </span>
                  </div>
                  
                  {/* Skill level bar indicator */}
                  <div className="h-1.5 w-full bg-navy-surface rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ease-out ${
                        catIndex % 2 === 0
                          ? 'bg-gradient-to-r from-amber-warm/70 to-amber-warm'
                          : 'bg-gradient-to-r from-lavender-soft/70 to-lavender-soft'
                      }`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Skills;
