import { lazy, Suspense, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Lean, Magnet, Progress, Rise, ScrollWords, Tilt, Title } from "./Fx";
import { Hero, Journey } from "./Journey";
import Globe from "./Globe";
import launchdesk from "../assets/images/launchdesk/launchdesk.webp";
import ahmed from "../assets/images/ahmedwajid2.png";
import { jobs, links, skills } from "./data";

// three.js is large, so it loads after the page is on screen
const Universe = lazy(() => import("./Universe"));

const NAV = ["About", "Experience", "Work", "Apps", "Skills", "Contact"];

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
    <MotionConfig reducedMotion="user">
      <Suspense fallback={null}>
        <Universe />
      </Suspense>
      <Progress />
      <Header />

      <main id="top">
        <Hero>
          <p>I build apps for Shopify and the web.</p>
          <div className="actions">
            <Magnet>
              <button type="button" className="btn" onClick={() => go("work")}>
              See my work
            </button>
            </Magnet>
            <Magnet>
              <a
              className="btn ghost"
              href={links.resume}
              target="_blank"
              rel="noreferrer"
            >
              Resume
            </a>
            </Magnet>
          </div>
        </Hero>

        <div className="ticker" aria-hidden="true">
          <Lean>
          <div>
            {[...ticker, ...ticker].map((name, n) => (
              <span key={n}>{name}</span>
            ))}
          </div>
          </Lean>
        </div>

        <section id="about" className="wrap section">
          <ScrollWords
            parts={[
              ["I’m self-taught. I started with landing pages in HTML, CSS and JavaScript, moved on to React and Node, and"],
              ["now build Shopify apps.", true],
              ["I care about clean code and screens that are easy to use."],
            ]}
          />
        </section>

        <section id="experience" className="wrap section">
          <Title>Experience</Title>
          {jobs.map((job) => (
            <article className="job" key={job.company}>
              <Tilt className="job-card" max={5}>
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
              </Tilt>
            </article>
          ))}
        </section>

        <Journey />

        <section id="apps" className="wrap section">
          <Title>Apps I’ve built</Title>
          <div className="apps">
            <Rise className="app" from={-60}>
              <Tilt>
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
              </Tilt>
              <h3>LaunchDesk</h3>
              <p>
                A job portal where recruiters post jobs and job seekers search
                and apply. React, Redux Toolkit and Firebase.
              </p>
              <ProjectLinks
                live="https://attamishwani.github.io/LaunchDesk/"
                code="https://github.com/AttaMishwani/LaunchDesk"
              />
            </Rise>
            <Rise className="app" from={60} delay={0.12}>
              <Tilt>
              <div className="app-art flow">
                <span>A school signs up</span>
                <span>A super admin approves it</span>
                <span>The school admin adds students</span>
              </div>
              </Tilt>
              <h3>School Management System</h3>
              <p>
                A multi-school system with JWT login and roles. React, Node.js,
                Express and MongoDB.
              </p>
              <ProjectLinks
                live="https://sms-school-managment-system.vercel.app"
                code="https://github.com/AttaMishwani/SMS---School-Managment-System"
              />
            </Rise>
          </div>
        </section>

        <section id="skills" className="wrap section">
          <Title>Skills</Title>
          <p className="hint">Drag the globe to spin it.</p>
          <Globe words={skills.flatMap(([, list]) => list)} />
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
          ].map((q, i) => (
            <Rise key={q.name} delay={i * 0.12}>
            <Tilt max={7}>
            <figure className="quote">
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
            </Tilt>
            </Rise>
          ))}
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <Title>Let’s work together.</Title>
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
            <div className="legal">
              <p>© {new Date().getFullYear()} Atta Ur Rehman</p>
              <button type="button" onClick={() => go("top")}>
                Back to top
              </button>
            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
