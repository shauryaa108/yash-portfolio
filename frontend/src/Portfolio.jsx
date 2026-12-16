import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const RESUME_URL =
  'https://drive.google.com/file/d/1EWEr6xnqG6w-hdCTbxHqC9s9XE5COp6y/view?usp=drive_link';

const projects = [
  {
    number: '01',
    category: 'SYSTEMS / C++',
    title: 'Tern',
    description:
      'A lightweight HTTP server built from scratch in C++ on raw TCP sockets, with a custom request parser, router, safe static file serving, and a thread pool.',
    tech: ['C++17', 'TCP Sockets', 'CMake', 'Docker'],
    image: '/projects/tern.svg',
    demo: '/project/tern',
    github: 'https://github.com/shauryaa108/Tern',
  },
  {
    number: '02',
    category: 'AI / WEB',
    title: 'AuthenSight-AI',
    description:
      'An AI-powered system designed to analyze and identify potentially manipulated or suspicious content.',
    tech: ['Node.js', 'Express', 'MongoDB'],
    image: '/projects/authensight.png',
    demo: '/authensight',
    github: 'https://github.com/shauryaa108/AuthenSight-AI',
  },
  {
    number: '03',
    category: 'WEB APP',
    title: 'Socialite',
    description:
      'A social platform built to explore real-time interactions, authentication, media handling, and modern web application architecture.',
    tech: ['React', 'Node.js', 'MongoDB'],
    image: '/projects/socialite.png',
    demo: '/socialite',
    github: 'https://github.com/shauryaa108/Socialite',
  },
  {
    number: '04',
    category: 'BACKEND / GO',
    title: 'Cairn',
    description:
      'A single-node object storage service in Go. Upload, download and inspect objects over HTTP, with checksummed, crash-safe writes and Postgres-backed metadata.',
    tech: ['Go', 'PostgreSQL', 'Docker', 'Prometheus'],
    image: '/projects/cairn.svg',
    demo: '/project/cairn',
    github: null,
  },
];

const stack = [
  'React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'C++', 'Go', 'PostgreSQL', 'Docker',
  'Socket.IO', 'Git', 'GitHub', 'CSS', 'System Design', 'Algorithms',
];

const nowItems = [
  ['Building', 'Cairn, an object storage service in Go'],
  ['Shipped', 'Tern, an HTTP server in C++'],
  ['Learning', 'Distributed systems and database design'],
  ['Practising', 'Algorithms on LeetCode and CodeChef'],
];

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

function InteractiveTerminal({ onNavigate, toggleTheme }) {
  const intro = [
    { t: 'out', v: 'Yash Goyal / Backend Developer' },
    { t: 'out', v: 'B.Tech CSE @ IIIT Una' },
    { t: 'out', v: 'Building. Learning. Iterating.' },
    { t: 'hint', v: "type 'help' to explore" },
  ];
  const [lines, setLines] = useState(intro);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState([]);
  const [hIdx, setHIdx] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [lines]);

  const run = (raw) => {
    const cmd = raw.trim();
    const [name, ...args] = cmd.split(/\s+/);
    const out = [];
    const say = (v) => out.push({ t: 'out', v });

    switch ((name || '').toLowerCase()) {
      case '':
        break;
      case 'help':
        say('whoami     who am I');
        say('projects   list projects');
        say('stack      tools I use');
        say('open <n>   open a project (name)');
        say('resume     open my resume');
        say('contact    get in touch');
        say('theme      toggle light / dark');
        say('clear      clear the screen');
        break;
      case 'whoami':
        say('Backend developer. I like simplifying messy code.');
        break;
      case 'projects':
        projects.forEach((p) => say(`${p.number}  ${p.title}`));
        break;
      case 'stack':
        say(stack.join(' · '));
        break;
      case 'open': {
        const q = args.join(' ').toLowerCase();
        const hit = projects.find(
          (p) => p.title.toLowerCase() === q || p.number === q
        );
        if (hit) {
          say(`opening ${hit.title}...`);
          setTimeout(() => onNavigate(hit.demo), 400);
        } else {
          say(`project not found: ${q || '(none)'}`);
        }
        break;
      }
      case 'resume':
        say('opening resume...');
        window.open(RESUME_URL, '_blank', 'noopener');
        break;
      case 'contact':
        say('yashgoyal.ec@gmail.com');
        break;
      case 'theme':
        toggleTheme();
        say('theme toggled');
        break;
      case 'sudo':
        say('nice try.');
        break;
      case 'clear':
        setLines([]);
        return;
      default:
        say(`command not found: ${name}`);
    }
    setLines((prev) => [...prev, { t: 'cmd', v: cmd }, ...out]);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      if (value.trim()) setHistory((h) => [value, ...h]);
      setHIdx(-1);
      run(value);
      setValue('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const i = Math.min(hIdx + 1, history.length - 1);
      if (history[i] !== undefined) { setHIdx(i); setValue(history[i]); }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const i = hIdx - 1;
      setHIdx(i);
      setValue(i >= 0 ? history[i] : '');
    }
  };

  return (
    <div
      className="terminal"
      aria-label="Interactive developer terminal"
      onClick={() => inputRef.current && inputRef.current.focus()}
    >
      <div className="terminal-head"><i /><i /><i /><span className="terminal-title">yash@portfolio ~ </span></div>
      <div className="terminal-body terminal-scroll" ref={bodyRef}>
        {lines.map((l, i) =>
          l.t === 'cmd' ? (
            <p key={i}><b>$</b> {l.v}</p>
          ) : (
            <p key={i} className={l.t === 'hint' ? 'terminal-hint' : 'terminal-value'}>{l.v}</p>
          )
        )}
        <p className="terminal-input-row">
          <b>$</b>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal input"
          />
        </p>
      </div>
    </div>
  );
}

function CommandPalette({ open, setOpen, items }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);

  const filtered = useMemo(
    () => items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase())),
    [items, q]
  );

  useEffect(() => {
    if (open) {
      setQ('');
      setSel(0);
      setTimeout(() => inputRef.current && inputRef.current.focus(), 0);
    }
  }, [open]);

  if (!open) return null;

  const choose = (item) => {
    setOpen(false);
    item.action();
  };

  return (
    <div className="palette-backdrop" onClick={() => setOpen(false)}>
      <div className="palette" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Command palette">
        <input
          ref={inputRef}
          value={q}
          placeholder="Jump to..."
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, filtered.length - 1)); }
            if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
            if (e.key === 'Enter' && filtered[sel]) choose(filtered[sel]);
            if (e.key === 'Escape') setOpen(false);
          }}
        />
        <ul>
          {filtered.map((item, i) => (
            <li
              key={item.label}
              className={i === sel ? 'sel' : ''}
              onMouseEnter={() => setSel(i)}
              onClick={() => choose(item)}
            >
              <span>{item.label}</span>
              <em>{item.hint}</em>
            </li>
          ))}
          {filtered.length === 0 && <li className="empty">No matches</li>}
        </ul>
      </div>
    </div>
  );
}

function Portfolio() {
   const navigate = useNavigate();
   const [active, setActive] = useState('Profile');
   const [paletteOpen, setPaletteOpen] = useState(false);
   const [progress, setProgress] = useState(0);
   const [dark, setDark] = useState(() => {
     try { return localStorage.getItem('theme') === 'dark'; } catch { return false; }
   });
   const clock = useClock();

   useEffect(() => {
     document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
     try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* ignore */ }
   }, [dark]);

   useEffect(() => {
     const onScroll = () => {
       const h = document.documentElement.scrollHeight - window.innerHeight;
       setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
     };
     onScroll();
     window.addEventListener('scroll', onScroll, { passive: true });
     return () => window.removeEventListener('scroll', onScroll);
   }, []);

   useEffect(() => {
     const onKey = (e) => {
       if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
         e.preventDefault();
         setPaletteOpen((o) => !o);
       }
     };
     window.addEventListener('keydown', onKey);
     return () => window.removeEventListener('keydown', onKey);
   }, []);

   useEffect(() => {
     const map = { profile: 'Profile', projects: 'My Projects', contact: 'Contact me' };
     const obs = new IntersectionObserver(
       (entries) => entries.forEach((en) => {
         if (en.isIntersecting && map[en.target.id]) setActive(map[en.target.id]);
       }),
       { rootMargin: '-40% 0px -50% 0px' }
     );
     Object.keys(map).forEach((id) => {
       const el = document.getElementById(id);
       if (el) obs.observe(el);
     });
     return () => obs.disconnect();
   }, []);

    const scrollTo = (id, name) => {
      const section = document.getElementById(id);

      if (section) {
        section.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });

        setActive(name);
      }
    };
    const paletteItems = [
      { label: 'Profile', hint: 'section', action: () => scrollTo('profile', 'Profile') },
      { label: 'Projects', hint: 'section', action: () => scrollTo('projects', 'My Projects') },
      { label: 'Contact', hint: 'section', action: () => scrollTo('contact', 'Contact me') },
      ...projects.map((p) => ({ label: p.title, hint: `project ${p.number}`, action: () => navigate(p.demo) })),
      { label: 'Coding profiles', hint: 'page', action: () => navigate('/coding-profiles') },
      { label: 'dev.yash.json', hint: 'file', action: () => navigate('/dev.yash.json') },
      { label: 'Open resume', hint: 'external', action: () => window.open(RESUME_URL, '_blank', 'noopener') },
      { label: dark ? 'Switch to light theme' : 'Switch to dark theme', hint: 'theme', action: () => setDark((d) => !d) },
    ];

    return (
        <div className="site-shell">
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} items={paletteItems} />
      <aside className="sidebar">
        <div className="avatar-wrap">
            <img
            src="/profile_1.jpg"
            alt="Yash Goyal"
            className="avatar"
          />
          <span className="status-dot" />
        </div>

        <nav className="side-nav" aria-label="Main navigation">
            <button
                className={active === 'Profile' ? 'active' : ''}
                onClick={() => scrollTo('profile', 'Profile')}
            >
                Profile
            </button>

            <button
                className={active === 'My Projects' ? 'active' : ''}
                onClick={() => scrollTo('projects', 'My Projects')}
            >
                My Projects
            </button>

            <button
                className={active === 'Coding' ? 'active' : ''}
                onClick={() => {
                setActive('Coding');
                navigate('/coding-profiles');
                }}
            >
                Coding
            </button>

            {/* <button
                className={active === 'Blogs' ? 'active' : ''}
                onClick={() => scrollTo('blogs', 'Blogs')}
            >
                Blogs
            </button> */}

            <button
                className={active === 'Contact me' ? 'active' : ''}
                onClick={() => scrollTo('contact', 'Contact me')}
            >
                Contact me
            </button>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="side-nav-resume"
            >
              Resume ↗
            </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="social-row">
            <a href="https://github.com/shauryaa108" target="_blank" rel="noreferrer">GH</a>
            <a href="https://www.linkedin.com/in/yash-goyal108/" target="_blank" rel="noreferrer">in</a>
            <a href="https://leetcode.com/u/shauryaaaa108/" target="_blank" rel="noreferrer">LC</a>
          </div>
          <p>© 2026 Yash Goyal</p>
          <p>Built with <span aria-label="love">caffeine at 3AM</span></p>
        </div>
      </aside>

      <main className="content">
        <header className="topbar">
          <span className="clock" title="Local time in India">
            <i /> IST {clock}
          </span>
          <button className="pill pill-light pill-btn" onClick={() => setPaletteOpen(true)}>
            Search <kbd>Ctrl K</kbd>
          </button>
          <button
            className="pill pill-light pill-btn"
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle theme"
          >
            {dark ? 'Light' : 'Dark'}
          </button>
          <Link
            className="pill pill-light"
            to="/dev.yash.json"
          >
            dev.yash.json
          </Link>
          <a  className="pill pill-dark" 
              href="https://mail.google.com/mail/?view=cm&fs=1&to=yashgoyal.ec@gmail.com" 
              target="_blank" 
              rel="noopener noreferrer">Get in touch <span>↗</span></a>
        </header>

        <section id="profile" className="hero section">
          <div className="hero-copy">
            <p className="eyebrow">PROFILE / 01</p>
            <h1>Hi, I’m <span>Yash Goyal</span>.</h1>
            <p className="hero-lede">
              I build things for the web, explore systems, and enjoy simplifying messy code.
            </p>
            <div className="tags">
              <span>Backend</span>
              <span>Algorithms</span>
              <span>System Design</span>
              <span>Art and poetry</span>
            </div>
          </div>

          <InteractiveTerminal onNavigate={navigate} toggleTheme={() => setDark((d) => !d)} />
        </section>

        <section className="intro section">
          <p>
            I am interested in core backend fundamentals and work on distributed architecture, AI-powered applications,
            and exlpore the engineering behind products that people use.

          </p>
        </section>

        <section className="now section">
          <div className="now-status">
            <span className="live-dot" /> Available for opportunities
          </div>
          <div className="now-grid">
            {nowItems.map(([k, v]) => (
              <div key={k}>
                <span>{k.toUpperCase()}</span>
                <p>{v}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="marquee section" aria-label="Tech stack">
          <div className="marquee-track">
            {[...stack, ...stack].map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </div>
        </section>

        {/* <section className="featured section">
          <div className="section-heading">
            <p className="eyebrow">FEATURED / 02</p>
            <h2>A problem I encountered — and how I solved it.</h2>
            <p>One problem. Many learnings. Here’s the approach, the trade-offs, and what I built.</p>
            <div className="actions">
              <a className="pill pill-dark" href="#projects">Read the case study <span>↗</span></a>
              <a className="pill pill-light" href="https://github.com/groxyash" target="_blank" rel="noreferrer">View on GitHub</a>
            </div>
          </div>
          <div className="case-visual">
            <div className="case-label problem">Problem</div>
            <div className="mess">?</div>
            <div className="approach">analyse → design → build → iterate</div>
            <div className="case-label solution">Solution</div>
            <div className="cube">□</div>
          </div>
        </section> */}

        <section id="projects" className="projects-section section">
          <div className="projects-heading">
            <p className="eyebrow">PROJECTS / 02</p>

            <div className="projects-intro">
              <h2>Things I’ve built.</h2>
              <p>
                A selection of things I’ve designed, developed, broken,
                rebuilt, and shipped.
              </p>
            </div>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                
                <div className="project-preview">
                  <img src={project.image} alt={`${project.title} preview`} />

                  <span className="project-number">
                    {project.number}
                  </span>

                  <span className="project-category">
                    {project.category}
                  </span>
                </div>

                <div className="project-content">
                  <h3>{project.title}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-tech">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <Link to={project.demo} className="project-explore">
                      Explore <span>↗</span>
                    </Link>

                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-github"
                      >
                        GitHub <span>↗</span>
                      </a>
                    ) : (
                      <span className="project-github project-soon">Coming soon</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* <section id="blogs" className="placeholder section">
          <p className="eyebrow">BLOGS / 03</p>
          <h2>Things I’ve learned.</h2>
          <p>We’ll connect this to Markdown/MDX posts after the main visual system is locked.</p>
        </section> */}

        <section id="contact" className="placeholder section contact-section">
          <p className="eyebrow">CONTACT / 03</p>
          <h2>Let’s build something.</h2>
          <a
            className="pill pill-dark"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=yashgoyal.ec@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Send me an email <span>↗</span>
          </a>
        </section>
      </main>
    </div>
    );
}


export default Portfolio