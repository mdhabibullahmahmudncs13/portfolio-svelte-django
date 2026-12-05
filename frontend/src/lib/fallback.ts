// Shown only when the API cannot be reached. Taken from the CV in the repository.
import type { Hero, Skill, Project, Certification, Contact } from './types';

export const hero: Hero = {
  name: 'MD Habibullah Mahmud',
  tagline: 'Full-Stack Developer & Cyber Security',
  description: 'I specialize in Python, Django, JavaScript and React, building web products that are secure, useful and ready to ship.',
  media_type: 'image',
  github_url: 'https://github.com/mdhabibullahmahmudncs13/',
  linkedin_url: 'https://www.linkedin.com/in/md-habibullah-mahmud-2423841a5/',
  hackerrank_url: 'https://www.hackerrank.com/profile/mdhabibullahmah1'
};

export const contact: Contact = {
  email: 'mdhabibullahmahmudncs13@gmail.com',
  location: 'Dhaka, Bangladesh',
  availability: 'Open to freelance'
};

export const skills: Skill[] = ['Python', 'Django', 'React', 'Next.js', 'Svelte', 'Docker']
  .map((name, order) => ({ name, order, category: order === 0 ? 'language' : order === 5 ? 'tool' : 'framework' }));

const p = (title: string, category: string, description: string, github_url: string, demo_url = ''): Project =>
  ({ title, category, description, github_url, demo_url, media_type: 'image', technologies: [], featured: true, order: 0 });

export const projects: Project[] = [
  p('ShikkhaSathi', 'AI Learning Platform', 'Adaptive learning for Bangladeshi students.', 'https://github.com/mdhabibullahmahmudncs13/ShikkhaSathi', 'https://www.youtube.com/watch?v=Y7BEiw0ZTzA'),
  p('Dig The Data 3.0', 'Exam Management System', 'Events and exams for competitions.', 'https://github.com/mdhabibullahmahmudncs13/digthedata'),
  p('NCC Cyber Workshop', 'Event Website', 'Registration and admin for a workshop.', 'https://github.com/mdhabibullahmahmudncs13/NCC-Cyber-Workshop-website/', 'https://ncc-cyber-workshop-website-glhanepfu.vercel.app/'),
  p('Email Template Generator', 'Web Application', 'Design and export HTML emails.', 'https://github.com/mdhabibullahmahmudncs13/Email-Temaplate-by-xenon', 'https://email-template-by-xenon.netlify.app/')
];

const c = (name: string, issuer: string, issue_date: string): Certification =>
  ({ name, issuer, issue_date, category: 'achievements', order: 0 });

export const certifications: Certification[] = [
  c('National AI Build-a-thon Finalist, Top 22 of 400+ teams', 'MillionX Bangladesh', '2026-01-01'),
  c('National Finalist, Innovation World Cup Bangladesh 2026', 'Dreams of Bangladesh & MIICA', '2025-11-01'),
  c('Galactic Problem Solver', 'NASA Space Apps Challenge', '2025-12-01')
];
