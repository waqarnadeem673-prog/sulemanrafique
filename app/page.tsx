'use client';

import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Menu,
  Moon,
  MoveUpRight,
  Sun,
  X,
} from 'lucide-react';

const projects = [
  // WordPress - new projects (ordered)
  { name: 'Caron Heating and Cooling', type: 'WordPress', url: 'https://caronheatcool.com/', mark: 'CHC', image: '/images/caronheatingandcooling.webp' },
  { name: 'Liberty Plumbing', type: 'WordPress', url: 'https://libertyplumbingaz.com/', mark: 'LP', image: '/images/libertyblumbing.webp' },
  { name: '50 Poung Bosson', type: 'WordPress', url: 'https://50pbia.flywheelstaging.com/', mark: '50PB', image: '/images/50poungbosson.webp' },
  { name: 'Esspresso', type: 'WordPress', url: 'https://staging15.espressocapital.com/', mark: 'ES', image: '/images/esspresso.webp' },
  { name: 'Karibu Adventures', type: 'WordPress', url: 'https://www.karibuadventures.com/', mark: 'KB', image: '/images/karibu.webp' },
  // Existing WordPress projects
  { name: 'Protec Group', type: 'WordPress', url: 'https://protecgroup.com', mark: 'PG', image: '/images/protecgroup.webp' },
  { name: 'Frigid Rentals', type: 'WordPress', url: 'https://frigidrentals.com', mark: 'FR', image: '/images/Frigid Rentals.webp' },
  { name: 'Yazdani Dental', type: 'WordPress', url: 'https://www.yazdanidental.ca', mark: 'YD', image: '/images/Yazdani Dental.webp' },
  { name: 'Maple Bins', type: 'WordPress', url: 'https://www.maplebins.ca', mark: 'MB', image: '/images/Maple Bins.webp' },
  { name: 'Rivertowndental', type: 'WordPress', url: 'https://rivertowndentalonline.com/', mark: 'RT', image: '/images/rivertowndental.webp' },
  // Shopify projects (new then existing)
  { name: 'Posh Pet', type: 'Shopify', url: 'https://poshpet.co/', mark: 'PP', image: '/images/poshpet.co.webp' },
  { name: 'Flowjo', type: 'Shopify', url: 'https://flowjo.co', mark: 'FJ', image: '/images/Flowjo.webp' },
  { name: 'Coolgear', type: 'Shopify', url: 'https://shop.coolgearinc.com', mark: 'CG', image: '/images/Coolgear.webp' },
  { name: 'Arovia', type: 'Shopify', url: 'https://www.arovia.com', mark: 'AR', image: '/images/Arovia.webp' },
  { name: 'AX Outdoors', type: 'Shopify', url: 'https://axoutdoors.com', mark: 'AX', image: '/images/AX Outdoors.webp' },
  // Webflow project
  { name: 'Dripos', type: 'Webflow', url: 'https://dripos.com/', mark: 'DP', image: '/images/dripos.webp' },
];

const experience = [
  {
    company: 'Tkxel',
    role: 'WordPress & Shopify Developer',
    dates: 'July 2023 — Present',
    description:
      'Building modern, scalable web applications with a focus on responsive UI, performance, usability, SEO, and Core Web Vitals. Working across React, MUI, WordPress, Shopify, Ruby on Rails, and Node.js.',
  },
  {
    company: 'AppsGenii',
    role: 'WordPress & Shopify Developer',
    dates: 'July 2022 — June 2023',
    description:
      'Delivered responsive, high-performance websites and eCommerce solutions with hands-on frontend and web development across PHP, Liquid, JavaScript, HTML, CSS, and Shopify.',
  },
  {
    company: 'Techleadz',
    role: 'WordPress & Shopify Developer',
    dates: 'March 2020 — July 2022',
    description:
      'Developed WordPress and Shopify solutions with a strong focus on responsive design, site speed, payment gateway integrations, custom features, and reliable eCommerce functionality.',
  },
  {
    company: 'Softenica Technologies',
    role: 'WordPress Developer',
    dates: 'June 2019 — February 2020',
    description:
      'Built responsive and functional websites using PHP, HTML, CSS, Bootstrap, JavaScript, and WordPress, including PSD slicing and payment method integrations.',
  },
  {
    company: 'Netroots Technologies',
    role: 'Web Developer',
    dates: 'February 2019 — July 2019',
    description:
      'Created clean, responsive web layouts from design files using HTML, CSS, Bootstrap, PSD-to-HTML, and Adobe Photoshop.',
  },
];

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'Bootstrap', 'MUI', 'REST APIs', 'JSON'],
  },
  {
    title: 'CMS / Platforms',
    skills: ['WordPress', 'Shopify', 'Webflow', 'Framer', 'Wix', 'Squarespace', 'Weebly'],
  },
  {
    title: 'WordPress',
    skills: ['Elementor', 'ACF', 'Theme Development & Customization', 'WooCommerce', 'Plugin Development & Customization', 'Performance Optimization', 'API Integration', 'Security Updates & Maintenance'],
  },
  {
    title: 'Shopify',
    skills: ['Theme Development', 'Liquid', 'App Integration', 'Shopify API', 'SEO Optimization', 'Cart & Checkout Customization', 'Product Management', 'Store Maintenance'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Figma', 'Photoshop', 'Postman', 'Lighthouse', 'Docker', 'MySQL', 'Cursor AI', 'NPM / Yarn', 'AI Tools'],
  },
];

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

function ProjectPreview({ mark, type, image, name }: { mark: string; type: string; image?: string; name: string }) {
  if (image) {
    return (
      <div className={`project-preview project-preview--photo ${type.toLowerCase()}`} aria-hidden="true">
        <img src={image} alt={name} className="preview-photo" />
        <div className="preview-photo-overlay">
          <span className="preview-photo-type">{type}</span>
        </div>
      </div>
    );
  }
  return (
    <div className={`project-preview ${type.toLowerCase()}`} aria-hidden="true">
      <div className="preview-browser">
        <span />
        <span />
        <span />
      </div>
      <div className="preview-layout">
        <div className="preview-copy">
          <small>{type} / DIGITAL EXPERIENCE</small>
          <strong>{mark}</strong>
          <i />
          <i />
        </div>
        <div className="preview-block" />
      </div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  // Filter state for project categories
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'WordPress', 'Shopify', 'Webflow'];
  const filteredProjects = activeFilter === 'All' ? projects : projects.filter((p) => p.type === activeFilter);



  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const savedTheme = window.localStorage.getItem('portfolio-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      setTheme(savedTheme);
    }

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Suleman Rafiq home">
          <img className='brand-avatar' src='/images/image.webp' alt='Suleman Rafiq' />
          <span className="wordmark">Suleman Rafiq<span>.</span></span>
        </a>
        <nav id="site-nav" className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <div className="header-actions">
          <div className="theme-switch" aria-label="Choose color theme">
            <button className={theme === 'light' ? 'active' : ''} onClick={() => setTheme('light')} aria-label="Use light theme" aria-pressed={theme === 'light'}><Sun size={15} /></button>
            <button className={theme === 'dark' ? 'active' : ''} onClick={() => setTheme('dark')} aria-label="Use dark theme" aria-pressed={theme === 'dark'}><Moon size={15} /></button>
          </div>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="site-nav">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </header>

      <section className="hero section-wrap" id="top">
        <div className="hero-intro reveal reveal-delay-1">
          <p className="eyebrow">Senior Frontend Web Developer</p>
          <h1>Suleman<br /><em>Rafiq</em></h1>
          <p className="hero-description">I build thoughtful digital experiences where clean interfaces, strong performance, and lasting utility meet.</p>
          <div className="hero-actions">
            <a className="text-link" href="#work">View selected work <ArrowUpRight size={16} /></a>
            <a className="text-link muted-link" href="mailto:sulemanoffical@gmail.com">Get in touch <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="hero-aside reveal reveal-delay-2">
          <div className="hero-rule" />
          <p>6+ years<br />of frontend<br />development</p>
          <span className="scroll-note"><ChevronDown size={15} /> Scroll to explore</span>
        </div>
      </section>

      <section className="section-wrap about-section" id="about">
        <SectionLabel number="01">About</SectionLabel>
        <div className="about-grid">
          <h2>Digital work with<br /><em>clarity and intent.</em></h2>
          <div className="about-copy">
            <p className="lead">Senior Frontend Web Developer with 6+ years of experience building high-performance, conversion-focused websites and web applications.</p>
            <p>My work spans modern frontend development, WordPress, Shopify, and the wider web ecosystem — from a first responsive interface through to a fully maintained, search-friendly digital product.</p>
            <p>I care about the details that make a site feel effortless: considered typography, useful interactions, fast load times, and an experience that works for everyone.</p>
          </div>
        </div>
        <div className="stat-row">
          <div><strong>6+</strong><span>Years experience</span></div>
          <div><strong>2019 — now</strong><span>Professional development</span></div>
          <div><strong>Frontend / CMS</strong><span>Core expertise</span></div>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <SectionLabel number="02">Capabilities</SectionLabel>
        <div className="section-heading-row">
          <h2>Built for the<br /><em>modern web.</em></h2>
          <p>From structured content systems to bespoke interfaces, I bring a practical, performance-minded approach to every layer of the build.</p>
        </div>
        <div className="skills-list">
          {skillGroups.map((group, index) => (
            <div className="skill-group" key={group.title}>
              <span className="skill-number">0{index + 1}</span>
              <h3>{group.title}</h3>
              <div className="skill-items">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-wrap work-section" id="work">
        <SectionLabel number="03">Selected work</SectionLabel>
        <div className="section-heading-row work-heading">
          <div>
            <h2>A selection of<br /><em>digital experiences.</em></h2>
          </div>
          <p>Websites and eCommerce experiences shaped across WordPress and Shopify. Open a project to visit the live website.</p>
        </div>
        <div className="work-content">
          <div className="project-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-btn${activeFilter === filter ? ' active' : ''}`}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {filteredProjects.map((project, index) => (
              <a className="project-card" href={project.url} target="_blank" rel="noreferrer" key={project.name}>
                <ProjectPreview mark={project.mark} type={project.type} image={project.image} name={project.name} />
                <div className="project-meta">
                  <div>
                    <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                    <h3>{project.name}</h3>
                    <p>{project.type}</p>
                  </div>
                  <span className="project-link">View website <MoveUpRight size={16} /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap experience-section" id="experience">
        <SectionLabel number="04">Experience</SectionLabel>
        <div className="section-heading-row">
          <h2>A steady practice<br /><em>of making things better.</em></h2>
          <p>Five roles, more than six years, and a consistent focus on building responsive, reliable, high-performing web experiences.</p>
        </div>
        <div className="timeline">
          {experience.map((item, index) => (
            <article className="timeline-item" key={item.company}>
              <div className="timeline-marker">0{index + 1}</div>
              <div className="timeline-date">{item.dates}</div>
              <div className="timeline-content"><h3>{item.company}</h3><h4>{item.role}</h4><p>{item.description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap education-section">
        <SectionLabel number="05">Education</SectionLabel>
        <div className="education-list">
          <div><span>2013 — 2018</span><h3>Bachelor in Software Engineering</h3><p>University of Management and Technology — Lahore</p></div>
          <div><span>2011 — 2013</span><h3>F.Sc Pre-Engineering</h3><p>Punjab College of Commerce — Kamoke, Gujranwala</p></div>
          <div><span>2010</span><h3>Matriculation in Science</h3><p>BISE Gujranwala</p></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <SectionLabel number="06">Contact</SectionLabel>
          <div className="contact-grid">
            <div><p className="eyebrow">Have a project in mind?</p><h2>Let&apos;s work<br /><em>together.</em></h2></div>
            <div className="contact-copy"><p>If you have a project, website, eCommerce store, or digital experience that needs thoughtful frontend development, get in touch.</p><a className="contact-email" href="mailto:sulemanoffical@gmail.com">sulemanoffical@gmail.com <ArrowUpRight size={20} /></a><a className="phone-link" href="tel:+923328143541">+92-332-8143541</a></div>
          </div>
          <a className="contact-cta" href="mailto:sulemanoffical@gmail.com">Start a conversation <ArrowUpRight size={18} /></a>
        </div>
      </section>

      <footer className="site-footer section-wrap">
        <div><a className="wordmark" href="#top">Suleman Rafiq<span>.</span></a><p>Senior Frontend Web Developer</p></div>
        <div className="footer-right"><a href="mailto:sulemanoffical@gmail.com">Email <ExternalLink size={13} /></a><span>© 2026 Suleman Rafiq</span></div>
      </footer>
    </main>
  );
}
