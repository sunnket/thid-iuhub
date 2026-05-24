import React, { useEffect, useState, useRef } from 'react';

interface StatItemProps {
  targetValue: number;
  suffix: string;
  label: string;
  duration?: number;
}

const AnimatedCounter: React.FC<StatItemProps> = ({ targetValue, suffix, label, duration = 1500 }) => {
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = targetValue;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [hasStarted, targetValue, duration]);

  return (
    <div
      ref={containerRef}
      className="p-8 md:p-12 rounded-2xl bg-navy-surface/30 backdrop-blur-md border border-white-off/5 hover:border-white-off/10 hover:shadow-2xl transition-all duration-300 flex flex-col justify-center items-center text-center"
    >
      <div className="font-sora text-5xl md:text-6xl font-extrabold text-amber-warm tracking-tight mb-3">
        {count}
        <span className="text-lavender-soft">{suffix}</span>
      </div>
      <p className="font-jakarta text-xs md:text-sm font-bold tracking-widest uppercase text-gray-muted">
        {label}
      </p>
    </div>
  );
};

export const Achievements: React.FC = () => {
  const stats = [
    { targetValue: 10, suffix: '+', label: 'Projects Completed' },
    { targetValue: 15, suffix: '+', label: 'Technologies Explored' },
    { targetValue: 4, suffix: '+', label: 'Hackathons Participated' },
    { targetValue: 500, suffix: '+', label: 'Hours Learning' },
  ];

  return (
    <section
      id="achievements"
      className="py-24 md:py-32 relative px-6 md:px-12 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] rounded-full blob-gradient-1 pointer-events-none opacity-20" />

      {/* Header */}
      <div className="flex flex-col items-center space-y-4 text-center mb-20">
        <div className="inline-flex items-center space-x-2">
          <span className="h-[1px] w-8 bg-amber-warm" />
          <span className="font-jakarta text-xs tracking-[0.3em] font-semibold text-amber-warm uppercase">
            Highlights
          </span>
          <span className="h-[1px] w-8 bg-amber-warm" />
        </div>

        <h2 className="font-sora font-extrabold text-4xl md:text-5xl text-white-off leading-tight tracking-tight">
          Milestones in <span className="text-gradient-lavender">Numbers</span>
        </h2>
      </div>

      {/* Grid of Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {stats.map((stat, index) => (
          <AnimatedCounter
            key={index}
            targetValue={stat.targetValue}
            suffix={stat.suffix}
            label={stat.label}
          />
        ))}
      </div>
    </section>
  );
};
export default Achievements;
