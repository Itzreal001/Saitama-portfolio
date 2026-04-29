import { useEffect, useRef, useState } from 'react';

interface Skill {
  category: string;
  items: { name: string; level: number }[];
}

const skills: Skill[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'JavaScript', level: 95 },
    ],
  },
  {
    category: 'Styling & Animation',
    items: [
      { name: 'CSS3', level: 95 },
      { name: 'Framer Motion', level: 85 },
      { name: 'GSAP', level: 80 },
      { name: 'Responsive Design', level: 95 },
    ],
  },
  {
    category: 'Tools & Platforms',
    items: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'Vite', level: 90 },
      { name: 'Figma', level: 85 },
      { name: 'VS Code', level: 95 },
    ],
  },
  {
    category: 'Concepts & Practices',
    items: [
      { name: 'Web Performance', level: 90 },
      { name: 'Accessibility (A11y)', level: 85 },
      { name: 'UI/UX Design', level: 85 },
      { name: 'Clean Code', level: 90 },
    ],
  },
];

export default function Skills() {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24 space-y-4 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-gradient">Skills & Expertise</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            A comprehensive toolkit built through years of hands-on experience and continuous learning.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {skills.map((skillGroup, groupIndex) => (
            <div
              key={skillGroup.category}
              className="group relative"
              style={{
                animation: isVisible ? `fadeInUp 0.6s ease-out ${groupIndex * 100}ms forwards` : 'none',
                opacity: 0,
              }}
            >
              {/* Card Background */}
              <div className="absolute inset-0 rounded-2xl bg-glass backdrop-blur-xl border border-border-light group-hover:border-cyan-500 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-cyan-500/30" />

              {/* Content */}
              <div className="relative p-6 md:p-8 space-y-6">
                {/* Category Title */}
                <h3 className="text-xl font-bold text-text-primary group-hover:text-cyan-400 transition-colors duration-300">
                  {skillGroup.category}
                </h3>

                {/* Skills List */}
                <div className="space-y-5">
                  {skillGroup.items.map((skill, itemIndex) => (
                    <div key={skill.name} className="space-y-2">
                      {/* Skill Name */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-xs font-semibold text-cyan-400">
                          {isVisible ? skill.level : 0}%
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="relative h-2 rounded-full bg-background/50 border border-border overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-1000 ease-out"
                          style={{
                            width: isVisible ? `${skill.level}%` : '0%',
                            transitionDelay: `${itemIndex * 100}ms`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-transparent" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Accent */}
        <div className="mt-20 md:mt-32 text-center space-y-4">
          <p className="text-text-secondary">
            Always learning and staying updated with the latest technologies and best practices.
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            {['React', 'TypeScript', 'Tailwind', 'Framer Motion', 'Web APIs', 'Performance'].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-sm text-cyan-400 hover:bg-cyan-500/20 transition-all duration-300 cursor-default"
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
