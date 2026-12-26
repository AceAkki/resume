import { useMemo, useState } from "react";
import "./App.css"

type ProjectCategory = "React" | "Mobile" | "Web";

type Project = {
  name: string;
  description: string;
  stack: string[];
  category: ProjectCategory;
  link: string;
  number: string;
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
  },
  {
    name: "Trivia Application",
    description:
      "A category-based quiz app that fetches questions and keeps score as you play.",
    stack: ["React", "JavaScript", "Open Trivia DB"],
    category: "React",
    link: "https://github.com/AceAkki/letsPlayTrivia",
    number: "02",
  },
  {
    name: "Pokédex Mobile App",
    description:
      "An Android app for exploring Pokémon data from the PokéAPI.",
    stack: ["React Native", "TypeScript", "PokéAPI"],
    category: "Mobile",
    link: "https://github.com/AceAkki/Pokedex",
    number: "03",
  },
  {
    name: "ShopNova E-commerce",
    description:
      "A frontend shopping experience that dynamically loads products from an API.",
    stack: ["HTML", "CSS", "JavaScript", "DummyJSON API"],
    category: "Web",
    link: "https://github.com/AceAkki/ShopNova-Ecommerce",
    number: "04",
  },
  {
    name: "VirtConf Registration",
    description:
      "A responsive event landing page with event information and a registration form.",
    stack: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    link: "https://github.com/AceAkki/Event-Register",
    number: "05",
  },
  {
    name: "Marvel Word Game",
    description:
      "A character-themed word guessing game with interactive feedback.",
    stack: ["React", "JavaScript"],
    category: "React",
    link: "https://github.com/AceAkki/letsPlayDoomsDay",
    number: "06",
  },
  {
    name: "Bulk Email Generator",
    description:
      "A JavaScript tool that turns event data into personalized marketing content.",
    stack: ["JavaScript"],
    category: "Web",
    link: "https://github.com/AceAkki/bulk-email-gen-Alpha",
    number: "07",
  },
  {
    name: "Dashboard App",
    description:
      "An in-progress Android app migrating dashboard features from the web app.",
    stack: ["React Native", "TypeScript", "Android"],
    category: "Mobile",
    link: "https://github.com/AceAkki/dashboardApp",
    number: "08",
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

function App() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const visibleProjects = useMemo(
    () =>
      activeFilter === "All"
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Akshay Patil, home">
          <span className="brand-mark">A</span>
          <span className="brand-name">Akshay Patil</span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a className="nav-cta" href="#contact">
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="availability-dot" />
              <span>Open to React-focused opportunities</span>
            </div>

            <p className="eyebrow">Frontend developer · Mumbai, India</p>

            <h1>
              I make the web
              <br />
              <span className="headline-accent">feel effortless.</span>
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
            </div>

            <div className="hero-stats" aria-label="Career highlights">
              <div>
                <strong>4+</strong>
                <span>years in web &amp; digital</span>
              </div>
              <div>
                <strong>2+</strong>
                <span>years hands-on development</span>
              </div>
              <div>
                <strong>08</strong>
                <span>selected projects</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Frontend developer profile card">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="profile-card">
              <div className="profile-card-top">
                <span className="window-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="card-caption">ABOUT.ME</span>
              </div>

              <div className="profile-monogram" aria-hidden="true">
                AP<span>.</span>
              </div>

              <p className="profile-label">CURRENT FOCUS</p>
              <h2>Interfaces that work beautifully.</h2>
              <p className="profile-copy">
                Reusable components, thoughtful interactions, and performance
                that users can feel.
              </p>

              <div className="profile-tags">
                <span>React</span>
                <span>TypeScript</span>
                <span>UI engineering</span>
              </div>
            </div>

            <div className="floating-note note-top">
              <span className="note-icon">✳</span>
              <span>Responsive by design</span>
            </div>
            <div className="floating-note note-bottom">
              <span className="note-icon">⌘</span>
              <span>Built with React</span>
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span className="scroll-line" />
            Scroll to explore
          </a>
        </section>

        <section className="about section-wrap section-block" id="about">
          <div className="section-intro">
            <p className="eyebrow">01 — A little about me</p>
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
                <span className="panel-count">16 skills</span>
              </div>
              <div className="skill-list">
                {skills.map((skill) => (
                  <span className="skill-chip" key={skill}>
                    <span className="skill-dot" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="experience section-wrap section-block" id="experience">
          <div className="section-intro">
            <p className="eyebrow">02 — Experience</p>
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
                    <p className="timeline-company">Edwise International · Mumbai</p>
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
                    <p className="timeline-company">Edwise International · Mumbai</p>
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
                    <p className="timeline-company">Edwise International · Mumbai</p>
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
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <div className="projects-heading">
            <div className="section-intro">
              <p className="eyebrow">03 — Selected projects</p>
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
            <div className="filter-list" role="group" aria-label="Filter projects">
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
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.name}>
                <div className="project-card-top">
                  <span className="project-index">{project.number}</span>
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
            ))}
          </div>
        </section>

        <section className="education section-wrap section-block">
          <div className="section-intro">
            <p className="eyebrow">04 — Education</p>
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
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-card">
            <div className="contact-decoration decoration-one" />
            <div className="contact-decoration decoration-two" />
            <p className="eyebrow">05 — Get in touch</p>
            <h2>
              Let’s make something
              <br />
              <span>worth opening.</span>
            </h2>
            <p className="contact-copy">
              Interested in working together or chatting about a frontend role?
              Drop me a line.
            </p>
            <a className="button button-contact" href="mailto:akshaypatil378@yahoo.com">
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
        </section>
      </main>
    </>
  );
}

export default App;
