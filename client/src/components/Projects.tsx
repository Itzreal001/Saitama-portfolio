import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  features: string[];
  image: string;
  live?: string;
  github?: string;
}

const projects: Project[] = [
  {
    id: 'cryptoscope',
    title: 'CryptoScope',
    tagline: 'Real-time crypto market explorer',
    description: 'Interactive dashboard for browsing cryptocurrency prices, market data and charts with smooth animations.',
    tech: ['HTML', 'CSS', 'JavaScript', 'API Integration'],
    features: ['Live price updates', 'Search & filtering', 'Responsive charts'],
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=400&fit=crop',
    live: 'https://cryptoscope-iota.vercel.app/',
    github: 'https://github.com/Itzreal001/cryptoscope-iota',
  },
  {
    id: 'ai-five',
    title: 'AI Five',
    tagline: 'AI-powered utilities and demos',
    description: 'Collection of small AI-powered demos and utilities with modern, responsive UI.',
    tech: ['React', 'CSS', 'AI APIs', 'TypeScript'],
    features: ['AI demo integrations', 'Interactive UI', 'Responsive layout'],
    image: 'https://images.unsplash.com/photo-1677442d019cecf8978b4fab8b5b1b1?w=600&h=400&fit=crop',
    live: 'https://ai-five-neon.vercel.app/',
    github: 'https://github.com/Itzreal001/ai-five-neon',
  },
  {
    id: 'todo',
    title: 'To-do List',
    tagline: 'Minimal, accessible task manager',
    description: 'A lightweight to-do app with local persistence and keyboard-friendly interactions.',
    tech: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    features: ['LocalStorage persistence', 'Keyboard-friendly', 'Editable tasks'],
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop',
    live: 'https://itzreal001.github.io/to-do-list/',
    github: 'https://github.com/Itzreal001/to-do-list',
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe',
    tagline: 'Classic game with clean UI',
    description: 'Responsive implementation of Tic Tac Toe with a simple AI opponent and animated transitions.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Game Logic'],
    features: ['Responsive UI', 'Animated transitions', 'Score tracking'],
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&h=400&fit=crop',
    live: 'https://itzreal001.github.io/tic-tac-toe-/',
    github: 'https://github.com/Itzreal001/tic-tac-toe-',
  },
  {
    id: 'calculator',
    title: 'Calculator',
    tagline: 'Simple calculator with clean design',
    description: 'Atomic calculator with keyboard input support and clear responsive layout.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Keyboard Events'],
    features: ['Keyboard input', 'Responsive layout', 'Clear UX'],
    image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=600&h=400&fit=crop',
    live: 'https://itzreal001.github.io/calculator/',
    github: 'https://github.com/Itzreal001/calculator',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24 space-y-4 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            A selection of projects showcasing my expertise in frontend development, design, and user experience.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative"
              style={{
                animation: isVisible ? `fadeInUp 0.6s ease-out ${index * 100}ms forwards` : 'none',
                opacity: 0,
              }}
            >
              {/* Card Container */}
              <div className="relative rounded-2xl overflow-hidden h-full flex flex-col bg-glass backdrop-blur-xl border border-border-light hover:border-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 hover:scale-105">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
                </div>

                {/* Content */}
                <div className="flex-1 p-6 space-y-4 flex flex-col">
                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-xl font-bold text-text-primary group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-text-muted mt-1">{project.tagline}</p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-text-secondary leading-relaxed flex-1">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">Features</p>
                    <ul className="space-y-1">
                      {project.features.slice(0, 2).map((feature) => (
                        <li key={feature} className="text-xs text-text-muted flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-cyan-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 rounded text-xs bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-4">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/40 hover:to-blue-500/40 text-cyan-400 font-semibold text-sm transition-all duration-300 hover:scale-105"
                      >
                        <ExternalLink size={16} />
                        Live
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/40 hover:to-orange-500/40 text-amber-400 font-semibold text-sm transition-all duration-300 hover:scale-105"
                      >
                        <Github size={16} />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className="text-center mt-16 md:mt-24">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
          >
            View All Projects
            <ExternalLink size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
