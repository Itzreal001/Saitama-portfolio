import { useEffect, useState } from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const HERO_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663535509700/nw93DFt2CW9qf6goWmHHV8/hero-bg-dark-tech-akwxStYadUEoQNGHkUinz7.webp';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = (e.currentTarget as HTMLElement)?.getBoundingClientRect?.();
      if (!rect) return;
      setMousePosition({
        x: ((e.clientX - rect.left) / rect.width) * 10 - 5,
        y: ((e.clientY - rect.top) / rect.height) * 10 - 5,
      });
    };

    const heroSection = document.getElementById('hero');
    if (heroSection) {
      heroSection.addEventListener('mousemove', handleMouseMove);
      return () => heroSection.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background with parallax */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('${HERO_BG}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-1" />

      {/* Animated accent lines */}
      <div className="absolute top-0 left-1/4 w-1 h-40 bg-gradient-to-b from-cyan-500 to-transparent opacity-30 z-1" />
      <div className="absolute bottom-0 right-1/4 w-1 h-40 bg-gradient-to-t from-amber-500 to-transparent opacity-30 z-1" />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fadeInUp">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 w-fit">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              <span className="text-sm font-medium text-cyan-400">Available for freelance work</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block text-text-primary">Frontend</span>
                <span className="block text-gradient">Developer</span>
                <span className="block text-text-primary">& Creator</span>
              </h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-xl leading-relaxed">
                I build cinematic, interactive web experiences with clean architecture and modern UI. Specializing in React, JavaScript, and creating digital experiences that captivate.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={scrollToProjects}
                className="group px-8 py-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-2 justify-center"
              >
                View My Work
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#contact"
                className="px-8 py-4 rounded-lg border-2 border-text-secondary text-text-primary font-semibold hover:border-cyan-500 hover:text-cyan-400 transition-all duration-300 text-center"
              >
                Let's Talk
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 pt-8">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-background/50 hover:bg-cyan-500/20 border border-border hover:border-cyan-500 transition-all duration-300 hover:scale-110"
              >
                <Github size={24} className="text-cyan-400" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-background/50 hover:bg-cyan-500/20 border border-border hover:border-cyan-500 transition-all duration-300 hover:scale-110"
              >
                <Linkedin size={24} className="text-cyan-400" />
              </a>
              <a
                href="mailto:contact@example.com"
                className="p-3 rounded-lg bg-background/50 hover:bg-amber-500/20 border border-border hover:border-amber-500 transition-all duration-300 hover:scale-110"
              >
                <Mail size={24} className="text-amber-400" />
              </a>
            </div>
          </div>

          {/* Right Side - Floating Cards */}
          <div className="hidden lg:grid grid-cols-2 gap-6 h-full">
            {/* Card 1 */}
            <div
              className="group relative rounded-2xl bg-glass backdrop-blur-xl border border-border-light p-6 hover:border-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 hover:scale-105 h-64 flex flex-col justify-between"
              style={{
                transform: `translate(${mousePosition.x * 2}px, ${mousePosition.y * 2}px)`,
                transition: 'transform 0.1s ease-out',
              }}
            >
              <div className="text-4xl font-bold text-cyan-400">5+</div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Years Experience</h3>
                <p className="text-sm text-text-muted">Building web experiences</p>
              </div>
            </div>

            {/* Card 2 */}
            <div
              className="group relative rounded-2xl bg-glass backdrop-blur-xl border border-border-light p-6 hover:border-amber-500 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/30 hover:scale-105 h-64 flex flex-col justify-between mt-12"
              style={{
                transform: `translate(${mousePosition.x * -2}px, ${mousePosition.y * -2}px)`,
                transition: 'transform 0.1s ease-out',
              }}
            >
              <div className="text-4xl font-bold text-amber-400">20+</div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Projects Completed</h3>
                <p className="text-sm text-text-muted">From concept to deployment</p>
              </div>
            </div>

            {/* Card 3 */}
            <div
              className="group relative rounded-2xl bg-glass backdrop-blur-xl border border-border-light p-6 hover:border-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 hover:scale-105 h-64 flex flex-col justify-between"
              style={{
                transform: `translate(${mousePosition.x * -2}px, ${mousePosition.y * 2}px)`,
                transition: 'transform 0.1s ease-out',
              }}
            >
              <div className="text-4xl font-bold text-cyan-400">100%</div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Client Satisfaction</h3>
                <p className="text-sm text-text-muted">Dedicated to excellence</p>
              </div>
            </div>

            {/* Card 4 */}
            <div
              className="group relative rounded-2xl bg-glass backdrop-blur-xl border border-border-light p-6 hover:border-amber-500 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/30 hover:scale-105 h-64 flex flex-col justify-between mt-12"
              style={{
                transform: `translate(${mousePosition.x * 2}px, ${mousePosition.y * -2}px)`,
                transition: 'transform 0.1s ease-out',
              }}
            >
              <div className="text-4xl font-bold text-amber-400">React</div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary">Specialization</h3>
                <p className="text-sm text-text-muted">Modern web development</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-text-muted">Scroll to explore</span>
            <svg
              className="w-6 h-6 text-cyan-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
