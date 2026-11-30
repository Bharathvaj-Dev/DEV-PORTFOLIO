import { Code2, Layers3, Database, Cloud } from 'lucide-react';

export const skills = [
  { title: 'Backend', icon: Code2, items: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'Hibernate', 'REST APIs', 'Microservices'] },
  { title: 'Frontend', icon: Layers3, items: ['React', 'Angular', 'JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { title: 'Database', icon: Database, items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Spring Data JPA'] },
  { title: 'Tools & Cloud', icon: Cloud, items: ['Docker', 'AWS EC2', 'Git', 'GitHub', 'Maven', 'Postman', 'Swagger', 'JIRA'] },
];
export const projects = [
  { number: '01', name: 'Inventory Microservices', type: 'DISTRIBUTED SYSTEMS', image: 'projects/inventory-dashboard.png', description: 'A full-stack inventory platform with independently deployable Spring Boot services, secure API routing, asynchronous stock workflows, and an operations dashboard.', stack: ['Java 21', 'Spring Boot', 'Spring Cloud', 'PostgreSQL', 'LocalStack / SQS', 'React', 'Docker'], href: 'https://github.com/Bharathvaj-Dev/Inventory-Microservices', detail: 'Gateway-based service communication · JWT security · Event-driven purchase and sale flows · Prometheus, Grafana, Jaeger and Loki observability' },
  { number: '02', name: 'MyJobbie', type: 'JOB PORTAL APPLICATION', description: 'A full-stack job portal supporting employer job postings and job-seeker search and application workflows, with REST APIs and AI-assisted content generation.', stack: ['Spring MVC', 'JSP', 'Hibernate', 'Angular', 'MariaDB / MySQL'], href: null, detail: 'Employer and job-seeker workflows · Job posting and applications · REST API integration · AI-based content generation' },
  { number: '03', name: 'MySaleza CRM', type: 'CUSTOMER RELATIONSHIP MANAGEMENT', image: 'projects/crm-dashboard.png', description: 'A CRM application for managing leads, campaigns, products, and customer information through a connected Spring Boot backend and Angular frontend.', stack: ['Java', 'Spring Boot', 'Hibernate', 'Maven', 'Angular', 'MySQL'], href: null, detail: 'RESTful APIs · JWT authentication · Role-based access control · SQL query and database optimization' },
  { number: '04', name: 'Sentiment Analysis Framework', type: 'NLP / MACHINE LEARNING', image: 'projects/sentiment-performance.jpg', description: 'A Python-based sentiment analysis project that classifies customer feedback as positive, negative, or neutral using NLP and transformer-based models.', stack: ['Python', 'NLP', 'Transformers', 'Machine Learning', 'Deep Learning'], href: 'https://github.com/Bharathvaj-Dev/Sentimental-Analysis', detail: 'Transformer-based text understanding · Aspect-specific customer feedback insights · Model accuracy and processing-time improvements' },
  { number: '05', name: 'Personal Portfolio', type: 'FRONTEND DEVELOPMENT', description: 'A responsive developer portfolio presenting professional experience, technical skills, and project work through a minimal editorial interface.', stack: ['React', 'Vite', 'JavaScript', 'CSS'], href: 'https://github.com/Bharathvaj-Dev/DEV-PORTFOLIO', detail: 'Responsive layouts · Reusable React components · Minimal monochrome visual system' },
];
export const nav = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Work', '#work'], ['Education', '#education'], ['Contact', '#contact']];
export const CONTACT = { email: 'bharathvajshanthi2003@gmail.com' };

export const experience = [
  {
    period: 'SEP 2026 — PRESENT',
    role: 'Java Full Stack Developer',
    company: 'CONPRG Technologies',
    location: '',
    summary: 'Working as a Java Full Stack Developer, building and enhancing full-stack applications with a focus on backend services, microservices, and modern frontend development.',
    stack: ['Java 21', 'Spring Boot', 'Spring Cloud', 'Spring Security', 'JWT', 'Hibernate', 'REST APIs', 'Microservices', 'PostgreSQL', 'React', 'Docker', 'AWS SQS', 'LocalStack', 'Prometheus', 'Grafana', 'OpenTelemetry', 'Jaeger', 'Loki'],
  },
  {
    period: 'MAY 2025 — AUG 2026',
    role: 'Java Full Stack Developer Intern',
    company: 'Techietact Solutions OPC Pvt. Ltd.',
    location: 'Chennai',
    summary: 'Contributing to full-stack application development using Spring Boot, Angular, Hibernate, and MySQL. Working on REST APIs, CRUD workflows, authentication, and collaborative Agile development.',
    stack: ['Spring Boot', 'Angular', 'Hibernate', 'MySQL', 'JWT'],
  },
];
export const education = [
  { level: 'B.E. · COMPUTER SCIENCE', institution: 'KSR College of Engineering', location: 'Namakkal, Tamil Nadu', scoreLabel: 'CGPA', score: '7.3' },
  { level: 'HIGHER SECONDARY', institution: 'Bharathi Higher Secondary School', location: 'Namakkal, Tamil Nadu', scoreLabel: 'SCHOOL', score: '' },
];
