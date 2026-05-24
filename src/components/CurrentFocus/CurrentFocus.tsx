import React, { useEffect, useState, useRef } from 'react';
import { Sparkles, Cpu, Layout, Package } from 'lucide-react';

interface FocusArea {
  title: string;
  description: string;
  icon: React.ReactNode;
  level: number; // percentage of exploration depth
  topics: string[];
}

export const CurrentFocus: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const focusAreas: FocusArea[] = [
    {
      title: 'Generative AI',
      description: 'Understanding LLMs, prompt pipelines, context injection (RAG), and parameter optimization techniques.',
      icon: <Sparkles className="text-amber-warm" size={22} />,
      level: 80,
      topics: ['RAG Architectures', 'LLM Fine-tuning', 'Prompt Tuning', 'Vector Stores'],
    },
    {
      title: 'Agent Systems',
      description: 'Architecting autonomous agentic frameworks using tool calling, multi-agent collaborations, and persistence layers.',
      icon: <Cpu className="text-lavender-soft" size={22} />,
      level: 70,
      topics: ['Tool Call Protocols', 'Stateful Chains', 'LangGraph', 'Agent Memory'],
    },
    {
      title: 'Modern Web Interfaces',
      description: 'Building design-first interfaces using advanced layout paradigms, glassmorphism, responsive systems, and micro-animations.',
      icon: <Layout className="text-amber-warm" size={22} />,
      level: 85,
      topics: ['Next.js Framework', 'Tailwind Systems', 'CSS Layout Grids', 'Performance Opt'],
    },
    {
      title: 'Intelligent Products',
      description: 'Conceptualizing, mapping, and engineering software that embeds smart reasoning features into daily-use products.',
      icon: <Package className="text-lavender-soft" size={22} />,
      level: 75,
      topics: ['Product-Led Design', 'User Centric UX', 'Embeddings Search', 'Semantic Sync'],
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="current-focus"
      className="py-24 md:py-32 relative px-6 md:px-12 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full blob-gradient-1 pointer-events-none opacity-20" />

      {/* Header */}
      <div className="flex flex-col items-start space-y-4 text-left mb-16">
        <div className="inline-flex items-center space-x-2">
          <span className="h-[1px] w-8 bg-lavender-soft" />
          <span className="font-jakarta text-xs tracking-[0.3em] font-semibold text-lavender-soft uppercase">
            Specialization
          </span>
        </div>

        <h2 className="font-sora font-extrabold text-4xl md:text-5xl text-white-off leading-tight tracking-tight">
          What I’m <span className="text-gradient-amber">exploring</span>
        </h2>
      </div>

      {/* Grid of Focus Areas */}
      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {focusAreas.map((area, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={index}
              className="p-8 rounded-2xl bg-navy-surface/30 backdrop-blur-md border border-white-off/5 hover:border-white-off/10 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                {/* Header info */}
                <div className="flex items-center space-x-3.5">
                  <div className="p-3 rounded-xl bg-navy-deep border border-white-off/5 group-hover:scale-105 transition-transform duration-300">
                    {area.icon}
                  </div>
                  <h3 className="font-sora text-lg md:text-xl font-bold text-white-off group-hover:text-amber-warm transition-colors">
                    {area.title}
                  </h3>
                </div>

                <p className="font-inter text-sm md:text-base text-gray-muted text-left leading-relaxed">
                  {area.description}
                </p>

                {/* Subtopic tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {area.topics.map((topic, tIndex) => (
                    <span
                      key={tIndex}
                      className="font-jakarta text-[10px] tracking-wider uppercase font-semibold px-2 py-0.5 rounded bg-navy-deep/50 text-gray-muted/80 border border-white-off/5"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Progress bar area */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-jakarta text-gray-muted uppercase tracking-widest text-[9px] font-bold">
                    Depth of Study
                  </span>
                  <span className={`font-sora font-semibold ${isEven ? 'text-amber-warm' : 'text-lavender-soft'}`}>
                    {area.level}%
                  </span>
                </div>
                
                {/* Visual line */}
                <div className="h-2 w-full bg-navy-deep rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ease-out ${
                      isEven
                        ? 'bg-gradient-to-r from-amber-warm/80 to-amber-warm'
                        : 'bg-gradient-to-r from-lavender-soft/80 to-lavender-soft'
                    }`}
                    style={{ width: isVisible ? `${area.level}%` : '0%' }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
export default CurrentFocus;
