import { useEffect, useState } from "react";
import {
  profile,
  highlights,
  about,
  experience,
  liveWork,
  projects,
  skills,
  education,
  publications,
  certifications,
  contact,
} from "./content";
import { Icon } from "./icons";
import { LiveWork } from "./LiveWork";
import type { Project } from "./types";

type Theme = "light" | "dark";

const NAV: { id: string; label: string }[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Live work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/* ───────── hooks ───────── */

function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"
  );
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState("");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ───────── pieces ───────── */

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function SectionHead({ index, title, kicker }: { index: string; title: string; kicker?: string }) {
  return (
    <header className="section-head reveal">
      <span className="section-index">{index}</span>
      <h2>{title}</h2>
      {kicker && <p className="section-kicker">{kicker}</p>}
    </header>
  );
}

const NAV_IDS = NAV.map((n) => n.id);

function Nav({ theme, toggleTheme }: { theme: Theme; toggleTheme: () => void }) {
  const active = useActiveSection(NAV_IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`} aria-label="Primary">
      <div className="container nav-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-name">{profile.shortName}</span>
        </a>

        <ul className={`nav-links ${open ? "open" : ""}`}>
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={active === n.id ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </a>
            </li>
          ))}
          {profile.resume && (
            <li className="nav-resume-mobile">
              <a href={profile.resume} target="_blank" rel="noreferrer">
                Résumé
              </a>
            </li>
          )}
        </ul>

        <div className="nav-actions">
          {profile.resume && (
            <a className="btn btn-ghost btn-sm nav-resume" href={profile.resume} target="_blank" rel="noreferrer">
              Résumé
            </a>
          )}
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const parts = profile.name.trim().split(/\s+/);
  const lastName = parts.pop() ?? "";
  const firstNames = parts.join(" ");
  return (
    <section className="hero" id="top">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          {profile.availability && (
            <p className="eyebrow reveal">
              <span className="dot" aria-hidden="true" />
              {profile.availability}
            </p>
          )}
          <h1 className="reveal">
            {firstNames} <em>{lastName}</em>
          </h1>
          <p className="hero-role reveal">
            {profile.title} <span aria-hidden="true">/</span> {profile.subtitle}
          </p>
          <p className="hero-tagline reveal">{profile.tagline}</p>
          <div className="hero-cta reveal">
            <a className="btn btn-primary" href="#projects">
              View my work <Icon name="arrowRight" size={16} />
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in touch
            </a>
            {profile.resume && (
              <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
                <Icon name="download" size={16} /> Résumé
              </a>
            )}
          </div>
          <ul className="socials reveal" aria-label="Profiles">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}>
                  <Icon name={s.icon} size={18} />
                  <span>{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside className="profile-card reveal" aria-label="At a glance">
          <div className="profile-top">
            {profile.photo ? (
              <img className="avatar" src={profile.photo} alt={profile.name} />
            ) : (
              <div className="avatar avatar-mono" aria-hidden="true">
                {profile.initials}
              </div>
            )}
            <div>
              <p className="profile-name">{profile.shortName}</p>
              <p className="profile-loc">
                <Icon name="pin" size={14} /> {profile.location}
              </p>
            </div>
          </div>
          <dl className="profile-status">
            {profile.status.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <a className="profile-mail" href={`mailto:${profile.email}`}>
            <Icon name="mail" size={16} /> {profile.email}
          </a>
        </aside>
      </div>

      <div className="container">
        <ul className="highlights reveal">
          {highlights.map((h) => (
            <li key={h.label}>
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead index="01" title="About" />
        <div className="about-grid">
          <div className="prose reveal">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="about-side">
            <div className="panel reveal">
              <h3 className="panel-title">Focus areas</h3>
              <ul className="check-list">
                {about.focus.map((f) => (
                  <li key={f}>
                    <Icon name="check" size={16} /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel reveal">
              <h3 className="panel-title">Beyond the day job</h3>
              <ul className="plain-list">
                {about.beyond.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <SectionHead index="02" title="Experience" kicker="Where I've built things, most recent first." />
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.company} className="job reveal">
              <div className="job-meta">
                <span className="job-period">{job.period}</span>
                <span className="job-loc">{job.location}</span>
              </div>
              <div className="job-body">
                <h3 className="job-company">{job.company}</h3>
                <ul className="job-roles">
                  {job.roles.map((r) => (
                    <li key={r.title}>
                      <span className="role-title">{r.title}</span>
                      {r.period && job.roles.length > 1 && <span className="role-period">{r.period}</span>}
                    </li>
                  ))}
                </ul>
                <ul className="job-points">
                  {job.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
                <Tags items={job.tech} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProjectLinks({ p }: { p: Project }) {
  if (p.private) {
    return (
      <span className="project-note">
        <Icon name="lock" size={14} /> Private repository
      </span>
    );
  }
  if (!p.repo && !p.live) {
    return p.note ? <span className="project-note">{p.note}</span> : null;
  }
  return (
    <div className="project-links">
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer">
          Live <Icon name="arrowUpRight" size={14} />
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noreferrer">
          <Icon name="github" size={14} /> Code
        </a>
      )}
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead
          index="04"
          title="Products & research"
          kicker="Products built in-house at AYZ, my MSc research and open-source work. Proprietary systems are described rather than linked."
        />
        <div className="projects">
          {projects.map((p) => (
            <article key={p.name} className={`project reveal ${p.featured ? "featured" : ""}`}>
              <p className="project-cat">{p.category}</p>
              <h3>{p.name}</h3>
              <p className="project-desc">{p.description}</p>
              <Tags items={p.tech} />
              <div className="project-foot">
                <ProjectLinks p={p} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHead index="05" title="Skills & tools" />
        <div className="skills">
          {skills.map((s) => (
            <div key={s.group} className="skill-group reveal">
              <h3>{s.group}</h3>
              <ul>
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHead index="06" title="Education & publications" />
        <div className="edu-grid">
          <ol className="edu-list">
            {education.map((e) => (
              <li key={e.school} className="edu reveal">
                <div className="edu-head">
                  <h3>{e.degree}</h3>
                  <span className="edu-period">{e.period}</span>
                </div>
                <p className="edu-school">{e.school}</p>
                {e.note && <p className="edu-note">{e.note}</p>}
              </li>
            ))}
          </ol>
          <div className="about-side">
            <div className="panel reveal">
              <h3 className="panel-title">Publication</h3>
              {publications.map((p) => (
                <p key={p.title} className="pub">
                  <span className="pub-title">{p.title}</span>
                  <span className="pub-meta">
                    {p.authors} ({p.year}). <em>{p.venue}</em>.
                  </span>
                </p>
              ))}
            </div>
            <div className="panel reveal">
              <h3 className="panel-title">Certifications</h3>
              <ul className="plain-list">
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <section id="contact" className="section contact">
      <div className="container contact-inner reveal">
        <span className="section-index">07</span>
        <h2>{contact.heading}</h2>
        <p>{contact.message}</p>
        <div className="contact-actions">
          <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
            <Icon name="mail" size={18} /> {profile.email}
          </a>
          <button className="btn btn-ghost btn-lg" onClick={copy}>
            <Icon name={copied ? "check" : "copy"} size={18} /> {copied ? "Copied" : "Copy email"}
          </button>
        </div>
        <ul className="socials socials-center" aria-label="Profiles">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noreferrer">
                <Icon name={s.icon} size={18} />
                <span>{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  useReveal();
  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Experience />
        <LiveWork items={liveWork} index="03" />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
