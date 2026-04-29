import { useEffect, useRef, useState } from 'react';
import { Code2, Zap, Target, Users } from 'lucide-react';

export default function About() {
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

  const highlights = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable code following best practices and design patterns.',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing for speed and efficiency, ensuring fast load times and smooth interactions.',
    },
    {
      icon: Target,
      title: 'User-Focused',
      description: 'Creating experiences that prioritize user needs and accessibility standards.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working effectively with teams and stakeholders to deliver exceptional results.',
    },
  ];

  return (
    <section id="about" ref={sectionRef} className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24 space-y-4 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-gradient">About Me</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Passionate developer dedicated to creating beautiful, functional web experiences.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center mb-16 md:mb-24">
          {/* Left - Text Content */}
          <div
            className="space-y-6"
            style={{
              animation: isVisible ? 'fadeInLeft 0.6s ease-out' : 'none',
              opacity: isVisible ? 1 : 0,
            }}
          >
            <div className="space-y-4">
              <p className="text-lg text-text-secondary leading-relaxed">
                I'm a frontend developer with a passion for building cinematic, interactive web experiences. With over 5 years of experience in web development, I've had the opportunity to work on diverse projects ranging from small business websites to complex web applications.
              </p>
              <p className="text-lg text-text-secondary leading-relaxed">
                My journey in tech started with a curiosity about how websites work, which evolved into a deep passion for crafting beautiful user interfaces and smooth interactions. I believe that great web design is not just about aesthetics—it's about creating experiences that are intuitive, accessible, and delightful.
              </p>
              <p className="text-lg text-text-secondary leading-relaxed">
                When I'm not coding, you can find me exploring new design trends, contributing to open-source projects, or experimenting with new technologies. I'm always eager to learn and grow, and I love collaborating with talented individuals to bring creative visions to life.
              </p>
            </div>

            {/* Quick Facts */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-lg bg-glass backdrop-blur-xl border border-border-light">
                <div className="text-2xl font-bold text-cyan-400">5+</div>
                <p className="text-sm text-text-muted">Years of Experience</p>
              </div>
              <div className="p-4 rounded-lg bg-glass backdrop-blur-xl border border-border-light">
                <div className="text-2xl font-bold text-amber-400">20+</div>
                <p className="text-sm text-text-muted">Projects Delivered</p>
              </div>
              <div className="p-4 rounded-lg bg-glass backdrop-blur-xl border border-border-light">
                <div className="text-2xl font-bold text-cyan-400">100%</div>
                <p className="text-sm text-text-muted">Client Satisfaction</p>
              </div>
              <div className="p-4 rounded-lg bg-glass backdrop-blur-xl border border-border-light">
                <div className="text-2xl font-bold text-amber-400">10+</div>
                <p className="text-sm text-text-muted">Tech Stack</p>
              </div>
            </div>
          </div>

          {/* Right - Visual Element */}
          <div
            className="relative h-96 md:h-full min-h-96"
            style={{
              animation: isVisible ? 'fadeInRight 0.6s ease-out' : 'none',
              opacity: isVisible ? 1 : 0,
            }}
          >
            {/* Animated gradient background */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-transparent to-amber-500/20 border border-border-light" />

            {/* Floating code elements */}
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="space-y-4 w-full">
                <div className="p-4 rounded-lg bg-background/50 border border-border font-mono text-sm text-cyan-400">
                  <div className="text-amber-400">const</div>
                  <div>
                    <span className="text-cyan-400">developer</span>
                    <span className="text-text-primary"> = {'{{'}</span>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-border font-mono text-sm text-text-secondary ml-4">
                  <div>
                    <span className="text-cyan-400">passion</span>
                    <span className="text-text-primary">: </span>
                    <span className="text-amber-400">'Creating web magic'</span>
                  </div>
                  <div>
                    <span className="text-cyan-400">focus</span>
                    <span className="text-text-primary">: </span>
                    <span className="text-amber-400">'User Experience'</span>
                  </div>
                  <div>
                    <span className="text-cyan-400">goal</span>
                    <span className="text-text-primary">: </span>
                    <span className="text-amber-400">'Excellence'</span>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-background/50 border border-border font-mono text-sm text-text-primary">
                  <div>{'}}'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <div
                key={highlight.title}
                className="group relative"
                style={{
                  animation: isVisible ? `fadeInUp 0.6s ease-out ${index * 100}ms forwards` : 'none',
                  opacity: 0,
                }}
              >
                <div className="relative rounded-2xl bg-glass backdrop-blur-xl border border-border-light p-6 hover:border-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 h-full">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mb-4 group-hover:from-cyan-500/40 group-hover:to-blue-500/40 transition-all duration-300">
                    <Icon size={24} className="text-cyan-400" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-cyan-400 transition-colors">
                    {highlight.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
