import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const spring = { stiffness: 180, damping: 18, mass: 0.6 };

export function Progress() {
  const scaleX = useSpring(useScroll().scrollYProgress, { stiffness: 120, damping: 24 });
  return <motion.div className="progress" style={{ scaleX }} />;
}

// Pulls its child towards the pointer.
export function Magnet({ children }) {
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="magnet"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.35);
        y.set((e.clientY - r.top - r.height / 2) * 0.5);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.span>
  );
}

// Tilts in 3D after the pointer, with a light that follows it.
export function Tilt({ children, className = "", max = 9 }) {
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgb(142 166 255 / 0.22), transparent 65%)`;
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`tilt ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        rotateX.set((0.5 - py) * max);
        rotateY.set((px - 0.5) * max);
        gx.set(px * 100);
        gy.set(py * 100);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      {children}
      <motion.span className="glare" style={{ background: glow }} aria-hidden="true" />
    </motion.div>
  );
}

// Heading whose letters swing up into place.
export function Title({ children }) {
  let n = 0;
  return (
    <motion.h2
      className="title"
      aria-label={children}
      initial="off"
      whileInView="on"
      viewport={{ once: true, amount: 0.6 }}
    >
      {children.split(" ").map((w, i) => (
        <span aria-hidden="true" key={i}>
          <span className="word">
            {[...w].map((c, j) => (
              <motion.i
                key={j}
                custom={n++}
                variants={{
                  off: { opacity: 0, y: "0.8em", rotateX: -100 },
                  on: (d) => ({
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    transition: { type: "spring", stiffness: 160, damping: 14, delay: d * 0.035 },
                  }),
                }}
              >
                {c}
              </motion.i>
            ))}
          </span>{" "}
        </span>
      ))}
    </motion.h2>
  );
}

function Word({ progress, at, step, strong, children }) {
  const opacity = useTransform(progress, [at, at + step * 3], [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={strong ? "strong" : ""}>
      {children}{" "}
    </motion.span>
  );
}

// Lights up one word at a time as you scroll. parts: [text, isHighlighted]
export function ScrollWords({ parts }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const words = parts.flatMap(([text, strong]) => text.split(" ").map((w) => [w, strong]));
  const step = 0.85 / words.length;
  return (
    <p className="statement" ref={ref}>
      {words.map(([w, strong], i) => (
        <Word key={i} progress={scrollYProgress} at={i * step} step={step} strong={strong}>
          {w}
        </Word>
      ))}
    </p>
  );
}

// The skill strip leans with the speed you scroll at.
export function Lean({ children }) {
  const velocity = useSpring(useVelocity(useScroll().scrollY), { stiffness: 200, damping: 40 });
  const skewX = useTransform(velocity, [-2500, 0, 2500], [14, 0, -14], { clamp: true });
  const reduce = useReducedMotion();
  return <motion.div style={{ skewX: reduce ? 0 : skewX }}>{children}</motion.div>;
}

export function Rise({ children, className, delay = 0, from = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 70, x: from, rotateX: 18, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 80, damping: 16, delay }}
      style={{ transformPerspective: 1000 }}
    >
      {children}
    </motion.div>
  );
}
