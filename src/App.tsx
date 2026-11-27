import Header from "./components/Header";
import Commit from "./components/Commit";
import { profile, projects } from "./data";

const gh = `https://github.com/${profile.github}`;

export default function App() {
  return (
    <>
      <Header />
      <main id="topo" className="wrap">
        <p className="prompt mono"><b>$</b> git log --graph {profile.github}</p>

        <div className="log">
          <Commit variant="head" label={<>(<b>HEAD</b> -&gt; <b>main</b>)</>}>
            <h1>{profile.name}</h1>
            <p className="lead">{profile.lead}</p>
            <div className="cta">
              <a className="btn main" href="#projetos">Ver projetos</a>
              <a className="btn" href={gh} target="_blank" rel="noopener">GitHub</a>
            </div>
          </Commit>

          <Commit id="sobre" label={<b>sobre</b>}>
            <h2>Quem sou eu</h2>
            {profile.about.map((t) => <p key={t}>{t}</p>)}
            <ul className="stack mono">
              {profile.stack.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </Commit>

          {projects.map((p, i) => (
            <Commit
              key={p.name}
              id={i === 0 ? "projetos" : undefined}
              className="proj"
              variant={p.forkOf ? "fork" : undefined}
              label={<>(<b>{p.lang.toLowerCase()}</b>){p.forkOf && ` fork de ${p.forkOf}`}</>}
            >
              <h3><a href={`${gh}/${p.name}`} target="_blank" rel="noopener">{p.name}</a></h3>
              <p>{p.description}</p>
            </Commit>
          ))}

          <Commit id="contato" variant="last" label={<b>contato</b>}>
            <h2>Vamos conversar</h2>
            <p>{profile.contact}</p>
            <div className="cta">
              <a className="btn main" href={gh} target="_blank" rel="noopener">github.com/{profile.github}</a>
            </div>
          </Commit>
        </div>
      </main>

      <footer>
        <div className="wrap mono">© {new Date().getFullYear()} {profile.name}</div>
      </footer>
    </>
  );
}
