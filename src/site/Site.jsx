import { useEffect, useState } from "react";
import portrait from "../assets/images/portrait.jpg";
import launchdesk from "../assets/images/launchdesk/launchdesk.webp";
import ahmed from "../assets/images/ahmedwajid2.png";
import { jobs, links, sites, skills } from "./data";

const NAV = ["About", "Experience", "Work", "Skills", "Contact"];

const go = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && setActive(e.target.id)
        ),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const jump = (label) => {
    setOpen(false);
    go(label.toLowerCase());
  };
  return (
    <header className="header">
      <div className="wrap header-row">
        <button type="button" className="brand" onClick={() => jump("Top")}>
          Atta Ur Rehman
        </button>
        <nav className={open ? "nav open" : "nav"}>
          {NAV.map((label) => (
            <button
              type="button"
              key={label}
              className={active === label.toLowerCase() ? "active" : ""}
              onClick={() => jump(label)}
            >
              {label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          className="menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}

// Cycles through a project's screenshots while the pointer is over it.
function Shots({ images, title, href }) {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (!hover) return setI(0);
    const step = () => setI((n) => (n + 1) % images.length);
    const first = setTimeout(step, 350);
    const timer = setInterval(step, 1500);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [hover, images.length]);
  return (
    <a
      className="shot"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Visit ${title}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {images.map((src, n) => (
        <img
          key={src}
          src={src}
          alt={n === 0 ? `${title} screenshot` : ""}
          className={n === i ? "on" : ""}
          loading="lazy"
        />
      ))}
    </a>
  );
}

function ProjectLinks({ live, code }) {
  return (
    <p className="plinks">
      <a href={live} target="_blank" rel="noreferrer">
        Visit site
      </a>
      <a href={code} target="_blank" rel="noreferrer">
        Source
      </a>
    </p>
  );
}

function CopyEmail() {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="btn ghost"
      onClick={() =>
        navigator.clipboard.writeText(links.email).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        })
      }
    >
      {done ? "Copied" : "Copy email"}
    </button>
  );
}

export default function Site() {
  useReveal();
  const ticker = skills.flatMap(([, list]) => list).slice(0, 16);

  return (
    <>
      <div className="progress" />
      <Header />

      <main id="top">
        <section className="wrap hero">
          <div className="hero-copy">
            <h1>
              {["I build apps", "for Shopify", "and the web."].map(
                (line, n) => (
                  <span className="line" key={line}>
                    <span style={{ animationDelay: `${n * 0.09}s` }}>
                      {line}
                    </span>
                  </span>
                )
              )}
            </h1>
            <p>
              I’m Atta, a developer from Pakistan working with React, Node.js
              and the Shopify APIs.
            </p>
            <div className="actions">
              <button type="button" className="btn" onClick={() => go("work")}>
                See my work
              </button>
              <a
                className="btn ghost"
                href={links.resume}
                target="_blank"
                rel="noreferrer"
              >
                Resume
              </a>
            </div>
          </div>
          <figure className="portrait">
            <img src={portrait} alt="Atta Ur Rehman" />
          </figure>
        </section>

        <div className="ticker" aria-hidden="true">
          <div>
            {[...ticker, ...ticker].map((name, n) => (
              <span key={n}>{name}</span>
            ))}
          </div>
        </div>

        <section id="about" className="wrap section">
          <p className="statement">
            I’m self-taught. I started with landing pages in HTML, CSS and
            JavaScript, moved on to React and Node, and{" "}
            <em>now build Shopify apps</em>. I care about clean code and screens
            that are easy to use.
          </p>
        </section>

        <section id="experience" className="wrap section">
          <h2 data-reveal>Experience</h2>
          {jobs.map((job) => (
            <article className="job" key={job.company} data-reveal>
              <p className="when">{job.period}</p>
              <div>
                <h3>{job.role}</h3>
                <p className="company">{job.company}</p>
                <ul>
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section id="work" className="wrap section">
          <h2 data-reveal>Apps I’ve built</h2>
          <div className="apps">
            <article className="app" data-reveal>
              <a
                className="app-art"
                href="https://attamishwani.github.io/LaunchDesk/"
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={launchdesk}
                  alt="LaunchDesk job board screen"
                  loading="lazy"
                />
              </a>
              <h3>LaunchDesk</h3>
              <p>
                A job portal where recruiters post jobs and job seekers search
                and apply. React, Redux Toolkit and Firebase.
              </p>
              <ProjectLinks
                live="https://attamishwani.github.io/LaunchDesk/"
                code="https://github.com/AttaMishwani/LaunchDesk"
              />
            </article>
            <article className="app" data-reveal>
              <div className="app-art flow">
                <span>A school signs up</span>
                <span>A super admin approves it</span>
                <span>The school admin adds students</span>
              </div>
              <h3>School Management System</h3>
              <p>
                A multi-school system with JWT login and roles. React, Node.js,
                Express and MongoDB.
              </p>
              <ProjectLinks
                live="https://sms-school-managment-system.vercel.app"
                code="https://github.com/AttaMishwani/SMS---School-Managment-System"
              />
            </article>
          </div>

          <h2 className="second" data-reveal>
            Websites
          </h2>
          <div className="sites">
            {sites.map((site) => (
              <article className="site" key={site.title} data-reveal>
                <Shots images={site.images} title={site.title} href={site.live} />
                <div className="site-info">
                  <h3>
                    {site.title}
                    {site.tag && <small>{site.tag}</small>}
                  </h3>
                  <p>{site.text}</p>
                  <ProjectLinks live={site.live} code={site.code} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="wrap section">
          <h2 data-reveal>Skills</h2>
          {skills.map(([group, list]) => (
            <div className="skill-row" key={group} data-reveal>
              <h3>{group}</h3>
              <ul>
                {list.map((s, n) => (
                  <li key={s} style={{ transitionDelay: `${n * 35}ms` }}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="wrap section quotes">
          {[
            {
              photo: ahmed,
              name: "Ahmed Wajid",
              job: "Email marketing expert",
              text: "I hired a web designer before Atta who charged more but didn’t deliver what I wanted. Then I found Atta, and he nailed it. The RevLoft website is clean, modern, and exactly what I had in my vision.",
            },
            {
              photo: null,
              name: "Maaz Khan",
              job: "Web SEO expert",
              text: "He understood what I needed right away, created the necessary files, and added the basic code really fast. Honestly, I didn’t have to explain much, he just got it done.",
            },
          ].map((q) => (
            <figure className="quote" key={q.name} data-reveal>
              <blockquote>“{q.text}”</blockquote>
              <figcaption>
                {q.photo ? (
                  <img src={q.photo} alt="" loading="lazy" />
                ) : (
                  <b aria-hidden="true">MK</b>
                )}
                <span>
                  <strong>{q.name}</strong>
                  {q.job}
                </span>
              </figcaption>
            </figure>
          ))}
        </section>

        <section id="contact" className="contact">
          <div className="wrap" data-reveal>
            <h2>Let’s work together.</h2>
            <a className="mail" href={`mailto:${links.email}`}>
              {links.email}
            </a>
            <div className="actions">
              <CopyEmail />
              <a className="btn ghost" href={links.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a className="btn ghost" href={links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a className="btn ghost" href={links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
            <p className="legal">
              © {new Date().getFullYear()} Atta Ur Rehman
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
