import { useEffect, useRef, useState } from "react";
import { profile } from "../data";

const links = [
  { id: "sobre", label: "Sobre" },
  { id: "stack", label: "Stack" },
  { id: "projetos", label: "Projetos" },
  { id: "contato", label: "Contato" },
];

export default function Header() {
  const header = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const element = header.current;
    if (!element) return;

    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    let frame = 0;

    const update = () => {
      frame = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0;
      element.style.setProperty("--scroll-progress", String(progress));

      let current: string | null = null;
      const top = element.getBoundingClientRect().bottom + Math.min(window.innerHeight * 0.2, 160);
      for (const section of sections) {
        if (section.getBoundingClientRect().top > top) break;

        current = section.id;
      }

      const nearBottom = maxScroll > 0 && window.scrollY >= maxScroll - 2;
      setActiveSection(nearBottom ? sections[sections.length - 1]?.id ?? current : current);
    };

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(scheduleUpdate) : undefined;
    observer?.observe(document.body);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    update();

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="site-header" ref={header}>
      <div className="wrap">
        <a className="logo mono" href="#topo" aria-label={`${profile.name}, início`}>
          <span className="logo-mark" aria-hidden="true">&lt;/&gt;</span> {profile.github}
        </a>
        <nav className="site-nav" aria-label="Principal">
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
