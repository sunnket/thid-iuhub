import React from 'react';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from '../Icons';

interface Project {
  title: string;
  description: string;
  image: string;
  tech: string[];
  demoUrl: string;
  githubUrl: string;
}

export const Projects: React.FC = () => {
  const projectsList: Project[] = [
    {
      title: 'Smart Notes AI',
      description: 'An AI-powered note organization platform that dynamically indexes, tags, and connects notes using semantically mapped clusters. Employs natural language processing to suggest relevant connections between thoughts.',
      image: '/proj1.png',
      tech: ['React', 'Node.js', 'TensorFlow.js', 'Express', 'Tailwind'],
      demoUrl: '#',
      githubUrl: 'https://github.com/SanketSharma',
    },
    {
      title: 'WoolTrace',
      description: 'A blockchain-integrated tracking system designed to verify wool sourcing integrity from farm to fabric. Offers a fully transparent ledger showing origin, testing certificates, and manufacturing steps.',
      image: '/proj2.png',
      tech: ['React', 'Solidity', 'Web3.js', 'Tailwind', 'Node.js'],
      demoUrl: '#',
      githubUrl: 'https://github.com/SanketSharma',
    },
    {
      title: 'Portfolio OS',
      description: 'A personal productivity dashboard simulating an operating system interface in the browser. Features custom widgets, file explorer, integrated IDE terminal, and state preservation.',
      image: '/proj3.png',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage'],
      demoUrl: '#',
      githubUrl: 'https://github.com/SanketSharma',
    },
    {
      title: 'ML Insight',
      description: 'A machine learning web dashboard for instant dataset analysis, profiling, and model prediction comparison. Upload CSV data, generate regression models, and visualize outputs in real-time.',
      image: '/proj4.png',
      tech: ['Python', 'Flask', 'Scikit-Learn', 'Pandas', 'React', 'Chart.js'],
      demoUrl: '#',
      githubUrl: 'https://github.com/SanketSharma',
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen py-24 md:py-32 relative px-6 md:px-12 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Blobs */}
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] rounded-full blob-gradient-2 pointer-events-none opacity-30" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full blob-gradient-1 pointer-events-none opacity-30" />

      {/* Header */}
      <div className="flex flex-col items-start space-y-4 text-left mb-20">
        <div className="inline-flex items-center space-x-2">
          <span className="h-[1px] w-8 bg-lavender-soft" />
          <span className="font-jakarta text-xs tracking-[0.3em] font-semibold text-lavender-soft uppercase">
            Portfolio
          </span>
        </div>

        <h2 className="font-sora font-extrabold text-4xl md:text-5xl text-white-off leading-tight tracking-tight">
          Selected <span className="text-gradient-amber">Work</span>
        </h2>
      </div>

      {/* Projects List */}
      <div className="flex flex-col space-y-20 md:space-y-32">
        {projectsList.map((project, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={index}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
            >
              {/* Image side - Alternating left/right */}
              <div
                className={`lg:col-span-7 ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                } flex justify-center w-full`}
              >
                <div className="relative group w-full overflow-hidden rounded-2xl bg-navy-surface border border-white-off/5 hover:border-amber-warm/20 shadow-xl transition-all duration-500">
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Shadow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Text side - Alternating right/left */}
              <div
                className={`lg:col-span-5 ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                } flex flex-col items-start text-left space-y-6`}
              >
                {/* Number identifier */}
                <span className="font-sora text-sm font-semibold text-amber-warm/85 tracking-widest">
                  0{index + 1}
                </span>

                <h3 className="font-sora text-2xl md:text-3xl font-extrabold text-white-off hover:text-amber-warm transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="font-inter text-sm md:text-base text-gray-muted leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack list */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((t, tIndex) => (
                    <span
                      key={tIndex}
                      className="font-jakarta text-[10px] tracking-wider uppercase font-semibold px-2.5 py-1 rounded-md bg-navy-surface border border-white-off/5 text-gray-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex items-center space-x-4 pt-4">
                  <a
                    href={project.demoUrl}
                    id={`project-${index}-demo`}
                    className="flex items-center space-x-2 font-jakarta text-xs tracking-widest uppercase font-semibold px-4.5 py-2.5 rounded-lg bg-white-off text-navy-deep hover:bg-amber-warm active:scale-95 transition-all duration-200"
                  >
                    <ExternalLink size={12} />
                    <span>View Project</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    id={`project-${index}-github`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2 font-jakarta text-xs tracking-widest uppercase font-semibold px-4.5 py-2.5 rounded-lg border border-white-off/10 hover:border-lavender-soft/40 hover:bg-white-off/5 active:scale-95 transition-all duration-200"
                  >
                    <GithubIcon size={12} />
                    <span>Github</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
export default Projects;
