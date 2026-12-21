import { useEffect } from "react";

// Fades elements marked data-reveal (and section titles) up as they scroll into view.
export default function useReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll(
      "[data-reveal], h2.mb-10, .testimonial-card, .social-container"
    );
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -60px 0px" }
    );
    targets.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
}
