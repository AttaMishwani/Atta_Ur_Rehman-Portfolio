import { useEffect, useRef } from "react";

// Skill names on a ball that turns by itself and can be spun by dragging.
export default function Globe({ words }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const items = [...el.children];
    const points = items.map((_, i) => {
      const y = 1 - (2 * (i + 0.5)) / items.length;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const idle = still ? 0 : 0.0035;
    let rx = -0.25;
    let ry = 0;
    let vx = 0;
    let vy = idle;
    let drag = null;
    let frame = 0;

    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (!drag) {
        vx *= 0.95;
        vy += (idle - vy) * 0.03;
      }
      rx += vx;
      ry += vy;
      const w = el.clientWidth / 2;
      const radius = Math.min(w * 0.82, el.clientHeight * 0.44);
      points.forEach(([x, y, z], i) => {
        const x1 = x * Math.cos(ry) + z * Math.sin(ry);
        const z1 = z * Math.cos(ry) - x * Math.sin(ry);
        const y2 = y * Math.cos(rx) - z1 * Math.sin(rx);
        const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
        const depth = (z2 + 1) / 2;
        items[i].style.transform = `translate(-50%, -50%) translate(${x1 * radius}px, ${y2 * radius}px) scale(${0.55 + depth * 0.65})`;
        items[i].style.opacity = 0.18 + depth * 0.82;
        items[i].style.zIndex = Math.round(depth * 100);
      });
    };

    const down = (e) => {
      drag = [e.clientX, e.clientY];
      el.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!drag) return;
      vy = (e.clientX - drag[0]) * 0.006;
      vx = -(e.clientY - drag[1]) * 0.006;
      drag = [e.clientX, e.clientY];
    };
    const up = () => (drag = null);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);

    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) tick();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  // the same skills are listed as text below, so screen readers skip the ball
  return (
    <div className="globe" ref={ref} aria-hidden="true">
      {words.map((w) => (
        <span key={w}>{w}</span>
      ))}
    </div>
  );
}
