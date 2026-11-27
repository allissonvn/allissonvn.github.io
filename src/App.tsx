import { useEffect, useRef } from "react";
import Header from "./components/Header";
import { profile, projects } from "./data";

const githubUrl = `https://github.com/${profile.github}`;

export default function App() {
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!main.current || !("IntersectionObserver" in window)) return;

    const belowFold = Array.from(main.current.querySelectorAll<HTMLElement>("[data-reveal]"))
      .filter((element) => element.getBoundingClientRect().top >= window.innerHeight);
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;

        target.setAttribute("data-reveal", "visible");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -24px" });

    for (const element of belowFold) {
      element.dataset.reveal = "pending";
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of belowFold) element.dataset.reveal = "";
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" ref={main} tabIndex={-1}>
        <section className="hero wrap" id="topo">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" aria-hidden="true" /> Aberto a oportunidades</p>
            <h1>{profile.name}<span className="accent">.</span></h1>
            <p className="role">{profile.role}</p>
            <p className="hero-description">{profile.lead}</p>
            <p className="objective">{profile.objective}</p>
            <div className="actions">
              <a className="button button-primary" href="#projetos">Explorar projetos <span aria-hidden="true">↓</span></a>
              <a className="button button-quiet" href={githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            </div>
            <p className="location"><span aria-hidden="true">⌖</span> {profile.location}</p>
          </div>

          <div className="terminal" aria-label="Resumo técnico">
            <div className="terminal-bar">
              <span className="terminal-lights" aria-hidden="true"><i /><i /><i /></span>
              <span>perfil.ts</span>
              <span className="terminal-language">TypeScript</span>
            </div>
            <div className="terminal-body mono">
              <p><span className="code-muted" aria-hidden="true">01</span> <span className="code-keyword">const</span> <span className="code-name">developer</span> = {"{"}</p>
              <p><span className="code-muted" aria-hidden="true">02</span> &nbsp; foco: <span className="code-string">"back-end"</span>,</p>
              <p><span className="code-muted" aria-hidden="true">03</span> &nbsp; stack: [</p>
              <p><span className="code-muted" aria-hidden="true">04</span> &nbsp;&nbsp; <span className="code-string">"Java"</span>, <span className="code-string">"Node.js"</span>,</p>
              <p><span className="code-muted" aria-hidden="true">05</span> &nbsp;&nbsp; <span className="code-string">"Express"</span>, <span className="code-string">"MongoDB"</span></p>
              <p><span className="code-muted" aria-hidden="true">06</span> &nbsp; ],</p>
              <p><span className="code-muted" aria-hidden="true">07</span> &nbsp; aprendendo: <span className="code-string">"sempre"</span></p>
              <p><span className="code-muted" aria-hidden="true">08</span> {"}"};</p>
              <p className="terminal-caption"><span className="prompt-mark">&gt;</span> pronto para o próximo desafio<span className="cursor" aria-hidden="true" /></p>
            </div>
          </div>
        </section>

        <section className="section wrap" id="sobre">
          <div className="section-heading" data-reveal="">
            <p className="eyebrow">Sobre</p>
            <h2>Resolver problemas faz parte do meu código.</h2>
          </div>
          <div className="about-grid" data-reveal="">
            <p className="about-copy">{profile.about}</p>
            <aside className="experience-card">
              <span className="card-kicker">experiência que trouxe comigo</span>
              <strong>2 anos</strong>
              <span>em suporte técnico</span>
              <p>Investigação, documentação e comunicação clara — da assistência técnica ao desenvolvimento.</p>
            </aside>
          </div>
        </section>

        <section className="section wrap" id="stack">
          <div className="section-heading" data-reveal="">
            <p className="eyebrow">Ferramentas</p>
            <h2>Tecnologias que uso e estudo.</h2>
          </div>
          <div className="skill-groups" data-reveal="">
            <div className="skill-group">
              <h3>Back-end</h3>
              <ul className="tag-list">
                {profile.stack.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="skill-group secondary-skills">
              <h3>Também no meu fluxo</h3>
              <ul className="tag-list">
                {profile.tools.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
          <div className="education" data-reveal="">
            <h3>Formação</h3>
            {profile.education.map((item) => <p key={item}><span aria-hidden="true">↳</span> {item}</p>)}
          </div>
        </section>

        <section className="section wrap" id="projetos">
          <div className="section-heading projects-heading" data-reveal="">
            <div>
              <p className="eyebrow">Projetos</p>
              <h2>Prática, curiosidade e código.</h2>
            </div>
            <a className="text-link mono" href={githubUrl} target="_blank" rel="noreferrer">Ver GitHub <span aria-hidden="true">↗</span></a>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name} data-reveal="">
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

        <section className="contact-section" id="contato">
          <div className="wrap contact-inner" data-reveal="">
            <div>
              <p className="eyebrow">Contato</p>
              <h2>Vamos construir algo útil?</h2>
              <p>Estou em busca da minha próxima oportunidade em desenvolvimento back-end.</p>
            </div>
            <div className="actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}>Enviar e-mail <span aria-hidden="true">↗</span></a>
              <a className="button button-quiet" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              <a className="button button-quiet" href={githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap footer mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a className="back-to-top" href="#topo">Voltar ao início <span aria-hidden="true">↑</span></a>
      </footer>
    </>
  );
}
