import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Layers3, Database, Cloud, Sun, Moon, Send } from 'lucide-react';
import React, { useEffect, useState } from 'react';

const skills = [
  { title: 'Backend', icon: Code2, items: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'Hibernate', 'REST APIs', 'Microservices'] },
  { title: 'Frontend', icon: Layers3, items: ['React', 'Angular', 'JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { title: 'Database', icon: Database, items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Spring Data JPA'] },
  { title: 'Tools & Cloud', icon: Cloud, items: ['Docker', 'AWS EC2', 'Git', 'GitHub', 'Maven', 'Postman', 'Swagger', 'JIRA'] },
];
const projects = [
  { number: '01', name: 'Inventory Microservices', type: 'DISTRIBUTED SYSTEMS', image: 'projects/inventory-dashboard.png', description: 'A full-stack inventory platform with independently deployable Spring Boot services, secure API routing, asynchronous stock workflows, and an operations dashboard.', stack: ['Java 21', 'Spring Boot', 'Spring Cloud', 'PostgreSQL', 'LocalStack / SQS', 'React', 'Docker'], href: 'https://github.com/Bharathvaj-Dev/Inventory-Microservices', detail: 'Gateway-based service communication · JWT security · Event-driven purchase and sale flows · Prometheus, Grafana, Jaeger and Loki observability' },
  { number: '02', name: 'MyJobbie', type: 'JOB PORTAL APPLICATION', description: 'A full-stack job portal supporting employer job postings and job-seeker search and application workflows, with REST APIs and AI-assisted content generation.', stack: ['Spring MVC', 'JSP', 'Hibernate', 'Angular', 'MariaDB / MySQL'], href: null, detail: 'Employer and job-seeker workflows · Job posting and applications · REST API integration · AI-based content generation' },
  { number: '03', name: 'MySaleza CRM', type: 'CUSTOMER RELATIONSHIP MANAGEMENT', image: 'projects/crm-dashboard.png', description: 'A CRM application for managing leads, campaigns, products, and customer information through a connected Spring Boot backend and Angular frontend.', stack: ['Java', 'Spring Boot', 'Hibernate', 'Maven', 'Angular', 'MySQL'], href: null, detail: 'RESTful APIs · JWT authentication · Role-based access control · SQL query and database optimization' },
  { number: '04', name: 'Sentiment Analysis Framework', type: 'NLP / MACHINE LEARNING', image: 'projects/sentiment-performance.jpg', description: 'A Python-based sentiment analysis project that classifies customer feedback as positive, negative, or neutral using NLP and transformer-based models.', stack: ['Python', 'NLP', 'Transformers', 'Machine Learning', 'Deep Learning'], href: 'https://github.com/Bharathvaj-Dev/Sentimental-Analysis', detail: 'Transformer-based text understanding · Aspect-specific customer feedback insights · Model accuracy and processing-time improvements' },
  { number: '05', name: 'Personal Portfolio', type: 'FRONTEND DEVELOPMENT', description: 'A responsive developer portfolio presenting professional experience, technical skills, and project work through a minimal editorial interface.', stack: ['React', 'Vite', 'JavaScript', 'CSS'], href: 'https://github.com/Bharathvaj-Dev/DEV-PORTFOLIO', detail: 'Responsive layouts · Reusable React components · Minimal monochrome visual system' },
];
const nav = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Work', '#work'], ['Education', '#education'], ['Contact', '#contact']];
function SectionLabel({ number, children }) { return <div className="section-label"><span>{number}</span><span>{children}</span></div>; }

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('portfolio-theme') === 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
    localStorage.setItem('portfolio-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = event => { if (event.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);
  useEffect(() => {
    const targets = document.querySelectorAll('.hero-main, .intro-inner, .content-section, .project-card, .skill-card, .experience-row, .education-row, .footer-main');
    targets.forEach(el => el.classList.add('reveal'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    targets.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const handleContactSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent('Portfolio enquiry from ' + data.get('name'));
    const body = encodeURIComponent('Name: ' + data.get('name') + '\nEmail: ' + data.get('email') + '\n\n' + data.get('message'));
    window.location.href = 'mailto:bharathvajshanthi2003@gmail.com?subject=' + subject + '&body=' + body;
  };
  return <main>
    <a className="skip-link" href="#about">Skip to content</a>
    <header className="topbar"><a className="wordmark" href="#home">B<span>.</span></a>
      <button className="theme-toggle" onClick={() => setDarkMode(value => !value)} aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"} title={darkMode ? "Switch to light theme" : "Switch to dark theme"}>{darkMode ? <Sun size={17}/> : <Moon size={17}/>}</button><nav aria-label="Primary navigation" id="primary-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'}>{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="nav-resume" href={`${import.meta.env.BASE_URL}BharathvajM_Developer_Resume.pdf`} download>DOWNLOAD CV <ArrowUpRight size={13}/></a></nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <section className="hero page-wrap" id="home">
      <div className="hero-kicker"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES <span className="kicker-line"/></div>
      <div className="hero-main"><div><p className="eyebrow">JAVA FULL STACK DEVELOPER · INDIA</p><h1>Building scalable<br/><span>applications.</span><br/>Creating impact.</h1></div>
        <div className="hero-aside"><p>I’m Bharathvaj — a developer focused on building reliable backend systems and clean, intuitive web experiences.</p><a href="#work" className="text-link">EXPLORE MY WORK <ArrowDown size={15}/></a></div>
      </div>
      <div className="hero-bottom"><span>JAVA / SPRING BOOT / MICROSERVICES / REACT</span><span>SCROLL TO EXPLORE ↓</span></div><div className="hero-index">PORTFOLIO — 2026</div>
    </section>
    <section className="intro-strip"><div className="page-wrap intro-inner"><span className="mono">01 / THE DEVELOPER</span><p>Turning complex requirements into <em>thoughtful software</em> — one well-structured solution at a time.</p></div></section>
    <section className="content-section page-wrap" id="about"><SectionLabel number="01">ABOUT ME</SectionLabel><div className="about-grid"><div className="about-heading"><h2>Engineering with<br/><span>clarity & purpose.</span></h2><div className="about-photo"><img src={`${import.meta.env.BASE_URL}profile.png`} alt="Portrait of Bharathvaj" loading="lazy" decoding="async" /></div></div><div className="about-copy"><p className="large-copy">I’m a Java Full Stack Developer who enjoys designing backend services, connecting systems, and building interfaces that make technology easier to use.</p><p>My current focus is the Spring ecosystem, REST API development, microservices architecture, and modern frontend development. I value clean code, practical problem-solving, and continuous learning.</p><div className="about-meta"><div><span>BASED IN</span><strong>Tamil Nadu, India</strong></div><div><span>FOCUS</span><strong>Java · Full Stack</strong></div></div></div></div></section>
    <section className="content-section skills-section" id="skills"><div className="page-wrap"><SectionLabel number="02">EXPERTISE</SectionLabel><div className="section-heading-row"><h2>Tools of the<br/><span>trade.</span></h2><p>A growing toolkit for building and shipping dependable software.</p></div><div className="skills-grid">{skills.map(({title, icon: Icon, items}, i) => <article className="skill-card" key={title}><div className="skill-card-top"><span>0{i+1}</span><Icon size={20}/></div><h3>{title}</h3><div className="tag-list">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div></div></section>
    <section className="content-section page-wrap" id="experience"><SectionLabel number="03">EXPERIENCE</SectionLabel><div className="experience-row"><div className="experience-date">SEP 2026 — PRESENT</div><div><h3>Java Full Stack Developer</h3><p className="company">Conprg Technologies</p><p className="experience-desc">Working as a Java Full Stack Developer, contributing to application development and delivery.</p></div></div><div className="experience-row"><div className="experience-date">MAY 2025 — AUG 2026</div><div><h3>Java Full Stack Developer Intern</h3><p className="company">Techietact Solutions OPC Pvt. Ltd. <span>· Chennai</span></p><p className="experience-desc">Contributing to full-stack application development using Spring Boot, Angular, Hibernate, and MySQL. Working on REST APIs, CRUD workflows, authentication, and collaborative Agile development.</p><div className="tag-list"><span>Spring Boot</span><span>Angular</span><span>Hibernate</span><span>MySQL</span><span>JWT</span></div></div></div></section>
    <section className="content-section work-section" id="work"><div className="page-wrap"><SectionLabel number="04">SELECTED WORK</SectionLabel><div className="section-heading-row"><h2>Built to solve.<br/><span>Made to scale.</span></h2><p>A selection of projects exploring backend engineering, distributed systems, and user-focused interfaces.</p></div><div className="project-grid">{projects.map(project => <article className="project-card" key={project.number}><div className="project-number">{project.number} <span>— {project.type}</span></div>{project.image && <div className="project-image"><img src={`${import.meta.env.BASE_URL}${project.image}`} alt={`${project.name} project preview`} loading="lazy" decoding="async" /></div>}<div className="project-body"><div><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map(s => <span key={s}>{s}</span>)}</div><p className="project-detail-line">{project.detail}</p></div>{project.href ? <a className="project-link" href={project.href} target="_blank" rel="noreferrer" aria-label={'Open ' + project.name}><ArrowUpRight/></a> : <span className="project-link project-link-muted" title="Repository link not published"><ArrowUpRight/></span>}</div></article>)}</div></div></section>
    <section className="content-section page-wrap" id="education"><SectionLabel number="05">EDUCATION</SectionLabel><div className="education-row"><div className="education-year">B.E. · COMPUTER SCIENCE</div><div><h3>KSR College of Engineering</h3><p>Namakkal, Tamil Nadu</p></div><div className="education-score">CGPA <strong>7.3</strong></div></div><div className="education-row education-school"><div className="education-year">HIGHER SECONDARY</div><div><h3>Bharathi Higher Secondary School</h3><p>Namakkal, Tamil Nadu</p></div><div className="education-score">SCHOOL</div></div></section>
    <footer className="footer" id="contact"><div className="page-wrap"><SectionLabel number="06">GET IN TOUCH</SectionLabel><div className="footer-main"><div><h2>Have a good<br/>project in mind<span>?</span></h2><a href="mailto:bharathvajshanthi2003@gmail.com" className="email-cta">LET'S BUILD SOMETHING <ArrowUpRight/></a></div><form className="contact-form" onSubmit={handleContactSubmit}><label>Your name<input name="name" type="text" placeholder="Name" autoComplete="name" maxLength="80" required /></label><label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength="254" required /></label><label>Message<textarea name="message" rows="4" placeholder="Tell me about your project..." maxLength="2000" required /></label><button type="submit">SEND MESSAGE <Send size={14}/></button><p>Your email app will open with your message ready to send.</p></form></div><div className="footer-bottom"><a className="wordmark" href="#home">B<span>.</span></a><span>DESIGNED & BUILT BY BHARATHVAJ · 2026</span><div className="social-links"><a href="https://github.com/Bharathvaj-Dev" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/in/bharathvaj-maruthanayagam-/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:bharathvajshanthi2003@gmail.com" aria-label="Email"><Mail/></a></div></div></div></footer>
  </main>;
}