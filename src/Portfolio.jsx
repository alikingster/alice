import React, { useState, useEffect } from 'react';
import { Code, Rocket, CheckCircle, Upload, Github, Linkedin, Mail, Menu, X, ExternalLink, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [ripples, setRipples] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Intersection Observer for scroll-based navigation updates
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          if (sectionId && ['home', 'process', 'tech', 'pricing', 'contact'].includes(sectionId)) {
            setActiveSection(sectionId);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    const sections = ['home', 'process', 'tech', 'pricing', 'contact'];
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  const createRipple = (section, event) => {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setRipples(prev => ({ ...prev, [section]: { x, y, timestamp: Date.now() } }));

    setTimeout(() => {
      setRipples(prev => {
        const newRipples = { ...prev };
        delete newRipples[section];
        return newRipples;
      });
    }, 600);
  };

  const techStack = {
    frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    backend: ['Node.js', 'Python', 'Express', 'REST APIs'],
    native: ['Electron', 'C++', 'Rust', 'System APIs'],
    tools: ['Git', 'VS Code', 'Figma', 'Docker']
  };

  const pricing = [
    {
      name: 'Website',
      price: '$200',
      period: '/project',
      description: 'Professional website for your brand or business.',
      features: ['Responsive Design', 'SEO Optimized', 'Contact Forms', 'Fast Loading', 'Mobile-First'],
      popular: false
    },
    {
      name: 'Web Application',
      price: '$500+',
      period: '/project',
      description: 'Custom web apps with advanced functionality.',
      features: ['Custom Features', 'Database Integration', 'User Authentication', 'Admin Dashboard', 'API Integration'],
      popular: true
    },
    {
      name: 'Desktop Software',
      price: 'Custom',
      period: '',
      description: 'Native applications for Windows, Mac, or Linux.',
      features: ['Native Performance', 'Offline Capability', 'System Integration', 'Auto Updates', 'Cross-Platform'],
      popular: false
    }
  ];

  const process = [
    { icon: Code, title: 'Discovery', description: 'Understanding your requirements and choosing the right technology stack.' },
    { icon: Rocket, title: 'Development', description: 'Building with clean code, modern frameworks, and best practices.' },
    { icon: CheckCircle, title: 'Testing', description: 'Rigorous quality assurance to ensure reliability and performance.' },
    { icon: Upload, title: 'Deployment', description: 'Launching your application with ongoing support and maintenance.' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white relative overflow-hidden">
      {/* Animated background grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#3b82f608_1px,transparent_1px),linear-gradient(to_bottom,#3b82f608_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      {/* Animated gradient orbs */}
      <div className="fixed top-0 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="fixed top-40 right-0 w-96 h-96 bg-emerald-500/8 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s', animationDelay: '1s' }} />
      <div className="fixed bottom-0 left-1/2 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '2s' }} />
      {/* Navigation - Dynamic Island Style */}
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${isScrolled ? 'top-2' : 'top-4'}`}>
        <div className={`relative backdrop-blur-2xl bg-gradient-to-r from-slate-900/80 via-blue-950/80 to-slate-900/80 border border-white/20 shadow-2xl shadow-blue-500/20 transition-all duration-500 ${isMenuOpen ? 'rounded-3xl px-6 py-4' : 'rounded-full px-8 py-3'}`}>
          {/* Glass reflection */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-full opacity-50" />

          <div className="flex items-center gap-6 relative z-10">
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              {['home', 'process', 'tech', 'pricing', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={(e) => {
                    scrollToSection(section);
                    createRipple(section, e);
                  }}
                  className={`relative capitalize px-4 py-2 rounded-full font-medium transition-all duration-500 overflow-hidden text-sm ${activeSection === section
                    ? 'bg-blue-500/30 text-white backdrop-blur-xl shadow-lg shadow-blue-500/30 scale-105'
                    : 'text-gray-300 hover:text-white hover:bg-white/10 hover:scale-105'
                    }`}
                  style={{
                    backdropFilter: activeSection === section ? 'blur(20px)' : 'blur(0px)',
                  }}
                >
                  <span className="relative z-10">{section}</span>
                  {activeSection === section && (
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/40 to-emerald-500/30 rounded-full" />
                  )}
                  {ripples[section] && (
                    <span
                      className="absolute rounded-full bg-white/40 animate-ripple"
                      style={{
                        left: ripples[section].x,
                        top: ripples[section].y,
                        width: '0px',
                        height: '0px',
                      }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Right side actions */}
            <div className="flex items-center gap-2">
              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-full font-medium transition-all duration-500 backdrop-blur-xl hover:scale-110 bg-blue-500/20 text-blue-100 hover:bg-blue-500/30 shadow-lg"
                style={{ backdropFilter: 'blur(20px)' }}
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-white/10 space-y-2">
              {['home', 'process', 'tech', 'pricing', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={(e) => {
                    scrollToSection(section);
                    createRipple(section, e);
                  }}
                  className={`relative block w-full text-left capitalize py-3 px-4 rounded-full font-medium transition-all duration-300 overflow-hidden ${activeSection === section
                    ? 'bg-blue-500/30 text-blue-100 backdrop-blur-xl shadow-lg'
                    : 'text-gray-300 hover:text-blue-200 hover:bg-blue-500/20'
                    }`}
                  style={{
                    backdropFilter: activeSection === section ? 'blur(20px)' : 'blur(0px)',
                    minHeight: '48px',
                    WebkitTapHighlightColor: 'transparent',
                  }}
                >
                  <span className="relative z-10">{section}</span>
                  {ripples[section] && (
                    <span
                      className="absolute rounded-full bg-white/40 animate-ripple"
                      style={{
                        left: ripples[section].x,
                        top: ripples[section].y,
                        width: '0px',
                        height: '0px',
                      }}
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-24 pb-16 px-4">
        {/* Radial gradient spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.1),transparent_50%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-4">
            <div className="inline-block px-6 py-2 bg-blue-500/10 border border-blue-400/30 rounded-full text-blue-100 text-sm md:text-base font-semibold mb-3 hover:bg-blue-500/15 hover:border-blue-400/50 transition-all cursor-default backdrop-blur-sm">
              ✦ PROFESSIONAL SOFTWARE DEVELOPMENT ✦
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight px-4">
              Welcome, I'm <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-emerald-400 bg-clip-text text-transparent">Ali</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-4 mt-6">
              I specialize in crafting <span className="text-blue-200 font-medium">enterprise-grade</span> web applications and native desktop solutions. With a commitment to quality and innovation, I deliver scalable software that drives business success and exceeds expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center pt-6 px-4">
              <button onClick={() => scrollToSection('contact')} className="group relative px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600 hover:from-emerald-500 hover:via-emerald-400 hover:to-emerald-500 text-white rounded-full font-bold text-base sm:text-lg overflow-hidden transition-all transform active:scale-95 hover:scale-105 shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-400/60" style={{ WebkitTapHighlightColor: 'transparent', minHeight: '56px', backgroundSize: '200% 100%' }}>
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                {/* Glow effect */}
                <div className="absolute inset-0 bg-emerald-400/20 blur-xl group-hover:bg-emerald-300/30 transition-all rounded-full" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Mail size={20} className="group-hover:rotate-12 transition-transform" />
                  Schedule Consultation
                </span>
              </button>
            </div>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-5 pt-10 px-4">
              <div className="group relative text-center p-6 sm:p-8 bg-gradient-to-br from-blue-950/50 to-slate-900/50 border-2 border-blue-500/40 rounded-3xl hover:bg-gradient-to-br hover:from-blue-900/50 hover:to-slate-800/50 hover:border-blue-400/60 transition-all cursor-default backdrop-blur-xl shadow-xl shadow-blue-500/10 hover:shadow-blue-500/30 active:scale-95 hover:scale-105 duration-500 min-w-[160px] sm:min-w-[200px] flex-1 max-w-[300px] overflow-hidden" style={{ WebkitTapHighlightColor: 'transparent' }}>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="text-3xl sm:text-4xl font-bold text-blue-200 mb-2 group-hover:scale-110 transition-transform">Web Apps</div>
                  <div className="text-sm text-gray-300 font-medium">React & Next.js</div>
                </div>
              </div>
              <div className="group relative text-center p-6 sm:p-8 bg-gradient-to-br from-emerald-950/50 to-slate-900/50 border-2 border-emerald-500/40 rounded-3xl hover:bg-gradient-to-br hover:from-emerald-900/50 hover:to-slate-800/50 hover:border-emerald-400/60 transition-all cursor-default backdrop-blur-xl shadow-xl shadow-emerald-500/10 hover:shadow-emerald-500/30 active:scale-95 hover:scale-105 duration-500 min-w-[160px] sm:min-w-[200px] flex-1 max-w-[300px] overflow-hidden" style={{ WebkitTapHighlightColor: 'transparent' }}>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="text-3xl sm:text-4xl font-bold text-emerald-200 mb-2 group-hover:scale-110 transition-transform">PC Software</div>
                  <div className="text-sm text-gray-300 font-medium">C# & Native Apps</div>
                </div>
              </div>
              <div className="group relative text-center p-6 sm:p-8 bg-gradient-to-br from-blue-950/50 to-emerald-950/50 border-2 border-blue-400/40 rounded-3xl hover:bg-gradient-to-br hover:from-blue-900/50 hover:to-emerald-900/50 hover:border-blue-300/60 transition-all cursor-default backdrop-blur-xl shadow-xl shadow-blue-400/10 hover:shadow-blue-400/30 active:scale-95 hover:scale-105 duration-500 min-w-[160px] sm:min-w-[200px] flex-1 max-w-[300px] overflow-hidden" style={{ WebkitTapHighlightColor: 'transparent' }}>
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="text-3xl sm:text-4xl font-bold text-blue-200 mb-2 group-hover:scale-110 transition-transform">Competitive</div>
                  <div className="text-sm text-gray-300 font-medium">Quality & Value</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-10 sm:mt-12 animate-bounce">
          <div className="px-4 py-2 bg-white/5 border border-white/20 rounded-full backdrop-blur-sm" style={{ WebkitTapHighlightColor: 'transparent' }}>
            <ChevronDown className="text-gray-500" size={24} />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="relative py-20 px-4 bg-blue-950/30">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-2 h-2 bg-blue-400 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
          <div className="absolute top-20 right-20 w-2 h-2 bg-emerald-400 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }} />
          <div className="absolute bottom-20 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping" style={{ animationDuration: '5s', animationDelay: '2s' }} />
          <div className="absolute bottom-10 right-1/3 w-2 h-2 bg-emerald-400 rounded-full animate-ping" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }} />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-tight">Development Process</h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">A proven approach to delivering exceptional software solutions.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((item, index) => (
              <div key={index} className="group relative bg-white/5 backdrop-blur-2xl p-8 rounded-3xl border border-white/20 hover:border-white/40 hover:bg-white/10 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 overflow-hidden">
                {/* Glass reflection */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                {/* Liquid shine effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                <div className="absolute -top-8 -right-4 text-[12rem] font-black text-white/5 group-hover:text-blue-500/10 transition-colors leading-none">{index + 1}</div>
                <div className="relative bg-gradient-to-br from-white via-blue-50 to-white text-slate-900 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-xl shadow-blue-500/20 backdrop-blur-sm border border-white/20 z-10">
                  <item.icon size={36} />
                </div>
                <h3 className="relative text-2xl font-bold mb-4 z-10 text-white">{item.title}</h3>
                <p className="relative text-gray-300 leading-relaxed z-10">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech" className="relative py-20 px-4">
        {/* Diagonal lines background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,white_49%,white_51%,transparent_52%)] bg-[size:100px_100px]" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-tight">Technology Stack</h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">Leveraging modern tools and frameworks for optimal results.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(techStack).map(([category, techs]) => (
              <div key={category} className="group relative bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-2xl p-8 rounded-3xl border border-white/20 hover:border-blue-400/40 hover:bg-white/10 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 hover:scale-105 overflow-hidden">
                {/* Glass reflection */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                {/* Glossy shine */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:from-blue-500/20 transition-all" />

                <h3 className="relative text-2xl font-bold mb-6 capitalize text-white border-b border-white/10 pb-3 group-hover:border-blue-400/30 transition-colors">{category}</h3>
                <div className="relative space-y-3">
                  {techs.map((tech, index) => (
                    <div key={index} className="flex items-center space-x-3 py-2 px-3 rounded-full hover:bg-white/10 backdrop-blur-sm transition-all group/item cursor-default border border-transparent hover:border-white/20">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-full group-hover/item:scale-150 transition-all shadow-lg shadow-blue-500/50"></div>
                      <span className="text-gray-300 group-hover/item:text-white transition-colors font-medium">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-20 px-4 pt-32">
        {/* Dot pattern background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle,white_1px,transparent_1px)] bg-[size:50px_50px]" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-tight">Transparent Pricing</h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">Professional development services tailored to your needs and budget.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 gap-y-12">
            {pricing.map((plan, index) => (
              <div key={index} className={`group relative bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-2xl rounded-3xl p-10 border transition-all duration-500 hover:transform hover:scale-105 ${plan.popular ? 'border-blue-400/60 shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/40' : 'border-white/20 hover:border-blue-400/40 hover:shadow-2xl hover:shadow-blue-500/20'}`}>
                {/* Glass reflection */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
                {/* Top glossy line */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

                {plan.popular && (
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-6 py-2.5 rounded-full text-sm font-bold tracking-wider shadow-xl backdrop-blur-sm border border-white/20 whitespace-nowrap z-10">
                    ⭐ MOST POPULAR
                  </div>
                )}
                <div className="relative text-center mb-8 z-10">
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3 text-white">{plan.name}</h3>
                  <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-200 to-emerald-200 bg-clip-text text-transparent mb-2">
                    {plan.price}<span className="text-lg sm:text-xl text-gray-400 font-normal">{plan.period}</span>
                  </div>
                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed">{plan.description}</p>
                </div>
                <ul className="relative space-y-4 mb-10 z-10">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center space-x-3 group/item">
                      <CheckCircle size={22} className="text-blue-400 flex-shrink-0 group-hover/item:scale-125 transition-transform drop-shadow-lg" />
                      <span className="text-gray-300 group-hover/item:text-white transition-colors">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`relative w-full py-4 rounded-full font-bold text-lg overflow-hidden transition-all group/btn z-10 backdrop-blur-sm ${plan.popular ? 'bg-gradient-to-r from-blue-600 to-emerald-600 text-white hover:shadow-2xl hover:shadow-blue-500/50' : 'bg-white/10 border-2 border-white/20 hover:bg-gradient-to-r hover:from-blue-600 hover:to-emerald-600 hover:border-transparent text-white'}`}>
                  <span className="relative z-10">Get Started</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-20 px-4 bg-white/5">
        {/* Radial glow effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1),transparent_70%)]" />
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDuration: '3s', animationDelay: '0s' }} />
          <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }} />
          <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }} />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div><h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-5 tracking-tight px-4 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">Get In Touch With Us</h2></div>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 leading-relaxed px-4">Ready to start your project? Get in touch and let's discuss how I can help bring your vision to life.</p>
          <a href="mailto:sales@alinsamba.space" className="group relative px-8 sm:px-12 py-4 sm:py-6 bg-gradient-to-r from-blue-600/80 via-emerald-600/80 to-blue-600/80 backdrop-blur-xl text-white rounded-full font-bold text-base sm:text-xl overflow-hidden transition-all transform active:scale-95 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/40 inline-flex items-center space-x-2 sm:space-x-3 border border-white/20" style={{ WebkitTapHighlightColor: 'transparent', minHeight: '56px' }}>
            {/* Glass reflection */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            {/* Shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <Mail size={20} className="sm:block hidden group-hover:rotate-12 transition-transform relative z-10" />
            <Mail size={18} className="sm:hidden group-hover:rotate-12 transition-transform relative z-10" />
            <span className="text-sm sm:text-xl relative z-10">mail@alinsamba.space</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-4 border-t border-white/10 bg-white/5">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col items-center space-y-4">
            <p className="text-gray-500 text-sm tracking-wider">© 2026 <span className="text-white font-semibold">Ali Nsamba</span>. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}