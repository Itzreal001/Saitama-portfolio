import { useState, useRef, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Create mailto link
    const mailtoLink = `mailto:israellawal323@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;

    // Show success message
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'israellawal323@gmail.com',
      href: 'mailto:israellawal323@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone / WhatsApp',
      value: '+234 808 903 4026',
      href: 'https://wa.me/2348089034026',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Nigeria',
      href: '#',
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24 space-y-4 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-gradient">Let's Connect</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Contact Info */}
          <div
            className="space-y-6"
            style={{
              animation: isVisible ? 'fadeInLeft 0.6s ease-out' : 'none',
              opacity: isVisible ? 1 : 0,
            }}
          >
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <a
                  key={info.label}
                  href={info.href}
                  className="group flex items-start gap-4 p-4 rounded-lg hover:bg-background/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center flex-shrink-0 group-hover:from-cyan-500/40 group-hover:to-blue-500/40 transition-all duration-300">
                    <Icon size={24} className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-muted group-hover:text-text-primary transition-colors">
                      {info.label}
                    </p>
                    <p className="text-lg font-bold text-text-primary group-hover:text-cyan-400 transition-colors">
                      {info.value}
                    </p>
                  </div>
                </a>
              );
            })}

            {/* Social Links */}
            <div className="pt-8 border-t border-border">
              <p className="text-sm font-semibold text-text-muted mb-4">Follow me</p>
              <div className="flex gap-4">
                {[
                  { name: 'GitHub', url: 'https://github.com' },
                  { name: 'LinkedIn', url: 'https://linkedin.com' },
                  { name: 'Twitter', url: 'https://twitter.com' },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center hover:from-cyan-500/40 hover:to-blue-500/40 transition-all duration-300 hover:scale-110 text-cyan-400 font-semibold"
                  >
                    {social.name.charAt(0)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 space-y-6"
            style={{
              animation: isVisible ? 'fadeInRight 0.6s ease-out' : 'none',
              opacity: isVisible ? 1 : 0,
            }}
          >
            {/* Success Message */}
            {submitted && (
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center gap-3 animate-slideInDown">
                <CheckCircle size={20} className="text-green-400" />
                <p className="text-green-400 font-medium">
                  Message sent successfully! I'll get back to you soon.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-semibold text-text-primary">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border focus:border-cyan-500 focus:outline-none transition-all duration-300 text-text-primary placeholder-text-muted"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-semibold text-text-primary">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border focus:border-cyan-500 focus:outline-none transition-all duration-300 text-text-primary placeholder-text-muted"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-semibold text-text-primary">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border focus:border-cyan-500 focus:outline-none transition-all duration-300 text-text-primary placeholder-text-muted"
                placeholder="What's this about?"
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-semibold text-text-primary">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border focus:border-cyan-500 focus:outline-none transition-all duration-300 text-text-primary placeholder-text-muted resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full px-8 py-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 group"
            >
              <Send size={20} className="group-hover:translate-x-1 transition-transform" />
              Send Message
            </button>
          </form>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 md:mt-24 p-8 md:p-12 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-amber-500/10 border border-border-light text-center space-y-4">
          <h3 className="text-2xl md:text-3xl font-bold text-text-primary">
            Ready to start a project?
          </h3>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Let's collaborate and create something amazing together. Reach out today!
          </p>
          <a
            href="mailto:israellawal323@gmail.com"
            className="inline-flex px-8 py-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
