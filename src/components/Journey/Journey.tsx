import React from 'react';
import { Rocket, Code, Brain, Layers, Compass } from 'lucide-react';

interface TimelineStep {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  accent: 'amber' | 'lavender';
}

export const Journey: React.FC = () => {
  const steps: TimelineStep[] = [
    {
      year: '2022',
      title: 'Started exploring development',
      description: 'Learned fundamentals of web development, object-oriented concepts, and building basic script integrations.',
      icon: <Code size={18} />,
      accent: 'lavender',
    },
    {
      year: '2023',
      title: 'Built first projects',
      description: 'Created dynamic full-stack applications and frontend landing pages, exploring database systems and state management.',
      icon: <Rocket size={18} />,
      accent: 'amber',
    },
    {
      year: '2024',
      title: 'Started AI/ML specialization',
      description: 'Enrolled in core intelligence modules at Galgotias University, specializing in regression models, neural networks, and OpenCV pipelines.',
      icon: <Brain size={18} />,
      accent: 'lavender',
    },
    {
      year: '2025',
      title: 'Building production-ready experiences',
      description: 'Developing high-performance user interfaces and deploying machine learning pipelines locally and to cloud hosting providers.',
      icon: <Layers size={18} />,
      accent: 'amber',
    },
    {
      year: 'Future',
      title: 'AI Engineer / Founder',
      description: 'Aims to architect next-generation agent platforms and build meaningful, design-first products that bridge AI with utility.',
      icon: <Compass size={18} />,
      accent: 'lavender',
    },
  ];

  return (
    <section
      id="journey"
      className="min-h-screen py-24 md:py-32 relative px-6 md:px-12 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] rounded-full blob-gradient-1 pointer-events-none opacity-20" />

      {/* Header */}
      <div className="flex flex-col items-start space-y-4 text-left mb-20">
        <div className="inline-flex items-center space-x-2">
          <span className="h-[1px] w-8 bg-amber-warm" />
          <span className="font-jakarta text-xs tracking-[0.3em] font-semibold text-amber-warm uppercase">
            Timeline
          </span>
        </div>

        <h2 className="font-sora font-extrabold text-4xl md:text-5xl text-white-off leading-tight tracking-tight">
          The <span className="text-gradient-lavender">Journey</span>
        </h2>
      </div>

      {/* Vertical Timeline Structure */}
      <div className="relative border-l border-white-off/10 max-w-4xl mx-auto pl-8 md:pl-12 space-y-12 text-left">
        {steps.map((step, index) => {
          const isAmber = step.accent === 'amber';
          return (
            <div key={index} className="relative group">
              {/* Timeline dot */}
              <div
                className={`absolute -left-[41px] md:-left-[57px] top-1.5 w-6 h-6 rounded-full bg-navy-deep border-2 flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                  isAmber
                    ? 'border-amber-warm text-amber-warm shadow-[0_0_12px_rgba(230,168,91,0.3)]'
                    : 'border-lavender-soft text-lavender-soft shadow-[0_0_12px_rgba(167,139,250,0.3)]'
                }`}
              >
                {step.icon}
              </div>

              {/* Step Card Content */}
              <div className="p-6 md:p-8 rounded-2xl bg-navy-surface/30 backdrop-blur-md border border-white-off/5 hover:border-white-off/10 transition-all duration-300 hover:shadow-lg flex flex-col space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`font-sora text-sm font-semibold tracking-wider ${
                      isAmber ? 'text-amber-warm' : 'text-lavender-soft'
                    }`}
                  >
                    {step.year}
                  </span>
                </div>
                
                <h3 className="font-sora text-lg md:text-xl font-bold text-white-off group-hover:text-amber-warm transition-colors duration-300">
                  {step.title}
                </h3>
                
                <p className="font-inter text-sm md:text-base text-gray-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
export default Journey;
