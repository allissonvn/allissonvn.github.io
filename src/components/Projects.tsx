import { useEffect, useRef, useState } from "react";
import { projects } from "../data";

export default function Projects({ githubUrl }: { githubUrl: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);

  useEffect(() => {
    const element = track.current;
    if (!element) return;

    function updateControls() {
      if (!element) return;

      const end = element.scrollWidth - element.clientWidth;
      setCanGoBack(element.scrollLeft > 1);
      setCanGoForward(element.scrollLeft < end - 1);
    }

    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(updateControls) : undefined;
    observer?.observe(element);
    element.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    updateControls();

    return () => {
      observer?.disconnect();
      element.removeEventListener("scroll", updateControls);
      window.removeEventListener("resize", updateControls);
    };
  }, []);

  function move(direction: -1 | 1) {
    const element = track.current;
    if (!element || (direction === -1 ? !canGoBack : !canGoForward)) return;

    const [firstCard, secondCard] = element.children;
    if (!firstCard || !secondCard) return;

    const step = secondCard.getBoundingClientRect().left - firstCard.getBoundingClientRect().left;
    const current = Math.round(element.scrollLeft / step);
    element.scrollTo({ left: (current + direction) * step });
  }

  return (
    <section className="section wrap" id="projetos" aria-labelledby="projects-title">
      <div className="section-heading projects-heading" data-reveal="">
        <div>
          <p className="eyebrow">Projetos</p>
          <h2 id="projects-title">Prática, curiosidade e código.</h2>
        </div>
        <div className="projects-actions">
          <a className="text-link mono" href={githubUrl} target="_blank" rel="noreferrer">Ver GitHub <span aria-hidden="true">↗</span></a>
          <div className="project-controls" role="group" aria-label="Navegação dos projetos">
            <button
              type="button"
              aria-label="Projeto anterior"
              aria-controls="project-carousel"
              aria-disabled={!canGoBack}
              onClick={() => move(-1)}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              aria-label="Próximo projeto"
              aria-controls="project-carousel"
              aria-disabled={!canGoForward}
              onClick={() => move(1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
      <div className="project-carousel" id="project-carousel" ref={track} data-reveal="">
        {projects.map((project) => (
          <article className="project-card" key={project.name}>
            <h3>{project.name}</h3>
            <p className="project-stack mono">{project.lang}</p>
            <p className="project-description">{project.description}</p>
            <a
              className="project-link mono"
              href={`${githubUrl}/${encodeURIComponent(project.repository ?? project.name)}`}
              aria-label={`Abrir repositório de ${project.name}`}
              target="_blank"
              rel="noreferrer"
            >
              Abrir repositório <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
