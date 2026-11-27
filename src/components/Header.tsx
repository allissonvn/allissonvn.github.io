import { profile } from "../data";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="logo mono" href="#topo" aria-label={`${profile.name}, início`}>
          <span className="logo-mark" aria-hidden="true">&lt;/&gt;</span> {profile.github}
        </a>
        <nav aria-label="Principal">
          <a href="#sobre">Sobre</a>
          <a href="#stack">Stack</a>
          <a href="#projetos">Projetos</a>
          <a className="nav-contact" href="#contato">Contato <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  );
}
