import { backendExamples, profile, projectRepositoryUrl } from "../data";

export default function Stack({ githubUrl }: { githubUrl: string }) {
  return (
    <section className="section wrap" id="stack" aria-labelledby="stack-title">
      <div className="section-heading" data-reveal="">
        <p className="eyebrow">Stack</p>
        <h2 id="stack-title">Tecnologias que uso e estudo.</h2>
      </div>

      <div className="stack-grid" data-reveal="">
        <div className="stack-card stack-card-featured">
          <h3>Back-end</h3>
          <p className="stack-description">Desenvolvimento de APIs REST e aplicações com autenticação e persistência de dados.</p>
          <ul className="stack-tags">
            {profile.stack.backend.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>

          <div className="stack-projects">
            <h4>Projetos no GitHub</h4>
            <ul>
              {backendExamples.map(({ project, technologies }) => (
                <li key={project.name}>
                  <a href={projectRepositoryUrl(githubUrl, project)} target="_blank" rel="noreferrer">
                    <span>
                      <strong>{project.name}</strong>
                      <span className="stack-project-technologies">{technologies}</span>
                    </span>
                    <span className="stack-project-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {profile.stack.areas.map(({ name, technologies }) => (
          <div className="stack-card" key={name}>
            <h3>{name}</h3>
            <ul className="stack-tags">
              {technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="education" data-reveal="">
        <h3>Formação</h3>
        {profile.education.map((item) => <p key={item}><span aria-hidden="true">↳</span> {item}</p>)}
      </div>
    </section>
  );
}
