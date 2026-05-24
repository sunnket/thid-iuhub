import React from 'react';
import { Cpu, Cloud, Compass, BarChart } from 'lucide-react';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  icon: React.ReactNode;
  accent: 'amber' | 'lavender';
}

export const Certifications: React.FC = () => {
  const certifications: Certification[] = [
    {
      title: 'Machine Learning',
      issuer: 'Coursera / Stanford',
      date: 'Dec 2024',
      icon: <Cpu size={22} className="text-amber-warm" />,
      accent: 'amber',
    },
    {
      title: 'Cloud Computing',
      issuer: 'Google Cloud / AWS',
      date: 'Jan 2025',
      icon: <Cloud size={22} className="text-lavender-soft" />,
      accent: 'lavender',
    },
    {
      title: 'Design Thinking',
      issuer: 'Interaction Design Foundation',
      date: 'Mar 2024',
      icon: <Compass size={22} className="text-amber-warm" />,
      accent: 'amber',
    },
    {
      title: 'Data Analytics',
      issuer: 'IBM Academic Alliance',
      date: 'Jun 2024',
      icon: <BarChart size={22} className="text-lavender-soft" />,
      accent: 'lavender',
    },
  ];

  return (
    <section
      id="certifications"
      className="py-24 md:py-32 relative px-6 md:px-12 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full blob-gradient-2 pointer-events-none opacity-20" />

      {/* Header */}
      <div className="flex flex-col items-start space-y-4 text-left mb-16">
        <div className="inline-flex items-center space-x-2">
          <span className="h-[1px] w-8 bg-lavender-soft" />
          <span className="font-jakarta text-xs tracking-[0.3em] font-semibold text-lavender-soft uppercase">
            Credentials
          </span>
        </div>

        <h2 className="font-sora font-extrabold text-4xl md:text-5xl text-white-off leading-tight tracking-tight">
          Learning <span className="text-gradient-amber">never stops</span>
        </h2>
      </div>

      {/* Grid structure */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {certifications.map((cert, index) => {
          return (
            <div
              key={index}
              className="p-6 rounded-xl bg-navy-surface/30 backdrop-blur-md border border-white-off/5 hover:border-white-off/15 hover:-translate-y-1 transition-all duration-300 flex flex-col items-start text-left space-y-4 group"
            >
              {/* Badge Icon */}
              <div className="p-3 rounded-lg bg-navy-deep border border-white-off/5 group-hover:scale-105 transition-transform duration-300">
                {cert.icon}
              </div>

              {/* Title & Info */}
              <div className="flex-grow space-y-1">
                <h3 className="font-sora font-bold text-base text-white-off group-hover:text-amber-warm transition-colors duration-300">
                  {cert.title}
                </h3>
                <p className="font-jakarta text-xs text-gray-muted">{cert.issuer}</p>
              </div>

              <div className="w-full flex items-center justify-between pt-2 border-t border-white-off/5">
                <span className="font-jakarta text-[10px] text-gray-muted/80">{cert.date}</span>
                <span className="font-jakarta text-[9px] tracking-wider uppercase font-semibold text-amber-warm/80">
                  Verified
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
export default Certifications;
