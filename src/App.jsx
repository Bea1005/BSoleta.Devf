import { useEffect, useRef, useState } from 'react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES,
  CONTACT_LINKS,
  MARQUEE_HERO,
  MARQUEE_STACK,
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  TECH_STACK,
  TESTIMONIALS,
} from './data/portfolioData';

const isLocalHost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1');

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  (isLocalHost ? 'http://localhost:5000' : '');
const THEMES = [
  { id: 'light', label: 'Light', icon: '☀' },
  { id: 'dark', label: 'Dark', icon: '☾' },
  { id: 'purple', label: 'Purple', icon: '✦' },
];
const HERO_ACCENT_WORDS = ['CLEAN', 'MODERN', 'SCALABLE', 'INNOVATIVE', 'RELIABLE', 'EFFICIENT'];
const HERO_ROLE_PHRASES = [
  'Hi! I\'m Bea Soleta, 4th-Year BSIT Student (Major in Software Development) & Team Programmer / Capstone Developer',
  'Full-Stack & UI Designer',
  'Junior Web Developer',
  'MERN Stack Developer',
];

function normalizeVideoSource(rawUrl) {
  const trimmed = rawUrl ? String(rawUrl).trim() : '';
  if (!trimmed) return { type: 'empty', src: '' };

  const fileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
  const queryMatch = trimmed.match(/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([a-zA-Z0-9_-]+)/i);
  const driveId = fileMatch?.[1] || queryMatch?.[1];

  if (driveId) {
    return {
      type: 'gdrive',
      src: `https://drive.google.com/file/d/${driveId}/preview`,
    };
  }

  return { type: 'video', src: trimmed };
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('bea-theme') || 'dark');
  const [isLoading, setIsLoading] = useState(true);
  const [loadingFade, setLoadingFade] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState('All');
  const [certFilter, setCertFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [videoModalProject, setVideoModalProject] = useState(null);
  const [videoError, setVideoError] = useState('');
  const [selectedCert, setSelectedCert] = useState(null);
  const [accentIndex, setAccentIndex] = useState(0);
  const [accentPaused, setAccentPaused] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState('');
  const [roleDeleting, setRoleDeleting] = useState(false);
  const [rolePaused, setRolePaused] = useState(false);
  const [portraitModalOpen, setPortraitModalOpen] = useState(false);
  const [activeHighlight, setActiveHighlight] = useState(
    PROFILE.portraitHighlights[0]
  );

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  // Cursor-following blur spotlight ref
  const spotlightRef = useRef(null);

  // Sync theme to <html data-theme="..."> and localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bea-theme', theme);
  }, [theme]);

  // Real-time Hero accent word cycler
  useEffect(() => {
    if (accentPaused) return undefined;
    const timer = setInterval(() => {
      setAccentIndex((prev) => (prev + 1) % HERO_ACCENT_WORDS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [accentPaused]);

  const handleCycleAccentWord = () => {
    setAccentIndex((prev) => (prev + 1) % HERO_ACCENT_WORDS.length);
  };

  // Slow, deliberate real-time typing animation for .hero-role
  useEffect(() => {
    if (rolePaused) return undefined;
    const currentPhrase = HERO_ROLE_PHRASES[roleIndex];

    if (!roleDeleting && roleText === currentPhrase) {
      const pauseTimer = setTimeout(() => setRoleDeleting(true), 2000);
      return () => clearTimeout(pauseTimer);
    }

    if (roleDeleting && roleText === '') {
      setRoleDeleting(false);
      setRoleIndex((prev) => (prev + 1) % HERO_ROLE_PHRASES.length);
      return undefined;
    }

    const speed = roleDeleting ? 75 : 130;
    const timer = setTimeout(() => {
      setRoleText((prev) =>
        roleDeleting
          ? currentPhrase.slice(0, prev.length - 1)
          : currentPhrase.slice(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [roleText, roleDeleting, roleIndex, rolePaused]);

  const handleNextRolePhrase = () => {
    const nextIndex = (roleIndex + 1) % HERO_ROLE_PHRASES.length;
    setRoleDeleting(false);
    setRoleText(HERO_ROLE_PHRASES[nextIndex]);
    setRoleIndex(nextIndex);
  };

  // Game-vibe landscape preloader (0% -> 100%)
  useEffect(() => {
    if (!isLoading) return undefined;
    const duration = 1800;
    const startTime = performance.now();
    let rafId;
    let fadeTimer;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(100, Math.round((elapsed / duration) * 100));
      setLoadingProgress(progress);
      if (progress < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setLoadingFade(true);
        fadeTimer = setTimeout(() => {
          setIsLoading(false);
        }, 380);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (fadeTimer) clearTimeout(fadeTimer);
    };
  }, [isLoading]);

  const handleSkipPreloader = () => {
    setLoadingProgress(100);
    setLoadingFade(true);
    setTimeout(() => setIsLoading(false), 200);
  };

  // Smooth lag-eased cursor spotlight with requestAnimationFrame
  useEffect(() => {
    let targetX = window.innerWidth * 0.65;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId;

    const handlePointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${currentX - 230}px, ${currentY - 230}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const featuredProject = PROJECTS.find((p) => p.featured);
  const filteredProjects = PROJECTS.filter((p) =>
    projectFilter === 'All' ? !p.featured : p.category === projectFilter && !p.featured
  );

  const filteredCerts = CERTIFICATES.filter((c) =>
    certFilter === 'All' ? true : c.category === certFilter
  );

  async function handleContactSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setFormStatus({ type: '', text: '' });

    try {
      const res = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const rawText = await res.text();
      let data = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        data = {};
      }

      if (!res.ok || data.ok === false) {
        setFormStatus({
          type: 'error',
          text:
            data.error ||
            `Unable to send message (HTTP ${res.status}). Please check your inputs or try again.`,
        });
      } else {
        setFormStatus({
          type: 'success',
          text: data.message || 'Message sent! Thank you for reaching out.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch {
      setFormStatus({
        type: 'error',
        text: `Could not reach the contact server. Please email beasoleta048@gmail.com directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div id="top">
      {/* GAME-VIBE LANDSCAPE PRELOADER (0% -> 100%) */}
      {isLoading && (
        <div
          className={`hud-preloader ${loadingFade ? 'hud-preloader--fade' : ''}`}
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <div className="hud-grid" aria-hidden="true" />
          <div className="hud-scanline" aria-hidden="true" />
          <div className="hud-frame">
            <div className="hud-top-row">
              <span className="hud-sys-tag">SYS // BS-PORTFOLIO-2026</span>
              <button
                type="button"
                className="hud-skip-btn"
                onClick={handleSkipPreloader}
              >
                SKIP &gt;&gt;
              </button>
            </div>
            <div className="hud-status-line">
              <span className="hud-status-text">
                {loadingProgress < 35
                  ? 'INITIALIZING PORTFOLIO SYSTEM...'
                  : loadingProgress < 75
                    ? 'LOADING PROJECTS & INTERFACE...'
                    : loadingProgress < 100
                      ? 'CALIBRATING THEME & SHADERS...'
                      : 'SYSTEM READY.'}
              </span>
              <span className="hud-percent">{loadingProgress}%</span>
            </div>
            <div
              className="hud-bar-track"
              role="progressbar"
              aria-valuenow={loadingProgress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="hud-bar-fill"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
            <div className="hud-bottom-row">
              <span>BEA SOLETA // SOFTWARE DEV</span>
              <span>MARSU • BSIT 4TH YEAR</span>
            </div>
          </div>
        </div>
      )}

      {/* Cursor-following ambient blur spotlight */}
      <div ref={spotlightRef} className="cursor-spotlight" aria-hidden="true" />

      <div className="page-content">
        {/* 1. TOP NAVIGATION BAR */}
        <header className="navbar">
          <div className="container navbar-inner">
            <a href="#top" className="brand">
              <span className="brand-monogram">{PROFILE.monogram}</span>
              <span>{PROFILE.brandMark}</span>
            </a>

            <nav className="nav-links" aria-label="Primary Navigation">
              <a href="#about" className="nav-link">About</a>
              <a href="#projects" className="nav-link">Projects</a>
              <a href="#tech-stack" className="nav-link">Tech Stack</a>
              <a href="#certificates" className="nav-link">Certificates</a>
              <a href="#contact" className="nav-link">Contact</a>
            </nav>

            <div className="nav-actions">
              <div className="theme-switcher" role="group" aria-label="Theme Switcher">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`theme-btn ${theme === t.id ? 'active' : ''}`}
                    onClick={() => setTheme(t.id)}
                    aria-label={`Switch to ${t.label} mode`}
                    aria-pressed={theme === t.id}
                    title={`${t.label} Mode`}
                  >
                    <span aria-hidden="true">{t.icon}</span>
                  </button>
                ))}
              </div>

              <a href="#contact" className="btn btn-primary nav-cta">
                Hire / Contact Me
              </a>

              <button
                type="button"
                className="mobile-menu-btn"
                aria-label="Toggle Menu"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
              >
                {mobileMenuOpen ? '✕' : '☰'}
              </button>
            </div>
          </div>

          <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a>
            <a href="#tech-stack" onClick={() => setMobileMenuOpen(false)}>Tech Stack</a>
            <a href="#certificates" onClick={() => setMobileMenuOpen(false)}>Certificates</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </div>
        </header>

        {/* 2. HERO & RIGHT-SIDE INTERACTIVE PROFILE SHOWCASE */}
        <section className="hero">
          <div className="container">
            <div className="status-pill">
              <span className="status-dot" />
              <span>{PROFILE.availability}</span>
            </div>

            <div className="hero-grid">
              <div>
                <h1 className="hero-title">
                  BUILDING{' '}
                  <span
                    className="accent accent-cycler"
                    role="button"
                    tabIndex={0}
                    title="Click to cycle word"
                    aria-label={`Current word: ${HERO_ACCENT_WORDS[accentIndex]}. Click to cycle word`}
                    onClick={handleCycleAccentWord}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleCycleAccentWord();
                      }
                    }}
                    onMouseEnter={() => setAccentPaused(true)}
                    onMouseLeave={() => setAccentPaused(false)}
                    onFocus={() => setAccentPaused(true)}
                    onBlur={() => setAccentPaused(false)}
                  >
                    <span key={HERO_ACCENT_WORDS[accentIndex]} className="accent-word">
                      {HERO_ACCENT_WORDS[accentIndex]}
                    </span>
                  </span>{' '}
                  SOFTWARE &amp; THOUGHTFUL UI.
                </h1>
                <span
                  className="hero-role"
                  role="button"
                  tabIndex={0}
                  title="Click to skip to the next role • Hover to pause"
                  aria-label={`${roleText || 'Bea Soleta'}; click to skip to the next role, hover to pause`}
                  onClick={handleNextRolePhrase}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleNextRolePhrase();
                    }
                  }}
                  onMouseEnter={() => setRolePaused(true)}
                  onMouseLeave={() => setRolePaused(false)}
                  onFocus={() => setRolePaused(true)}
                  onBlur={() => setRolePaused(false)}
                >
                  {roleText}
                </span>
                <div className="hero-actions">
                  <a href="#projects" className="btn btn-primary">
                    View Projects →
                  </a>
                  <a href="#certificates" className="btn btn-outline">
                    Certificates &amp; Achievements
                  </a>
                </div>
              </div>

              {/* Large Right-Side Profile Picture with Interactive Role & Highlight Switcher */}
              <div className="portrait-showcase">
                <div
                  className="hero-visual-card"
                  role="button"
                  tabIndex={0}
                  aria-label="Inspect Bea Soleta profile"
                  onClick={() => setPortraitModalOpen(true)}
                  onKeyDown={(e) => e.key === 'Enter' && setPortraitModalOpen(true)}
                >
                  {/* Hero Portrait Slot: replace frontend/public/assets/images/hero-portrait.svg */}
                  <img src={PROFILE.heroImage} alt={PROFILE.heroImageAlt} />
                </div>

                <div className="portrait-mode-pills" role="tablist" aria-label="Profile Highlights">
                  {PROFILE.portraitHighlights.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`mode-pill ${activeHighlight.id === item.id ? 'active' : ''}`}
                      onClick={() => setActiveHighlight(item)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HERO MARQUEE */}
        <div className="marquee-band" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE_HERO, ...MARQUEE_HERO].map((item, idx) => (
              <span className="marquee-item" key={idx}>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* 3. ABOUT ME ("WHO AM I") */}
        <section id="about" className="section">
          <div className="container">
            <span className="section-label">01 // Who Am I</span>
            <h2 className="section-title">Driven by code, curiosity &amp; clean design.</h2>

            <div className="about-grid">
              <p className="about-bio">{PROFILE.bio}</p>

              <div className="about-facts">
                <div className="fact-card glass-card">
                  <div className="fact-label">Institution</div>
                  <div className="fact-value">{PROFILE.institution}</div>
                </div>
                <div className="fact-card glass-card">
                  <div className="fact-label">Program &amp; Year</div>
                  <div className="fact-value">
                    BSIT — Major in Software Development (4th Year)
                  </div>
                </div>
                <div className="fact-card glass-card">
                  <div className="fact-label">Location</div>
                  <div className="fact-value">{PROFILE.location}</div>
                </div>
                <div className="fact-card glass-card">
                  <div className="fact-label">Primary Role</div>
                  <div className="fact-value">Team Programmer &amp; Lead Capstone Programmer</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PROJECTS SHOWCASE ("WHAT I HAVE WORKED ON") */}
        <section id="projects" className="section">
          <div className="container">
            <span className="section-label">02 // What I Have Worked On</span>
            <h2 className="section-title">Selected Projects &amp; Capstone</h2>
            <p className="section-subtitle">
              Academic, full-stack, and UI/UX projects built with modern web and software
              development tools.
            </p>

            {/* Featured Capstone Project */}
            {featuredProject && (
              <article className="featured-project glass-card" style={{ marginTop: '32px' }}>
                <div className="project-image-wrap">
                  <img src={featuredProject.image} alt={featuredProject.title} />
                </div>
                <div>
                  <span className="project-badge">{featuredProject.badge}</span>
                  <h3 className="project-title">{featuredProject.title}</h3>
                  <div className="project-meta">
                    {featuredProject.role} • {featuredProject.year}
                  </div>
                  <p className="project-desc">{featuredProject.problem}</p>
                  <p className="project-desc">{featuredProject.summary}</p>
                  <div className="tag-list">
                    {featuredProject.stack.map((tech) => (
                      <span className="tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '18px' }}>
                    {featuredProject.liveUrl && featuredProject.liveUrl !== '#' && (
                      <a
                        href={featuredProject.liveUrl}
                        className="btn btn-primary"
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Live Website →
                      </a>
                    )}
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setSelectedProject(featuredProject)}
                    >
                      Inspect Project Details →
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Filter Tabs */}
            <div className="filter-row" role="tablist" aria-label="Project Categories">
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn ${projectFilter === cat ? 'active' : ''}`}
                  onClick={() => setProjectFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Project Cards */}
            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article className="project-card glass-card" key={project.id}>
                  <div className="project-image-wrap">
                    <img src={project.image} alt={project.title} />
                  </div>
                  <span className="project-badge">{project.badge}</span>
                  <h3 className="project-title" style={{ fontSize: '1.22rem' }}>
                    {project.title}
                  </h3>
                  <div className="project-meta">
                    {project.role} • {project.year}
                  </div>
                  <p className="project-desc">{project.summary}</p>
                  <div className="tag-list">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span className="tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-card-footer">
                    {project.liveUrl && project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        className="text-link"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live Website →
                      </a>
                    )}
                    {(project.isMobileApp || project.videoUrl) && (
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => setVideoModalProject(project)}
                      >
                        View Video ▶
                      </button>
                    )}
                    {(project.isMobileApp || project.apkUrl) && (
                      project.apkUrl ? (
                        <a
                          href={project.apkUrl}
                          className="text-link"
                          download
                          target="_blank"
                          rel="noreferrer"
                        >
                          Download APK ↓
                        </a>
                      ) : (
                        <span
                          className="text-link text-link--muted"
                          title="Add your APK link in portfolioData.js (apkUrl)"
                        >
                          Download APK (Slot Ready)
                        </span>
                      )
                    )}
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => setSelectedProject(project)}
                    >
                      View Details →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TECH STACK MARQUEE */}
        <div className="marquee-band" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => (
              <span className="marquee-item" key={idx}>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* 5. TECH STACK & TOOLS */}
        <section id="tech-stack" className="section">
          <div className="container">
            <span className="section-label">03 // Tech Stack &amp; Tools</span>
            <h2 className="section-title">Languages, Frameworks &amp; Design</h2>
            <p className="section-subtitle">
              Organized across frontend interfaces, backend/database systems, and UI/UX
              collaboration tools.
            </p>

            <div className="stack-grid">
              {TECH_STACK.map((group) => (
                <div className="stack-card glass-card" key={group.category}>
                  <h3>{group.category}</h3>
                  <p className="stack-subtitle">{group.subtitle}</p>
                  <div className="stack-items">
                    {group.items.map((item) => (
                      <div className="stack-pill" key={item.name}>
                        <strong>{item.name}</strong>
                        <span>{item.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CERTIFICATES & ACHIEVEMENTS */}
        <section id="certificates" className="section">
          <div className="container">
            <span className="section-label">04 // Recognition &amp; Credentials</span>
            <h2 className="section-title">Certificates &amp; Achievements</h2>
            <p className="section-subtitle">
              Academic honors, seminars/workshops, and capstone/team milestones. Click any
              certificate thumbnail to preview.
            </p>

            <div className="filter-row" role="tablist" aria-label="Certificate Categories">
              {CERTIFICATE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn ${certFilter === cat ? 'active' : ''}`}
                  onClick={() => setCertFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="cert-list">
              {filteredCerts.map((cert) => (
                <div className="cert-row glass-card" key={cert.id}>
                  <div className="cert-num">{cert.number}</div>
                  <div>
                    <h3 className="cert-title">{cert.title}</h3>
                    <div className="cert-issuer">
                      {cert.issuer} • {cert.year}
                    </div>
                  </div>
                  <div
                    className="cert-thumb"
                    role="button"
                    tabIndex={0}
                    aria-label={`Preview ${cert.title}`}
                    onClick={() => setSelectedCert(cert)}
                    onKeyDown={(e) => e.key === 'Enter' && setSelectedCert(cert)}
                  >
                    <img src={cert.image} alt={cert.title} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. TESTIMONIALS */}
        <section className="section">
          <div className="container">
            <span className="section-label">05 // Team &amp; Mentor Feedback</span>
            <h2 className="section-title">Collaboration Notes</h2>

            <div className="testimonials-grid">
              {TESTIMONIALS.map((item) => (
                <blockquote className="testimonial-card glass-card" key={item.id}>
                  <p className="testimonial-quote">“{item.quote}”</p>
                  <footer className="testimonial-author">
                    <div>
                      <strong>{item.author}</strong>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {item.role}
                      </div>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CONTACT ("GET IN TOUCH") */}
        <section id="contact" className="section">
          <div className="container">
            <span className="section-label">06 // Get In Touch</span>
            <h2 className="section-title">Let’s build something meaningful.</h2>

            <div className="contact-grid">
              <div>
                <p className="section-subtitle" style={{ marginBottom: '24px' }}>
                  Open to internship opportunities, junior developer roles, and software
                  development collaborations.
                </p>
                <div className="about-facts">
                  <div className="fact-card glass-card">
                    <div className="fact-label">Location</div>
                    <div className="fact-value">{PROFILE.location}</div>
                  </div>
                  <div className="fact-card glass-card">
                    <div className="fact-label">University</div>
                    <div className="fact-value">{PROFILE.institution}</div>
                  </div>
                  <div className="fact-card glass-card">
                    <div className="fact-label">Direct Email</div>
                    <div className="fact-value">{PROFILE.email}</div>
                  </div>
                </div>

                {/* Responsive Direct Contact & Social Media Links */}
                <div className="social-links-section">
                  <div className="fact-label" style={{ marginBottom: '12px' }}>
                    Direct Contact &amp; Social Media
                  </div>
                  <div className="social-links-grid">
                    {CONTACT_LINKS.map((item) => (
                      <a
                        key={item.id}
                        href={item.href}
                        target={item.isExternal ? '_blank' : undefined}
                        rel={item.isExternal ? 'noopener noreferrer' : undefined}
                        className="social-link-btn glass-card"
                        aria-label={`${item.label} (${item.handle})`}
                      >
                        <span className="social-icon" aria-hidden="true">
                          {item.icon}
                        </span>
                        <span className="social-link-text">
                          <strong>{item.label}</strong>
                          <span>{item.handle}</span>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <form className="contact-form glass-card glass grid" onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Juan Dela Cruz"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="juan@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="Internship / Project Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    placeholder="Tell me about your project or opportunity..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                {formStatus.text && (
                  <div className={`form-status ${formStatus.type}`}>{formStatus.text}</div>
                )}

                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="container footer-inner">
            <span>
              © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
            </span>
            <div style={{ display: 'flex', gap: '20px' }}>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="#top">Back to Top ↑</a>
            </div>
          </div>
        </footer>
      </div>

      {/* PORTRAIT / BIO INSPECT MODAL */}
      {portraitModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setPortraitModalOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setPortraitModalOpen(false)}
            >
              ✕
            </button>
            <span className="project-badge">{PROFILE.institution}</span>
            <h3 className="project-title">{PROFILE.name}</h3>
            <div className="project-meta">{PROFILE.role}</div>
            <p className="project-desc">{PROFILE.bio}</p>
            <a
              href="#contact"
              className="btn btn-primary"
              onClick={() => setPortraitModalOpen(false)}
            >
              Get In Touch →
            </a>
          </div>
        </div>
      )}

      {/* PROJECT DETAIL MODAL */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setSelectedProject(null)}
            >
              ✕
            </button>
            <span className="project-badge">{selectedProject.badge}</span>
            <h3 className="project-title">{selectedProject.title}</h3>
            <div className="project-meta">
              {selectedProject.role} • {selectedProject.year}
            </div>
            <div className="project-image-wrap" style={{ marginBottom: '18px' }}>
              <img src={selectedProject.image} alt={selectedProject.title} />
            </div>
            <p className="project-desc">
              <strong>Problem:</strong> {selectedProject.problem}
            </p>
            <p className="project-desc">
              <strong>Solution:</strong> {selectedProject.summary}
            </p>
            <div className="tag-list">
              {selectedProject.stack.map((tech) => (
                <span className="tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
            <div className="project-actions-row">
              {selectedProject.liveUrl && selectedProject.liveUrl !== '#' && (
                <a
                  href={selectedProject.liveUrl}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Live Website →
                </a>
              )}
              {(selectedProject.isMobileApp || selectedProject.videoUrl) && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setVideoModalProject(selectedProject)}
                >
                  View Video ▶
                </button>
              )}
              {(selectedProject.isMobileApp || selectedProject.apkUrl) && (
                selectedProject.apkUrl ? (
                  <a
                    href={selectedProject.apkUrl}
                    className="btn btn-primary"
                    download
                    target="_blank"
                    rel="noreferrer"
                  >
                    Download APK ↓
                  </a>
                ) : (
                  <span className="btn btn-secondary btn-disabled" title="Add your APK link in portfolioData.js (apkUrl)">
                    Download APK (Link Not Set)
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* VIDEO PREVIEW MODAL */}
      {videoModalProject && (() => {
        const videoSource = normalizeVideoSource(videoModalProject.videoUrl);
        const closeVideoModal = () => {
          setVideoModalProject(null);
          setVideoError('');
        };

        return (
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            onClick={closeVideoModal}
          >
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={closeVideoModal}
              >
                ✕
              </button>
              <span className="project-badge">Demo Video</span>
              <h3 className="project-title">{videoModalProject.title}</h3>

              {videoSource.type === 'gdrive' && (
                <>
                  <div className="video-preview-wrap">
                    <iframe
                      src={videoSource.src}
                      title={`${videoModalProject.title} Demo Video`}
                      className="video-preview-iframe"
                      allow="autoplay; fullscreen; encrypted-media"
                      allowFullScreen
                    />
                  </div>
                  <p className="video-gdrive-note">
                    If the video asks for permission or fails to load, make sure the Google Drive file is shared as{' '}
                    <strong>&ldquo;Anyone with the link&rdquo; (Viewer)</strong>.
                  </p>
                </>
              )}

              {videoSource.type === 'video' && (
                <>
                  <div className="video-preview-wrap">
                    <video
                      key={videoSource.src}
                      src={videoSource.src}
                      controls
                      playsInline
                      preload="metadata"
                      className="video-preview-player"
                      onError={(e) => {
                        const code = e.currentTarget.error?.code;
                        const reasonMap = {
                          1: 'Playback aborted (MediaError code 1).',
                          2: 'Network error while loading video (MediaError code 2).',
                          3: 'Video decoding failed or corrupted file (MediaError code 3).',
                          4: 'Video file not found (404) or unsupported format/codec (MediaError code 4).',
                        };
                        const msg =
                          reasonMap[code] ||
                          'Unable to load video file. Check the path and file format.';
                        console.error('Video playback error:', {
                          code,
                          src: videoSource.src,
                        });
                        setVideoError(`${msg} Failing URL: ${videoSource.src}`);
                      }}
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                  {videoError && (
                    <div className="video-error-box" role="alert">
                      {videoError}
                    </div>
                  )}
                </>
              )}

              {videoSource.type === 'empty' && (
                <div className="video-empty-state">
                  <p className="project-desc">
                    No demo video link has been added yet for this project.
                  </p>
                  <p className="project-meta">
                    To add one, set <code>videoUrl</code> in{' '}
                    <code>frontend/src/data/portfolioData.js</code> (e.g.{' '}
                    <code>/assets/videos/demo.mp4</code> or a Google Drive share link).
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* CERTIFICATE PREVIEW MODAL */}
      {selectedCert && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedCert(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setSelectedCert(null)}
            >
              ✕
            </button>
            <span className="project-badge">{selectedCert.category}</span>
            <h3 className="project-title">{selectedCert.title}</h3>
            <div className="project-meta">
              {selectedCert.issuer} • {selectedCert.year}
            </div>
            <div className="project-image-wrap" style={{ marginBottom: '16px' }}>
              <img src={selectedCert.image} alt={selectedCert.title} />
            </div>
            <p className="project-desc">{selectedCert.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
