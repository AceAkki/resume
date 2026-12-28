import { useEffect, useMemo, useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";
import "./App.css";
import {
  MOTION_PRESETS,
  useTsTween,
  type MotionVariant,
} from "./components/tsAnimator";
import { CipherTxt } from "./components/CipherTxt";
import CtosText from "./components/CtosText";

type ProjectCategory = "React" | "Mobile" | "Web";
type ThemeMode = "dark" | "light";
type CliTone = "info" | "success" | "error";

type Project = {
  name: string;
  description: string;
  stack: string[];
  category: ProjectCategory;
  link: string;
  number: string;
  pid: string;
};

type AnimatedSectionProps = {
  id?: string;
  className: string;
  variant: MotionVariant;
  children: ReactNode;
};

type StaggeredCardProps = {
  project: Project;
  index: number;
  filterKey: string;
};

const projects: Project[] = [
  {
    name: "Personal Dashboard",
    description:
      "A personal workspace bringing tasks, weather, news, and a Pomodoro timer together.",
    stack: ["React", "TypeScript", "Zustand", "React Router"],
    category: "React",
    link: "https://github.com/AceAkki/personalDashboard",
    number: "01",
    pid: "1042",
  },
  {
    name: "Trivia Application",
    description:
      "A category-based quiz app that fetches questions and keeps score as you play.",
    stack: ["React", "JavaScript", "Open Trivia DB"],
    category: "React",
    link: "https://github.com/AceAkki/letsPlayTrivia",
    number: "02",
    pid: "1108",
  },
  {
    name: "Pokédex Mobile App",
    description: "An Android app for exploring Pokémon data from the PokéAPI.",
    stack: ["React Native", "TypeScript", "PokéAPI"],
    category: "Mobile",
    link: "https://github.com/AceAkki/Pokedex",
    number: "03",
    pid: "1219",
  },
  {
    name: "ShopNova E-commerce",
    description:
      "A frontend shopping experience that dynamically loads products from an API.",
    stack: ["HTML", "CSS", "JavaScript", "DummyJSON API"],
    category: "Web",
    link: "https://github.com/AceAkki/ShopNova-Ecommerce",
    number: "04",
    pid: "1304",
  },
  {
    name: "VirtConf Registration",
    description:
      "A responsive event landing page with event information and a registration form.",
    stack: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    link: "https://github.com/AceAkki/Event-Register",
    number: "05",
    pid: "1455",
  },
  {
    name: "Marvel Word Game",
    description:
      "A character-themed word guessing game with interactive feedback.",
    stack: ["React", "JavaScript"],
    category: "React",
    link: "https://github.com/AceAkki/letsPlayDoomsDay",
    number: "06",
    pid: "1580",
  },
  {
    name: "Bulk Email Generator",
    description:
      "A JavaScript tool that turns event data into personalized marketing content.",
    stack: ["JavaScript"],
    category: "Web",
    link: "https://github.com/AceAkki/bulk-email-gen-Alpha",
    number: "07",
    pid: "1692",
  },
  {
    name: "Dashboard App",
    description:
      "An in-progress Android app migrating dashboard features from the web app.",
    stack: ["React Native", "TypeScript", "Android"],
    category: "Mobile",
    link: "https://github.com/AceAkki/dashboardApp",
    number: "08",
    pid: "1777",
  },
];

const skills = [
  "React",
  "TypeScript",
  "JavaScript",
  "HTML & CSS",
  "React Router",
  "Zustand",
  "Context API",
  "REST APIs",
  "Tailwind CSS",
  "Sass",
  "Node.js",
  "Firebase",
  "Git & GitHub",
  "Vite",
  "Postman",
  "Figma",
];

const filters = ["All", "React", "Mobile", "Web"] as const;
type Filter = (typeof filters)[number];

const CLI_TONE_STYLES: Record<CliTone, CSSProperties> = {
  info: { opacity: 1 },
  success: { opacity: 1, color: "#4ade80" },
  error: { opacity: 1, color: "#f87171" },
};

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  const saved = window.localStorage.getItem("theme");
  return saved === "light" || saved === "dark" ? saved : "dark";
}

function AnimatedSection({
  id,
  className,
  variant,
  children,
}: AnimatedSectionProps) {
  const { ref, style } = useTsTween<HTMLElement>({
    preset: MOTION_PRESETS[variant],
  });

  return (
    <section ref={ref} id={id} className={className} style={style}>
      {children}
    </section>
  );
}

function StaggeredProjectCard({
  project,
  index,
  filterKey,
}: StaggeredCardProps) {
  const delayMs = Math.min(index * 70, 420);
  const { ref, style } = useTsTween<HTMLElement>({
    preset: MOTION_PRESETS.pop,
    delayMs,
    active: Boolean(filterKey),
    observeIntersection: false,
  });

  return (
    <article ref={ref} className="project-card" style={style}>
      <div className="project-card-top">
        <span className="project-index">
          {project.number} · PID:{project.pid}
        </span>
        <span className="project-category">{project.category}</span>
        <a
          className="project-arrow"
          href={project.link}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.name} on GitHub`}
        >
          ↗
        </a>
      </div>

      <div className="project-art" aria-hidden="true">
        <span className="art-orbit art-orbit-one" />
        <span className="art-orbit art-orbit-two" />
        <span className="art-symbol">
          {project.category === "Mobile"
            ? "◉"
            : project.category === "Web"
              ? "⌘"
              : "✳"}
        </span>
        <span className="art-label">{project.category.toUpperCase()}</span>
      </div>

      <div className="project-card-body">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-stack">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <a
          className="project-link"
          href={project.link}
          target="_blank"
          rel="noreferrer"
        >
          Explore on GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [cliInput, setCliInput] = useState("");
  const [cliTone, setCliTone] = useState<CliTone>("info");
  const [cliOutput, setCliOutput] = useState(
    "Type `help`, `whoami`, `stack`, `projects`, `resume`, `contact`, or `clear`.",
  );
  const [inspectorTab, setInspectorTab] = useState<"REPOS" | "IMPACT">("REPOS");

  const featuredRepos = projects.slice(0, 3);

  const visibleProjects = useMemo(
    () =>
      activeFilter === "All"
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 10;
      document.documentElement.style.setProperty(
        "--header-width",
        scrolled ? "88%" : "100%",
      );
      document.documentElement.style.setProperty(
        "--header-marginTop",
        scrolled ? "0.9rem" : "0",
      );
      document.documentElement.style.setProperty(
        "--header-borderRadius",
        scrolled ? "2px" : "0",
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const handleCommand = (e: FormEvent) => {
    e.preventDefault();
    const cmd = cliInput.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "help") {
      setCliTone("info");
      setCliOutput(
        "Commands: whoami | stack | projects | resume | contact | clear",
      );
    } else if (cmd === "whoami") {
      setCliTone("success");
      setCliOutput(
        "akshay_patil — Frontend Developer @ Mumbai, India [STATUS: OPEN_TO_REACT]",
      );
    } else if (cmd === "stack") {
      setCliTone("info");
      setCliOutput(skills.join(" · "));
    } else if (cmd === "projects") {
      setCliTone("success");
      setCliOutput(
        `Loaded ${projects.length} repositories. Jumping to #projects...`,
      );
      document
        .getElementById("projects")
        ?.scrollIntoView({ behavior: "smooth" });
    } else if (cmd === "contact") {
      setCliTone("success");
      setCliOutput("MAIL: akshaypatil378@yahoo.com | TEL: +91 9969288742");
    } else if (cmd === "resume") {
      setCliTone("success");
      setCliOutput("Downloading Akshay_Patil_Resume.pdf...");
      const link = document.createElement("a");
      link.href = "/Akshay_Patil_Resume.pdf";
      link.download = "Akshay_Patil_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
    } else if (cmd === "clear") {
      setCliTone("info");
      setCliOutput("Terminal buffer cleared.");
    } else {
      setCliTone("error");
      setCliOutput(`bash: ${cmd}: command not found. Try 'help'.`);
    }
    setCliInput("");
  };

  return (
    <div className="mr-robot-shell">
      <div className="scanline-overlay" aria-hidden="true" />
      <div className="crt-vignette" aria-hidden="true" />

      <header className="site-header">
        <div className="header-bar">
          <a
            className="brand"
            href="#home"
            aria-label="Akshay Patil, home"
            onClick={handleNavClick}
          >
            <span className="brand-mark">[AP]</span>
            <span className="brand-name">
              akshay@fsociety<span className="cursor-blink">_</span>
            </span>
          </a>

          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              aria-pressed={theme === "light"}
            >
              {theme === "dark" ? "[LIGHT_MODE]" : "[DARK_MODE]"}
            </button>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="primary-nav"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
            >
              {menuOpen ? "[X]" : "[MENU]"}
            </button>
          </div>
        </div>

        <nav
          id="primary-nav"
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#about" onClick={handleNavClick}>
            ./about
          </a>
          <a href="#experience" onClick={handleNavClick}>
            ./experience
          </a>
          <a href="#projects" onClick={handleNavClick}>
            ./projects
          </a>
          <a className="nav-cta" href="#contact" onClick={handleNavClick}>
            --ping-akshay <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="availability-dot" />
              <CtosText>[DAEMON ACTIVE] Open to React-focused opportunities</CtosText>
            </div>

            <p className="eyebrow">
              <CtosText>
                // NODE: MUMBAI.IN · LATENCY: 0ms
              </CtosText>
            </p>

            <h1>
              <CtosText>
                I make the web
              </CtosText>
              <br />
              <CtosText className="headline-accent">feel effortless.</CtosText>
            </h1>

            <p className="hero-description">
              I’m Akshay—a frontend developer who turns ideas into responsive,
              thoughtful web experiences with React, TypeScript, and JavaScript.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore projects <span aria-hidden="true">↘</span>
              </a>
              <a className="button button-secondary" href="#contact">
                Get in touch
              </a>
              <a
                className="button button-secondary"
                href="/Akshay_Patil_Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View Resume ↗
              </a>
              <a
                className="button button-secondary"
                href="/Akshay_Patil_Resume.pdf"
                download="Akshay_Patil_Resume.pdf"
              >
                Download PDF
              </a>
            </div>

            <form
              className="mini-cli"
              onSubmit={handleCommand}
              aria-label="Interactive terminal"
            >
              <div className="mini-cli-row">
                <label htmlFor="cli-input" className="cli-prompt">
                  root@mumbai:~$
                </label>
                <input
                  id="cli-input"
                  type="text"
                  value={cliInput}
                  onChange={(e) => setCliInput(e.target.value)}
                  placeholder="type 'help'..."
                  autoComplete="off"
                />
              </div>
              <p
                className="cli-output"
                style={CLI_TONE_STYLES[cliTone]}
                role="status"
              >
                {cliOutput}
              </p>
            </form>

            <div className="hero-stats" aria-label="Career highlights">
              <CipherTxt className="stat-box">
                <strong>4+</strong>
                <span>years in web &amp; digital</span>
              </CipherTxt>
              <CipherTxt className="stat-box">
                <strong>2+</strong>
                <span>years hands-on development</span>
              </CipherTxt>
              <CipherTxt className="stat-box">
                <strong>08</strong>
                <span>selected projects</span>
              </CipherTxt>
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Featured repositories and work impact"
          >
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="profile-card">
              <div className="profile-card-top">
                <span className="window-dots" aria-hidden="true">
                  <i className="dot-red" />
                  <i className="dot-amber" />
                  <i className="dot-green" />
                </span>
                <span className="card-caption">
                  {inspectorTab === "REPOS"
                    ? "~/repos/top-3"
                    : "/var/log/impact.log"}
                </span>
              </div>

              <div className="inspector-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={inspectorTab === "REPOS"}
                  className={inspectorTab === "REPOS" ? "is-active" : ""}
                  onClick={() => setInspectorTab("REPOS")}
                >
                  [repos]
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={inspectorTab === "IMPACT"}
                  className={inspectorTab === "IMPACT" ? "is-active" : ""}
                  onClick={() => setInspectorTab("IMPACT")}
                >
                  [impact]
                </button>
              </div>

              {inspectorTab === "REPOS" ? (
                <ul className="inspector-list">
                  {featuredRepos.map((repo) => (
                    <CipherTxt>
                      <li key={repo.number}>
                        <span className="inspector-row-top">
                          <strong>{repo.name}</strong>
                          <a href={repo.link} target="_blank" rel="noreferrer">
                            git ↗
                          </a>
                        </span>
                        <span>{repo.stack.join(" · ")}</span>
                      </li>

                    </CipherTxt>
                  ))}
                </ul>
              ) : (
                <ul className="inspector-list">
                  <CipherTxt>

                  <li>
                    <span className="inspector-row-top">
                      <strong>Spam &amp; Fraud</strong>
                      <span>-20% to -30%</span>
                    </span>
                    <span>Reusable CAPTCHA on event registration pages</span>
                  </li>
                  </CipherTxt>
                  <CipherTxt>
                    <li>
                      <span className="inspector-row-top">
                        <strong>Page Load Time</strong>
                        <span>-30% to -50%</span>
                      </span>
                      <span>WebP conversion &amp; CSS compatibility fixes</span>
                    </li>
                  </CipherTxt>
                  <CipherTxt>
                    <li>
                      <span className="inspector-row-top">
                        <strong>Search &amp; Listings</strong>
                        <span>URL State</span>
                      </span>
                      <span>Country university finder with pagination</span>
                    </li>
                  </CipherTxt>
                </ul>
              )}

              <div className="profile-card-footer">
                <span>GITHUB: @AceAkki</span>
                <a href="#projects">all {projects.length} repos ↓</a>
              </div>
            </div>

            <div className="floating-note note-top">
              <span className="note-icon">[OK]</span>
              <span>Responsive by design</span>
            </div>
            <div className="floating-note note-bottom">
              <span className="note-icon">[SYS]</span>
              <span>Built with React</span>
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span className="scroll-line" />
            Scroll to explore
          </a>
        </section>

        <AnimatedSection
          className="about section-wrap section-block"
          id="about"
          variant="slideLeft"
        >
          <div className="section-intro">
            <p className="eyebrow">A little about me</p>
            <h2>
              Practical thinking.
              <br />
              <span className="text-blue">Careful execution.</span>
            </h2>
          </div>

          <div className="about-detail">
            <p className="about-copy">
              My experience spans web development, email development, and
              digital campaigns. I enjoy building interfaces that make
              complicated flows feel simple—from URL-driven listings to
              responsive event registration pages.
            </p>

            <div className="skill-panel">
              <div className="panel-heading">
                <span>TOOLS &amp; TECHNOLOGIES</span>
                <span className="panel-count">{skills.length} skills</span>
              </div>
              <div className="skill-list">
                {skills.map((skill) => (
                  <span className="skill-chip" key={skill}>
                    <span className="skill-dot">$</span>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection
          className="experience section-wrap section-block"
          id="experience"
          variant="rise"
        >
          <div className="section-intro">
            <p className="eyebrow">Experience</p>
            <h2>
              Work that makes
              <br />
              <span className="text-blue">a difference.</span>
            </h2>
            <p className="section-subcopy">
              Combining frontend development with hands-on campaign experience.
            </p>
          </div>

          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-marker">
                <span />
              </div>
              <div className="timeline-content">
                <div className="timeline-heading">
                  <div>
                    <p className="timeline-date">JUN 2024 — PRESENT</p>
                    <h3>Web Developer &amp; Email Developer</h3>
                    <p className="timeline-company">
                      Edwise International · Mumbai
                    </p>
                  </div>
                  <span className="timeline-type">Web development</span>
                </div>

                <ul className="achievement-list">
                  <li>
                    Built a reusable CAPTCHA system for event pages, with
                    estimated spam and fraudulent submissions reduced by 20–30%.
                  </li>
                  <li>
                    Created a country-based university listing system with
                    pagination, course search, and URL-parameter state.
                  </li>
                  <li>
                    Rebuilt event registration pages using ASP.NET, C#, and
                    vanilla JavaScript, including dynamic listings and mobile
                    city search.
                  </li>
                  <li>
                    Proposed WebP image conversion and improved CSS
                    compatibility, reducing page load time by an estimated
                    30–50%.
                  </li>
                </ul>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-marker">
                <span />
              </div>
              <div className="timeline-content">
                <div className="timeline-heading">
                  <div>
                    <p className="timeline-date">DEC 2023 — JUN 2024</p>
                    <h3>Media Role — Design &amp; Campaigns</h3>
                    <p className="timeline-company">
                      Edwise International · Mumbai
                    </p>
                  </div>
                  <span className="timeline-type">Campaigns</span>
                </div>
                <p className="timeline-description">
                  Designed event banners, posters, and social content; supported
                  SMS, WhatsApp, and email campaigns.
                </p>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-marker">
                <span />
              </div>
              <div className="timeline-content">
                <div className="timeline-heading">
                  <div>
                    <p className="timeline-date">DEC 2022 — NOV 2023</p>
                    <h3>Email Developer</h3>
                    <p className="timeline-company">
                      Edwise International · Mumbai
                    </p>
                  </div>
                  <span className="timeline-type">Email development</span>
                </div>
                <p className="timeline-description">
                  Coded HTML newsletters and email campaigns for organization
                  events.
                </p>
              </div>
            </article>
          </div>
        </AnimatedSection>

        <AnimatedSection
          className="projects section-wrap section-block"
          id="projects"
          variant="rise"
        >
          <div className="projects-heading">
            <div className="section-intro">
              <p className="eyebrow">Selected projects</p>
              <h2>
                A few things
                <br />
                <span className="text-blue">I’ve been building.</span>
              </h2>
            </div>
            <p className="section-subcopy projects-intro-copy">
              Personal projects are where I explore new ideas, sharpen my
              frontend skills, and bring concepts to life.
            </p>
          </div>

          <div className="project-toolbar">
            <span className="project-count">
              Showing <strong>{visibleProjects.length}</strong> projects
            </span>
            <div
              className="filter-list"
              role="group"
              aria-label="Filter projects"
            >
              {filters.map((filter) => (
                <button
                  className={`filter-button${activeFilter === filter ? " is-active" : ""}`}
                  type="button"
                  key={filter}
                  aria-pressed={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="project-grid" aria-live="polite">
            {visibleProjects.map((project, index) => (
              <StaggeredProjectCard
                key={`${activeFilter}-${project.name}`}
                project={project}
                index={index}
                filterKey={activeFilter}
              />
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection
          className="education section-wrap section-block"
          variant="slideRight"
        >
          <div className="section-intro">
            <p className="eyebrow">Education</p>
            <h2>
              A foundation for
              <br />
              <span className="text-blue">what comes next.</span>
            </h2>
          </div>

          <div className="education-grid">
            <article className="education-card">
              <span className="education-icon">01</span>
              <p className="education-type">POSTGRADUATE</p>
              <h3>Master of Computer Applications</h3>
              <p>Mumbai University</p>
            </article>
            <article className="education-card">
              <span className="education-icon">02</span>
              <p className="education-type">UNDERGRADUATE</p>
              <h3>Bachelor of Commerce</h3>
              <p>Mumbai University</p>
            </article>
            <article className="education-card">
              <span className="education-icon">03</span>
              <p className="education-type">CERTIFICATION</p>
              <h3>Privacy and Security in Online Social Media</h3>
              <p>IIT Hyderabad</p>
            </article>
          </div>
        </AnimatedSection>

        <AnimatedSection
          className="contact section-wrap"
          id="contact"
          variant="pop"
        >
          <div className="contact-card">
            <div className="contact-decoration decoration-one" />
            <div className="contact-decoration decoration-two" />
            <p className="eyebrow">Get in touch</p>
            <h2>
              Let’s make something
              <br />
              <span>worth opening.</span>
            </h2>
            <p className="contact-copy">
              Interested in working together or chatting about a frontend role?
              Drop me a line.
            </p>
            <a
              className="button button-contact"
              href="mailto:akshaypatil378@yahoo.com"
            >
              Email Akshay <span aria-hidden="true">↗</span>
            </a>
          </div>

          <footer className="footer-bottom">
            <span>© {new Date().getFullYear()} Akshay Ramdas Patil</span>
            <div className="footer-links">
              <a href="mailto:akshaypatil378@yahoo.com">Email</a>
              <a href="tel:+919969288742">Phone</a>
              <a
                href="https://github.com/AceAkki"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </footer>
        </AnimatedSection>
      </main>
    </div>
  );
}

export default App;