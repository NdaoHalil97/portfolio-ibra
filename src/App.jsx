import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Mail, ExternalLink, Code, Briefcase, User, MessageSquare, ChevronDown, MapPin, Phone, Award, Zap, Star, Sparkles, Rocket, Target, TrendingUp, Coffee, Database, Terminal, Users } from 'lucide-react';

const Github = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const Linkedin = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ nom: '', email: '', message: '' });
  const [typedText, setTypedText] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const canvasRef = useRef(null);

  const fullText = "Développeur Full Stack .NET & JavaScript";
  
  const heroImages = [
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop"
  ];

  useEffect(() => {
    if (typedText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [typedText, fullText.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 80;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.opacity = Math.random() * 0.5 + 0.3;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = `rgba(139, 92, 246, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      
      particles.forEach((particle, i) => {
        particles.slice(i + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 100) {
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.15 * (1 - distance / 100)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.stroke();
          }
        });
      });
      
      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projets = [
    {
      titre: "OptiCv",
      description: "Développement d'une API RESTful complète avec ASP.NET Core pour la gestion dynamique des utilisateurs. Interface moderne avec Razor Pages, intégration Google Maps et système avancé de gestion des consentements.",
      technologies: ["ASP.NET Core", "Swagger/OpenAPI", "Razor Pages", "SQL Server", "Google Maps API"],
      lien: "https://github.com/NdaoOrfolio/OptiCv.git",
      emoji: "🚀",
      gradient: "from-blue-500 via-cyan-500 to-teal-500",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop"
    },
    {
      titre: "OrfolioÉquipe",
      description: "Plateforme RH complète avec modules avancés de gestion des candidats, mandats, contrats et suivi des heures. Architecture MVC robuste avec Entity Framework Database First.",
      technologies: ["ASP.NET MVC", "Entity Framework", "SQL Server", "GitHub", "Agile"],
      lien: "https://github.com/NdaoOrfolio/EquipeOrfolio.git",
      emoji: "👥",
      gradient: "from-purple-500 via-pink-500 to-rose-500",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&auto=format&fit=crop"
    },
    {
      titre: "Taxi RAPS",
      description: "Plateforme intelligente de mobilité urbaine avec API RESTful. Chatbox intelligente Python avec NLP pour support client 24/7. Chef de projet avec gestion complète en méthodologie Agile/Scrum.",
      technologies: ["API REST", "Python", "IA/NLP", "Jira", "Agile/Scrum"],
      lien: "#",
      emoji: "🚕",
      gradient: "from-yellow-500 via-orange-500 to-red-500",
      image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&auto=format&fit=crop"
    },
    {
      titre: "MedSync",
      description: "Système complet de gestion de dossiers médicaux avec authentification sécurisée, gestion des patients, prise de rendez-vous automatisée et optimisation avancée de base de données SQL Server.",
      technologies: ["SQL Server", "ASP.NET", "Sécurité", "GitLab", "Agile/Scrum"],
      lien: "#",
      emoji: "⚕️",
      gradient: "from-green-500 via-emerald-500 to-teal-500",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop"
    },
    {
      titre: "Sites E-commerce",
      description: "Création et personnalisation de sites marchands modernes avec React et Laravel. Gestion complète des produits, panier d'achat, paiement sécurisé et administration.",
      technologies: ["React", "Laravel", "PHP", "MySQL", "HTML/CSS"],
      lien: "#",
      emoji: "🛒",
      gradient: "from-indigo-500 via-purple-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&auto=format&fit=crop"
    },
    {
      titre: "Chatbot IA Conversationnel",
      description: "Développement d'agents conversationnels intelligents avec Python. Traitement du Langage Naturel (NLP), intégration OpenAI/Google AI et prompt engineering avancé.",
      technologies: ["Python", "TensorFlow", "OpenAI API", "NLP", "Machine Learning"],
      lien: "#",
      emoji: "🤖",
      gradient: "from-cyan-500 via-blue-500 to-indigo-500",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&auto=format&fit=crop"
    }
  ];

  const competences = [
    { 
      categorie: "Backend & APIs",
      icon: <Database className="w-8 h-8" />,
      skills: ["ASP.NET Core", "ASP.NET MVC", "API RESTful", "Entity Framework", "C#", "Node.js", "PHP"],
      gradient: "from-blue-600 to-cyan-600"
    },
    { 
      categorie: "Frontend",
      icon: <Code className="w-8 h-8" />,
      skills: ["JavaScript", "React", "HTML5", "CSS3", "Razor Pages", "Laravel"],
      gradient: "from-purple-600 to-pink-600"
    },
    { 
      categorie: "Intelligence Artificielle",
      icon: <Sparkles className="w-8 h-8" />,
      skills: ["Python", "TensorFlow", "NLP", "OpenAI API", "Google AI", "Chatbots"],
      gradient: "from-cyan-600 to-blue-600"
    },
    { 
      categorie: "Bases de données",
      icon: <Terminal className="w-8 h-8" />,
      skills: ["SQL Server", "MySQL", "MongoDB", "Firebase", "Procédures stockées", "Optimisation"],
      gradient: "from-green-600 to-emerald-600"
    },
    { 
      categorie: "Outils & Méthodes",
      icon: <Zap className="w-8 h-8" />,
      skills: ["Git/GitHub", "Agile/Scrum", "Swagger/OpenAPI", "Postman", "VS Code", "DevOps"],
      gradient: "from-orange-600 to-red-600"
    },
    { 
      categorie: "E-commerce & CMS",
      icon: <Rocket className="w-8 h-8" />,
      skills: ["Sites E-commerce", "Gestion marchande", "Paiement en ligne", "Optimisation SEO"],
      gradient: "from-pink-600 to-rose-600"
    }
  ];

  const stats = [
    { number: "240+", label: "Heures de Stage", icon: <Coffee className="w-8 h-8" /> },
    { number: "2", label: "Expériences Pro", icon: <Briefcase className="w-8 h-8" /> },
    { number: "6", label: "Projets Majeurs", icon: <Rocket className="w-8 h-8" /> },
    { number: "15+", label: "Technologies", icon: <Code className="w-8 h-8" /> }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [sending, setSending] = useState(false);
  const [sendStatus, setSendStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nom || !formData.email || !formData.message) {
      alert('Veuillez remplir tous les champs avant d\'envoyer.');
      return;
    }

    setSending(true);
    setSendStatus(null);

    // Configuration EmailJS
    const SERVICE_ID = "service_67c1lzs";
    const TEMPLATE_ID = "template_zlyynbm";
    const PUBLIC_KEY = "CNutCVcQi3VYRPfg3";

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: SERVICE_ID,
          template_id: TEMPLATE_ID,
          user_id: PUBLIC_KEY,
          template_params: {
            name: formData.nom,
            email: formData.email,
            message: formData.message,
            title: "Nouveau message depuis le portfolio"
          }
        })
      });

      if (response.ok) {
        setSendStatus('success');
        setFormData({ nom: '', email: '', message: '' });
      } else {
        const errorText = await response.text();
        setSendStatus(`error: ${response.status} - ${errorText}`);
      }
    } catch (error) {
      setSendStatus(`error: ${error.message}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white relative overflow-hidden">
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />
      
      <div className="fixed inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
        <div className="absolute bottom-0 left-1/2 w-[500px] h-[500px] bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '4s'}} />
      </div>

      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl border-b border-purple-500/30' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 flex items-center justify-center font-black text-2xl shadow-2xl ring-4 ring-purple-500/20">
                IN
              </div>
              <div>
                <span className="text-2xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Ibra Ndao
                </span>
                <div className="text-xs text-purple-400 font-semibold">Full Stack Developer</div>
              </div>
            </div>
            
            <div className="hidden md:flex space-x-1">
              {['accueil', 'apropos', 'experience', 'projets', 'competences', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`px-5 py-2.5 rounded-xl capitalize transition-all duration-300 font-semibold ${activeSection === section ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50' : 'hover:bg-white/10'}`}
                >
                  {section === 'apropos' ? 'À propos' : section === 'competences' ? 'Compétences' : section === 'experience' ? 'Expérience' : section}
                </button>
              ))}
            </div>

            <button className="md:hidden p-2 rounded-xl hover:bg-white/10" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-slate-900/98 backdrop-blur-xl border-t border-purple-500/30">
            <div className="px-4 py-4 space-y-2">
              {['accueil', 'apropos', 'experience', 'projets', 'competences', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`block w-full text-left px-4 py-3 rounded-xl capitalize transition-all font-semibold ${activeSection === section ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'hover:bg-white/10'}`}
                >
                  {section === 'apropos' ? 'À propos' : section === 'competences' ? 'Compétences' : section === 'experience' ? 'Expérience' : section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section id="accueil" className="min-h-screen flex items-center justify-center px-4 relative pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/20 to-slate-950" />
          {heroImages.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${index === currentImageIndex ? 'opacity-20' : 'opacity-0'}`}
              style={{backgroundImage: `url(${img})`}}
            />
          ))}
        </div>
        
        <div className="text-center max-w-6xl mx-auto relative z-10">
          <div className="mb-12 relative">
            <div className="inline-block relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-full blur-2xl opacity-75 group-hover:opacity-100 transition-opacity animate-pulse" />
              <div className="relative w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-purple-600 flex items-center justify-center text-8xl font-black text-white shadow-2xl transform hover:scale-110 transition-all duration-500 ring-8 ring-purple-500/30">
                IN
              </div>
            </div>
            <div className="flex justify-center space-x-2 mb-6">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-7 h-7 text-yellow-400 fill-current animate-pulse drop-shadow-lg" style={{animationDelay: `${i * 0.1}s`}} />
              ))}
            </div>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-black mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent leading-tight drop-shadow-2xl">
            Ibra Ndao
          </h1>
          
          <div className="min-h-[100px] mb-8">
            <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 drop-shadow-lg">
              {typedText}
              <span className="animate-pulse">|</span>
            </h2>
          </div>
          
          <p className="text-2xl md:text-3xl text-gray-200 mb-8 flex flex-wrap items-center justify-center gap-3 font-semibold">
            <Award className="w-8 h-8 text-purple-400" />
            <span>Diplômé DEC en Programmation Web et IA</span>
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center space-x-3 bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-xl px-8 py-4 rounded-2xl border-2 border-purple-500/30 hover:border-purple-500/60 transition-all shadow-xl">
              <MapPin size={24} className="text-purple-400" />
              <span className="font-semibold text-lg">Lachine, Québec</span>
            </div>
            <div className="flex items-center space-x-3 bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-xl px-8 py-4 rounded-2xl border-2 border-purple-500/30 hover:border-purple-500/60 transition-all shadow-xl">
              <Phone size={24} className="text-purple-400" />
              <span className="font-semibold text-lg">+1 (438) 622-3252</span>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            <button 
              onClick={() => scrollToSection('projets')} 
              className="group relative px-10 py-5 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-110 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 flex items-center space-x-3">
                <Sparkles className="w-6 h-6" />
                <span>Découvrir mes projets</span>
              </span>
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="px-10 py-5 border-4 border-purple-400 rounded-2xl font-bold text-xl hover:bg-purple-400/20 transition-all duration-300 backdrop-blur-sm shadow-2xl hover:shadow-purple-500/50 transform hover:scale-110"
            >
              Me contacter
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30 hover:border-purple-500/60 transition-all hover:scale-110 shadow-xl">
                <div className="text-purple-400 mb-2 flex justify-center">{stat.icon}</div>
                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-1">{stat.number}</div>
                <div className="text-sm text-gray-300 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
          
          <ChevronDown className="mx-auto animate-bounce text-purple-400 w-12 h-12 drop-shadow-lg" />
        </div>
      </section>

      <section id="apropos" className="min-h-screen flex items-center py-32 px-4 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-3xl mb-8 border border-purple-500/30">
              <User className="w-20 h-20 text-purple-400" />
            </div>
            <h2 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              À propos de moi
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
            <p className="text-xl text-gray-300 mt-6 max-w-3xl mx-auto">
              Développeur passionné avec une expertise en développement full stack et une soif constante d'apprentissage
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="group bg-gradient-to-br from-slate-900/90 to-purple-900/90 backdrop-blur-2xl rounded-3xl p-12 shadow-2xl border-2 border-purple-500/30 hover:border-purple-500/60 transition-all duration-500 hover:scale-105 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl" />
              <div className="text-7xl mb-8 relative z-10">👨‍💻</div>
              <h3 className="text-3xl font-black text-purple-400 mb-6">Développeur Full Stack</h3>
              <p className="text-xl text-gray-300 leading-relaxed">
                Fraîchement diplômé d'un <span className="text-purple-400 font-bold">DEC en Techniques de l'informatique</span> avec spécialisation en <span className="text-purple-400 font-bold">Programmation Web et Intelligence Artificielle</span>. Expert en développement <span className="text-purple-400 font-bold">ASP.NET Core</span>, <span className="text-purple-400 font-bold">API RESTful</span> et solutions innovantes.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-slate-900/90 to-pink-900/90 backdrop-blur-2xl rounded-3xl p-12 shadow-2xl border-2 border-pink-500/30 hover:border-pink-500/60 transition-all duration-500 hover:scale-105 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl" />
              <div className="text-7xl mb-8 relative z-10">🎯</div>
              <h3 className="text-3xl font-black text-pink-400 mb-6">Expérience Concrète</h3>
              <p className="text-xl text-gray-300 leading-relaxed">
                Stage intensif de <span className="text-pink-400 font-bold">240 heures</span> chez Studio Orfolio. Développement d'applications robustes et évolutives avec <span className="text-pink-400 font-bold">ASP.NET Core</span>, <span className="text-pink-400 font-bold">Entity Framework</span> et <span className="text-pink-400 font-bold">SQL Server</span>. Collaboration en mode <span className="text-pink-400 font-bold">Agile</span> avec revues de code.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-slate-900/90 to-blue-900/90 backdrop-blur-2xl rounded-3xl p-12 shadow-2xl border-2 border-blue-500/30 hover:border-blue-500/60 transition-all duration-500 hover:scale-105 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl" />
              <div className="text-7xl mb-8 relative z-10">🤖</div>
              <h3 className="text-3xl font-black text-blue-400 mb-6">Intelligence Artificielle</h3>
              <p className="text-xl text-gray-300 leading-relaxed">
                Développement d'<span className="text-blue-400 font-bold">agents conversationnels (chatbots)</span> avec Python. Maîtrise du <span className="text-blue-400 font-bold">Traitement du Langage Naturel (NLP)</span>, bibliothèques ML (TensorFlow), intégration <span className="text-blue-400 font-bold">OpenAI/Google AI</span> et prompt engineering avancé.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-slate-900/90 to-cyan-900/90 backdrop-blur-2xl rounded-3xl p-12 shadow-2xl border-2 border-cyan-500/30 hover:border-cyan-500/60 transition-all duration-500 hover:scale-105 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl" />
              <div className="text-7xl mb-8 relative z-10">💡</div>
              <h3 className="text-3xl font-black text-cyan-400 mb-6">Bases de Données Expert</h3>
              <p className="text-xl text-gray-300 leading-relaxed">
                Spécialiste en conception et gestion de bases de données <span className="text-cyan-400 font-bold">relationnelles (MySQL, SQL Server)</span> et <span className="text-cyan-400 font-bold">NoSQL (MongoDB, Firebase)</span>. Expertise en optimisation de requêtes et procédures stockées pour des performances maximales.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="min-h-screen py-32 px-4 relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-3xl mb-8 border border-purple-500/30">
              <Briefcase className="w-20 h-20 text-purple-400" />
            </div>
            <h2 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Expérience Professionnelle
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-purple-500 rounded-full hidden md:block" />
            
            <div className="bg-gradient-to-br from-slate-900/95 to-blue-900/95 backdrop-blur-2xl rounded-3xl p-12 md:p-16 shadow-2xl border-2 border-blue-500/30 mb-12 relative overflow-hidden hover:scale-[1.02] transition-all duration-500">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
              <div className="flex items-start space-x-8 mb-10 relative z-10">
                <div className="text-7xl flex-shrink-0">🏥</div>
                <div className="flex-1">
                  <h3 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-4">
                    Agent Administratif
                  </h3>
                  <div className="text-3xl text-white font-bold mb-3">CIUSSS de l'Ouest-de-l'Île-de-Montréal</div>
                  <div className="flex flex-wrap gap-6 text-gray-300 text-lg">
                    <span className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5 text-blue-400" />
                      <span>Montréal</span>
                    </span>
                    <span className="flex items-center space-x-2">
                      <span className="text-blue-400">📅</span>
                      <span>Avril 2024 - Présent</span>
                    </span>
                    <span className="flex items-center space-x-2 bg-green-500/20 px-4 py-1 rounded-full border border-green-500/30">
                      <span className="text-green-400">●</span>
                      <span className="font-bold">En cours</span>
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="grid gap-5">
                {[
                  { num: 1, text: "Gestion administrative et traitement de documents institutionnels", icon: <Code className="w-5 h-5" /> },
                  { num: 2, text: "Support aux équipes multidisciplinaires du secteur santé", icon: <Users className="w-5 h-5" /> },
                  { num: 3, text: "Coordination des activités administratives et organisation des dossiers", icon: <Database className="w-5 h-5" /> },
                  { num: 4, text: "Utilisation de systèmes informatiques de gestion de données médicales", icon: <Terminal className="w-5 h-5" /> }
                ].map((item) => (
                  <div key={item.num} className="group flex items-start space-x-5 bg-gradient-to-r from-white/5 to-white/10 p-6 rounded-2xl hover:from-white/10 hover:to-white/15 transition-all border border-blue-500/20 hover:border-blue-500/40">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center font-black text-xl shadow-lg group-hover:scale-110 transition-transform">
                      {item.num}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-200 text-xl leading-relaxed font-medium">{item.text}</p>
                    </div>
                    <div className="text-blue-400 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-slate-900/95 to-purple-900/95 backdrop-blur-2xl rounded-3xl p-12 md:p-16 shadow-2xl border-2 border-purple-500/30 mb-12 relative overflow-hidden hover:scale-[1.02] transition-all duration-500">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
              <div className="flex items-start space-x-8 mb-10 relative z-10">
                <div className="text-7xl flex-shrink-0">💼</div>
                <div className="flex-1">
                  <h3 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
                    Développeur Full Stack Stagiaire
                  </h3>
                  <div className="text-3xl text-white font-bold mb-3">Studio Orfolio</div>
                  <div className="flex flex-wrap gap-6 text-gray-300 text-lg">
                    <span className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5 text-purple-400" />
                      <span>Montréal</span>
                    </span>
                    <span className="flex items-center space-x-2">
                      <span className="text-purple-400">📅</span>
                      <span>Mars 2025 - Juin 2025</span>
                    </span>
                    <span className="flex items-center space-x-2">
                      <span className="text-purple-400">⏱️</span>
                      <span>240 heures</span>
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="grid gap-5">
                {[
                  { num: 1, text: "Développement d'une API RESTful avec ASP.NET Core pour OptiCv", icon: <Code className="w-5 h-5" /> },
                  { num: 2, text: "Contribution à l'application de gestion RH OrfolioÉquipe (ASP.NET MVC)", icon: <Users className="w-5 h-5" /> },
                  { num: 3, text: "Modélisation et optimisation de bases de données SQL Server", icon: <Database className="w-5 h-5" /> },
                  { num: 4, text: "Collaboration Agile avec gestion de versioning via GitHub", icon: <TrendingUp className="w-5 h-5" /> },
                  { num: 5, text: "Documentation technique complète avec Swagger", icon: <Terminal className="w-5 h-5" /> }
                ].map((item) => (
                  <div key={item.num} className="group flex items-start space-x-5 bg-gradient-to-r from-white/5 to-white/10 p-6 rounded-2xl hover:from-white/10 hover:to-white/15 transition-all border border-purple-500/20 hover:border-purple-500/40">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center font-black text-xl shadow-lg group-hover:scale-110 transition-transform">
                      {item.num}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-200 text-xl leading-relaxed font-medium">{item.text}</p>
                    </div>
                    <div className="text-purple-400 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-slate-900/95 to-blue-900/95 backdrop-blur-2xl rounded-3xl p-12 shadow-2xl border-2 border-blue-500/30 relative overflow-hidden hover:scale-[1.02] transition-all duration-500">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
              <div className="flex items-center space-x-6 mb-8 relative z-10">
                <div className="text-7xl">🎓</div>
                <h3 className="text-4xl font-black text-blue-400">Formation</h3>
              </div>
              <div className="text-xl text-gray-200 space-y-4 relative z-10">
                <div className="font-black text-3xl text-white">DEC en Techniques de l'informatique</div>
                <div className="text-blue-300 text-2xl font-bold">Spécialisation Programmation Web et Intelligence Artificielle</div>
                <div className="text-gray-400 text-lg flex flex-wrap gap-4">
                  <span className="flex items-center space-x-2">
                    <span>🏫</span>
                    <span>Institut Teccart - Montréal</span>
                  </span>
                  <span>|</span>
                  <span className="flex items-center space-x-2">
                    <span>📅</span>
                    <span>Janvier 2023 - Août 2025</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projets" className="min-h-screen py-32 px-4 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-3xl mb-8 border border-purple-500/30">
              <Code className="w-20 h-20 text-purple-400" />
            </div>
            <h2 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Mes Projets
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
            <p className="text-xl text-gray-300 mt-6 max-w-3xl mx-auto">
              Découvrez mes réalisations techniques et mes contributions au développement logiciel
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projets.map((projet, index) => (
              <div key={index} className="group relative bg-gradient-to-br from-slate-900/95 to-purple-900/95 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-2xl border-2 border-purple-500/30 hover:border-purple-500/60 transition-all duration-500 hover:scale-105 flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${projet.gradient} opacity-80`} />
                  <img src={projet.image} alt={projet.titre} className="w-full h-full object-cover mix-blend-overlay" />
                  <div className="absolute top-4 right-4 text-6xl drop-shadow-2xl">{projet.emoji}</div>
                </div>
                
                <div className="p-10 flex flex-col flex-grow">
                  <h3 className="text-4xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                    {projet.titre}
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed text-lg flex-grow">{projet.description}</p>
                  
                  <div className="flex flex-wrap gap-3 mb-8">
                    {projet.technologies.map((tech, i) => (
                      <span key={i} className={`bg-gradient-to-r ${projet.gradient} bg-opacity-20 px-5 py-2.5 rounded-xl text-sm font-bold border-2 border-purple-500/30 hover:border-purple-500/60 transition-all hover:scale-110 shadow-lg`}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {projet.lien !== "#" && (
                    <a href={projet.lien} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-110">
                      <Github className="mr-3 w-6 h-6" />
                      Voir sur GitHub
                      <ExternalLink className="ml-3 w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="competences" className="min-h-screen py-32 px-4 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-3xl mb-8 border border-purple-500/30">
              <Zap className="w-20 h-20 text-purple-400" />
            </div>
            <h2 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Compétences Techniques
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
            <p className="text-xl text-gray-300 mt-6 max-w-3xl mx-auto">
              Une expertise complète en développement full stack et technologies modernes
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {competences.map((comp, index) => (
              <div key={index} className="group bg-gradient-to-br from-slate-900/95 to-purple-900/95 backdrop-blur-2xl rounded-3xl p-10 shadow-2xl border-2 border-purple-500/30 hover:border-purple-500/60 transition-all duration-500 hover:scale-105 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl" />
                <div className="flex items-center space-x-5 mb-8 relative z-10">
                  <div className={`p-5 rounded-2xl bg-gradient-to-br ${comp.gradient} shadow-2xl group-hover:scale-110 transition-transform`}>
                    {comp.icon}
                  </div>
                  <h3 className="text-3xl font-black text-white">{comp.categorie}</h3>
                </div>
                <div className="flex flex-wrap gap-4 relative z-10">
                  {comp.skills.map((skill, i) => (
                    <span key={i} className={`bg-gradient-to-r ${comp.gradient} px-6 py-3 rounded-xl font-bold shadow-xl hover:scale-110 transition-transform text-lg`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-gradient-to-br from-slate-900/95 to-purple-900/95 backdrop-blur-2xl rounded-3xl p-12 shadow-2xl border-2 border-purple-500/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
            <div className="flex items-center justify-center space-x-4 mb-10 relative z-10">
              <Star className="w-10 h-10 text-yellow-400 fill-current drop-shadow-lg" />
              <h3 className="text-4xl font-black text-purple-400">Soft Skills</h3>
              <Star className="w-10 h-10 text-yellow-400 fill-current drop-shadow-lg" />
            </div>
            <div className="flex flex-wrap justify-center gap-5 relative z-10">
              {["Résolution de problèmes", "Travail d'équipe", "Adaptation rapide", "Communication", "Gestion du temps", "Rigueur"].map((skill, i) => (
                <span key={i} className="bg-gradient-to-r from-slate-800 to-slate-900 px-8 py-4 rounded-2xl font-bold border-2 border-purple-500/30 hover:border-purple-500/60 hover:scale-110 transition-all shadow-xl text-lg">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="min-h-screen flex items-center py-32 px-4 relative">
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-3xl mb-8 border border-purple-500/30">
              <MessageSquare className="w-20 h-20 text-purple-400" />
            </div>
            <h2 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Contactez-moi
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full mb-6" />
            <p className="text-2xl text-gray-200 font-semibold">Discutons de votre prochain projet !</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-slate-900/95 to-purple-900/95 backdrop-blur-2xl rounded-3xl p-10 shadow-2xl border-2 border-purple-500/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl" />
                <h3 className="text-3xl font-black text-purple-400 mb-8 flex items-center relative z-10">
                  <Mail className="mr-4 w-8 h-8" />
                  Informations de contact
                </h3>
                <div className="space-y-6 relative z-10">
                  <div className="flex items-start space-x-4 p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-purple-500/20">
                    <Mail className="w-6 h-6 text-purple-400 mt-1" />
                    <div>
                      <div className="font-bold text-white mb-2 text-lg">Email</div>
                      <a href="mailto:ndaoibra034@gmail.com" className="text-purple-400 hover:text-purple-300 text-lg">
                        ndaoibra034@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-purple-500/20">
                    <Phone className="w-6 h-6 text-purple-400 mt-1" />
                    <div>
                      <div className="font-bold text-white mb-2 text-lg">Téléphone</div>
                      <a href="tel:+14386223252" className="text-purple-400 hover:text-purple-300 text-lg">
                        +1 (438) 622-3252
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4 p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-purple-500/20">
                    <MapPin className="w-6 h-6 text-purple-400 mt-1" />
                    <div>
                      <div className="font-bold text-white mb-2 text-lg">Localisation</div>
                      <span className="text-gray-300 text-lg">365 Rue St Jacques, Lachine, H8R 1E7, Québec</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-900/95 to-purple-900/95 backdrop-blur-2xl rounded-3xl p-10 shadow-2xl border-2 border-purple-500/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl" />
                <h3 className="text-3xl font-black text-purple-400 mb-8 relative z-10">Réseaux sociaux</h3>
                <div className="flex gap-5 relative z-10">
                  <a href="https://github.com/NdaoHalil97" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center space-x-3 p-6 bg-gray-800 rounded-2xl hover:bg-gray-700 transition-all transform hover:scale-110 shadow-xl">
                    <Github className="w-8 h-8" />
                    <span className="font-bold text-lg">GitHub</span>
                  </a>
                  <a href="https://www.linkedin.com/in/ibra-ndao-7a8a1229b/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center space-x-3 p-6 bg-blue-600 rounded-2xl hover:bg-blue-500 transition-all transform hover:scale-110 shadow-xl">
                    <Linkedin className="w-8 h-8" />
                    <span className="font-bold text-lg">LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900/95 to-purple-900/95 backdrop-blur-2xl rounded-3xl p-10 shadow-2xl border-2 border-purple-500/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl" />
              <h3 className="text-3xl font-black text-purple-400 mb-8 relative z-10">Envoyez un message</h3>
              <div className="space-y-7 relative z-10">
                <div>
                  <label className="block text-xl font-bold mb-3">Nom</label>
                  <input 
                    type="text" 
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    className="w-full bg-slate-800/50 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-purple-500 border-2 border-slate-700 text-lg"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="block text-xl font-bold mb-3">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-slate-800/50 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-purple-500 border-2 border-slate-700 text-lg"
                    placeholder="votre.email@exemple.com"
                  />
                </div>
                <div>
                  <label className="block text-xl font-bold mb-3">Message</label>
                  <textarea 
                    rows={6}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-slate-800/50 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-purple-500 border-2 border-slate-700 resize-none text-lg"
                    placeholder="Votre message..."
                  />
                </div>
                <button 
                  onClick={handleSubmit}
                  disabled={sending}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-5 rounded-2xl font-black text-xl transition-all transform hover:scale-105 shadow-2xl flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <Mail className="w-6 h-6" />
                  <span>{sending ? 'Envoi en cours...' : 'Envoyer par email'}</span>
                </button>
                {sendStatus === 'success' && (
                  <p className="text-center text-green-400 font-semibold bg-green-500/10 border border-green-500/30 rounded-xl py-3">
                    ✅ Message envoyé avec succès ! Je vous répondrai rapidement.
                  </p>
                )}
                {sendStatus && sendStatus.startsWith('error') && (
                  <p className="text-center text-red-400 font-semibold bg-red-500/10 border border-red-500/30 rounded-xl py-3 px-4 break-words text-sm">
                    ❌ {sendStatus}
                  </p>
                )}
                <p className="text-center text-gray-400 text-sm">
                  Votre message sera envoyé directement par email
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 bg-slate-900/98 backdrop-blur-xl py-16 text-center border-t-2 border-purple-500/30">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-black text-2xl shadow-2xl ring-4 ring-purple-500/30">
              IN
            </div>
            <div className="text-left">
              <span className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent block">
                Ibra Ndao
              </span>
              <span className="text-purple-400 font-bold">Full Stack Developer</span>
            </div>
          </div>
          <p className="text-gray-400 mb-3 text-lg">© 2025 Ibra Ndao. Tous droits réservés.</p>
          <p className="text-purple-400 font-bold mb-8 text-xl">Développeur Full Stack .NET & JavaScript</p>
          <div className="flex justify-center space-x-8">
            <a href="https://github.com/NdaoHalil97" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition-all transform hover:scale-150">
              <Github className="w-8 h-8" />
            </a>
            <a href="https://www.linkedin.com/in/ibra-ndao-7a8a1229b/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-purple-400 transition-all transform hover:scale-150">
              <Linkedin className="w-8 h-8" />
            </a>
            <a href="mailto:ndaoibra034@gmail.com" className="text-gray-400 hover:text-purple-400 transition-all transform hover:scale-150">
              <Mail className="w-8 h-8" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}