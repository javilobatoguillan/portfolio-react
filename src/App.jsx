import React, { useState } from 'react';
import { Globe, Mail, Linkedin, Github, Code, Palette, Briefcase, GraduationCap, Award, ExternalLink } from 'lucide-react';

const translations = {
  es: {
    nav: { about: 'Sobre mí', experience: 'Experiencia', projects: 'Proyectos', skills: 'Habilidades', contact: 'Contacto' },
    hero: { greeting: 'Hola, soy', title: 'Desarrollador Front End', subtitle: 'Creando experiencias digitales únicas con diseño y código', cta: 'Ver mi trabajo' },
    about: { title: 'Sobre mí', description: 'Desarrollador Web con formación en Informática y Marketing, y más de 5 años de experiencia en el sector. Apasionado por crear soluciones digitales que combinan diseño, rendimiento y estrategia. Si buscas a alguien capaz de transformar ideas en experiencias web efectivas, puedo ayudarte a hacerlo realidad.', passion: 'Me apasiona crear experiencias web que no solo se vean bien, sino que también funcionen perfectamente.' },
    experience: {
      title: 'Experiencia',
      job1: { title: 'Desarrollador Web', company: 'Axencia Galega de Noticias', period: '2024 - 2025', description: 'Desarrollo de aplicaciones web con React, implementación de diseños responsive y optimización de rendimiento.' },
      job2: { title: 'Desarrollador Web Freelance', company: 'Freelance', period: '2020 - Actualidad', description: 'Creación de sitios web desde el concepto hasta la implementación, trabajando con clientes de diversos sectores.' },
      job3: { title: 'Desarrollador Web', company: 'Gerimedical SL.', period: '2020 - 2023', description: 'Diseño y ejecución de aplicaciones de venta al por mayor.' }
    },
    projects: {
      title: 'Proyectos Destacados', view: 'Ver proyectos',
      project1: { title: 'Módulos Automatizados', description: 'Creación de módulos personalizados para El Progreso, Diario de Pontevedra y Galicia É', url: 'https://elprogreso.es' },
      project2: { title: 'Plataforma Ecommerce', description: 'Plataforma de comercio electrónico con carrito de compras, pasarela de pago y panel administrativo.', url: 'https://enviomedical.com' },
      project3: { title: 'Proyectos personales', description: 'Proyectos personales en los que demuestro mis habilidades con diferentes tecnologías', url: 'https://linktr.ee/ProyectosJLobato' }
    },
    skills: { title: 'Habilidades', development: 'Desarrollo', design: 'Diseño', marketing: 'Marketing' },
    contact: { title: 'Contacto', subtitle: '¿Tienes un proyecto en mente? ¡Hablemos!', email: 'Enviar email', connect: 'Conectemos' }
  },
  en: {
    nav: { about: 'About Me', experience: 'Experience', projects: 'Projects', skills: 'Skills', contact: 'Contact' },
    hero: { greeting: 'Hi, I am', title: 'Front End Developer', subtitle: 'Creating unique digital experiences with design and code', cta: 'View my work' },
    about: { title: 'About Me', description: 'Web Developer with training in Computer Science and Marketing, and over 5 years of experience in the industry. Passionate about creating digital solutions that combine design, performance, and strategy.', passion: 'I am passionate about creating web experiences that not only look great but also work perfectly.' },
    experience: {
      title: 'Experience',
      job1: { title: 'Web Developer', company: 'Axencia Galega de Noticias', period: '2024 - 2025', description: 'Development of web applications with React, responsive design implementation, and performance optimization.' },
      job2: { title: 'Freelance Web Developer', company: 'Freelance', period: '2020 - Present', description: 'Creation of websites from concept to implementation, working with clients from various sectors.' },
      job3: { title: 'Web Developer', company: 'Gerimedical SL.', period: '2020 - 2023', description: 'Design and implementation of wholesale applications.' }
    },
    projects: {
      title: 'Featured Projects', view: 'View project',
      project1: { title: 'Automated Modules', description: 'Creation of custom modules for El Progreso, Diario de Pontevedra, and Galicia É', url: 'https://elprogreso.es' },
      project2: { title: 'Ecommerce Platform', description: 'E-commerce platform with shopping cart, payment gateway, and admin panel.', url: 'https://enviomedical.com' },
      project3: { title: 'Personal Projects', description: 'Personal projects showcasing skills with different technologies' }
    },
    skills: { title: 'Skills', development: 'Development', design: 'Design', marketing: 'Marketing' },
    contact: { title: 'Contact', subtitle: 'Have a project in mind? Let\'s talk!', email: 'Send email', connect: 'Let\'s connect' }
  },
  fr: {
    nav: { about: 'À propos', experience: 'Expérience', projects: 'Projets', skills: 'Compétences', contact: 'Contact' },
    hero: { greeting: 'Salut, je suis', title: 'Développeur Front End', subtitle: 'Créer des expériences numériques uniques avec design et code', cta: 'Voir mon travail' },
    about: { title: 'À propos de moi', description: 'Développeur Web avec une formation en Informatique et Marketing, et plus de 5 ans d’expérience dans le secteur. Passionné par la création de solutions numériques alliant design, performance et stratégie.', passion: 'Je suis passionné par la création d\'expériences web qui non seulement ont fière allure, mais fonctionnent parfaitement.' },
    experience: {
      title: 'Expérience',
      job1: { title: 'Développeur Web', company: 'Axencia Galega de Noticias', period: '2024 - 2025', description: 'Développement d\'applications web avec React, mise en œuvre de designs responsive et optimisation des performances.' },
      job2: { title: 'Développeur Web Freelance', company: 'Freelance', period: '2020 - Présent', description: 'Création de sites web du concept à la mise en œuvre, travaillant avec des clients de divers secteurs.' },
      job3: { title: 'Développeur Web', company: 'Gerimedical SL.', period: '2020 - 2023', description: 'Conception et mise en œuvre d\'applications de vente en gros.' }
    },
    projects: {
      title: 'Projets en vedette', view: 'Voir le projet',
      project1: { title: 'Modules Automatisés', description: 'Création de modules personnalisés pour El Progreso, Diario de Pontevedra et Galicia É', url: 'https://elprogreso.es' },
      project2: { title: 'Plateforme Ecommerce', description: 'Plateforme de commerce électronique avec panier, passerelle de paiement et panneau d\'administration.', url: 'https://enviomedical.com' },
      project3: { title: 'Projets personnels', description: 'Projets personnels montrant mes compétences avec différentes technologies' }
    },
    skills: { title: 'Compétences', development: 'Développement', design: 'Design', marketing: 'Marketing' },
    contact: { title: 'Contact', subtitle: 'Vous avez un projet en tête ? Parlons-en !', email: 'Envoyer un email', connect: 'Connectons-nous' }
  }
};

export default function Portfolio() {
  const [lang, setLang] = useState('es');
  const [activeSection, setActiveSection] = useState('home');
  const t = translations[lang] || translations['es'];

  const scrollToSection = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-primary-500/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Code className="w-6 h-6 text-primary-400" />
              <span className="font-bold text-xl">JL Proyectos</span>
            </div>
            <div className="hidden md:flex space-x-8">
              {['about','experience','projects','skills','contact'].map((item) => (
                <button key={item} onClick={() => scrollToSection(item)} className="hover:text-primary-400 transition-colors capitalize">
                  {t.nav[item]}
                </button>
              ))}
            </div>
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-primary-400" />
              <select value={lang} onChange={(e)=>setLang(e.target.value)} className="bg-slate-800 border border-primary-500/30 rounded px-2 py-1 text-sm">
                <option value="es">ES</option>
                <option value="en">EN</option>
                <option value="fr">FR</option>
              </select>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xl text-gray-300 mb-4">{t.hero.greeting}</p>
          <h1 className="text-5xl sm:text-7xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            J.Lobato 
          </h1>
          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">{t.hero.title}</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">{t.hero.subtitle}</p>
          <button onClick={()=>scrollToSection('projects')} className="bg-primary-600 hover:bg-primary-700 px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105">
            {t.hero.cta}
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 flex items-center">
            <Palette className="w-8 h-8 mr-3 text-primary-400" />
            {t.about.title}
          </h2>
          <div className="space-y-4 text-lg text-gray-300">
            <p>{t.about.description}</p>
            <p className="text-primary-300 italic">{t.about.passion}</p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 flex items-center">
            <Briefcase className="w-8 h-8 mr-3 text-primary-400" />
            {t.experience.title}
          </h2>
          <div className="space-y-8">
            {['job1', 'job2', 'job3'].map((job) => (
              <div key={job} className="border-l-4 border-primary-500 pl-6 pb-8">
                <h3 className="text-2xl font-bold mb-2">{t.experience[job].title}</h3>
                <p className="text-primary-400 mb-2">{t.experience[job].company} | {t.experience[job].period}</p>
                <p className="text-gray-300">{t.experience[job].description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 flex items-center">
            <Award className="w-8 h-8 mr-3 text-primary-400" />
            {t.projects.title}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {['project1','project2','project3'].map((proj) => (
              <div key={proj} className="bg-slate-800 rounded-lg p-6 hover:transform hover:scale-105 transition-all border border-primary-500/20">
                <h3 className="text-xl font-bold mb-3">{t.projects[proj].title}</h3>
                <p className="text-gray-300 mb-4">{t.projects[proj].description}</p>
                {t.projects[proj].url && (
                  <a href={t.projects[proj].url} target="_blank" rel="noopener noreferrer" className="text-primary-400 hover:text-primary-300 flex items-center">
                    {t.projects.view} <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 flex items-center">
            <GraduationCap className="w-8 h-8 mr-3 text-primary-400" />
            {t.skills.title}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800 rounded-lg p-6 border border-primary-500/20">
              <Code className="w-10 h-10 text-primary-400 mb-4" />
              <h3 className="text-xl font-bold mb-4">{t.skills.development}</h3>
              <div className="space-y-2">
                {['React','JavaScript','CSS/Tailwind','Node.js','SQL'].map(skill => (
                  <div key={skill} className="bg-slate-700 px-3 py-1 rounded text-sm">{skill}</div>
                ))}
              </div>
            </div>
            <div className="bg-slate-800 rounded-lg p-6 border border-primary-500/20">
              <Palette className="w-10 h-10 text-primary-400 mb-4" />
              <h3 className="text-xl font-bold mb-4">{t.skills.design}</h3>
              <div className="space-y-2">
                {['Figma','Canva','Photoshop','Illustrator','UI/UX'].map(skill => (
                  <div key={skill} className="bg-slate-700 px-3 py-1 rounded text-sm">{skill}</div>
                ))}
              </div>
            </div>
            <div className="bg-slate-800 rounded-lg p-6 border border-primary-500/20">
              <Briefcase className="w-10 h-10 text-primary-400 mb-4" />
              <h3 className="text-xl font-bold mb-4">{t.skills.marketing}</h3>
              <div className="space-y-2">
                {['SEO','Google Ads','Social Media','Analytics','Branding'].map(skill => (
                  <div key={skill} className="bg-slate-700 px-3 py-1 rounded text-sm">{skill}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">{t.contact.title}</h2>
          <p className="text-xl text-gray-300 mb-8">{t.contact.subtitle}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:javilobatog@gmail.com" className="bg-primary-600 hover:bg-primary-700 px-6 py-3 rounded-full font-semibold flex items-center transition-all">
              <Mail className="w-5 h-5 mr-2" />
              {t.contact.email}
            </a>
            <a href="https://www.linkedin.com/in/javierlobatoguillan/" target="_blank" rel="noopener noreferrer" className="bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-full font-semibold flex items-center transition-all">
              <Linkedin className="w-5 h-5 mr-2" />
              LinkedIn
            </a>
            <a href="https://github.com/javilobatoguillan" target="_blank" rel="noopener noreferrer" className="bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-full font-semibold flex items-center transition-all">
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center text-gray-400 border-t border-primary-500/20">
        <p>© 2025 Javier Lobato. {t.contact.connect}</p>
      </footer>
    </div>
  );
}
