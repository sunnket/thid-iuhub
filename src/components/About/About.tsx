import React from 'react';
import { Brain, Code, Cpu, Layout, BarChart, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  const interests = [
    { name: 'Generative AI', icon: <Sparkles className="text-amber-warm" size={16} /> },
    { name: 'Full Stack Development', icon: <Code className="text-lavender-soft" size={16} /> },
    { name: 'Machine Learning', icon: <Brain className="text-amber-warm" size={16} /> },
    { name: 'UI Engineering', icon: <Layout className="text-lavender-soft" size={16} /> },
    { name: 'Data Analytics', icon: <BarChart className="text-amber-warm" size={16} /> },
    { name: 'Product Thinking', icon: <Cpu className="text-lavender-soft" size={16} /> },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-24 md:py-32 relative px-6 md:px-12 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] rounded-full blob-gradient-1 pointer-events-none opacity-50" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
        {/* Left Side: Profile Image area with soft glass frame */}
        <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
          <div className="relative group">
            {/* Ambient Back Glow */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-lavender-soft/20 to-amber-warm/20 blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Outer Glass Frame */}
            <div className="relative p-3 rounded-2xl bg-navy-surface/30 backdrop-blur-md border border-white-off/10 glow-lavender transition-all duration-500 group-hover:border-lavender-soft/30">
              <div className="overflow-hidden rounded-xl w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] relative">
                {/* Profile Image */}
                <img
                  src="/profile.png"
                  alt="Sanket Sharma Profile Visual"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Glass Inner Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Narrative */}
        <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col space-y-8 text-left">
          <div className="inline-flex items-center space-x-2">
            <span className="h-[1px] w-8 bg-lavender-soft" />
            <span className="font-jakarta text-xs tracking-[0.3em] font-semibold text-lavender-soft uppercase">
              Profile
            </span>
          </div>

          <h2 className="font-sora font-extrabold text-4xl md:text-5xl text-white-off leading-tight tracking-tight">
            More than <span className="text-gradient-amber">code</span>.
          </h2>

          <div className="font-inter text-base md:text-lg text-gray-muted space-y-6 leading-relaxed">
            <p>
              I’m Sanket — an AI & Machine Learning student at{' '}
              <span className="text-white-off font-semibold hover:text-amber-warm transition-colors">
                Galgotias University
              </span>{' '}
              who enjoys building products that combine intelligence, design and real-world usefulness.
            </p>
            <p>
              I enjoy exploring machine learning, web development, creative interfaces and turning complex ideas into experiences people actually enjoy using.
            </p>
          </div>

          {/* Interests Section */}
          <div className="space-y-4 pt-4 border-t border-white-off/5">
            <h3 className="font-jakarta text-xs tracking-widest uppercase font-bold text-white-off">
              Current Interests
            </h3>
            
            <div className="grid grid-cols-2 gap-3">
              {interests.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3.5 rounded-xl bg-navy-surface/40 border border-white-off/5 hover:border-white-off/10 hover:bg-navy-surface/60 transition-all duration-300 group"
                >
                  <div className="p-1.5 rounded-lg bg-navy-deep border border-white-off/5 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="font-jakarta text-sm text-gray-muted group-hover:text-white-off transition-colors">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
