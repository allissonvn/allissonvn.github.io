import { profile } from "../data";

export default function Header() {
  return (
    <header>
      <div className="wrap">
        <a className="logo mono" href="#topo">{profile.github}</a>
        <nav aria-label="Principal">
          <a href="#sobre">Sobre</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
      </div>
    </header>
  );
}
