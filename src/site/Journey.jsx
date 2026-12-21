import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import portrait from "../assets/images/portrait.jpg";
import { sites } from "./data";

gsap.registerPlugin(ScrollTrigger);

const GAP = 1500; // depth between two projects, px
const LEAD = 650; // how far away the first one starts
const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The opening screen: huge name behind the photo, layers lean toward the pointer.
export function Hero({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (reduced()) return;
    const el = ref.current;
    const lean = (e) => {
      el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
      el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    window.addEventListener("pointermove", lean);
    // leaving the hero: the name grows past the camera, the photo sinks back
    const ctx = gsap.context(() => {
      const leave = { trigger: el, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".name-zoom", { scale: 1.6, opacity: 0, ease: "none", scrollTrigger: leave });
      gsap.to(".photo-zoom", { scale: 0.7, yPercent: 18, ease: "none", scrollTrigger: leave });
    }, el);
    return () => {
      window.removeEventListener("pointermove", lean);
      ctx.revert();
    };
  }, []);

  return (
    <section className="hero" ref={ref}>
      <h1 className="big-name" aria-label="Atta Ur Rehman">
        <span className="name-zoom">
        {["ATTA UR", "REHMAN"].map((word, w) => (
          <span key={word} aria-hidden="true">
            {[...word].map((c, i) => (
              <i key={i} style={{ animationDelay: `${w * 0.25 + i * 0.05}s` }}>
                {c === " " ? "\u00a0" : c}
              </i>
            ))}
          </span>
        ))}
        </span>
      </h1>
      <div className="photo-zoom">
        <figure className="hero-photo">
        <img src={portrait} alt="Atta Ur Rehman" />
      </figure>
      </div>
      <div className="hero-foot wrap">{children}</div>
    </section>
  );
}

// Dots at different depths; they stream past as the journey moves.
function drawStars(canvas, stars, travelled) {
  const ctx = canvas.getContext("2d");
  const { width: w, height: h } = canvas;
  ctx.clearRect(0, 0, w, h);
  for (const s of stars) {
    const depth = (((s.z - travelled) % 4000) + 4000) % 4000 + 120;
    const k = 600 / depth;
    const x = w / 2 + s.x * k;
    const y = h / 2 + s.y * k;
    if (x < 0 || x > w || y < 0 || y > h) continue;
    ctx.globalAlpha = clamp(1.2 - depth / 3600);
    ctx.fillStyle = "#8ea6ff";
    ctx.fillRect(x, y, clamp(k * 1.6, 1, 5), clamp(k * 1.6, 1, 5));
  }
}

export function Journey() {
  const root = useRef(null);
  const canvas = useRef(null);
  const cards = useRef([]);
  const [active, setActive] = useState(0);
  const [flat] = useState(reduced);

  useEffect(() => {
    if (flat) return;
    const stars = Array.from({ length: 260 }, () => ({
      x: (Math.random() - 0.5) * 4200,
      y: (Math.random() - 0.5) * 2600,
      z: Math.random() * 4000,
    }));
    const travel = (sites.length - 1) * GAP + LEAD;
    let progress = 0;

    const paint = () => {
      const narrow = window.innerWidth < 760;
      // position measured in "projects", eased so each one lingers in focus
      let at = (progress * travel - LEAD) / GAP;
      if (at > 0) {
        const n = Math.floor(at);
        const f = clamp((at - n - 0.2) / 0.6);
        at = n + f * f * (3 - 2 * f);
      }
      cards.current.forEach((card, i) => {
        const z = (at - i) * GAP;
        const side = i % 2 ? 1 : -1;
        const passed = Math.max(0, z);
        const x = side * (window.innerWidth * (narrow ? 0.02 : 0.11) + passed * 1.1);
        // stays solid until it is well past, so the next one never shows through it
        const opacity = z > 0 ? clamp(1 - (z - 260) / 320) : clamp(1 + z / (GAP * 2.1));
        card.style.transform = `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) rotateY(${-side * (narrow ? 5 : 11)}deg)`;
        card.style.opacity = opacity;
        card.style.zIndex = Math.round(z + 20000);
        card.style.visibility = opacity ? "visible" : "hidden";
        card.style.pointerEvents = Math.abs(z) < 120 ? "auto" : "none";
      });
      setActive(clamp(Math.round(at), 0, sites.length - 1));
      drawStars(canvas.current, stars, progress * travel);
    };

    const size = () => {
      canvas.current.width = canvas.current.clientWidth;
      canvas.current.height = canvas.current.clientHeight;
      paint();
    };

    const trigger = ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress = self.progress;
        paint();
      },
    });
    size();
    window.addEventListener("resize", size);
    return () => {
      trigger.kill();
      window.removeEventListener("resize", size);
    };
  }, [flat]);

  const site = sites[active];
  const links = (s) => (
    <p className="plinks">
      <a href={s.live} target="_blank" rel="noreferrer">
        Visit site
      </a>
      <a href={s.code} target="_blank" rel="noreferrer">
        Source
      </a>
    </p>
  );

  if (flat)
    return (
      <section id="work" className="wrap section">
        <h2>Websites</h2>
        <div className="flat-list">
          {sites.map((s) => (
            <article key={s.title}>
              <img src={s.image} alt={`${s.title} page`} loading="lazy" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {links(s)}
            </article>
          ))}
        </div>
      </section>
    );

  return (
    <section
      id="work"
      className="journey"
      ref={root}
      style={{ height: `${sites.length * 110 + 60}vh` }}
    >
      <div className="stage">
        <canvas ref={canvas} aria-hidden="true" />
        <h2 className="journey-title">Websites</h2>
        <div className="world">
          {sites.map((s, i) => (
            <a
              key={s.title}
              className="plane"
              ref={(el) => (cards.current[i] = el)}
              href={s.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${s.title}`}
            >
              <img src={s.image} alt={`${s.title} page`} />
            </a>
          ))}
        </div>
        <div className="caption" key={site.title}>
          <h3>
            {site.title}
            {site.tag && <small>{site.tag}</small>}
          </h3>
          <p>{site.text}</p>
          {links(site)}
        </div>
        <div className="dots" aria-hidden="true">
          {sites.map((s, i) => (
            <span key={s.title} className={i === active ? "on" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}
